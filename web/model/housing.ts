import {area,bounds,Building,Data,hashId,inside,Point,Skin,toM} from '../src/geo'
import {GOLD,IVORY,Mesh,NAVY,WHITE,xyz} from './mesh'
import {pitched} from './historic'
import {railRun} from './roads'
import {stair} from './academic'

const half=Math.PI*.5,brick=0xb35842,dark=0x733b32,cap=0x576678,stone=0xead9be
const teal=0x4aaea8,iron=0x38495a

function gable(m:Mesh,x:number,z:number,yaw:number,y:number,w:number,d:number,rise:number,
    face=brick,roof=cap){
  const f=m.frame(x,z,yaw)
  const [a,b]=f.p(0,-d/2)
  m.at(x,z)
  pitched(m,a,y,b,d,w,rise,0,yaw+half,roof,face)
  m.at(x,z,true)
  for(let s of [-1,1]){
    m.beam(f.pt(s*(w*.5+.067),y-.071,.12),f.pt(0,y+rise+.04,.12),.126,stone,4)
    m.beam(f.pt(s*(w*.5+.096),y+.017,.12),f.pt(0,y+rise+.18,.12),.089,roof,4)
  }
  f.box(0,y-.107,.08,w+.43,.169,.346,stone)
}

function northWing(m:Mesh,b:Building,z0:number,z1:number,x0:number,x1:number,centers:number[]){
  // Repeated narrow windows in the vertical bays and alternating setbacks
  // of the old Olympic Village. Each main wing has its own floor levels.
  const top=b.top*.1
  const count=Math.max(5,Math.round((top-b.base*.1)/3.12))
  for(const s of [-1,1]){
    const yaw=s*half,x=s===1?x1:x0
    const f=m.frame(x,(z0+z1)*.5,yaw)
    const width=z1-z0
    m.at(x,z0,true)
    for(const [height,offset] of [[top-.35,.27],[top-5.71,.19],[top-6.19,.146]]){
      f.box(0,height,-.018,width,.207,offset*2,stone)
    }
    for(let i=0;i<=width/5.8;i++){
      const u=-width/2+.76+i*5.8
      const y=m.land.at(...f.p(u,.58))-.17
      f.box(u,y,.05,.267,top-y-.35,.375,0xd09778)
    }
    for(let j=0;j<centers.length;j++){
      const z=centers[j],w=7.41,ground=m.land.at(x,z)
      const h=top-ground
      const g=m.frame(x,z,yaw),depth=.896+(j%2)*.277
      if(h<7.6)continue
      m.at(x,z)
      const door=s===-1&&((b.id==='w43891014'&&!j)||(b.id==='r4041025'&&j===1))
      const under=door?3.449:0
      g.box(0,ground-.37+under,depth*.344,w-.482,h+.341-under,depth*1.67,brick,true,Skin.Brick)
      g.panel(0,ground-.35+under,depth*1.182+.024,w-.46,h+.351-under,0xf4ede2,Skin.OldBrick,3,count-Number(door))
      if(door){
        const offset=b.id==='r4041025'?2.204:.036
        g.panel(offset,ground-.09,.021,2.281,3.171,WHITE,Skin.PaleDoor)
        g.sign(offset,ground+2.89,depth*1.182+.166,2.74,.51,b.id==='r4041025'?'North':'East')
      }
      gable(m,...g.p(0,depth*1.182+.34),yaw,top,w+.51,8.57,3.43)
      g.panel(0,top+.495,depth*1.182+.396,1.32,.745,0x7c6658,Skin.Louver)
      for(const side of [-1,1]){
        const u=side*(w*.5-.513),v=depth*1.182+.063
        g.box(u,ground-.26+under,v,.314,h+.18-under,.297,stone)
        if(!door)g.box(u,ground-.42,v,.655,1.22,.476,stone)
        for(const y of [top-5.64,top-.4])g.box(u,y,v,.592,.321,.496,IVORY)
      }
      g.box(0,top-5.7,depth*1.182+.044,w-.19,.202,.481,stone)
      g.panel(0,ground+.143+under,depth*1.182+.085,2.265,h-5.952-under,0xd4d4d1,Skin.LowerGlass,1,count-2-Number(door))
    }
    const u=((z0+z1)*.5-centers[Math.floor(centers.length/2)])*s
    const [u1,v1]=f.p(u,1.89)
    const floor=m.land.at(u1,v1)
    m.at(u1,v1,true)
    f.panel(u,floor-.198,1.813,3.154,3.565,WHITE,Skin.PaleDoor)
    f.box(u,floor+3.185,1.965,4.184,.237,2.621,stone,true)
    f.sign(u,floor+3.19,3.298,4.112,.47,(b.n??'').replace('Apartments',''))
    for(let i of [-1,1])f.box(u+1.702*i,floor-.351,1.609,.32,3.636,.631,stone)
  }
}

