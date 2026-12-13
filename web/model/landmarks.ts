import {Data,DEG,Point,Skin,TAU,V,bounds,random,toM} from '../src/geo'
import {Mesh,WHITE,NAVY,GOLD,IVORY,ring,xyz,shade} from './mesh'
import {railRun} from './roads'
import {pitched} from './historic'

const trim=0xeceae2,graphite=0x384655,sand=0xdcb180,brick=0xb96544
function roofTree(m:Mesh,x:number,y:number,z:number,size:number,color:number){
  m.pole(x,y,z,.038*size,size*.78,0x694b34,6)
  m.ball(x,y+size*.77,z,size*.34,size*.33,size*.33,color,7,4)
  m.ball(x+.19*size,y+size*.73,z-.09*size,size*.19,size*.23,size*.26,shade(color,1.16),6,3)
  m.ball(x-.16*size,y+size*.83,z+.146*size,size*.19,size*.24,size*.22,shade(color,.9),6,3)
}
function clough(m:Mesh){
  m.at(83,0)
  const west=m.frame(63.4,0,-Math.PI/2)
  // The west elevation has a shaded two-storey glass arcade below the
  // terracotta bands. Glazed stairs extend through the roof garden.
  west.panel(4.56,1.5,0,92.45,7.55,WHITE,Skin.LowerGlass,20,2)
  west.panel(4.56,9.02,.03,92.45,14.97,WHITE,Skin.Strip,19,3)
  for(const y of [8.81,13.91,18.94,23.95]){
    west.box(4.6,y,.29,92.6,.23,.87,trim)
    west.box(4.6,y-.15,.25,92.6,.16,.80,graphite)
  }
  for(const [cz,width,dx] of [[-23.8,6.78,2.35],[1.16,5.56,3.3],[28.26,10.38,3.21]]){
    const y=m.land.at(60,cz)
    west.box(cz,y-.14,dx*.5,width,25.76-y,dx+1.15,0xb0bdc3,true,Skin.Glass)
    west.panel(cz,y+.34,dx+.61,width-.24,25.18-y,WHITE,Skin.Curtain,2,6)
    for(const side of [-1,1]){
      west.box(cz+side*width*.5,y-.2,dx+.62,.19,26.18-y,.27,trim)
      for(const h of [9,14,19,24])west.box(cz+side*width*.25,h,dx+.69,width*.5,.11,.17,trim)
    }
    west.box(cz,25.57,dx*.5,width+.64,.41,dx+2.05,trim,true)
  }
  // White sawtooth canopies face the quad.
  for(const [a,b,h] of [[-39,-13,29.12],[-13,14,28.73],[14,40,29.46]]){
    const mid=(a+b)/2,rise=2.65,offset=(mid<0?-.05:.09)
    west.box(mid,24.19,-28.7,b-a,4.72,22,0xbbc6ca,true,Skin.Vertical)
    west.panel(mid,24.25,-17.63,b-a-.14,5.46,WHITE,Skin.Curtain,6,1)
    for(const s of [-1,1]){
      const q=s<0?a:b,outer=s<0?a-.57:b+.57
      const path=[west.pt(mid,h+.2,-11.8),west.pt(outer,h+rise,-11.8),west.pt(outer,h+rise+offset,-32.1),west.pt(mid,h-.25,-32.1)]
      const [p0,p1,p2,p3]=s>0?path:path.reverse()
      m.face(p0,p1,p2,p3,0xf5f8f5,Skin.Metal,5,3,true)
      m.face(p3,p2,p1,p0,0x979fa4,Skin.Metal,5,3,true)
      m.beam(west.pt(mid,h+.21,-11.74),west.pt(outer,h+rise,-11.74),.207,trim,4)
      m.beam(west.pt(outer,h+rise,-11.76),west.pt(outer,h+rise+offset,-32.1),.208,trim,4)
      m.tri(west.pt(mid,h,-17.65),west.pt(q,h,-17.65),west.pt(q,h+rise-1.03,-17.65),0x7b929e,Skin.Glass)
    }
  }
  for(let z=-47;z<40;z+=5.6){
    m.box(99.6,29.16,z,12.51,.16,5.28,0x495c72,0,true,Skin.Metal)
    m.face([93.31,29.34,z+2.66],[105.89,29.34,z+2.66],[105.89,29.91,z-2.6],[93.31,29.91,z-2.6],WHITE,Skin.Solar,5,2,true)
  }
  // Paths, seatwalls, sedum and small trees on the public terrace.
  const rng=random(3178622)
  m.at(85,0,true)
  for(const [a,b] of [[-40.5,-27.81],[-19.7,-3.25],[5.23,21.86],[34.29,46.6]]){
    const len=b-a,cz=(a+b)/2
    m.box(71.34,24.15,cz,10.1,.36,len,0xc2b498,0,true)
    m.box(71.34,24.48,cz,9.5,.08,len-.67,0x79a549)
    m.box(65.69,24.18,cz,.59,.61,len,0xb99169,0,true,Skin.Wood)
    for(let i=0;i<28;i++){
      const x=67.55+rng()*7.8,z=a+.54+rng()*(len-1.12)
      m.ball(x,24.58,z,.49+rng()*.52,.28+rng()*.46,.77,
        [0x509340,0x85ab42,0xa7b34f,0x4b813c,0xa78950][i%5],5,3)
    }
    for(let i=1;i<=3;i++)roofTree(m,69+rng()*4.75,24.56,a+len*i/4,2.41+rng()*1.37,i%2?0x5b913b:0x79a250)
    railRun(m,[64.63,24.22,a],[64.63,24.22,b],1.11,0xd4dddf,true)
  }
  west.panel(39,3.94,.045,10.7,4.9,WHITE,Skin.PaleDoor,2,1)
  west.box(39,8.41,2.54,15.85,.43,6.35,trim,true)
  west.sign(39,8.18,5.74,13.48,.78,'Clough Undergraduate Learning Commons')
  for(let i=0;i<19;i++){
    const z=-40+i*4.8,y=m.land.at(61,z)
    west.box(z,y-.15,1.92,.28,9.04-y,.27,0xb7c8d0)
  }
  // Long landscaped seatwalls and stairs between the lawn and entry plaza.
  for(const [start,end] of [[-39,-26],[-18,-4],[6,20],[22,31],[45,50]]){
    for(let z=start;z<end;z+=1.4){
      const y=m.land.at(51.8,z)
      m.box(51.8,y-.25,z,.72,.81,1.45,0xd7cfba,0,true)
      m.box(51.8,y+.53,z,.88,.105,1.47,trim)
      m.ball(54.6,m.land.at(54.6,z)+.34,z,1.68,.61,1.4,z%2<1?0x447333:0x639044)
    }
  }
  for(let i=0;i<9;i++){
    const x=48.9+i*.78,y=m.land.at(x,39.52)+.25
    m.box(x,y-.46,39.52,.825,.51,7.65,0xddd4c7,0,true)
  }
  for(const z of [35.8,43.21]){
    const a:V=[48.6,m.land.at(48.6,z)+.15,z],b:V=[55.54,m.land.at(55.54,z)+.37,z]
    railRun(m,a,b,.91,graphite)
  }
}

