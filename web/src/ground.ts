import * as T from 'three'
import {clamp, depth, key, Land, NX, NZ, TILE, width, X0, X1, Z0, Z1} from './geo'
import {common,Daylight,projectWorld} from './light'
import type {View} from './view'

export async function binary(name:string) {
  const r=await fetch('assets/'+name)
  if(!r.ok)throw Error('Could not load '+name+' ('+r.status+')')
  return r.arrayBuffer()
}
export async function photo(name:string) {
  const image=new Image()
  image.src='assets/'+name
  await image.decode()
  const t=new T.Texture(image)
  t.flipY=false
  t.anisotropy=4
  t.needsUpdate=true
  return t
}

const vertex=`
  varying vec3 P,N;
  varying vec2 texCoord,worldUV;
  void main(){
    P=position;
    N=normal;
    texCoord=uv;
    worldUV=(P.xz+vec2(2400.,2720.))/vec2(6080.,5360.);
    gl_Position=${projectWorld};
  }
`
const fragment=common+`
  varying vec3 P,N;
  varying vec2 texCoord,worldUV;
  uniform sampler2D terrain,mapTile,occlusion;
  uniform float gutter;
  float joint(vec2 q,float w){
    vec2 f=abs(fract(q+.5)-.5)/max(fwidth(q),vec2(.00001));
    return 1.-smoothstep(.01,w,min(f.x,f.y));
  }
  void main(){
    vec3 albedo=texture2D(terrain,worldUV).rgb;
    float dist=distance(cameraPosition,P);
    if(gutter>0.) {
      vec2 st=texCoord*(1.-2.*gutter)+gutter;
      vec3 sharp=texture2D(mapTile,st).rgb;
      albedo=mix(sharp,albedo,smoothstep(150.,280.,dist));
    }
    vec2 uv=P.xz;
    vec3 n=normalize(N);
    vec2 ambient=texture2D(occlusion,worldUV).rg;
    float sunlit=sunlight(P,sat((ambient.x-.605)*2.55));
    float near=1.-smoothstep(6.,45.,dist);
    if(dist<370.){
      vec3 n1=texture2D(grain,uv*.0051).rgb;
      vec3 n2v=texture2D(grain,uv*.026).rgb;
      vec3 n3=texture2D(grain,uv*.224).rgb;
      float fine=dot(n3-.5,vec3(.62,.58,.49));
      if(albedo.g>albedo.r*1.08&&albedo.b<albedo.g*.8){
        float blades=n2(uv*vec2(41.,81.));
        float variation=(n1.x+n1.y-1.)*.056+(n2v.z+n2v.x-1.)*.072;
        float stripes=.018*sin(uv.x*.72+uv.y*.024);
        albedo*=vec3(.897,.922,.86)*(1.+variation+stripes+.126*fine+.11*near*(blades-.5));
        albedo+=vec3(.048,.019,0.)*n1.z;
      }else if(albedo.b>albedo.r*1.56&&albedo.g>albedo.r*1.5&&albedo.g>.56){
        float wave=n2(uv*1.1+clock*.3)+n2(uv*2.7-clock*.4);
        albedo+=vec3(.04,.15,.18)*wave+vec3(smoothstep(1.49,1.86,wave)*.32);
      }else if(albedo.r>1.24*albedo.g&&(
          (abs(P.x-236.)<93.&&abs(P.z+562.)<50.)||
          (abs(P.x-403.)<39.&&abs(P.z+471.)<37.)||
          (abs(P.x-250.)<54.&&abs(P.z+333.)<54.))){
        // Cinder track and infield clay are fine aggregate.
        albedo*=1.+.149*fine+.076*(n2v.y-.5);
      }else if(albedo.r>albedo.g*1.18&&albedo.r>.53&&albedo.g<.64){
        vec2 q=uv*vec2(3.45,6.9);
        q.x+=mod(floor(q.y),2.)*.5;
        float row=n2(floor(q)*.39);
        albedo*=.90+row*.18+fine*.062;
        albedo=mix(albedo,vec3(.84,.75,.64),joint(q,1.1)*near*.59);
      }else if(albedo.r>.68&&albedo.b>.54&&albedo.g>.68){
        vec2 q=uv/1.48;
        albedo*=.912+.026*n2(floor(q))+.057*fine+.054*(n2v.z-.5);
        albedo*=1.-joint(q,1.18)*near*.22;
      }else{
        albedo*=1.+.102*fine+.058*(n2v.y-.5);
      }
    }
    vec3 col=illuminate(albedo,n,sunlit,P);
    col*=mix(vec3(.58,.64,.73),vec3(1.),ambient.y);
    gl_FragColor=vec4(haze(col,P,dist),1.);
  }`