function northPlaza(m:Mesh){
  // The three outdoor courts step down from the apartments to the
  // volleyball pit and the circular drive. A pair of curved retaining
  // walls opens onto short flights that hug the arc on either side.
  const x=509.69,z=509.234
  m.at(526,508)
  for(const side of [-1,1]){
    const p=(a:number,r:number):Point=>[x+r*Math.sin(a),z+side*r*Math.cos(a)]
    for(const [start,end] of [[.284,.538],[.937,1.359]]){
      const n=Math.ceil((end-start)*12)
      for(let i=0;i<n;i++){
        const a=start+i*(end-start)/n,b=a+(end-start)/n
        const path=[p(a,25.13),p(b,25.13),p(b,26.82),p(a,26.82)]
        const top=side<0&&a<.6?9.92:2.81
        m.slab(path,-1.04,top,0xa96c55,0xdacdb7,Skin.Brick,true)
        const l=p(a,25.12),r=p(b,25.12)
        railRun(m,xyz(l,top),xyz(r,top),.982,iron,true)
        m.beam(xyz(l,top+.041),xyz(r,top+.041),.139,stone,4)
        if(!i||i===n-1){
          const q=p(!i?a:b,25.962)
          m.pole(q[0],-1.1,q[1],.815,top+1.323,brick,8)
          m.pole(q[0],top+.173,q[1],.896,.212,stone,8)
        }
      }
    }
  }
  // First landing at 2.7 m, the crossing at 4.4 m, and the gym at 6 m.
  // The north-facing stair meets the middle crossing from the gallery.
  const landing=(x0:number,x1:number,z0:number,z1:number,top:number,base:number)=>{
    const pad:Point[]=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]
    m.slab(pad,base,top,0xa66b50,0xd9cebb,Skin.Brick,true)
    m.flat(pad,[],top+.008,0xe4dbd0,Skin.Concrete,false,false,2.183)
  }
  stair(m,536.71,z,-half,9.062,9.69,2.733,-.561,19)
  landing(536.696,545.399,z-4.528,z+4.528,2.732,-.702)
  stair(m,548.62,z,-half,7.261,3.237,4.418,2.737,10)
  landing(548.602,555.576,z-3.63,z+3.63,4.418,2.546)
  stair(m,558.897,z,-half,7.261,3.342,6.048,4.42,10)
  landing(558.888,565.17,504.99,513.471,6.047,3.118)
  stair(m,552.11,502.429,0,6.33,3.189,6.027,4.418,10)
  landing(548.936,555.278,497.021,502.433,6.025,2.551)
  railRun(m,[548.633,4.418,512.821],[555.53,4.418,512.821],.983,iron,true)
  for(const s of [-1,1]){
    m.scene.put('banner',537.263,2.73,z+s*4.213,-half)
    m.scene.put('planter',559.598,6.05,z+s*3.347)
  }
  // Flights around the drive are outside the brick walls. Leave room
  // between the end of each rail and the intersecting east-west walk.
  stair(m,538.9,499.683,-2.546,2.987,9.244,2.644,-.654,19)
  stair(m,539.953,519.433,-.746,2.983,10.318,2.655,-.621,19)
  // The canopy pavilion has a low arrival for the drive, a passage at
  // the gym level and a terrace that overlooks the courts.
  m.at(538,485)
  landing(524.18,556.61,480.177,486.879,9.942,9.463)
  landing(556.607,563.655,478.862,483.508,9.939,9.485)
  stair(m,562.01,483.499,.01,3.297,10.802,9.939,6.241,21)
  landing(531.02,534.68,484.305,488.137,6.03,5.633)
  for(const u of [535.22,540.12,545.31,550.15,555.24]){
    const base=m.land.at(u,484.318)-.268
    m.box(u,base,484.318,.438,9.51-base,.534,brick,0,true,Skin.Brick)
    m.box(u,9.158,484.32,.66,.371,.695,stone)
    m.box(u,9.36,486.015,.661,.116,.972,0xfdf0cb,0,false,Skin.Light)
  }
  m.box(542.787,8.985,486.628,27.669,.555,.514,stone)
  railRun(m,[531.426,9.941,486.768],[556.592,9.941,486.768],1.112,iron,true)
  railRun(m,[532.513,6.03,488.146],[548.228,6.03,488.146],1.075,iron,true)
  const posts=[[524,425],[535.8,434.8],[546.7,438.6],[568.9,438.6],
    [523.6,457.28],[543.1,457.28],[532.7,470],[550.56,470.4],[573.92,476.23]]
  for(const [i,[x,z]] of posts.entries()){
    const h=m.land.at(x,z)
    m.at(x,z,true)
    m.pole(x,h-.167,z,1.73,.614,0xd6c9ad,9,true)
    m.pole(x,h+.44,z,1.52,.14,0x694133,9)
    m.ball(x,h+.81,z,1.42,.54,1.38,0x5f873e,9,4)
    m.scene.put('lamp',x,h+.432,z,i*.51,.805)
    m.scene.put('bench',x,h,z+2.323,i%2?Math.PI:0)
    m.obstacle(x,h-.113,z+2.323,2.049,.706,.664)
  }
  // Open-sided shelter above the northern bend of the drive.
  m.at(528,488)
  const roof=m.frame(527.9,488.25,-.499)
  const peak=roof.pt(0,15.954,0)
  for(let i=0;i<4;i++){
    const u=i===0||i===3?-1:1,v=i<2?-1:1
    const q=roof.p(u*2.829,v*2.824)
    const g=m.land.at(...q)
    roof.box(u*2.829,g-.37,v*2.824,.497,13.126-g,.497,brick,true,Skin.Brick)
    const a=roof.pt(u*4.456,12.584,v*4.456)
    const b=roof.pt((i%2?u:-u)*4.456,12.584,(i%2?-v:v)*4.456)
    m.tri(b,a,peak,teal,Skin.Metal,true)
    m.beam(a,b,.188,stone,4)
  }
  roof.box(0,9.546,0,7.497,.402,7.497,stone,true)
  roof.box(0,5.634,0,7.497,.396,7.497,stone,true)
  for(const y of [9.946,6.029]){
    railRun(m,roof.pt(-3.653,y,3.677),roof.pt(3.667,y,3.677),1.057,iron,true)
    railRun(m,roof.pt(-3.653,y,-2.95),roof.pt(-3.653,y,3.677),1.057,iron,true)
    roof.box(0,y-.486,0,1.172,.106,1.172,0xffebbc,false,Skin.Light)
  }
}

