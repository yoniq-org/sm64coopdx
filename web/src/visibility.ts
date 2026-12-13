import * as T from 'three'
import {key} from './geo'

type Panel={x:number,z:number,u:number,v:number,w:number,y:number,h:number,rank:number}
type Plane=[number,number,number,number]
type Pyramid=Plane[]

// Camera motion between visibility updates. Turn and zoom affect frustum
// tests only. Occlusion is a property of the eye's position in the world.
export const TOLERANCE=.692
const block=144

// Build the volume hidden behind one opaque facade. The four side planes
// use the least favourable eye position within TOLERANCE, so moving between
// updates can never reveal geometry that was omitted for this frame.
function projection(p:Panel,eye:T.Vector3):Pyramid{
  const {x,z,u,v,w,y,h}=p
  const nx=v,nz=-u
  const eyeToWall=(x-eye.x)*nx+(z-eye.z)*nz
  const a=Math.sign(eyeToWall)*nx,b=Math.sign(eyeToWall)*nz
  const depth=Math.abs(eyeToWall)
  const wall=a*x+b*z
  const edge=(i:number,j:number,k:number,d:number):Plane=>{
    const relative=d-i*eye.x-j*eye.y-k*eye.z+TOLERANCE
    const t=relative/(depth+(relative>0?-TOLERANCE:TOLERANCE))
    return [i-a*t,j,k-b*t,wall*t-d-.137]
  }
  const start=x*u+z*v
  const planes:Pyramid=[
    [a,0,b,-wall-.258],
    edge(u,0,v,start),edge(-u,0,-v,-start-w),edge(0,-1,0,-h)
  ]
  if(y> -100)planes.push(edge(0,1,0,y))
  return planes
}

export class Visibility{
  private grid=new Map<number,Panel[]>()
  private masks:Pyramid[]=[]
  private candidates:Panel[]=[]
  private direction=new T.Vector3()
  constructor(occluders:number[][]){
    for(const row of occluders){
      const x=row[0]*.01,z=row[1]*.01,dx=row[2]*.01-x,dz=row[3]*.01-z
      const w=Math.hypot(dx,dz),u=dx/w,v=dz/w
      const code=key(Math.floor((x+.5*dx)/block),Math.floor((z+.5*dz)/block))
      let g=this.grid.get(code)
      if(!g)this.grid.set(code,g=[])
      g.push({x,z,u,v,w,y:row[4]*.01,h:row[5]*.01,rank:0})
    }
  }
  update(camera:T.PerspectiveCamera){
    const eye=camera.position,front=camera.getWorldDirection(this.direction)
    const a=Math.floor(eye.x/block),b=Math.floor(eye.z/block)
    const list=this.candidates
    list.length=0
    for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){
      const grid=this.grid.get(key(i,j))
      if(!grid)continue
      for(const p of grid){
        const dx=p.x-eye.x,dz=p.z-eye.z
        const along=dx*p.u+dz*p.v
        const dist=Math.abs(dx*p.v-dz*p.u)
        if(dist<1.18||dist>122)continue
        const x=dx+p.u*p.w*.5,z=dz+p.v*p.w*.5
        if(x*front.x+z*front.z< -p.w*.526)continue
        const side=Math.max(0,along,-along-p.w)
        const range=Math.sqrt(dist*dist+side*side)
        if(range>137||p.w/range<.084)continue
        const angle=Math.atan2(along+p.w,dist)-Math.atan2(along,dist)
        if(angle<.082)continue
        const above=Math.max(0,eye.y-p.h)
        p.rank=angle*angle/(range*(1+above*.21))
        list.push(p)
      }
    }
    list.sort((a,b)=>b.rank-a.rank)
    this.masks.length=0
    for(let i=0;i<list.length&&i<18;i++)this.masks.push(projection(list[i],eye))
  }
  hidden(bounds:T.Box3){
    const lo=bounds.min,hi=bounds.max
    next:for(const mask of this.masks){
      for(const side of mask){
        const a=side[0],b=side[1],c=side[2]
        if(a*(a>0?lo.x:hi.x)+b*(b>0?lo.y:hi.y)+c*(c>0?lo.z:hi.z)+side[3]<=0)continue next
      }
      return true
    }
    return false
  }
}
