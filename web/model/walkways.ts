import {Data, Point, Road, Skin, toM, V} from '../src/geo'
import {stair} from './academic'
import {GOLD, IVORY, Mesh, mix, NAVY, WHITE, xyz} from './mesh'
import {railRun} from './roads'

const stone=0xddd7ca, concrete=0xb5b5af, steel=0x54616c, light=0xebebdd

// Merge the side edges at bends so a switchback always has a continuous
// floor. The same corners serve the railings, shadows and native surfaces.
type Junction={other:Point,level:number}
function ramps(m:Mesh,paths:Road[]){
  const nodes=new Map<string,Junction[]>()
  function link(p:Point,q:Point,level:number){
    let row=nodes.get(p.join())
    if(!row)nodes.set(p.join(),row=[])
    row.push({other:q,level})
  }
  for(const r of paths)for(let i=1;i<r.xy.length;i++){
    link(r.xy[i-1],r.xy[i],r.deck![i-1])
    link(r.xy[i],r.xy[i-1],r.deck![i])
  }
  function edge(p:Point,q:Point,h:number,side:number):V{
    const [x,z]=toM(p)
    const normal=(a:Point,b:Point):Point=>{
      const dx=b[0]-a[0],dz=b[1]-a[1]
      const d=Math.hypot(dx,dz)||1
      return [dz/d,-dx/d]
    }
    const [u,v]=normal(p,q),row=nodes.get(p.join())!
    const join=row.length===2?row.find(n=>n.other.join()!==q.join()&&n.level===h):undefined
    const [a,b]=join?normal(join.other,p):[u,v]
    const f=side/Math.max(.45,1+u*a+v*b)
    return [x+f*(a+u),h*.01,z+f*(b+v)]
  }
  for(const r of paths){
    const enclosed=r.span==='enclosed',covered=enclosed||r.span==='covered'
    for(let i=1;i<r.xy.length;i++){
      if(r.span==='ledge'&&i===r.xy.length-1)continue  // on top of Fifth Street
      const p=r.xy[i-1],q=r.xy[i],h=r.deck![i-1],k=r.deck![i]
      const half=r.w*.05,thick=r.span==='burge'?.56:.257
      const left=edge(p,q,h,-half),right=edge(p,q,h,half)
      const backL=edge(q,p,k,half),backR=edge(q,p,k,-half)
      const y=(p:V,dy:number):V=>[p[0],p[1]+dy,p[2]]
      const point=(t:number,side:number)=>mix(mix(left,backL,t),mix(right,backR,t),side)
      const on=(t:number,side:number,height=0)=>y(point(t,side),height)
      const length=Math.hypot(p[0]-q[0],p[1]-q[1])*.1
      const gap=(t:number)=>{
        const a=point(t,.5)
        return a[1]-m.land.at(a[0],a[2])
      }
      const [cx,,cz]=point(.5,.5)
      m.at(cx,cz)
      m.face(backL,backR,right,left,stone,Skin.Concrete,2,length/2.528,true)
      m.face(y(left,-thick),y(right,-thick),y(backR,-thick),y(backL,-thick),concrete,Skin.Solid,1,1,true)
      for(const s of [0,1]){
        const a=point(0,s),b=point(1,s)
        const first=s?a:b,last=s?b:a
        m.face(y(last,-thick),y(first,-thick),first,last,concrete,Skin.Metal,length/2,1,true)
        // Leave entrances at plaza level and at junctions with side stairs.
        if(r.span==='floor'||r.id==='w516716651'&&i===4)continue
        if(r.span==='ledge'){
          // Tie the west sidewalk of Williams to the carriageway. At the
          // outer edge it sits on a retaining wall over the freeway cut.
          const n=Math.ceil(length/4)
          for(let j=0;j<n;j++){
            const l=point(j/n,s),r=point((j+1)/n,s)
            const bank=(p:V):V=>{
              const x=p[0]+(s?2.26:0)
              return [x,m.land.at(x,p[2])+(s?.027:-.495),p[2]]
            }
            const A=bank(l),B=bank(r)
            if(s)m.face(l,r,B,A,concrete,Skin.Concrete,1,1,true)
            else{
              m.face(B,A,l,r,0xb2ada4,Skin.Concrete,1,1,true)
              m.hit(A,B,r,l)
            }
          }
          if(!s&&i>=2)railRun(m,a,b,1.129,steel,true)
          continue
        }
        if(enclosed){
          m.face(y(a,.17),y(b,.17),y(b,3.15),y(a,3.15),WHITE,Skin.Curtain,Math.ceil(length/4),1,true)
          m.hit(y(b,.17),y(a,.17),y(a,3.15),y(b,3.15))
        }else if(r.span==='approach'){
          if(gap(0)<.5&&gap(1)<.5)continue
          const start=gap(0)<.55?Math.min(.48,3/length):0
          const end=gap(1)<.55?1-Math.min(.48,3/length):1
          railRun(m,point(start,s),point(end,s),1.072,steel,true)
        }else{
          const trim=r.id==='w241193241'?.136:0
          const turn=r.id==='w43613899'&&i===1||r.id==='w1026024027'&&i===2
          const start=r.id==='w43613899'?.095:r.id==='w1258398255'?.51:trim
          const end=turn?.895
            :r.id==='w516716651'&&i===3?.74
            :r.id==='w1268388996'?.84
            :r.id==='w578929136'?.886:1
          railRun(m,point(start,s),point(end,s),1.127,r.span==='burge'?NAVY:steel,true)
        }
        if(covered){
          const n=Math.ceil(length/3.57)
          m.beam(y(a,3.155),y(b,3.155),.18,IVORY,4)
          for(let j=0;j<=n;j++){
            const c=point(j/n,s)
            m.beam(c,y(c,3.15),.137,light,4)
          }
        }
      }
      const angle=Math.atan2(p[0]-q[0],p[1]-q[1])
      if(covered){
        m.face(y(backL,3.34),y(backR,3.34),y(right,3.34),y(left,3.34),light,Skin.Metal,1,length/4,true)
        m.face(y(left,3.13),y(right,3.13),y(backR,3.13),y(backL,3.13),concrete,Skin.Metal,2,length/3,true)
        for(let j=0;j<length-1.5;j+=4){
          const a=point((j+.71)/length,.5)
          m.box(a[0],a[1]+3.05,a[2],1.16,.091,.272,0xfff0b9,angle,false,Skin.Light)
        }
      }
      // Keep the underpasses clear of supports. Narrow posts sit adjacent
      // to the walkways and at the banks of the street crossing.
      let supports=length>18&&gap(.51)>1.9?[.51]:[]
      if(r.span==='burge')supports=[.032,.84]
      if(r.id==='w241193241')supports=[.47,.86]
      if(r.id==='w43338286'||r.id==='w1258398255')supports=[.21,.73]
      if(r.id==='w1268388996'||r.span==='floor'||r.span==='ledge')supports=[]
      for(const t of supports){
        if(gap(t)<1.28)continue
        for(const s of [.12,.88]){
          const [x,h,z]=point(t,s)
          const base=m.land.at(x,z)-.26
          m.box(x,base,z,.427,h-base-thick,.53,concrete,angle,true)
          m.box(x,h-.71,z,.58,.41,.87,steel,angle)
        }
      }
      if(r.span==='burge'){
        for(const s of [0,1]){
          const a=point(.378,s)
          m.sign(a[0]+(s?.036:-.036),a[1]-.511,a[2],9.94,.473,Math.PI*.5*(s?1:-1)+.01,'GEORGIA TECH')
          m.beam(on(0,s,-.461),on(1,s,-.461),.097,steel,5)
        }
      }
    }
  }
}