function campanile(m:Mesh,world:Data){
  const x=-78.9,z=39.3,y=4.11
  m.at(x,z)
  // Recessed pool, broad stone ring and dark radial paving.
  // Shallow concentric steps let Mario approach the wet rim from the paths.
  m.frustum(x,3.36,z,12.15,12.15,.594,52,0xafa595,true)
  m.frustum(x,3.94,z,11.692,11.692,.141,52,0xd4ccbd,true)
  m.frustum(x,4.04,z,11.257,11.257,.192,52,0xb59e81,true)
  m.frustum(x,4.203,z,10.826,10.826,.177,52,0xe4d5bb,true)
  const rim=ring(x,z,10.41,52),inner=ring(x,z,9.76,52)
  m.flat(inner,[],4.42,0x328899,Skin.Water,true,false,2)
  m.slab(rim,4.33,4.554,0xcebea3,0xe7d8c3,Skin.Concrete,true,[inner])
  for(let i=0;i<52;i+=2)m.beam(xyz(rim[i],4.56),xyz(inner[i],4.56),.017,0x79695d,4)
  // Folded metal faces converge on an open triple-pronged crown.
  m.frustum(x,4.37,z,2.49,1.09,2.66,8,0x676b6c,true,2.49,.155)
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2+.45
    const p=(h:number,r:number,delta=0):V=>[x+Math.cos(a+delta)*r,h,z+Math.sin(a+delta)*r]
    const col=[0x696d78,0xb3b5b4,0x54575f,0x999898][i]
    m.face(p(6.8,1.46),p(6.8,1.46,-Math.PI/2),p(27.14,.33,-Math.PI/2),p(27.14,.33),col,Skin.Metal,2,1,true)
    m.beam(p(6.81,1.46),p(27.14,.33),.076,0xe4e2d9,5,.039)
    m.tri(p(27.13,.34),p(27.13,.34,-Math.PI/2),p(29.63,.27),col,Skin.Metal)
  }
  for(let k=0;k<62;k++){
    const f=k/62,h=6.97+f*20.13,w=1.48-1.11*f
    m.frustum(x,h,z,w,w,.031,4,0x494d55,false,w,.45,Skin.Solid,false)
  }
  const rng=random(1996)
  const jets=world.props.filter(q=>q.k==='fountain'&&Math.hypot(q.x*.1-x,q.z*.1-z)<12)
  for(const j of jets){
    let dx=j.x*.1-x,dz=j.z*.1-z
    const f=Math.min(1,8.9/Math.hypot(dx,dz))
    const cx=x+dx*f,cz=z+dz*f
    m.pole(cx,4.37,cz,.21,.16,0x506775)
    const size=1.1+rng()*1.06
    for(let i=0;i<8;i++){
      const a=TAU*i/8,r=.44+rng()*.49
      for(let k=0;k<7;k++){
        function jet(t:number,d:number):V{
          return [cx+Math.cos(a)*r*t+Math.sin(a)*d,4.47+size*4*t*(1-t),cz+Math.sin(a)*r*t-Math.cos(a)*d]
        }
        const t=k/7,u=(k+1)/7
        m.face(jet(t,-.05),jet(t,.05),jet(u,.04),jet(u,-.04),0xd1f3f4,Skin.Spray)
      }
    }
    m.frustum(cx,4.42,cz,.28,.051,size+.26,6,0xc9f1f0,false,.28,0,Skin.Spray)
  }
  // Terraced seating on the west rim.
  for(let j=0;j<4;j++){
    const arc=(r:number):Point[]=>Array.from({length:25},(_,i)=>{
      const a=(.64+.59*i/24)*Math.PI
      return [x+r*Math.cos(a),z+r*Math.sin(a)]
    })
    const p=arc(13.8+j*1.46).concat(arc(15.19+j*1.46).reverse())
    m.slab(p,1.4,4.02+j*.38,0xb9a78c,0xe4d7c4,Skin.Stone,true)
  }
}