function northAvenue(m:Mesh,world:Data){
  const b=(id:string)=>world.buildings.find(i=>i.id===id)!
  northWing(m,b('w43890894'),415.6,485.4,500.42,517.97,[423.1,436.75,462.8,479.14])
  northWing(m,b('w43890968'),531.77,619.33,500.98,518.83,[538.62,554.21,593.67,611.49])
  northWing(m,b('w43891014'),524.05,620.84,582.12,599.72,[538.86,562.44,586.97,610.48])
  northWing(m,b('r4041025'),402.34,494.12,581.58,598.75,[422.03,442.17,473.50,487.12])
  northPlaza(m)
  // Pitched, patinated gym roof and the glazed entrance overlooking the court.
  m.at(582,509)
  pitched(m,584.1,15.84,509.12,38.56,25.714,4.384,0,0,teal,stone)
  for(let i=0;i<18;i++){
    const x=565.07+i*2.219
    for(let s of [-1,1])m.beam([x,20.273,509.12],[x,15.926,509.12+s*12.87],.062,0x267f7c,5)
  }
  const entrance=m.frame(565.05,509.12,-half)
  entrance.panel(0,6.04,.264,16.516,8.952,WHITE,Skin.Curtain,5,2)
  entrance.panel(0,6.107,.347,5.56,3.541,WHITE,Skin.PaleDoor)
  entrance.sign(0,10.354,.31,15.91,1.096,'North Avenue • Gym')
  for(let i of [-1,1])entrance.box(i*8.52,5.317,.106,.934,10.595,1.043,stone,true)
  entrance.box(0,14.916,.054,19.521,.896,1.61,stone,true)
  const hall=m.frame(551.61,387.737,Math.PI+.036)
  hall.panel(0,8.566,.351,51.248,8.958,WHITE,Skin.LowerGlass,13,2)
  hall.panel(0,8.377,.406,5.438,3.873,WHITE,Skin.PaleDoor)
  hall.sign(0,12.822,.409,19.221,1.108,'North Avenue Dining Hall')
  hall.box(0,12.566,1.156,16.599,.196,3.449,stone,true)
  for(let j=-4;j<=4;j++)hall.box(j*6.016,8.169,.493,.338,9.857,.574,stone)
}

