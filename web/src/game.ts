import {clamp, key, Land, lerp, NX, X0, X1, Z0, Z1} from './geo'

export type Core = {
  HEAP16:Int16Array, HEAPF32:Float32Array,
  _start_sound():void,
  _audio_buffer(music:number,sfx:number):number,
  _chime(kind:number):void,
  _begin_partition(dx:number,dz:number):void,
  _triangle_buffer():number,
  _add_triangles(n:number):void,
  _spawn(x:number,y:number,z:number,yaw:number):number,
  _tick(x:number,y:number,mask:number,yaw:number,terrain:number,launch:number):number,
  _joint_matrices():number,
  _floor_at(x:number,y:number,z:number):number
  _can_land(x:number,y:number,z:number):number
}
export type Control = {x:number,y:number,mask:number,launch:boolean}
export const rest:Control={x:0,y:0,mask:0,launch:false}
export const JUMP=0x8000,ATTACK=0x4000,CROUCH=0x2000
export const RAD=32768/Math.PI
// Centre the elevation range in the original signed 16-bit vertex space.
// The highest spire across the Connector reaches +340.2 m.
// A fixed vertical origin avoids any jump in native fall-height bookkeeping.
const SURVEY_ORIGIN_CM=8000, ABOVE_ROOFS=380, CELL=32
const SURFACE_VERY_SLIPPERY=0x13 // include/surface_terrains.h
export class Collision {
  private parts=new Map<number,number[]>()
  private seen:Uint32Array
  private count=0
  constructor(readonly walls:Int32Array,readonly land:Land) {
    this.seen=new Uint32Array(walls.length/9)
    for(let i=0;i<walls.length;i+=9){
      const x1=walls[i],x2=walls[i+3],x3=walls[i+6],z1=walls[i+2],z2=walls[i+5],z3=walls[i+8]
      const l=Math.floor(Math.min(x1,x2,x3)/(CELL*100)),r=Math.floor(Math.max(x1,x2,x3)/(CELL*100))
      const t=Math.floor(Math.min(z1,z2,z3)/(CELL*100)),b=Math.floor(Math.max(z1,z2,z3)/(CELL*100))
      for(let j=t;j<=b;j++)for(let k=l;k<=r;k++){
        const h=key(k,j)
        let list=this.parts.get(h)
        if(!list)this.parts.set(h,list=[])
        list.push(i)
      }
    }
  }
  near(l:number,t:number,r:number,b:number,visit:(i:number)=>void){
    const stamp=++this.count
    for(let z=Math.floor(t/CELL);z<=Math.floor(b/CELL);z++)for(let x=Math.floor(l/CELL);x<=Math.floor(r/CELL);x++){
      const arr=this.parts.get(key(x,z))
      if(arr)for(let i=0;i<arr.length;i++){
        const k:number=arr[i],id:number=k/9
        if(this.seen[id]===stamp)continue
        this.seen[id]=stamp
        visit(k)
      }
    }
  }
  // Test the boom against the two-sided collision surfaces. Project its
  // clearance along the face normal, so even a grazing camera stays in
  // front of window frames, ledges and the near plane.
  sweep(x:number,y:number,z:number,dx:number,dy:number,dz:number,radius=.433){
    let fraction=1
    const v=this.walls
    this.near(Math.min(x,x+dx)-radius,Math.min(z,z+dz)-radius,Math.max(x,x+dx)+radius,Math.max(z,z+dz)+radius,i=>{
      const ax=v[i]*.01,ay=v[i+1]*.01,az=v[i+2]*.01
      const ex=v[i+3]*.01-ax,ey=v[i+4]*.01-ay,ez=v[i+5]*.01-az
      const fx=v[i+6]*.01-ax,fy=v[i+7]*.01-ay,fz=v[i+8]*.01-az
      const hx=dy*fz-dz*fy,hy=dz*fx-dx*fz,hz=dx*fy-dy*fx
      const det=ex*hx+ey*hy+ez*hz
      if(Math.abs(det)<1e-8)return
      const nx=ey*fz-ez*fy,ny=ez*fx-ex*fz,nz=ex*fy-ey*fx
      const sx=x-ax,sy=y-ay,sz=z-az
      const gap=nx*sx+ny*sy+nz*sz
      const hit=gap/det
      if(hit<.001)return
      const nn=nx*nx+ny*ny+nz*nz
      const shift=Math.sign(det)*Math.min(radius/Math.sqrt(nn),Math.abs(gap)*.85/nn)
      const edge=(gap-shift*nn)/det
      if(edge>=fraction)return
      for(let k=0;k<2;k++){
        const d=k?0:shift
        if(k&&hit>=fraction)break
        const a=sx-d*nx,b=sy-d*ny,c=sz-d*nz
        const u=(a*hx+b*hy+c*hz)/det
        if(u<0||u>1)continue
        const qx=b*ez-c*ey,qy=c*ex-a*ez,qz=a*ey-b*ex
        const bary=(dx*qx+dy*qy+dz*qz)/det
        if(bary<0||u+bary>1)continue
        fraction=edge
        break
      }
    })
    for(let i=1;i<=20;i++){
      const s=i*.05
      if(s>fraction)break
      if(y+s*dy<this.land.at(x+s*dx,z+s*dz)+.28){
        fraction=(i-1)*.05
        break
      }
    }
    return fraction
  }
}

