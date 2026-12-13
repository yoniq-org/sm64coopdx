import {bounds, Building, clamp, Data, DEG, distanceTo, inside, key, Point, random, Road, Skin, TAU, toM, X0, X1, Z0, Z1} from '../src/geo'
import {stops, trails} from '../src/places'
import {furniture} from './furniture'
import {GOLD, IVORY, Mesh, NAVY, rectangle, ring, WHITE, xyz} from './mesh'
import {reck, vehicles} from './vehicles'

type Segment={a:Point,b:Point,way:Road,wide:boolean}
class Grid<T>{
  private cells=new Map<number,T[]>()
  put(value:T,l:number,t:number,r:number,b:number,margin=0){
    for(let i=Math.floor((l-margin)/32);i<=Math.floor((r+margin)/32);i++)
      for(let j=Math.floor((t-margin)/32);j<=Math.floor((b+margin)/32);j++){
        const code=key(i,j)
        let set=this.cells.get(code)
        if(!set)this.cells.set(code,set=[])
        set.push(value)
      }
  }
  at(x:number,z:number){return this.cells.get(key(Math.floor(x/32),Math.floor(z/32)))??[]}
}
const vehicleWay=new Set(['residential','tertiary','primary','secondary','unclassified','living_street'])
const half=Math.PI/2

// Each street object uses its nearest segment for orientation. The extra lamps,
// flowerbeds and bicycles take account of the space occupied by paths and trees.
class Site{
  ways=new Grid<Segment>()
  buildings=new Grid<Building>()
  busy=new Grid<[number,number,number]>()
  rng=random(1925)
  constructor(readonly m:Mesh,readonly world:Data){
    for(const b of world.buildings){
      const {l,t,r,b:bottom}=bounds(b.xy)
      this.buildings.put(b,l*.1,t*.1,r*.1,bottom*.1,1)
    }
    for(const way of world.roads){
      if(way.tn)continue
      const wide=vehicleWay.has(way.k)
      for(let i=1;i<way.xy.length;i++){
        const a=toM(way.xy[i-1]),b=toM(way.xy[i])
        if(Math.hypot(a[0]-b[0],a[1]-b[1])<.04)continue
        this.ways.put({a,b,way,wide},Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),14)
      }
    }
    for(const [x,z,_,r] of world.canopy)this.mark(x*.1,z*.1,clamp(r*.023,.65,1.16))
    for(const p of stops)this.mark(p.x,p.z,2.28)
    for(const line of trails)for(const [x,z] of line)this.mark(x,z,.96)
  }
  mark(x:number,z:number,r:number){this.busy.put([x,z,r],x,z,x,z,r+5)}
  free(x:number,z:number,r=.32,walks=true){
    if(this.busy.at(x,z).some(([a,b,d])=>(x-a)**2+(z-b)**2<(d+r)**2))return false
    if(this.buildings.at(x,z).some(b=>inside(x*10,z*10,b.xy)&&!b.holes?.some(h=>inside(x*10,z*10,h))))return false
    if(walks&&this.ways.at(x,z).some(s=>distanceTo(x,z,s.a,s.b)<s.way.w*.05+r))return false
    return true
  }
  nearest(x:number,z:number,traffic=false){
    let dist=26,yaw=0,dx=0,dz=1,off=1,side=1,k=''
    for(const {a,b,way,wide} of this.ways.at(x,z)){
      if((traffic&&!wide)||way.k==='rail')continue
      const d=distanceTo(x,z,a,b)
      if(d<dist){
        const u=b[0]-a[0],v=b[1]-a[1],length=Math.hypot(u,v)
        dist=d;k=way.k
        side=u*(z-a[1])>v*(x-a[0])?-1:1
        dx=-v*side/length;dz=u*side/length
        off=way.w*.05+(wide?.7:.43)
        yaw=Math.atan2(dx,dz)
      }
    }
    return {dist,yaw,dx,dz,off,k}
  }
  add(k:string,x:number,z:number,yaw=0,size=1){
    const {m}=this,y=m.land.at(x,z)
    m.scene.put(k,x,y,z,yaw,size)
    for(const [n,w,h,d] of solids){
      if(n===k){
        m.obstacle(x,y-.165,z,w*size,h*size+.165,d*size,yaw)
        this.mark(x,z,Math.max(w,d)*size*.45)
        break
      }
    }
    return y
  }
}
const solids:[string,number,number,number][]=[
  ['bench',2.022,.593,.62],['bin',.582,.962,.591],
  ['planter',1.129,.875,1.129],['bikes',1.821,.788,.698],['bikeshare',.47,2.082,.337],
  ['table',1.341,.862,1.341],['parasol',1.362,.866,1.362],['ac',.93,.753,.92],
  ['callbox',.33,2.42,.29],['postbox',.66,1.145,.47],['vending',1.108,1.887,.81],
  ['lamp',.172,4.628,.172],['banner',.171,5.792,.171],['hydrant',.321,.771,.32],
  ['bollard',.183,.909,.183],['water',.439,1.012,.411],['fountain',1.084,.448,1.084]
]