function library(m:Mesh){
  m.at(148,46)
  // Price Gilbert's two-storey terracotta screen follows the south walk.
  // The reading room starts higher than the lawn at the Clough end.
  const rust=0xb46850,lead=0x59646a,glass=0xbcd6dc
  m.panel(143.91,8.51,49.42,53.64,18.06,0,rust,Skin.Brick,11,4)
  m.box(144.03,26.57,49.02,53.86,1.145,1.28,rust,0,true,Skin.Brick)
  for(let i=0;i<7;i++){
    const x=121.82+7.155*i
    m.panel(x,10.2,49.69,4.17,15.88,0,WHITE,Skin.Curtain,1,2)
    m.box(x,18.73,50.427,4.3,.4,1.76,trim)
    for(const s of [-1,1]){
      m.box(x+s*2.12,10.13,49.64,.15,16.08,.43,lead)
      m.box(x+s*2.75,9.12,49.732,1.115,17.36,.74,rust,0,false,Skin.Brick)
    }
    for(let j=0;j<3;j++){
      const y=13.4+j*5.656
      m.box(x,y,49.717,4.183,.079,.156,glass)
    }
    if(i===6||i===0){
      const y=m.land.at(x,50.3)
      m.panel(x,y-.04,49.913,4.174,3.891,0,WHITE,Skin.WhiteDoor)
    }
  }
  m.box(144.14,26,50.37,54.81,.573,2.253,trim,0,true)
  m.box(143.73,18.43,50.33,53.72,.614,2.29,trim,0,true)
  m.box(164.72,16.78,50.026,6.38,.864,.206,trim)
  m.sign(164.72,16.818,50.141,6.2,.762,0,'!Price Gilbert Library',graphite)
  m.at(164.32,56.7,true)
  for(const x of [149.14,154.52,160.85,168.8]){
    const y=m.land.at(x,64.29)
    m.box(x,y-.16,64.29,1.21,.718,1.213,0xc3beb2,0,true,Skin.Stone)
    m.box(x,y+.515,64.29,1.24,.103,1.24,0xdfd9c9)
  }
  for(const x of [146.66,158.42,168.88]){
    const y=m.land.at(x,54.37)
    m.scene.put('lamp',x,y,54.37)
    m.obstacle(x,y-.2,54.37,.217,4.923,.217)
  }
  // The glazed connector crosses the paved slot through to the north.
  m.at(175.3,42.45)
  for(const dir of [0,Math.PI]){
    const f=m.frame(175.721,dir?36.21:46.391,dir)
    f.panel(0,16.61,.074,9.943,9.47,WHITE,Skin.Curtain,4,2)
    for(let i=-3;i<=3;i++)f.box(i*1.504,16.43,.284,.101,9.928,.393,graphite)
    f.box(0,16.45,.27,9.948,.523,1.06,graphite,true)
    f.box(0,26.19,.193,9.943,.442,.977,graphite,true)
  }
  m.at(200,52)
  for(const [x,z,yaw] of [[200.4,70.82,0],[200.4,31.6,Math.PI],[180.6,51.1,-Math.PI/2],[220.13,51.1,Math.PI/2]]){
    const f=m.frame(x,z,yaw)
    f.panel(0,13.04,.07,37.2,26.57,WHITE,Skin.Curtain,10,7)
    for(let n=-4;n<=4;n++)f.box(n*4.29,12.68,.26,.18,27.15,.31,0xf0ece1)
    for(const n of [-1,1])f.box(n*18.73,12.48,.24,1.28,27.4,.66,0xf2eddf)
    f.box(0,39.54,.36,39.3,.41,1.02,trim)
    f.box(0,14.66,2.03,13.28,.38,4.16,trim,true)
    f.sign(0,13.68,4.18,11.11,.94,'Crosland Tower')
    railRun(m,f.pt(-17.9,39.84,-.8),f.pt(17.9,39.84,-.8),1.27,graphite,true)
  }
  m.box(200.19,39.76,51,14,4.31,15.98,0xbdc7ca,0,true,Skin.Louver)
  m.box(200.19,44,51,15.6,.45,17.21,trim,0,true)
  for(let i=0;i<4;i++)m.box(210.66,39.85,35.4+5.7*i,.59,.62,4.1,0xb4895c,0,true,Skin.Wood)
}

