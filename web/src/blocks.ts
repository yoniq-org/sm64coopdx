import * as T from 'three'
import {View} from './view'

type Cluster={box:T.Box3,from:number,to:number,visible:boolean}

// Geometry in a tile is already ordered by building and architectural
// element. Keep neighbours in short runs, splitting at wide spatial gaps.
// Every triangle is assigned once and keeps its original winding and order.
function partition(geo:T.BufferGeometry){
  const xyz=geo.getAttribute('position').array,index=geo.index!.array
  const runs:Cluster[]=[]
  let from=0,box=new T.Box3()
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  const size=new T.Vector3(),next=new T.Box3()
  for(let i=0;i<index.length;i+=3){
    a.fromArray(xyz,index[i]*3);b.fromArray(xyz,index[i+1]*3);c.fromArray(xyz,index[i+2]*3)
    next.copy(box).expandByPoint(a).expandByPoint(b).expandByPoint(c).getSize(size)
    if(i>from+3&&(size.x+size.z>27||size.y>23||i-from>=450)){
      runs.push({box,from,to:i,visible:true})
      from=i;box=new T.Box3()
    }
    box.expandByPoint(a).expandByPoint(b).expandByPoint(c)
  }
  runs.push({box,from,to:index.length,visible:true})
  return runs
}

// A single draw still renders a whole tile. Only its compacted visible
// triangle list is sent to the GPU as the camera travels and turns. The
// sun uses the complete index, sharing the same positions.
export class CityBlock{
  readonly mesh:T.Mesh
  readonly shadow:T.Mesh
  readonly x:number
  readonly z:number
  readonly r:number
  private source:Uint32Array
  private clusters:Cluster[]
  active=true
  constructor(readonly geo:T.BufferGeometry,material:T.ShaderMaterial,group:T.Scene){
    const sphere=geo.boundingSphere!
    this.x=sphere.center.x;this.z=sphere.center.z;this.r=sphere.radius
    this.clusters=partition(geo)
    const original=geo.index!
    this.source=original.array as Uint32Array
    const sh=new T.BufferGeometry()
    sh.setAttribute('position',geo.getAttribute('position'));sh.setIndex(original)
    sh.boundingSphere=sphere
    geo.setIndex(new T.BufferAttribute(this.source.slice(),1).setUsage(T.DynamicDrawUsage))
    this.mesh=new T.Mesh(geo,material)
    this.shadow=new T.Mesh(sh,material)
    this.shadow.layers.set(1)
    this.mesh.matrixAutoUpdate=this.shadow.matrixAutoUpdate=false
    group.add(this.mesh,this.shadow)
  }
  limit(active:boolean){
    this.active=this.shadow.visible=active
    if(!active)this.mesh.visible=false
  }
  cull(view:View){
    const s=this.geo.boundingSphere!
    if(!this.active||!view.sees(s.center.x,s.center.y,s.center.z,s.radius)){
      this.mesh.visible=false
      return
    }
    let changed=false,count=0
    for(const part of this.clusters){
      const visible=view.box(part.box)
      if(visible!==part.visible){part.visible=visible;changed=true}
      if(visible)count+=part.to-part.from
    }
    this.mesh.visible=count!==0
    if(!changed)return
    this.geo.setDrawRange(0,count)
    const index=this.geo.index!
    let at=0
    for(const {visible,from,to} of this.clusters){
      if(!visible)continue
      for(let k=from;k<to;k++)index.array[at++]=this.source[k]
    }
    if(count){
      index.clearUpdateRanges();index.addUpdateRange(0,count)
      index.needsUpdate=true
    }
  }
  dispose(){
    this.mesh.removeFromParent();this.shadow.removeFromParent()
    this.geo.dispose();this.shadow.geometry.dispose()
  }
}