export type Warp = {x:number,z:number,heading:number,y?:number,roof?:boolean,pin?:boolean,pitch?:number}
export class Player {
  x=0;y=0;z=0
  prevX=0;prevY=0;prevZ=0
  ox=0;oz=0
  partitions=0;surfaces=0
  state=new Float32Array(22)
  private old=new Float32Array(352)
  private current=new Float32Array(352)
  pose=new Float32Array(352)
  readonly collision:Collision
  lastWarp:Warp={x:0,z:0,heading:0}
  private slides:Set<number>
  constructor(readonly c:Core,readonly land:Land,walls:Int32Array,slides:number[]=[]){
    this.slides=new Set(slides)
    c._start_sound()
    this.collision=new Collision(walls,land)
  }
  private reload(x:number,z:number) {
    const c=this.c,ox=Math.round(x/40)*40,oz=Math.round(z/40)*40
    c._begin_partition((ox-this.ox)*100,(oz-this.oz)*100)
    this.ox=ox;this.oz=oz;this.partitions++
    const start=c._triangle_buffer()>>1,ram=c.HEAP16
    let n=0
    this.surfaces=0
    const flush=()=>{
      if(n>0){ c._add_triangles(n);this.surfaces+=n;n=0 }
    }
    const send=(xa:number,ya:number,za:number,xb:number,yb:number,zb:number,xc:number,yc:number,zc:number,surface=0)=>{
      const s=start+n*10
      ram[s]=xa;ram[s+1]=ya-SURVEY_ORIGIN_CM;ram[s+2]=za
      ram[s+3]=xb;ram[s+4]=yb-SURVEY_ORIGIN_CM;ram[s+5]=zb
      ram[s+6]=xc;ram[s+7]=yc-SURVEY_ORIGIN_CM;ram[s+8]=zc;ram[s+9]=surface
      if(++n===8192)flush()
    }
    const h=this.land.data
    for(let dz=-65;dz<65;dz+=5)for(let dx=-65;dx<65;dx+=5){
      const px=ox+dx,pz=oz+dz
      if(px<X0||pz<Z0||px>=X1||pz>=Z1)continue
      const i=(px-X0)/5+(pz-Z0)/5*NX,a=h[i],b=h[i+1],d=h[i+NX+1],e=h[i+NX]
      const u=dx*100,v=dz*100
      send(u,a,v,u,e,v+500,u+500,b,v)
      send(u+500,d,v+500,u+500,b,v,u,e,v+500)
    }
    const v=this.collision.walls
    this.collision.near(ox-54,oz-54,ox+54,oz+54,i=>{
      send(v[i]-ox*100,v[i+1],v[i+2]-oz*100,v[i+3]-ox*100,v[i+4],v[i+5]-oz*100,
           v[i+6]-ox*100,v[i+7],v[i+8]-oz*100,this.slides.has(i/9)?SURFACE_VERY_SLIPPERY:0)
    })
    flush()
  }
  floor(x:number,z:number,y=ABOVE_ROOFS){
    return (this.c._floor_at((x-this.ox)*100,y*100-SURVEY_ORIGIN_CM,(z-this.oz)*100)+SURVEY_ORIGIN_CM)*.01
  }
  private landing(x:number,z:number){
    const above=ABOVE_ROOFS*100-SURVEY_ORIGIN_CM
    const safe=(a:number,b:number)=>this.c._can_land(Math.round((a-this.ox)*100),above,Math.round((b-this.oz)*100))
    if(safe(x,z))return {x,z}
    // Keep the requested horizontal position whenever it is stable.
    // For spires and pitched roofs sample outward in half-metre rings.
    // Even the outer ring lies within the loaded 54 m collision region.
    const original=this.floor(x,z)
    let cost=Infinity,best={x,z}
    for(let ring=1;ring<=44&&ring*.5<cost;ring++){
      const n=Math.min(8*ring,96)
      for(let i=0;i<n;i++){
        const angle=2*Math.PI*(i+(ring%2===1?0:.5))/n
        const a=x+ring*.5*Math.cos(angle),b=z+ring*.5*Math.sin(angle)
        if(a<X0+4||a>X1-4||b<Z0+4||b>Z1-4||!safe(a,b))continue
        // Prefer a nearby roof over stepping down an entire tower.
        const score=ring*.5+Math.min(9,Math.abs(this.floor(a,b)-original)*.33)
        if(score<cost){best={x:a,z:b};cost=score}
      }
    }
    return best
  }
  spawn(where:Warp){
    let x=clamp(where.x,X0+4,X1-4),z=clamp(where.z,Z0+4,Z1-4)
    this.reload(x,z)
    if(where.pin){
      const spot=this.landing(x,z)
      x=spot.x;z=spot.z
    }
    const y=where.y??(where.roof||where.pin?ABOVE_ROOFS:this.land.at(x,z)+.75)
    const ok=this.c._spawn(Math.round((x-this.ox)*100),Math.round(y*100)-SURVEY_ORIGIN_CM,Math.round((z-this.oz)*100),
      Math.round((Math.PI-where.heading)*RAD))
    if(!ok)throw Error('No playable surface at '+x+', '+z)
    this.lastWarp={...where,x,z}
    this.read(rest,where.heading,0)
    this.prevX=this.x;this.prevY=this.y;this.prevZ=this.z
    this.old.set(this.current)
    this.pose.set(this.current)
  }
  get flying(){return this.state[11]===1}
  get facing(){return Math.PI-this.state[6]/RAD}
  get airborne(){return !!this.state[18]}
  get ground(){return this.state[7]*.01}
  get speed(){return this.state[8]*.3}
  private read(input:Control,heading:number,terrain:number){
    const c=this.c
    const t=c._tick(input.x,input.y,input.mask,Math.round(-heading*RAD),terrain,+input.launch)>>2
    this.state.set(c.HEAPF32.subarray(t,t+22))
    this.state[1]+=SURVEY_ORIGIN_CM
    this.state[7]+=SURVEY_ORIGIN_CM
    this.prevX=this.x;this.prevY=this.y;this.prevZ=this.z
    this.x=this.ox+this.state[0]*.01;this.y=this.state[1]*.01;this.z=this.oz+this.state[2]*.01
    const mat=c._joint_matrices()>>2
    this.old.set(this.current)
    this.current.set(c.HEAPF32.subarray(mat,mat+352))
  }
  tick(input:Control,heading:number,terrain=0) {
    if(Math.abs(this.x-this.ox)>34||Math.abs(this.z-this.oz)>34)this.reload(this.x,this.z)
    this.read(input,heading,terrain)
    if(!Number.isFinite(this.x+this.z+this.y)||this.y< -150||this.x<X0+.6||this.x>X1-.6||this.z<Z0+.6||this.z>Z1-.6){
      this.spawn(this.lastWarp)
      return false
    }
    return true
  }
  interpolate(t:number){
    for(let i=0;i<this.current.length;i++)this.pose[i]=lerp(this.old[i],this.current[i],t)
    return {x:lerp(this.prevX,this.x,t),y:lerp(this.prevY,this.y,t),z:lerp(this.prevZ,this.z,t)}
  }
}
