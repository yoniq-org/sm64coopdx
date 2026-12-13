import earcut from 'earcut'
import {area, bounds, LABEL_COLS, LABEL_ROWS, Land, Point, Skin, TAU, TILE, V} from '../src/geo'

export const WHITE=0xffffff, IVORY=0xfff3d7, GOLD=0xf6c94d, NAVY=0x102d50, GREEN=0x679948
export const xyz=(p:Point,y:number):V=>[p[0],y,p[1]]
export function shade(col:number,f:number){
  return (Math.min(255,Math.round((col>>16)*f))<<16)|(Math.min(255,Math.round((col>>8&255)*f))<<8)|Math.min(255,Math.round((col&255)*f))
}
export function mix(a:V,b:V,t:number):V{
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]
}
export function sub(a:V,b:V):V{return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
export function cross(a:V,b:V):V{return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
export function unit(p:V):V{
  const len=Math.hypot(...p)||1
  return [p[0]/len,p[1]/len,p[2]/len]
}
export function ring(x:number,z:number,r:number,n:number,d=r,offset=0):Point[] {
  if(!Number.isInteger(n)||n<3||n>1024)throw new Error('Invalid polygon side count '+n)
  return Array.from({length:n},(_,i)=>[x+r*Math.cos(TAU*i/n+offset),z+d*Math.sin(TAU*i/n+offset)])
}
export function rectangle(x:number,z:number,w:number,d:number,yaw=0):Point[] {
  const p=Math.cos(yaw)*w*.5,q=-Math.sin(yaw)*w*.5,u=Math.sin(yaw)*d*.5,v=Math.cos(yaw)*d*.5
  return [[x-p-u,z-q-v],[x+p-u,z+q-v],[x+p+u,z+q+v],[x-p+u,z-q+v]]
}

export class Part {
  pos:number[]=[]
  uv:number[]=[]
  normal:number[]=[]
  pigment:number[]=[]
  indices:number[]=[]
  face(a:V,b:V,c:V,d:V|null,col:number,skin:Skin,u:number,v:number,uv?:Point[]){
    const n=unit(cross(sub(b,a),sub(c,a)))
    const nx=Math.round(n[0]*127),ny=Math.round(n[1]*127),nz=Math.round(n[2]*127)
    const i=this.pos.length/3
    const r=col>>16,g=col>>8&255,blue=col&255
    for(let j=0;j<(d?4:3);j++){
      const p=j===0?a:j===1?b:j===2?c:d!
      this.pos.push(p[0],p[1],p[2])
      this.normal.push(nx,ny,nz,0)
      this.pigment.push(r,g,blue,skin)
      if(uv)this.uv.push(uv[j][0],uv[j][1])
      else this.uv.push(j===1||j===2?u:0,j<2?v:0)
    }
    this.indices.push(i,i+1,i+2)
    if(d)this.indices.push(i,i+2,i+3)
  }
  pack(tx:number,tz:number,id=0){
    // File sections are individually aligned for zero-copy typed array views.
    const n=this.pos.length/3
    const b=Buffer.alloc(24+n*28+this.indices.length*4)
    new Int32Array(b.buffer,b.byteOffset,6).set([tx,tz,n,this.indices.length,id,b.length])
    const start=b.byteOffset+24,buf=b.buffer
    new Float32Array(buf,start,n*3).set(this.pos)
    new Float32Array(buf,start+12*n,n*2).set(this.uv)
    new Int8Array(buf,start+20*n,n*4).set(this.normal)
    new Uint8Array(buf,start+24*n,n*4).set(this.pigment)
    new Uint32Array(buf,start+28*n,this.indices.length).set(this.indices)
    return b
  }
}

export class Batches {
  // Split along the 160 m grid. No ray casting or collider depends on the
  // render LOD or the availability of secondary detail textures.
  distant=new Map<string,Part>()
  nearby=new Map<string,Part>()
  triangles:number[]=[]
  slides:number[]=[]
  signs:string[]=[]
  occluders:number[][]=[]
  lights:number[][]=[]
  objects:number[]=[]
  map=new Map<string,number>()
  templates:Array<{name:string,part:Part,radius:number}>=[]
  label(text:string){
    let layer=this.signs.indexOf(text)
    if(layer<0)layer=this.signs.push(text)-1
    if(layer>=LABEL_COLS*LABEL_ROWS)throw new Error('Sign atlas exceeded')
    return layer
  }
  batch(x:number,z:number,high:boolean) {
    const a=Math.floor(x/TILE),b=Math.floor(z/TILE)
    const dict=high?this.nearby:this.distant
    const k=a+'_'+b
    let part=dict.get(k)
    if(!part)dict.set(k,part=new Part())
    return part
  }
  collider(a:V,b:V,c:V){
    // Limit the span of each surface so vertex arithmetic stays within
    // the local signed-16-bit space even on the largest Atlanta landmarks.
    const ab=sub(b,a),bc=sub(c,b),ca=sub(a,c)
    for(const [side,p,q,r] of [[ab,a,b,c],[bc,b,c,a],[ca,c,a,b]]){
      if(Math.max(Math.abs(side[0]),Math.abs(side[2]))>116){
        const m=mix(p,q,.5)
        this.collider(p,m,r);this.collider(m,q,r)
        return
      }
    }
    for(const p of [a,b,c]){
      if(!p.every(Number.isFinite))throw new Error('Invalid model vertex '+JSON.stringify(p))
      if(p[1]<-180||p[1]>370)throw new Error('Collider exceeds vertical limits '+JSON.stringify(p))
      this.triangles.push(Math.round(p[0]*100),Math.round(p[1]*100),Math.round(p[2]*100))
    }
  }
  template(name:string,radius:number,fn:(m:Mesh)=>void,land:Land){
    const part=new Part()
    const m=new Mesh(this,land,part)
    fn(m)
    this.map.set(name,this.templates.length)
    this.templates.push({name,radius,part})
  }
  put(name:string,x:number,y:number,z:number,yaw=0,w=1,h=w,d=w,shade=1){
    const id=this.map.get(name)
    if(id===undefined)throw Error('Unknown template '+name)
    this.objects.push(id,x,y,z,yaw,w,h,d,shade)
  }
}

export class Mesh {
  high=false
  private current:Part
  constructor(readonly scene:Batches,readonly land:Land,private target?:Part){
    this.current=target??scene.batch(0,0,false)
  }
  at(x:number,z:number,detail=false){
    this.high=detail
    this.current=this.target??this.scene.batch(x,z,detail)
    return this
  }
  hit(a:V,b:V,c:V,d?:V){
    if(this.target)return
    this.scene.collider(a,b,c)
    if(d)this.scene.collider(a,c,d)
  }
  // A slide bed is marked separately from its guardrails and supports.
  slide(a:V,b:V,c:V,d:V){
    const first=this.scene.triangles.length/9
    this.hit(a,b,c,d)
    for(let i=first;i<this.scene.triangles.length/9;i++)this.scene.slides.push(i)
  }
  face(a:V,b:V,c:V,d:V,col:number,skin=Skin.Solid,u=1,v=1,solid=false){
    this.current.face(a,b,c,d,col,skin,u,v)
    if(solid)this.hit(a,b,c,d)
  }
  tri(a:V,b:V,c:V,col:number,skin=Skin.Solid,solid=false,uv?:Point[]){
    this.current.face(a,b,c,null,col,skin,1,1,uv)
    if(solid)this.hit(a,b,c)
  }
  // Path order is clockwise on a north-up map. Front points out of the solid.
  wall(p:Point,q:Point,y:number,top:number,col:number,skin=Skin.Solid,u=1,v=1,solid=false) {
    this.face(xyz(q,y),xyz(p,y),xyz(p,top),xyz(q,top),col,skin,u,v,solid)
  }
  flat(path:Point[],holes:Point[][],y:number,col:number,skin=Skin.Solid,solid=false,flip=false,repeat=4) {
    const pts=path.slice(),starts=[]
    for(const h of holes){starts.push(pts.length);pts.push(...h)}
    const ix=earcut(pts.flat(),starts,2)
    function uv(p:Point):Point{return [p[0]/repeat,p[1]/repeat]}
    for(let i=0;i<ix.length;i+=3){
      const p=pts[ix[i]],q=pts[ix[i+(flip?1:2)]],r=pts[ix[i+(flip?2:1)]]
      this.tri(xyz(p,y),xyz(q,y),xyz(r,y),col,skin,solid,[uv(p),uv(q),uv(r)])
    }
  }
  slab(path:Point[],bottom:number,top:number,col:number,roof=col,skin=Skin.Solid,solid=false,holes:Point[][]=[]) {
    for(const ring of [path,...holes]){
      const loop=(area(ring)>0)===(ring===path)?ring:ring.slice().reverse()
      for(let i=0;i<loop.length;i++)this.wall(loop[i],loop[(i+1)%loop.length],bottom,top,col,skin,1,1,solid)
    }
    this.flat(path,holes,top,roof,Skin.Solid,solid)
    this.flat(path,holes,bottom,shade(col,.75),Skin.Solid,solid,true)
  }
  // For template instances, keep walkable surfaces independent of draw range.
  obstacle(x:number,y:number,z:number,w:number,h:number,d:number,yaw=0,lid=true) {
    const path=rectangle(x,z,w,d,yaw)
    for(let i=0;i<4;i++){
      const a=path[i],b=path[(i+1)%4]
      this.hit(xyz(b,y),xyz(a,y),xyz(a,y+h),xyz(b,y+h))
    }
    if(lid)this.hit(xyz(path[3],y+h),xyz(path[2],y+h),xyz(path[1],y+h),xyz(path[0],y+h))
  }
  // Boxes take the centre of their base, then width, height and depth.
  box(x:number,y:number,z:number,w:number,h:number,d:number,col:number,yaw=0,solid=false,skin=Skin.Solid) {
    const path=rectangle(x,z,w,d,yaw)
    if(h<=0||w<=0||d<=0)return
    for(let i=0;i<4;i++)this.wall(path[i],path[(i+1)%4],y,y+h,col,skin,1,1,solid)
    this.face(xyz(path[3],y+h),xyz(path[2],y+h),xyz(path[1],y+h),xyz(path[0],y+h),col,Skin.Solid,1,1,solid)
    this.face(xyz(path[0],y),xyz(path[1],y),xyz(path[2],y),xyz(path[3],y),col,Skin.Solid,1,1,solid)
  }
  // A vertical plane on a bearing measured clockwise from +Z towards +X.
  panel(x:number,y:number,z:number,w:number,h:number,yaw:number,col:number,skin=Skin.Solid,u=1,v=1,solid=false){
    const dx=Math.cos(yaw)*w*.5,dz=-Math.sin(yaw)*w*.5
    this.wall([x+dx,z+dz],[x-dx,z-dz],y,y+h,col,skin,u,v,solid)
  }
  sign(x:number,y:number,z:number,w:number,h:number,yaw:number,text:string,col=WHITE){
    const k=this.scene.label(text),u=k%LABEL_COLS,v=Math.floor(k/LABEL_COLS)
    const lo=(u+.012)/LABEL_COLS,hi=(u+.988)/LABEL_COLS
    const top=(v+.021)/LABEL_ROWS,base=(v+.979)/LABEL_ROWS
    const dx=Math.cos(yaw)*w*.5,dz=-Math.sin(yaw)*w*.5
    this.current.face([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],
      col,Skin.Sign,1,1,[[lo,base],[hi,base],[hi,top],[lo,top]])
  }
  frustum(x:number,y:number,z:number,r:number,top:number,h:number,n:number,col:number,solid=false,d=r,offset=0,skin=Skin.Solid,cap=true) {
    const lo=ring(x,z,r,n,d,offset),hi=ring(x,z,top,n,d*top/r,offset)
    for(let i=0;i<n;i++){
      const j=(i+1)%n
      if(top===0)this.tri(xyz(lo[j],y),xyz(lo[i],y),[x,y+h,z],col,skin,solid)
      else this.face(xyz(lo[j],y),xyz(lo[i],y),xyz(hi[i],y+h),xyz(hi[j],y+h),col,skin,1,1,solid)
    }
    if(top>0&&cap)this.flat(hi,[],y+h,col,skin,solid)
  }
  pole(x:number,y:number,z:number,r:number,h:number,col:number,n=8,solid=false){
    this.frustum(x,y,z,r,r,h,n,col,solid)
  }
  beam(a:V,b:V,r:number,col:number,n=5,r2=r,solid=false){
    const dir=unit(sub(b,a))
    const u=unit(cross(dir,Math.abs(dir[1])<.98?[0,1,0]:[0,0,1])),v=cross(dir,u)
    function p(c:V,r:number,i:number):V{
      const s=Math.cos(i*TAU/n)*r,t=Math.sin(i*TAU/n)*r
      return [c[0]+s*u[0]+t*v[0],c[1]+s*u[1]+t*v[1],c[2]+s*u[2]+t*v[2]]
    }
    for(let i=0;i<n;i++)this.face(p(a,r,i),p(a,r,i+1),p(b,r2,i+1),p(b,r2,i),col,Skin.Solid,1,1,solid)
  }
  ball(x:number,y:number,z:number,rx:number,ry:number,rz:number,col:number,n=7,k=4,irregular?:()=>number){
    let prev:V[]=[]
    for(let j=0;j<=k;j++){
      const next:V[]=[]
      const lat=(j/k-.5)*Math.PI
      for(let i=0;i<n;i++){
        const f=irregular?.()??.5
        const r=Math.cos(lat)*(.81+.38*f),a=TAU*(i+j*.25)/n
        next.push([x+rx*r*Math.cos(a),y+ry*Math.sin(lat),z+rz*r*Math.sin(a)])
      }
      if(j!==0)for(let i=0;i<n;i++){
        const l=(i+1)%n
        if(j!==1)this.tri(prev[l],prev[i],next[i],col)
        if(j!==k)this.tri(prev[l],next[i],next[l],col)
      }
      prev=next
    }
  }
  // A pair of local axes for structures which follow a building or street.
  frame(x:number,z:number,yaw:number) {
    const c=Math.cos(yaw),s=Math.sin(yaw)
    const p=(u:number,v:number):Point=>[x+u*c+v*s,z-u*s+v*c]
    const pt=(u:number,y:number,v:number):V=>xyz(p(u,v),y)
    return {
      p,pt,
      box:(u:number,y:number,v:number,w:number,h:number,d:number,col:number,solid=false,skin=Skin.Solid)=>{
        const [px,pz]=p(u,v); this.box(px,y,pz,w,h,d,col,yaw,solid,skin)
      },
      panel:(u:number,y:number,v:number,w:number,h:number,col:number,skin:Skin,tx=1,ty=1,solid=false)=>{
        const [px,pz]=p(u,v); this.panel(px,y,pz,w,h,yaw,col,skin,tx,ty,solid)
      },
      sign:(u:number,y:number,v:number,w:number,h:number,text:string,col=WHITE)=>{
        const [px,pz]=p(u,v); this.sign(px,y,pz,w,h,yaw,text,col)
      }
    }
  }
}