// Coarsen only distant terrain. Boundary vertices stay on the same five-metre
// grid at every resolution, so adjacent levels of detail meet without seams.
function patch(land:Land,x:number,z:number,step:number){
  // The southernmost row covers 80 m of the 160 m source tiles.
  // Clip geometry to the measured bounds and keep the texture scale.
  const columns=Math.min(TILE,X1-x)/step,rows=Math.min(TILE,Z1-z)/step,k=columns+1
  const pos:number[]=[],uv:number[]=[],normals:number[]=[],ix:number[]=[]
  const n=new T.Vector3()
  function vertex(dx:number,dz:number){
    const px=x+dx,pz=z+dz
    const id=pos.length/3
    pos.push(px,land.at(px,pz),pz)
    n.set(land.at(px-5,pz)-land.at(px+5,pz),10,land.at(px,pz-5)-land.at(px,pz+5)).normalize()
    normals.push(n.x,n.y,n.z)
    uv.push(dx/TILE,dz/TILE)
    return id
  }
  for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++)vertex(i*step,j*step)
  for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
    const a=j*k+i
    if(step===5||i&&j&&i!==columns-1&&j!==rows-1){
      ix.push(a,a+k,a+1,a+k+1,a+1,a+k)
      continue
    }
    const cx=i*step,cz=j*step
    const middle=vertex(cx+step*.5,cz+step*.5)
    const edge=[a]
    if(!i)for(let d=5;d<step;d+=5)edge.push(vertex(cx,cz+d))
    edge.push(a+k)
    if(j===rows-1)for(let d=5;d<step;d+=5)edge.push(vertex(cx+d,cz+step))
    edge.push(a+k+1)
    if(i===columns-1)for(let d=step-5;d>0;d-=5)edge.push(vertex(cx+step,cz+d))
    edge.push(a+1)
    if(!j)for(let d=step-5;d>0;d-=5)edge.push(vertex(cx+d,cz))
    for(let s=0;s<edge.length;s++)ix.push(middle,edge[s],edge[(s+1)%edge.length])
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setIndex(ix)
  g.computeBoundingSphere()
  g.computeBoundingBox()
  return g
}

const middle=(n:number,limit:number)=>n*TILE+.5*Math.min(TILE,limit-n*TILE)

type Tile={active:boolean,step:number,mesh:T.Mesh<T.BufferGeometry,T.ShaderMaterial>,x:number,z:number,a:number,b:number,loading?:Promise<void>,texture?:T.Texture}

