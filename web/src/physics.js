import initialize from '../build/coop.mjs'

export const units = 96
export const angle = Math.PI/32768
const cell = 32
const key = (x,z) => x + 256*z
const bin = n => Math.floor(n/cell)
const clamp = (x,a,b) => Math.min(b,Math.max(a,x))

export async function bytes(url) {
  const req = await fetch(url)
  if (!req.ok) throw Error('Could not load '+url)
  return req.arrayBuffer()
}

export async function engine() {
  const [core,anim] = await Promise.all([initialize({locateFile:()=> 'coop.wasm'}),bytes('motion.bin')])
  core.HEAPU8.set(new Uint8Array(anim),core._animation_buffer())
  return core
}

// Render and collide with exactly the same two triangles in every 2 m square.
export class Terrain {
  constructor(map,buffer,surfaces) {
    const {width, depth, x, z} = map
    this.x = x
    this.z = z
    this.w = width
    this.d = depth
    this.stride = width/2+1
    this.samples = new Int16Array(buffer)
    this.paving = new Uint8Array(surfaces)
  }
  stone(x,y,z){
    if(y>this.h(x,z)+.18)return true
    const index=Math.floor(x-this.x)+Math.floor(z-this.z)*this.w
    return !!(this.paving[index>>3]&(1<<(index&7)))
  }
  h(x,z) {
    const u = clamp((x-this.x)*.5,0,this.w*.5-.00001)
    const v = clamp((z-this.z)*.5,0,this.d*.5-.00001)
    const i = Math.floor(u)+Math.floor(v)*this.stride
    const a=u%1,b=v%1,H=this.samples,s=this.stride
    return .01*(a+b<1 ? H[i]*(1-a-b)+H[i+1]*a+H[i+s]*b
      : H[i+1+s]*(a+b-1)+H[i+1]*(1-b)+H[i+s]*(1-a))
  }
}