function smokestack(m:Mesh,x:number,z:number){
  const y=m.land.at(x,z)
  const h=x>0?54.8:31.9
  m.at(x,z)
  m.frustum(x,y-1,z,3.323,1.594,h+1,18,0xa85c42,true,3.323,0,Skin.Brick)
  // A recessed flue, brick crown and iron compression rings.
  m.pole(x,y+h-.67,z,1.75,.694,0xb97255,18,true)
  m.pole(x,y+h,z,1.832,.248,0x734736,18,true)
  m.pole(x,y+h+.246,z,1.484,.01,0x311e20,18)
  m.at(x,z,true)
  for(let i=0;i<12;i++){
    const dy=h*(1-(i+1)**1.31/28.5),r=1.631+1.729*(h-dy)/(h+1)
    m.pole(x,y+dy,z,r,.103,0x483e37,18)
  }
}
function bikeStand(s:Site,x:number,z:number,yaw:number){
  s.add('bikes',x,z,yaw)
  const f=s.m.frame(x,z,yaw)
  for(const side of [-1,1]){
    if(side===-1&&s.rng()<.47)continue
    const [a,b]=f.p(side*.632,(s.rng()-.5)*.36)
    s.add(s.rng()<.42?'yellow':'bicycle',a,b,yaw+s.rng()*.12)
  }
}
function markedFixtures(s:Site){
  const {world,m}=s
  for(const p of world.props){
    let x=p.x*.1,z=p.z*.1
    // The supplemental OSM extract extends slightly beyond the terrain.
    if(x<X0||x>X1||z<Z0||z>Z1)continue
    const k=p.k
    if(k==='chimney'){smokestack(m,x,z);continue}
    // These three benches are modelled individually with Unity Plaza.
    if(k==='bench'&&[-3973,-3942,-4040].includes(p.x)&&z<-500&&z>-516)continue
    if(k==='fountain'&&Math.hypot(x+78.9,z-39.3)<14)continue
    const edge=s.nearest(x,z,k==='signal'||k==='bus')
    let yaw=edge.yaw
    if(k==='gate')yaw+=half
    if(k==='signal'){
      if(p.x===7900&&p.z===-2413)continue // Full mast arms at Fifth and Spring.
      // Mapped signal nodes are often on the lane centerline.
      const f=Math.max(0,edge.off-edge.dist)
      x-=edge.dx*f+edge.dz*2.46;z-=edge.dz*f-edge.dx*2.46
      yaw+=half
    }
    // OSM nodes can mark a bollard or rack on the path centreline.
    // Find the nearest clear edge, retaining the fixture and its collider.
    if(k==='bikes'||k==='bollard'){
      const r=k==='bikes'?1.655:.906
      const paths=s.ways.at(x,z).filter(w=>!w.way.deck&&['footway','pedestrian','path','steps','cycleway'].includes(w.way.k))
      const clear=(u:number,v:number)=>paths.every(w=>distanceTo(u,v,w.a,w.b)>r)
      if(!clear(x,z)){
        let best=Infinity,px=x,pz=z
        for(let j=0;j<16;j++){
          const angle=edge.yaw+j*TAU/16
          for(let d=r*.8;d<Math.min(best,4.16);d+=.46){
            const u=x+d*Math.sin(angle),v=z+d*Math.cos(angle)
            if(!clear(u,v)||!s.free(u,v,.23,false))continue
            px=u;pz=v;best=d
          }
        }
        x=px;z=pz
      }
    }
    if(k==='bikes')bikeStand(s,x,z,yaw)
    else s.add(k,x,z,yaw)
  }
  for(const p of world.stops){
    const heading=p.d*DEG
    const x=p.x*.1,z=p.z*.1,r=s.nearest(x,z,true)
    const u=Math.cos(heading),v=Math.sin(heading)
    s.add('stop',x+u*r.off-1.24*v,z+v*r.off+1.24*u,-heading)
  }
  const shelters=new Set([1568,-4950,-3096,4920,5023,-6278,-1760,7026,-1656,4863,-4817,-1549,5096])
  for(const p of world.busstops){
    const x=p.x*.1,z=p.z*.1
    const edge=s.nearest(x,z,true)
    s.add('bus',x,z,edge.yaw)
    if(shelters.has(p.x)){
      const f=m.frame(x,z,edge.yaw)
      const [a,b]=f.p(2.686,-1.531)
      if(s.free(a,b,1.33,false)&&!s.ways.at(a,b).some(w=>!w.wide&&distanceTo(a,b,w.a,w.b)<1.961)){
        const y=m.land.at(a,b)
        m.scene.put('shelter',a,y,b,edge.yaw)
        // The roof is a separate platform so Mario can step inside.
        const g=m.frame(a,b,edge.yaw)
        m.obstacle(a,y+2.371,b,4.24,.264,1.932,edge.yaw)
        const [u,v]=g.p(0,-.196)
        m.obstacle(u,y-.15,v,3.331,.734,.541,edge.yaw)
        for(const side of [-1,1]){
          const [xx,zz]=g.p(side*1.942,0)
          m.obstacle(xx,y-.12,zz,.116,2.576,1.382,edge.yaw)
        }
        s.mark(a,b,2.26)
      }
    }
  }
  // Stationary Stingers, facing along the curb in the direction of travel.
  for(const [x,z,yaw] of [[-488.45,-44,176.5],[491.696,57.13,180],[488.1,-222.32,-3.1],[-327.42,-419.94,-84.5],[-635.86,-518.3,-1.2]]){
    const y=m.land.at(x,z)
    m.scene.put('stinger',x,y,z,yaw*DEG)
    m.obstacle(x,y-.16,z,2.53,3.281,11.758,yaw*DEG)
    const f=m.frame(x,z,yaw*DEG),[a,b]=f.p(0,-.61)
    m.obstacle(a,y+3.118,b,2.093,.486,8.58,yaw*DEG)
  }
}
function lighting(s:Site){
  const {world,rng}=s
  for(const way of world.roads){
    if(way.deck||way.tn||!way.xy.length)continue
    const walk=['footway','pedestrian','path'].includes(way.k)
    if(!walk&&!vehicleWay.has(way.k))continue
    const {x,z}=bounds(way.xy)
    if(Math.abs(x-200)>11100||Math.abs(z+1600)>8800)continue
    if(walk&&(way.fw==='crossing'||way.fw==='sidewalk'||way.w<19))continue
    const spacing=walk?28.6:32
    let remaining=(.33+rng()*.56)*spacing
    let side=rng()>.5?1:-1
    for(let i=1;i<way.xy.length;i++){
      const [ax,az]=toM(way.xy[i-1]),[bx,bz]=toM(way.xy[i])
      const d=Math.hypot(bx-ax,bz-az)
      if(!d)continue
      const u=(bx-ax)/d,v=(bz-az)/d
      while(remaining<d){
        const t=remaining
        remaining+=spacing
        side*=-1
        const off=(way.w*.05+(walk?.775:1.1))*side
        const px=ax+u*t+off*v,pz=az+v*t-off*u
        if(!world.campus.some(a=>inside(px*10,pz*10,a)))continue
        if(way.id==='w43921008'||(px< -522&&px> -537&&pz> -99&&pz< -77))continue
        if(Math.abs(px-242)<19&&pz>256&&pz<314||Math.abs(px)<48&&Math.abs(pz)<65)continue
        if(Math.hypot(px+78.9,pz-39.3)<17||!s.free(px,pz,.5))continue
        if(walk&&rng()<.19){
          s.add('bench',px,pz,Math.atan2(-side*v,side*u))
        }else{
          const banner=!walk&&rng()<.48
          s.add(banner?'banner':'lamp',px,pz,Math.atan2(-u*side,-v*side))
          s.mark(px,pz,6.2)
        }
      }
      remaining-=d
    }
  }
}
function landscaping(s:Site){
  const {m,world,rng}=s
  for(const [kind,shape] of world.gardens){
    const {l,t,r,b}=bounds(shape),seating=kind==='outdoor_seating'
    const spacing=seating?38:10
    for(let x=l+spacing*.42;x<r;x+=spacing)for(let z=t+spacing*.42;z<b;z+=spacing){
      if(!inside(x,z,shape)||!s.free(x*.1,z*.1,.26,false))continue
      if(seating)s.add(rng()<.38?'parasol':'table',x*.1,z*.1,0,.96)
      else s.add('shrub',x*.1,z*.1,TAU*rng(),.82+rng()*.65)
    }
  }
  for(const a of world.areas){
    if(a.k!=='grass'||a.id==='w178721865')continue
    const {l,t,r,b}=bounds(a.xy)
    if(l< -10800||t< -10200||r>13500||b>6900)continue
    const border=a.tg==='shrubbery'||a.tg==='flowerbed'||a.tg==='garden'
    const count=Math.min(370,Math.ceil((r-l)*(b-t)/(border?94:1038)))
    for(let k=0;k<count;k++){
      const x=l+rng()*(r-l),z=t+rng()*(b-t)
      if(!inside(x,z,a.xy)||!s.free(x*.1,z*.1,.16))continue
      if(x>2190&&x<2660&&z>2560&&z<3030)continue
      s.add(border?(rng()<.56?'bloom':'shrub'):'tuft',x*.1,z*.1,TAU*rng(),.55+rng()*.68)
    }
  }
  // Ground planting in high-traffic squares, beyond the actual stone walks.
  for(const [u,v,h,r] of world.canopy){
    const x=u*.1,z=v*.1,y=m.land.at(x,z)
    const width=clamp(.0158*r,.22,1.042)
    m.obstacle(x,y-.169,z,width,h*.042,width,Math.PI*.25,false)
    if(Math.abs(x)>880||Math.abs(z+115)>796||rng()>.41)continue
    for(let i=0;i<4;i++){
      const a=TAU*rng(),rad=(rng()+.6)*width
      const px=x+Math.cos(a)*rad,pz=z+Math.sin(a)*rad
      if(s.ways.at(px,pz).some(w=>distanceTo(px,pz,w.a,w.b)<w.way.w*.05))continue
      m.scene.put('tuft',px,m.land.at(px,pz),pz,a,.65+rng()*.73)
    }
  }
}
function promenades(s:Site){
  const {m,rng}=s
  for(const side of [-1,1]){
    const x=242.37+side*5.265
    s.add('banner',x,276.51,side===1?Math.PI-.016:-.016,1.051)
    s.add('lamp',242.772+side*4.727,264.134,0,.87)
    s.add('bench',242.58+side*7.021,273.88,-side*.38)
    s.add('bin',242.58+side*8.581,274.036,0)
    s.add('bench',242.307+side*4.481,283.27,-side*1.19)
    // Hedges and beds shape the walk to the historic front steps.
    for(let i=0;i<11;i++){
      const a=242.69+side*(3.17+i*1.267),b=263.531-i*.067
      s.add('shrub',a,b,TAU*rng(),1.251+rng()*.715)
      for(let j=0;j<3;j++)s.add('bloom',a+(j-1)*.48,b+1.11+rng()*.26,TAU*rng(),.883+rng()*.417)
    }
    for(let i=0;i<61;i++){
      const a=242.163+side*(2.24+12.21*rng()),b=267+30*rng()
      if(Math.abs(b-278)<2.28||Math.abs(b-269)<1.66||a>239&&a<245)continue
      s.add('tuft',a,b,TAU*rng(),rng()*.43+.47)
    }
    for(let i=0;i<10;i++){
      const z=-57.7+i*12.2,x=45.37*side-z*.012
      if(i%2===0)s.add('banner',x,z,side===1?Math.PI:0,.941)
      else{
        s.add('bench',x,z,-side*half)
        s.add('bin',x,z+1.66,-side*half)
      }
      for(const t of [-3,3])s.add('shrub',x+side*.56,z+t,rng()*TAU,1.482)
    }
    for(const i of [-2,-1,0,1,2]){
      const x=i*14.34,z=62.64*side+x*.014
      if(!s.free(x,z,.67))continue
      if(i===0)s.add('lamp',x,z)
      else s.add('bench',x,z,side===1?Math.PI:0)
    }
    // Seat walls, garden beds and bike parking at the Reck.
    for(let i=0;i<5;i++){
      const x=-58.5+side*(4.112+i*1.156)
      s.add('shrub',x,126.668,TAU*rng(),1.17)
      s.add('bloom',x,125.868,TAU*rng(),1.54)
    }
    s.add('lamp',-58.5+side*6.207,123.98)
    m.at(-58.5,125.2,true)
    m.box(-58.5+side*6.35,5.283,125.15,5.943,.939,.468,0xb58867,0,true,Skin.Brick)
    m.box(-58.5+side*6.35,6.222,125.15,6.068,.138,.586,0xf2dfc4,0,true)
  }
  for(const [x,z,yaw] of [[-69.37,125.63,1.56],[44.4,64.09,1.54],[-39.43,-63.72,0],[18.6,190.8,.4],[228.5,277.09,0],[257.5,276.2,0]])bikeStand(s,x,z,yaw)
  for(const [x,z,yaw] of [[-88.74,53.35,-1.1],[-90.36,50.54,-.9],[-88.32,24.2,.69],[-69.48,54.32,2.6],[-61.35,44.73,2.02]])s.add('bench',x,z,yaw)
  for(const [x,z,heading] of [[247.35,268.69,0],[237.98,268.84,.03],[-51.42,54.68,2.44],[-30.2,-62.3,0],[-41.59,106.6,1.463]]){
    const y=m.land.at(x,z)
    m.at(x,z,true)
    const f=m.frame(x,z,heading)
    f.box(0,y-.19,0,.984,1.938,.202,NAVY,true)
    f.box(0,y+1.726,0,1.045,.083,.229,GOLD)
    f.panel(0,y+.738,.112,.962,.954,WHITE,Skin.Icon)
    f.sign(0,y+.463,.116,.953,.173,'+GEORGIA TECH')
  }
}

export function streets(m:Mesh,world:Data,cars:number[][]){
  furniture(m)
  vehicles(m,cars)
  reck(m)
  const s=new Site(m,world)
  markedFixtures(s)
  promenades(s)
  lighting(s)
  landscaping(s)
}