export class Terrain {
  readonly group=new T.Group()
  private tiles=new Map<number,Tile>()
  private overview:T.ShaderMaterial
  private sampler:CanvasRenderingContext2D
  private px=Infinity
  private pz=Infinity
  private reach=0
  constructor(readonly land:Land,day:Daylight,map:T.Texture,shade:ArrayBuffer) {
    const occlusion=new T.DataTexture(new Uint8Array(shade),width/2,depth/2,T.RGFormat)
    occlusion.minFilter=occlusion.magFilter=T.LinearFilter
    occlusion.needsUpdate=true
    this.overview=new T.ShaderMaterial({
      uniforms:{...day.uniforms,terrain:{value:map},occlusion:{value:occlusion},gutter:{value:0},mapTile:{value:map}},
      vertexShader:vertex,fragmentShader:fragment
    })
    const c=document.createElement('canvas')
    c.width=width/2;c.height=depth/2
    this.sampler=c.getContext('2d',{willReadFrequently:true})!
    this.sampler.drawImage(map.image as HTMLImageElement,0,0)
    // Reuse the complete 5 m triangulation even at tile boundaries. Geometry
    // is produced lazily as tiles enter the camera's draw distance.
  }
  type(x:number,z:number) {
    const pixel=this.sampler.getImageData(Math.floor((x-X0)/2),Math.floor((z-Z0)/2),1,1).data
    return pixel[1]>pixel[0]*1.06&&pixel[1]>pixel[2]?0:1
  }
  private tile(a:number,b:number,d:number,range:number){
    const code=key(a,b)
    let t=this.tiles.get(code)
    const step=d<(range>600?316:206)?5:d<520?20:40
    if(!t){
      const x=a*TILE,z=b*TILE
      const mesh=new T.Mesh(patch(this.land,x,z,step),this.overview)
      mesh.renderOrder=2
      mesh.matrixAutoUpdate=false
      t={active:true,x:middle(a,X1),z:middle(b,Z1),a,b,mesh,step}
      this.group.add(mesh)
      this.tiles.set(code,t)
    }else if(t.step!==step){
      t.mesh.geometry.dispose()
      t.mesh.geometry=patch(this.land,a*TILE,b*TILE,step)
      t.step=step
    }
    return t
  }
  private anisotropy=4
  setFilter(n:number){
    if(this.anisotropy===n)return
    this.anisotropy=n
    for(const t of this.tiles.values())if(t.texture){
      t.texture.anisotropy=n;t.texture.needsUpdate=true
    }
  }
  private async load(t:Tile){
    const map=await photo('ground/'+t.a+'_'+t.b+'.png')
    if(this.tiles.get(key(t.a,t.b))!==t){map.dispose();return}
    if(Math.hypot(t.x-this.px,t.z-this.pz)>this.reach+34){
      map.dispose();t.loading=undefined;return
    }
    map.anisotropy=this.anisotropy
    t.texture=map
    const shader=this.overview
    t.mesh.material=new T.ShaderMaterial({
      uniforms:{...shader.uniforms,gutter:{value:2/(map.image as HTMLImageElement).width},mapTile:{value:map}},
      vertexShader:vertex,fragmentShader:fragment
    })
  }
  private revision=-1
  cull(view:View){
    if(view.revision===this.revision)return
    this.revision=view.revision
    for(const t of this.tiles.values())t.mesh.visible=t.active&&view.box(t.mesh.geometry.boundingBox!)
  }
  update(x:number,z:number,radius:number,force=false){
    if(!force&&Math.hypot(x-this.px,z-this.pz)<22)return Promise.resolve()
    this.px=x;this.pz=z;this.revision=-1
    const queue:{tile:Tile,d:number}[]=[],urgent:Promise<void>[]=[]
    const detail=this.reach=radius<600?183:radius<1100?221:257
    const ax=Math.floor(Math.max(X0,x-radius)/TILE),bx=Math.floor(Math.min(X1-1,x+radius)/TILE)
    const az=Math.floor(Math.max(Z0,z-radius)/TILE),bz=Math.floor(Math.min(Z1-1,z+radius)/TILE)
    for(let a=ax;a<=bx;a++){
      for(let b=az;b<=bz;b++){
        const d=Math.hypot(middle(a,X1)-x,middle(b,Z1)-z)
        if(d>radius+100)continue
        const tile=this.tile(a,b,d,radius)
        if(d<detail&&!tile.loading)queue.push({tile,d})
        else if(force&&d<183&&tile.loading&&!tile.texture)urgent.push(tile.loading)
      }
    }
    for(const [k,t] of this.tiles){
      const d=Math.hypot(t.x-x,t.z-z)
      t.active=d<radius+102
      if(d>detail+34&&t.texture){
        t.texture.dispose();t.texture=undefined
        t.mesh.material.dispose();t.mesh.material=this.overview;t.loading=undefined
      }
      if(d>radius+420){
        this.tiles.delete(k);this.group.remove(t.mesh);t.mesh.geometry.dispose()
      }
    }
    for(const {tile,d} of queue.sort((a,b)=>a.d-b.d)){
      tile.loading=this.load(tile).catch(e=>{tile.loading=undefined;console.warn('Ground texture unavailable',e)})
      if(d<183)urgent.push(tile.loading)
    }
    return Promise.all(urgent)
  }
}