function studentCenter(m:Mesh){
  m.at(-116,66)
  // A continuous balcony and a broad white canopy run across the north
  // entrance. The colonnade turns the corner toward the Campanile.
  const north=m.frame(-89.96,81.218,Math.PI-.01026)
  const pale=0xe6dfcf,copper=0xb86a4b,silver=0xa2b2b7
  north.panel(0,4.05,.239,48.62,17.69,copper,Skin.Brick,9,5)
  north.panel(1.16,4.56,.354,39.85,6.91,WHITE,Skin.LowerGlass,8,1)
  for(let i=-1;i<=1;i++){
    const u=i*15.69
    north.panel(u,11.29,.351,12.84,4.19,WHITE,Skin.Curtain,4,1)
    north.panel(u,16.21,.36,12.85,4.37,WHITE,Skin.Curtain,4,1)
    north.box(u,10.86,.351,13.17,.397,.792,pale)
    for(const s of [-1,1]){
      north.box(u+s*6.49,16.13,.42,.119,4.53,.288,pale)
      north.box(u+s*7.03,17.25,.356,.219,2.87,.19,graphite)
    }
  }
  for(const [y,d] of [[10.762,3.62],[15.514,3.73]]){
    north.box(0,y,d*.5,48.58,.694,d,pale,true)
    north.box(0,y+.679,d*.5,48.58,.105,d+.08,silver)
    for(let j=-9;j<=9;j++)north.box(j*2.42,y-.086,d-.47,.372,.104,.386,0xfff2d5,false,Skin.Light)
  }
  north.box(0,5.791,.516,.093,4.472,.183,pale)
  for(const s of [-1,1]){
    north.panel(s*1.734,5.884,.499,3.38,4.08,WHITE,Skin.WhiteDoor)
    north.box(s*3.408,5.776,.527,.111,4.41,.223,pale)
    for(let j=0;j<3;j++){
      const u=s*(5.265+j*7.083)
      north.box(u,4.413,.694,.544,6.4,.693,trim,true)
      const [bx,bz]=north.p(u,2.63)
      m.scene.put('planter',bx,11.55,bz)
    }
    railRun(m,north.pt(s*24.1,11.537,3.53),north.pt(s*24.1,11.537,.15),1.14,silver,true)
  }
  railRun(m,north.pt(-24.1,11.537,3.53),north.pt(24.1,11.537,3.53),1.14,silver,true)
  north.box(0,10.342,3.61,10.04,1.09,.295,pale)
  north.sign(0,10.423,3.767,9.647,.913,'!John Lewis Student Center',graphite)
  north.box(0,21.43,.35,48.71,.51,1.19,trim,true)
  const east=m.frame(-116.89,50.743,Math.PI/2-.0083)
  east.panel(0,4.89,.231,59.36,16.86,WHITE,Skin.Curtain,15,3)
  east.box(0,20.63,1.316,60.29,1.287,2.98,0xa69d90,true,Skin.Vertical)
  east.box(0,10.52,1.18,60.16,.716,2.551,0xb7b5a5,true)
  for(let i=-3;i<=3;i++){
    const u=i*8.56
    east.box(u,10.93,1.296,3.614,10.51,2.11,0xa8a597,false,Skin.Vertical)
    east.box(u,5.14,.263,.517,5.46,.325,0xd4d0c9,true)
    east.box(u,15.65,1.938,8.66,.479,.617,0xb9bab3)
  }
  // Ground-level terrace. Leave the main east-west walkway unobstructed
  // and grade the step edges to meet the path without a lip.
  for(let i=0;i<5;i++){
    const z=74.03+i*1.425
    for(let j=0;j<11;j++){
      const x=-99.86+j*1.985
      const h=m.land.at(x,z)
      m.box(x,h-.338,z,1.99,.423,1.429,0xd5c9b4,0,true)
    }
  }
  for(const x of [-104.5,-79.22]){
    const y=m.land.at(x,76.35)
    m.box(x,y-.387,76.35,2.353,.79,5.614,0xccbb9f,0,true,Skin.Stone)
    m.box(x,y+.376,76.35,2.389,.113,5.64,trim)
    for(let j=0;j<5;j++)m.scene.put('shrub',x,y+.49,74.44+j*.963,j,.886,.695,.846)
  }
}