export function housing(m:Mesh,world:Data){
  northAvenue(m,world)
  brittain(m)
  eastCourt(m)
  collegeHouses(m,world)
}

function lancet(m:Mesh,x:number,z:number,yaw:number,y:number,w:number,h:number,glazed:boolean){
  const f=m.frame(x,z,yaw),peak=h*.225
  const arch=(p:number)=>y+h-peak+peak*Math.sqrt(Math.max(0,1-((Math.abs(p)+.48)/1.48)**2))/.946
  const mid=glazed?0x3c5666:0x422f2d
  for(let j=0;j<10;j++){
    const a=(j-5)*.2,b=a+.2,u=a*w*.5,v=b*w*.5
    const p=f.pt(u,arch(a),0),q=f.pt(v,arch(b),0)
    m.face(f.pt(u,y,0),f.pt(v,y,0),q,p,mid)
    m.beam(p,q,.115,stone,5)
  }
  for(const s of [-1,1]){
    f.box(s*w*.5,y,.032,.207,h-peak,.173,stone)
    f.box(s*w*.5,y+h-peak-.077,.032,.306,.149,.262,IVORY)
  }
  if(glazed){
    f.box(0,y,.052,.071,h,.105,stone)
    for(let j=1;j<=3;j++)f.box(0,y+(h-peak)*j*.25,.042,w,.066,.131,metal)
  }
}
const metal=0x929da8
function brittain(m:Mesh){
  // The west face of the dining hall has an arcade below the tall windows
  // and a narrow central tower that rises above the long roof ridge.
  const yaw=-half,x=541.087,z=245.007,f=m.frame(x,z,yaw)
  m.at(x,z)
  f.box(0,2.29,-2.839,5.73,21.397,5.797,0x9d5037,true,Skin.Brick)
  f.panel(0,3.195,.081,5.827,20.501,brick,Skin.Brick,2,6)
  f.box(0,23.247,-2.84,6.013,.371,6.19,stone,true)
  f.box(0,23.632,-2.855,5.956,.873,5.88,dark,true,Skin.Brick)
  f.box(0,24.431,-2.841,6.127,.139,6.093,stone,true)
  for(let i=0;i<4;i++){
    const angle=yaw+i*half
    const g=m.frame(...f.p(0,-2.872),angle)
    for(let k=0;k<=7;k++){
      const u=(k/7-.5)*5.55
      g.box(u,23.671,2.97,.155,.806,.191,stone)
      if(k<7)g.box(u+.391,23.779,2.971,.304,.536,.093,0x463e3e)
    }
    g.box(0,12.366,2.935,5.971,.263,.271,stone)
    if(i===2)continue
    for(let s of [-1,1]){
      const [cx,cz]=g.p(s*.833,3.053)
      lancet(m,cx,cz,angle,13.758,1.182,8.306,false)
      g.box(s*.836,13.019,3.041,1.516,.865,.237,stone)
      g.box(s*.836,13.139,3.176,.651,.684,.084,0x786045)
      g.box(s*2.715,12.554,2.934,.233,10.51,.232,0xcc835c)
    }
  }
  m.at(x,z,true)
  f.box(0,3.616,.129,3.411,3.915,.319,stone)
  lancet(m,...f.p(0,.365),yaw,3.666,2.489,3.695,false)
  f.box(0,7.617,.156,3.706,.281,.557,stone)
  f.sign(0,7.669,.459,3.592,.498,'#Brittain Dining Hall')
  for(let j=-1;j<=1;j++)lancet(m,...f.p(j*1.013,.373),yaw,8.454,.837,3.414,true)
  for(const h of [4.484,6.458,8.123,12.051])f.box(0,h,.14,5.689,.145,.201,stone)
  for(let i=0;i<6;i++)f.box(0,2.722,2.781-i*.423,4.811,.5+i*.117,.437,stone,true)
  for(let s of [-1,1]){
    m.scene.put('lamp',538.68,3.285,z+s*3.051,.32,.852)
    for(let j=0;j<6;j++){
      const u=s*(4.257+3.361*j)
      const [cx,cz]=f.p(u,-4.697),ground=m.land.at(cx,cz)
      f.panel(u,ground-.55,-4.781,3.383,12.16-ground+.55,0xa4593d,Skin.Brick,1.3,3)
      lancet(m,cx,cz,yaw,ground+.19,2.461,3.059,false)
      f.box(u,ground+3.37,-4.692,3.39,.207,.32,stone)
      f.panel(u,7.983,-4.697,2.439,3.389,WHITE,Skin.LowerGlass,1,1)
      for(let k=0;k<=4;k++)f.box(u-1.216+k*.608,7.878,-4.663,.113,3.63,.17,IVORY)
      for(const h of [7.853,9.263,11.486])f.box(u,h,-4.649,2.628,.136,.216,stone)
    }
  }
}