function burge(m:Mesh){
  // The footbridge arrives on the middle storey. An open cut through
  // the garage lets the pedestrian path continue west on the lower level.
  m.at(316,391)
  m.box(316.1,12.708,385.37,4.82,.364,9.31,stone,0,true)
  stair(m,316.1,390,0,3.94,13,13.07,8.91,27,true)
  for(const side of [-1,1]){
    const x=316.1+side*2.354
    railRun(m,[x,13.07,380.79],[x,13.07,389.89],1.08,steel,true)
    for(let j=0;j<6;j++){
      const z=382.3+j*8.8,h=m.land.at(x,z)-.27
      m.box(316.1+side*3.78,h,z,.703,17.2-h,.74,concrete,0,true)
      m.box(316.1+side*3.78,13.9,z,.731,.45,.781,GOLD)
    }
  }
  for(let j=0;j<7;j++){
    const z=383+j*7.25
    m.box(316.1,16.69,z,8.246,.53,.68,concrete)
    m.box(316.1,16.58,z,2.74,.111,.47,0xfff7df,0,false,Skin.Light)
  }
  m.box(316.1,17.427,380.578,10.78,1.256,.591,steel)
  m.sign(316.1,17.49,380.271,10.6,1.14,Math.PI,'BURGE PARKING DECK')
  m.sign(316.1,16.04,382.59,5.72,.79,Math.PI,'SOUTH CAMPUS')
  m.at(314,405,true)
  for(let i=0;i<=16;i++){
    for(let s of [-1,1]){
      const x=313.65+12.57*s,z=383.49+2.92*i
      m.box(x,21.203,z,5.14,.039,.12,IVORY)
      if(i%4===0)m.box(x,21.214,z+.99,.17,.033,1.51,IVORY)
    }
  }
}

function landings(m:Mesh){
  // Stairs at the northeast landing of Fifth Street Park.
  stair(m,643.24,-277.37,-2.988,3.661,8.17,8.818,7.949,7)
  m.at(-676,-504)
  m.box(-675.594,9.2,-503.355,2.98,.279,2.91,stone,0,true)
  m.panel(-677.087,9.48,-503.43,2.78,2.88,Math.PI*.5,WHITE,Skin.DarkDoor)
  m.at(-329,-307)
  m.box(-329.006,9.123,-307.211,4.257,.304,3.061,stone,2.3,true)
  stair(m,-327.87,-308.222,2.3,3.541,5.473,9.426,6.103,20)
  m.box(-324.1,5.838,-311.6,4.133,.29,3.161,stone,.7,true)
  stair(m,-323.24,-312.96,2.568,3.651,8.171,6.132,2.232,24)
  stair(m,32.4,-205.76,-.046,2.986,13.72,3.85,-1.034,30,true)
  m.at(695,-358)
  m.box(695.39,12.452,-357.755,3.812,.318,3.415,stone,0,true)
  stair(m,697.09,-357.76,1.552,3.144,20.92,12.77,6.24,41)
  m.at(110.3,-466.6)
  m.box(110.301,3.485,-466.6,3.2,.217,22.49,stone,-.072, true)
  m.at(33,-237)
  for(const [x,z,angle,w,d] of [[35.46,-236.02,1.498,3.21,1.8],[34.93,-213.24,1.55,2.816,1.81]]){
    const f=m.frame(x,z,angle)
    f.box(0,3.565,0,w,.285,d+1.32,stone,true)
    f.panel(0,3.85,d*.5+.59,2.42,2.77,WHITE,Skin.PaleDoor)
  }
}

export function walkways(m:Mesh,world:Data){
  ramps(m,world.roads.filter(r=>r.span))
  burge(m)
  landings(m)
}