function ferst(m:Mesh){
  // High stage tower, lower side galleries and a deep arched entrance
  // framing the doors at the top of the mapped arts walk.
  const x=-173.75,z=-10.79,face=0xb05a42
  m.at(x,-43)
  m.box(-174,18.33,-59.2,28.15,8.66,28.78,0xaea89c,0,true,Skin.Vertical)
  m.box(-174,26.87,-59.2,28.74,.69,29.32,0xe5e2d2,0,true)
  m.at(x,-15)
  for(const s of [-1,1]){
    const a=x+s*11.87
    m.box(a,8.58,-13.31,14.828,9.526,1.161,face,0,true,Skin.Brick)
    m.panel(a,8.58,-12.71,14.84,9.54,0,face,Skin.Brick,3,2)
    m.box(a,17.81,-12.964,14.96,.19,.811,trim)
    m.box(a,18.44,-13.2,15.06,.26,1.488,trim,0,true)
    for(let j=0;j<3;j++){
      const cx=x+s*(7.24+4.36*j)
      m.panel(cx,10.63,-12.61,2.379,2.65,0,WHITE,Skin.Curtain,1,1)
      for(const side of [-1,1]){
        m.box(cx+1.211*side,10.54,-12.577,.122,2.86,.226,trim)
        m.box(cx,11.884+1.39*side,-12.58,2.57,.122,.311,trim)
      }
    }
    const b=x+3.789*s
    m.box(b,8.56,-12.435,2.338,10.213,3.292,face,0,true,Skin.Brick)
    m.panel(b,8.56,z+.028,2.338,10.213,0,face,Skin.Brick,1,3)
    m.box(b,13.246,z+.119,1.223,4.205,.219,graphite)
    m.panel(b,13.38,z+.236,1.053,3.933,0,WHITE,s>0?Skin.Pennant:Skin.Banner)
    const apex:V=[x,22.86,z],rim:V=[x+s*4.976,18.735,z]
    const rear:V=[x,22.86,z-9],side:V=[x+s*4.976,18.735,z-9]
    m.tri([x,18.72,z],rim,apex,face,Skin.Brick,false,[[0,0],[1,0],[0,1]])
    m.face(rim,side,rear,apex,0x778a85,Skin.Metal,3,1,s>0)
    if(s<0)m.hit(apex,rear,side,rim)
    m.beam(rim,apex,.173,trim,4)
  }
  // Recess the doors in the actual notch of the footprint, leaving
  // enough room to reach the last mapped point inside the arch.
  for(const s of [-1,1]){
    m.box(x+2.294*s,8.83,-12.933,.68,3.61,.79,graphite,0,true)
    m.box(x+1.932*s,9.21,-13.518,.106,3.263,1.858,0xb7bcb6)
  }
  m.panel(x,12.43,-12.704,5.251,6.24,0,0xb8ced1,Skin.Curtain,2,1)
  m.box(x,12.378,-12.51,5.35,1.201,.378,0x223337)
  m.sign(x,12.421,-12.292,5.231,1.115,0,'!Ferst Center')
  m.panel(x,9.071,-14.308,3.796,3.366,0,0xaad8c2,Skin.DarkDoor)
  const arc=(i:number,r:number,d=0):V=>[x+r*Math.cos(i*Math.PI/24),15.42+r*Math.sin(i*Math.PI/24),z+d]
  for(let i=0;i<24;i++){
    const a=arc(i,2.62),b=arc(i+1,2.62)
    m.face(a,b,arc(i+1,2.62,-2.28),arc(i,2.62,-2.28),0x75382b)
    m.face(a,arc(i,2.82),arc(i+1,2.82),b,i%2?0x8f3827:0x9d4331)
    m.face(arc(i,2.82),[a[0],18.78,z],[b[0],18.78,z],arc(i+1,2.82),face)
  }
  // A pair of rising stone ribbons on a granite plinth.
  const px=x-6.53,pz=-5.75,y=m.land.at(px,pz)
  m.box(px,y-.35,pz,2.309,.631,2.31,0xbab1a1,0,true)
  m.box(px,y+.281,pz,1.314,1.32,1.312,0xe2d6c6,0,true)
  m.box(px,y+1.019,pz+.663,.683,.287,.046,graphite)
  for(const sign of [-1,1]){
    const curve=(t:number):V=>[px+sign*.503*Math.sin(TAU*t),y+1.56+t*2.75,pz+.349*sign*Math.cos(TAU*t)]
    for(let i=0;i<28;i++)m.beam(curve(i/28),curve((i+1)/28),.285-i*.004,trim,7,.287-i*.004)
  }
}