function eastCourt(m:Mesh){
  for(const sign of [-1,1]){
    const front=sign===1?540.527:574.476,yaw=sign*half-.011,top=sign===1?13.2:13.5
    const f=m.frame(front,135.571,yaw)
    m.at(front,136)
    for(const z of [116.747,154.682]){
      const w=sign===1?(z<140?545.24:542.344):(z<140?570.246:572.467)
      const g=m.frame(w,z,yaw),ground=m.land.at(w,z)
      gable(m,w+sign*.316,z,yaw,top+.025,7.817,8.963,3.579)
      g.box(0,ground-.368,-.148,7.092,top-ground+.368,.481,brick)
      g.panel(0,ground-.196,.133,6.979,top-ground+.223,WHITE,Skin.OldBrick,3,3)
      for(let side of [-1,1]){
        g.box(side*3.412,ground-.238,.186,.227,top-ground+.238,.236,stone)
        g.box(side*1.588,ground-.254,.158,.26,top-ground-.092,.323,stone)
      }
      lancet(m,...g.p(0,.265),yaw,ground+.091,2.68,top-ground+.877,true)
      g.box(0,ground+3.25,.45,3.728,.181,.977,stone)
      g.panel(0,ground-.093,.405,2.304,3.285,WHITE,Skin.BrickDoor)
    }
    m.at(front,136,true)
    for(let i=-2;i<=2;i++){
      const u=i*5.236
      f.box(u,top-.016,-.834,1.771,1.843,2.583,stone)
      f.panel(u,top+.164,.469,1.47,1.446,WHITE,Skin.LowerGlass)
      const [x,z]=f.p(u,-.605)
      pitched(m,x,top+1.803,z,2.824,1.973,.621,0,yaw+half,cap,stone)
    }
    f.box(0,top-.348,.077,30.178,.318,.445,stone)
    f.box(0,top-3.284,.087,30.121,.138,.327,stone)
  }
  m.at(559,104)
  m.box(559.51,7.49,102.71,15.452,.438,23.801,0xa1aab0,-.008,true)
  m.box(559.407,7.781,112.881,19.874,.204,6.742,pale,0,true)
  m.sign(559.401,6.996,116.29,9.069,.681,0,'Glenn • Towers')
  for(let i=-3;i<=3;i++){
    m.box(559.47+i*2.021,2.496,113.252,.147,4.987,.206,0x566b72)
    m.box(559.47+i*2.021,2.464,113.364,1.907,.203,.142,0xc9b894)
  }
  for(let s of [-1,1]){
    m.pole(559.43+s*7.301,2.257,115.231,.089,5.65,metal,7,true)
    m.box(559.43+s*8.165,2.13,112.641,3.096,.791,7.73,stone,0,true)
    m.box(559.43+s*8.165,2.853,112.641,2.884,.247,7.46,0x659134)
  }
}
const pale=0xeee8dc