export class Collision {
  constructor(core,terrain) {
    this.g = core
    this.terrain = terrain
    this.cells = new Map()
    this.ox = this.oz = 0
    this.ready = false
    this.buffer = core.HEAP16.subarray(core._triangle_buffer()/2,core._triangle_buffer()/2+65536*9)
  }
  tri(a,b,c,cam=true) {
    const t = {a,b,c,cam}
    const x0=bin(Math.min(a[0],b[0],c[0])), x1=bin(Math.max(a[0],b[0],c[0]))
    const z0=bin(Math.min(a[2],b[2],c[2])), z1=bin(Math.max(a[2],b[2],c[2]))
    for (let j=z0;j<=z1;j++) for (let i=x0;i<=x1;i++) {
      const k = key(i,j)
      if(!this.cells.has(k)) this.cells.set(k,[])
      this.cells.get(k).push(t)
    }
  }
  floor(a,b,c,cam=true) {
    const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])
    if(ny<0) this.tri(a,c,b,cam)
    else if(ny>0) this.tri(a,b,c,cam)
  }
  wall(x,z,X,Z,b,t,cam=true) {
    // With counterclockwise x/z rings, the right side is the exterior.
    const a=[x,b,z],c=[X,t,Z]
    this.tri(a,[x,t,z],c,cam)
    this.tri(a,c,[X,b,Z],cam)
  }
  prism(ring,base,top,cam=true) {
    for(let i=0;i<ring.length;i++){
      const p=ring[i],q=ring[(i+1)%ring.length]
      this.wall(...p,...q,base,top,cam)
      if(i>0 && i+1<ring.length) this.floor([ring[0][0],top,ring[0][1]],[p[0],top,p[1]],[q[0],top,q[1]],cam)
    }
  }
  box(x,y,z,w,h,d,cam=true) {
    this.prism([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y-h/2,y+h/2,cam)
  }
  trunk(x,y,z,r,h){
    const ring=[]
    for(let i=0;i<6;i++){
      let a=i*Math.PI/3
      ring.push([x+r*Math.cos(a),z+r*Math.sin(a)])
    }
    this.prism(ring,y-.6,y+h,false)
  }
  query(x,z,r) {
    const out = new Set()
    for(let j=bin(z-r);j<=bin(z+r);j++) for(let i=bin(x-r);i<=bin(x+r);i++) {
      const ts=this.cells.get(key(i,j))
      if(ts) for(const t of ts) out.add(t)
    }
    return out
  }
  load(x,z,force=false) {
    if(!force && this.ready && Math.max(Math.abs(x-this.ox),Math.abs(z-this.oz))<30) return
    const ox=Math.round(x/32)*32,oz=Math.round(z/32)*32
    const m=this.terrain
    const B=this.buffer
    let count=0
    const write=(x,y,z)=>{
      B[count++]=Math.round((x-ox)*units)
      B[count++]=Math.round(y*units)
      B[count++]=Math.round((z-oz)*units)
    }
    for(let b=Math.max(oz-48,m.z);b<Math.min(oz+48,m.z+m.d);b+=2)
    for(let a=Math.max(ox-48,m.x);a<Math.min(ox+48,m.x+m.w);a+=2) {
      let h=m.h(a,b),u=m.h(a+2,b),v=m.h(a,b+2),w=m.h(a+2,b+2)
      write(a,h,b);write(a,v,b+2);write(a+2,u,b)
      write(a+2,u,b);write(a,v,b+2);write(a+2,w,b+2)
    }
    for(const t of this.query(ox,oz,46)) {
      for(const p of [t.a,t.b,t.c]) write(...p)
    }
    if(count>B.length) throw Error('Too many nearby triangles')
    this.g._load_window(count/9,(ox-this.ox)*units,(oz-this.oz)*units)
    this.ox=ox
    this.oz=oz
    this.ready=true
    this.count=count/9
  }
  start(x,z,facing,roof=false) {
    this.load(x,z,true)
    const y = roof ? 265 : this.terrain.h(x,z)+.65
    this.g._start((x-this.ox)*units,y*units,(z-this.oz)*units,Math.round(facing/angle))
    return this.tick(0,0,0,0)
  }
  tick(x,z,buttons,yaw,stone=false) {
    const ptr=this.g._step(x*64,z*64,buttons,Math.round(yaw/angle),stone?1:0)
    if(!ptr) return null
    const f=this.g.HEAPF32.slice(ptr/4,ptr/4+91)
    for(let i of [0,9]) {
      f[i]=f[i]/units+this.ox
      f[i+1]/=units
      f[i+2]=f[i+2]/units+this.oz
    }
    f[15]/=units
    this.load(f[9],f[11])
    return f
  }
  // Short, two-sided ray from the player's head towards the camera.
  camera(origin,dir,length) {
    const {x,y,z}=origin
    const u=dir.x,v=dir.y,w=dir.z
    for(const {a,b,c,cam} of this.query(x,z,length)){
      if(!cam)continue
      let e=b[0]-a[0],f=b[1]-a[1],g=b[2]-a[2]
      let h=c[0]-a[0],i=c[1]-a[1],j=c[2]-a[2]
      let p=v*j-w*i,q=w*h-u*j,r=u*i-v*h
      let det=e*p+f*q+g*r
      if(Math.abs(det)<1e-6) continue
      let l=x-a[0],m=y-a[1],n=z-a[2]
      let s=(l*p+m*q+n*r)/det
      if(s<0||s>1)continue
      let A=m*g-n*f,B=n*e-l*g,C=l*f-m*e
      let t=(u*A+v*B+w*C)/det
      if(t<0||s+t>1)continue
      let dist=(h*A+i*B+j*C)/det
      if(dist>.04 && dist<length+.26)length=Math.max(.28,dist-.26)
    }
    for(let i=.3;i<=length;i+=.3)
      if(this.terrain.h(x+u*i,z+w*i)>y+v*i-.22) return Math.max(.25,i-.35)
    return length
  }
}