function kendeda(m:Mesh){
  m.at(-204,-453)
  // Deep timber rafters support a photovoltaic canopy cantilevered over
  // a shaded western porch, with a daylight slot along the east edge.
  for(let i=0;i<13;i++){
    const z=-489.32+i*5.56+(i===4?1.82:0)
    m.box(-201,10.58,z,47.2,.55,.27,0xc6935b)
    if(i%2===0){
      const y=m.land.at(-221.6,z)
      m.box(-221.6,y-.35,z,.47,10.99-y,.48,0xc48e52,0,true)
      m.beam([-221.6,6.8,z],[-224.38,10.75,z],.244,0xd49a5d,4)
      m.beam([-221.6,6.8,z],[-217.17,10.75,z],.244,0xd49a5d,4)
    }
  }
  for(let i=0;i<8;i++){
    const x=-224.24+i*5.77
    if(i===6)continue
    m.box(x+2.78,11.22,-455.95,5.67,.31,69.13,0xa6afb5,0,true)
    m.face([x,11.6,-421.4],[x+5.53,11.6,-421.4],[x+5.53,12.07,-490.45],[x,12.07,-490.45],WHITE,Skin.Solar,3,28,true)
  }
  m.sign(-221.93,6.36,-447.3,18.81,1.16,-Math.PI*.5,'The Kendeda Building')
  for(let n=0;n<5;n++){
    const z=-471.97+n*9.32
    m.box(-224.17,m.land.at(-224,z),z,2.96,.53,6.81,0xc89c66,0,true,Skin.Wood)
  }
}

export function landmarks(m:Mesh,world:Data){
  clough(m);campanile(m,world);library(m);studentCenter(m);ferst(m);kendeda(m)
}