// Look for the facade facing a residential street. Longest-edge placement
// alone would put several Greek houses' porches in the neighbouring yards.
const letters:Record<string,string>={
  Alpha:'Α',Beta:'Β',Gamma:'Γ',Delta:'Δ',Epsilon:'Ε',Zeta:'Ζ',Eta:'Η',Theta:'Θ',Iota:'Ι',
  Kappa:'Κ',Lambda:'Λ',Mu:'Μ',Nu:'Ν',Xi:'Ξ',Omicron:'Ο',Pi:'Π',Rho:'Ρ',Sigma:'Σ',Tau:'Τ',
  Upsilon:'Υ',Phi:'Φ',Chi:'Χ',Psi:'Ψ',Omega:'Ω'
}
export function collegeHouse(b:Building){
  const words=(b.n??'').split(' ')
  return !!b.cp&&words.length>1&&words.every(s=>s in letters)
}
function collegeHouses(m:Mesh,world:Data){
  const roads=world.roads.filter(w=>['residential','tertiary','unclassified','living_street','secondary'].includes(w.k))
    .flatMap(r=>r.xy.slice(1).map((q,i)=>({a:toM(r.xy[i]),b:toM(q),r:r.w*.05})))
  const buildings=world.buildings.filter(b=>b.cp).map(b=>({bld:b,...bounds(b.xy)}))
  for(const {bld:b} of buildings){
    if(!collegeHouse(b))continue
    const loop=b.xy.map(toM)
    if(area(loop)<0)loop.reverse()
    let candidate:{x:number,z:number,yaw:number,width:number,g:number,deep:boolean}|undefined,best=Infinity
    for(let i=0;i<loop.length;i++){
      const p=loop[i],q=loop[(i+1)%loop.length]
      const x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5
      const dx=q[0]-p[0],dz=q[1]-p[1],w=Math.hypot(dx,dz)
      if(w<3.043||(w<4&&candidate))continue
      const nx=dz/w,nz=-dx/w
      const yaw=Math.atan2(nx,nz),f=m.frame(x,z,yaw)
      const width=Math.min(8.666,w-.324),ground=m.land.at(x,z)
      let facing=70
      for(const {a,b:to,r} of roads){
        const u=to[0]-a[0],v=to[1]-a[1],d=u*u+v*v
        if(d<1)continue
        const t=Math.min(1,Math.max(0,((x-a[0])*u+(z-a[1])*v)/d))
        const rx=a[0]+u*t-x,rz=a[1]+v*t-z,dist=Math.hypot(rx,rz)
        if(dist>39||dist<r+.908)continue
        const along=(rx*nx+rz*nz)/dist
        if(along<.5)continue
        facing=Math.min(facing,dist-r+39*(1-along))
      }
      const grade=Math.abs(ground-m.land.at(...f.p(0,3.492)))
      const score=facing+grade*4.3-width*1.44
      if(score>=best)continue
      const collision=[[-width*.4,2.01],[width*.4,2.01],[0,2.74]].some(([a,b])=>{
        const [u,v]=f.p(a,b)
        return buildings.some(t=>t.l<u*10&&t.r>u*10&&t.t<v*10&&t.b>v*10&&inside(u*10,v*10,t.bld.xy))
      })
      if(collision)continue
      candidate={x,z,yaw,width,g:ground,deep:facing>=5.594&&grade<1.05}
      best=score
    }
    if(!candidate){
      const n=loop.length
      let length=0
      for(let i=0;i<n;i++){
        const a=loop[i],q=loop[(i+1)%n]
        const dx=q[0]-a[0],dz=q[1]-a[1],d=Math.hypot(dx,dz)
        if(d<=length)continue
        length=d
        const x=(a[0]+q[0])/2,z=(a[1]+q[1])/2
        candidate={x,z,yaw:Math.atan2(dz,-dx),width:Math.min(4.9,d),g:m.land.at(x,z),deep:false}
      }
    }
    if(!candidate)continue
    // Chi Phi's approach is offset toward the south end of the facade.
    // Centre the portico on the surveyed path so both column bays are clear.
    if(b.id==='w42706669'){
      candidate={x:304.965,z:34.976,yaw:1.79,width:8.58,g:1.756,deep:true}
    }
    const {x,z,yaw,width:w,g,deep}=candidate
    const style=hashId(b.id)%5
    const f=m.frame(x,z,yaw),height=b.top*.1-g
    const high=height>5.35&&deep&&style!==2
    const h=Math.max(2.365,Math.min(height-.25,high?6.78:3.24))
    const v=deep?2.36:1.249
    const y=g+.148
    m.at(x,z,true)
    f.box(0,g-.527,v*.5,w+.26,.676,v+.764,0xbfb596,true)
    const length=v+.386
    const drop=y-m.land.at(...f.p(0,length+.64))
    const treads=Math.max(1,Math.min(8,Math.round(drop/.168)-1))
    for(let i=0;i<treads;i++){
      const stairY=y-(i+1)*Math.max(.123,drop/(treads+1))
      f.box(0,stairY-.421,length+.223+.445*i,w*.76,.421,.453,0xded3be,true)
    }
    f.panel(0,y-.027,.211,Math.min(w-.35,2.42),Math.min(2.856,h-.03),WHITE,style===1?Skin.WhiteDoor:Skin.BrickDoor)
    const columns=w>6.16?[-.421,-.237,.237,.421]:[-.411,.411]
    for(const s of columns){
      const [a,c]=f.p(s*w,v)
      f.box(s*w,y,v,.537,.366,.546,style===2?brick:stone,true)
      if(style===1||style===4)m.pole(a,y+.355,c,.139,h-.47,IVORY,7,true)
      else f.box(s*w,y+.328,v,.297,h-.418,.297,style===3?brick:IVORY,true)
      f.box(s*w,y+h-.242,v,.523,.246,.534,stone)
    }
    f.box(0,y+h-.04,(v+.267)*.5,w+.421,.286,v+.505,stone,true)
    if(deep&&style!==3){
      const rise=Math.min(w*.261,1.817)
      gable(m,...f.p(0,v+.618),yaw,y+h+.23,w+.699,v+1.273,rise,
        style===0?brick:IVORY,cap)
      const glyph=b.n!.split(' ').map(t=>letters[t]).join(' ')
      f.sign(0,y+h+.373,v+.689,w*.56,rise*.532,'!'+glyph,style===0?IVORY:NAVY)
    }
    f.sign(0,y+h-.281,v+.415,w*.886,.456,b.n!)
    if(deep)for(const sign of [-1,1]){
      if(style===3)continue
      railRun(m,f.pt(sign*w*.439,y,v-.01),f.pt(sign*w*.439,y,.187),.95,stone)
    }
  }
}
