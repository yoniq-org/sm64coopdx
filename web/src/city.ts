import * as T from 'three'
import {Guide,key,TILE} from './geo'
import {binary} from './ground'
import {cityMaterial,Daylight} from './light'
import {architecture} from './textures'
import {View} from './view'
import {CityBlock} from './blocks'

type Block={a:number,b:number,id:number,geo:T.BufferGeometry}
function unpack(data:ArrayBuffer){
  const parts:Block[]=[]
  let i=0
  while(i<data.byteLength){
    const [a,b,n,count,id,size]=new Int32Array(data,i,6),start=i+24
    if(size!==24+n*28+count*4||i+size>data.byteLength)throw Error('Invalid geometry section')
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.BufferAttribute(new Float32Array(data,start,n*3),3))
    geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(data,start+n*12,n*2),2))
    geo.setAttribute('normal',new T.BufferAttribute(new Int8Array(data,start+n*20,n*4),4,true))
    geo.setAttribute('paint',new T.BufferAttribute(new Uint8Array(data,start+n*24,n*4),4,true))
    geo.setIndex(new T.BufferAttribute(new Uint32Array(data,start+n*28,count),1))
    if(n>0){geo.computeBoundingSphere();parts.push({a,b,id,geo})}
    i+=size
  }
  return parts
}
type Detail={x:number,z:number,k:string,model?:CityBlock,loading?:Promise<void>}
type Prop={geo:T.BufferGeometry,range:number,items:number[],near:number[],mesh?:T.InstancedMesh}
export class City {
  readonly casters=new T.Scene()
  readonly mat:T.ShaderMaterial
  private detail=new Map<number,Detail>()
  private base:CityBlock[]=[]
  private props:Prop[]=[]
  private px=Infinity
  private pz=Infinity
  private reach=0
  readonly view:View
  private dirty=true
  private color=new T.Color()
  private matrix=new T.Matrix4()
  private scale=new T.Vector3()
  constructor(readonly day:Daylight,guide:Guide,signs:string[],low:ArrayBuffer,templates:ArrayBuffer,readonly items:Float32Array){
    this.view=new View(guide.occluders)
    const {atlas,labels}=architecture(signs)
    this.mat=cityMaterial(day,atlas,labels)
    day.camera.layers.set(1)
    for(const {geo} of unpack(low))this.base.push(this.block(geo))
    for(const k of guide.near){
      const [a,b]=k.split('_').map(Number)
      this.detail.set(key(a,b),{x:a*TILE+TILE*.5,z:b*TILE+TILE*.5,k})
    }
    for(const {b,id,geo} of unpack(templates))this.props[id]={range:b,geo,items:[],near:[]}
    for(let i=0;i<items.length;i+=9)this.props[items[i]].items.push(i)
  }
  setFilter(n:number){
    const tex:T.Texture=this.mat.uniforms.atlas.value
    if(tex.anisotropy===n)return
    tex.anisotropy=n;tex.needsUpdate=true
  }
  private block(geo:T.BufferGeometry){
    this.dirty=true
    return new CityBlock(geo,this.mat,this.casters)
  }
  private propsAt(x:number,z:number,scale:number){
    const items=this.items
    this.dirty=true
    for(const p of this.props){
      p.near.length=0
      for(const i of p.items)if((x-items[i+1])**2+(z-items[i+3])**2<(p.range*scale)**2)p.near.push(i)
    }
  }
  cull(camera:T.PerspectiveCamera){
    if(!this.view.changed(camera,this.dirty))return
    this.dirty=false
    for(const block of this.base)block.cull(this.view)
    for(const t of this.detail.values())t.model?.cull(this.view)
    const items=this.items
    for(const p of this.props){
      const picked=p.near
      if(!picked.length){if(p.mesh)p.mesh.visible=false;continue}
      if(!p.mesh||p.mesh.instanceMatrix.count<picked.length){
        if(p.mesh){this.casters.remove(p.mesh);p.mesh.dispose()}
        p.mesh=new T.InstancedMesh(p.geo,this.mat,Math.ceil(picked.length*1.4)+4)
        p.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        p.mesh.layers.enable(1)
        this.casters.add(p.mesh)
      }
      const mesh=p.mesh
      mesh.visible=true;mesh.count=0
      const sphere=p.geo.boundingSphere!
      for(const i of picked){
        const scale=Math.max(items[i+5],items[i+6],items[i+7])
        const r=(sphere.radius+Math.abs(sphere.center.x)+Math.abs(sphere.center.z))*scale
        const x=items[i+1],y=items[i+2]+sphere.center.y*items[i+6],z=items[i+3]
        if(!this.view.sees(x,y,z,r,28))continue
        if((x-this.px)**2+(z-this.pz)**2>40**2&&this.view.blocked(x,y,z,r+.45))continue
        const mat=this.matrix.makeRotationY(items[i+4]).scale(this.scale.set(items[i+5],items[i+6],items[i+7]))
        mat.setPosition(items[i+1],items[i+2],items[i+3])
        mesh.setMatrixAt(mesh.count,mat)
        mesh.setColorAt(mesh.count++,this.color.setScalar(items[i+8]))
      }
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
      mesh.frustumCulled=false
      mesh.visible=mesh.count>0
    }
  }
  async update(x:number,z:number,radius:number,force=false){
    if(!force&&Math.hypot(x-this.px,z-this.pz)<17)return
    this.px=x;this.pz=z
    const scale=radius<600?.546:radius<1100?.8:1
    const reach=this.reach=radius<600?186:radius<1100?255:322
    this.propsAt(x,z,scale)
    for(const m of this.base)m.limit(Math.hypot(x-m.x,z-m.z)<radius+m.r)
    const pending:Promise<void>[]=[]
    const needed=[...this.detail.values()].filter(t=>{
      const d=Math.hypot(t.x-x,t.z-z)
      if(t.model){
        t.model.limit(d<reach)
        if(d>reach+191){
          t.model.dispose()
          t.model=undefined;t.loading=undefined
        }
      }
      // A quality switch or map visit can race an earlier request.
      if(force&&t.loading&&!t.model&&d<Math.min(191,reach))pending.push(t.loading)
      return d<reach&&!t.loading
    })
    for(const t of needed.sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))){
      t.loading=binary('detail/'+t.k+'.bin').then(buf=>{
        const blocks=unpack(buf)
        if(blocks.length){
          const dist=Math.hypot(t.x-this.px,t.z-this.pz)
          if(dist>this.reach+191){blocks[0].geo.dispose();t.loading=undefined;return}
          t.model=this.block(blocks[0].geo)
          t.model.limit(dist<this.reach)
          if(dist<208)this.day.dirty=true
        }
      }).catch(e=>{console.warn('Lost detail tile',e);t.loading=undefined})
      if(Math.hypot(t.x-x,t.z-z)<191)pending.push(t.loading)
    }
    await Promise.all(pending)
  }
}
