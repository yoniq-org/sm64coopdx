import {area,bounds,Data,DEG,Point,Skin,TAU,toM,V} from '../src/geo'
import {GOLD,IVORY,Mesh,mix,NAVY,rectangle,ring,shade,WHITE,xyz} from './mesh'
import {railRun} from './roads'

const stone=0xb6b4ab, pale=0xe5e5df, iron=0x475664,brick=0xbc6346
const silver=0xccd1d6
const field=-4.8

// Rows run along local X, the field is in the local +Z direction. Each tread
// has its own floor in CoopDX. The small seat fronts are visual-only risers.
function seating(m:Mesh,x:number,z:number,yaw:number,bottom:number,w:number,back:number,d:number,rows:number,
    rise:number,golden:boolean,upper=false){
  const f=m.frame(x,z,yaw)
  const step=d/rows
  const edge=(n:number)=>w+(back-w)*n/rows
  const top=bottom+rise*rows
  const blocks=Math.max(1,Math.round(w/15))
  m.at(x,z)
  const barrier=upper?.97:Math.max(1.67,bottom-field+.08)
  f.box(0,bottom-barrier,.03,w,barrier+.04,.4,0x969e9f,true)
  if(!upper){
    // The waist-high front wall is jumpable. Broad stairs line up with aisles.
    const ascent=bottom-field
    for(let aisle=0;aisle<blocks;aisle++){
      const u=(aisle+.5-blocks*.5)*w/blocks
      for(let step=0;step<8;step++){
        const y=ascent*(8-step)/8
        f.box(u,field-.07,.47+step*.39,2.19,y+.07,.398,0xcfc7b8,true)
      }
    }
    // Foundations line the lower entrances. Leave open concourses at the ends.
    for(let side of [-1,1]){
      const u=(w/2-2)*side
      for(let i=0;i<4;i++){
        const v=-(.05+.234*i)*d,[px,pz]=f.p(u,v),ground=m.land.at(px,pz)-.2
        const h=bottom+i*rise*rows/4-ground
        if(h>0)f.box(u,ground,v,1.4,h,1.55,stone,true)
      }
    }
  }
  f.panel(0,bottom-.75,.25,w,.76,NAVY,Skin.Solid)
  for(let i=0;i<rows;i++){
    const a=edge(i)*.5,b=edge(i+1)*.5
    const z0=-i*step,z1=-(i+1)*step,y=bottom+rise*i
    const gold=golden&&i>3&&i<rows-2
    const skin=gold?Skin.SeatsGold:Skin.SeatsBlue
    m.face(f.pt(-a,y,z0),f.pt(a,y,z0),f.pt(b,y,z1),f.pt(-b,y,z1),0xf7f8f4,skin,Math.round(a*.85),1,true)
    f.panel(0,y-rise,z0,2*a,rise,gold?0xc7af7e:0xc3c4c3,Skin.Metal,Math.round(a*.16),1)
    // The seat boards project very slightly above the concrete walkway.
    m.at(x,z,true)
    const lip=y+rise*.39
    m.face(f.pt(-a,lip,z0-.17),f.pt(a,lip,z0-.17),f.pt(b,lip,z1+.24),f.pt(-b,lip,z1+.24),
      gold?0xc9b686:0xdde0dd,Skin.Solid)
    f.panel(0,y,z0-.17,2*a,rise*.39,gold?0xb49557:0x9ba7b1,Skin.Solid)
    for(let k=0;k<=blocks;k++){
      const bias=k/blocks*2-1,tz=(z0+z1)/2
      const cx=bias*(a-.75),ex=bias*(b-.75)
      m.face(f.pt(cx-.67,lip+.016,z0),f.pt(cx+.67,lip+.016,z0),f.pt(ex+.67,lip+.016,z1),f.pt(ex-.67,lip+.016,z1),
             0xd8d1bd,Skin.Stair)
      if(i%7===3&&i<rows-3&&k>0&&k<blocks){
        m.beam(f.pt(cx,y+.05,tz),f.pt(cx,y+.91,tz),.045,iron,5)
        m.beam(f.pt(cx,y+.91,tz),f.pt(ex,y+rise*2.37+.91,tz-2.37*step),.043,iron,5)
      }
    }
    m.at(x,z)
  }
  // Angled concrete slab below the stands, with exposed ribs and a gallery.
  const start=bottom-1.14,end=top-1.72
  m.face(f.pt(-back/2,end,-d),f.pt(back/2,end,-d),f.pt(w/2,start,0),f.pt(-w/2,start,0),stone,Skin.Concrete,w/6,d/5,true)
  for(const s of [-1,1]){
    const a=f.pt(s*w/2,start,0),b=f.pt(s*back/2,end,-d)
    const c=f.pt(s*back/2,top+.18,-d),q=f.pt(s*w/2,bottom+.21,0)
    if(s>0)m.face(a,b,c,q,pale,Skin.Concrete,d/4,1,true)
    else m.face(b,a,q,c,pale,Skin.Concrete,d/4,1,true)
  }
  f.box(0,end,-d,back,1.87,1.06,pale,true)
  const columns=Math.max(2,Math.floor(back/10))
  for(let i=0;i<=columns;i++){
    const u=(i/columns-.5)*(back-2.4),[px,pz]=f.p(u,-d+.8)
    const y=m.land.at(px,pz)-.4
    if(end>y){
      const setback=upper&&x===354.2&&u>27?3.485:.8
      f.box(u,y,-d+setback,1.34,end-y+.15,1.73,pale,true)
    }
    if(upper){
      const [bx,bz]=f.p(u*.92,-d*.45),g=m.land.at(bx,bz)-.52
      const ty=(bottom+top)*.5-1.01
      if(ty>g)f.box(u*.92,g,-d*.45,1.16,ty-g,1.29,pale,true)
      m.beam(f.pt(u*.92,ty,-d*.45),f.pt(u,end+.3,-d+.84),.64,stone,4)
      if(i<columns){
        const next=u+(back-2.4)/columns
        m.beam(f.pt(u,ty-.8,-d+1),f.pt(next,end-1,-d+1),.27,silver,4)
        m.beam(f.pt(next,ty-.8,-d+1),f.pt(u,end-1,-d+1),.27,silver,4)
        m.beam(f.pt(u,ty-.8,-d+1),f.pt(next,ty-.8,-d+1),.34,pale,4)
      }
    }
  }
  m.at(x,z,true)
  railRun(m,f.pt(-back*.5,top,-d),f.pt(back*.5,top,-d),1.23,iron,true)
  if(rows>15){
    for(let i=1;i<blocks;i++){
      const t=i/blocks-.5,k=Math.floor(rows*.66)
      const y=bottom+k*rise,u=t*edge(k)
      f.box(u,y,-k*step,3.43,1.09,2.85,stone)
      f.panel(u,y+.074,1.45-k*step,2.96,.91,0x273240,Skin.Solid)
      f.box(u,y+1.09,-k*step,3.65,.17,2.91,IVORY)
      railRun(m,f.pt(u-1.72,y+1.17,-k*step+1.27),f.pt(u+1.72,y+1.17,-k*step+1.27),.7,silver)
    }
  }
}
function lights(m:Mesh,x:number,z:number,base:number,h:number,yaw:number,banks=8){
  const f=m.frame(x,z,yaw)
  m.at(x,z)
  const [gx,gy,gz]=f.pt(0,base+h+.787,.68)
  m.scene.lights.push([Math.round(gx*10),Math.round(gy*10),Math.round(gz*10),1])
  m.pole(x,base,z,.231,h,0x9da9b0,8,true)
  f.box(0,base+h-.2,0,banks*.89+.75,2.1,.47,graphite)
  f.box(0,base+h-.43,.08,banks*.89+1.1,.17,1.28,0xa4adb6)
  m.at(x,z,true)
  for(let i=0;i<banks;i++)for(let j=0;j<2;j++){
    const u=(i-banks*.5+.5)*.885
    f.box(u,base+h+.885*j,.25,.765,.757,.248,iron)
    f.panel(u,base+h+.04+.885*j,.41,.674,.668,0xfff7cb,Skin.Light)
  }
}
const graphite=0x36424e
function football(m:Mesh){
  // Bobby Dodd has double decks on three sides. The narrower south stand
  // leaves both corners accessible from the ground-level concourse.
  seating(m,378,238.8,Math.PI/2,-3.25,119.6,128.6,29.2,36,.351,false)
  seating(m,447.65,238.8,-Math.PI/2,-3.25,113.1,124.5,25.2,32,.362,true)
  seating(m,412.7,178.73,0,-3.3,63.3,89,27.6,34,.385,false)
  seating(m,414.1,299.05,Math.PI,-3.45,59.42,67,16.8,21,.419,false)
  seating(m,354.2,238.52,Math.PI/2,11.58,123,133.4,28.85,32,.48,false,true)
  seating(m,462.42,238.75,-Math.PI/2,11.45,118,121.36,21.22,26,.51,false,true)
  seating(m,402.31,151.96,0,13.44,92.65,102.67,32.42,38,.508,false,true)
  // The west grandstand's enclosed press suite and the east club deck.
  m.at(342,239)
  m.box(328.81,13.65,238.68,9.4,11.1,126.45,0xdddccf,0,true,Skin.Laboratory)
  m.box(327.63,25.13,239.29,7.14,5.11,91.25,0xc7c6bc,0,true)
  m.panel(331.28,26.01,239.29,90.52,3.58,Math.PI/2,WHITE,Skin.Curtain,24,1)
  m.box(328.2,30.14,239.29,8.45,.62,94.46,IVORY,0,true)
  m.sign(332.5,28.89,239.25,33.47,1.78,Math.PI/2,'Georgia Institute of Technology')
  m.at(469,239)
  m.box(469.45,8.27,239.5,7.04,3.29,119,0xb6b5ac,0,true)
  m.panel(465.87,8.42,239.5,118.44,2.67,-Math.PI/2,WHITE,Skin.LowerGlass,29,1)
  for(const [x,y,z,yaw,w] of [[354.48,10.49,238.52,90,122],[462.09,10.51,238.75,-90,114],[402.3,12.38,152.35,0,89]]){
    m.at(x,z)
    const f=m.frame(x,z,yaw*DEG)
    f.box(0,y-.6,0,w,1.9,.29,NAVY)
    for(let i=-2;i<=2;i++){
      f.sign(i*w*.194,y-.53,.17,w*.173,1.73,i%2?'Yellow Jackets':'Georgia Tech')
    }
  }
  // South scoreboard and end-zone pylons.
  m.at(414,306)
  for(const z of [183.97,293.72]){
    const k=z<200?1:-1
    const sy=field+3.05
    m.pole(414,field,z-k*1.83,.155,2.83,GOLD,7,true)
    m.pole(414,field,z-k*1.83,.35,1.79,NAVY,9)
    m.beam([414,sy-.32,z-k*1.83],[414,sy,z],.164,GOLD,7)
    m.beam([411.17,sy,z],[416.83,sy,z],.103,0xffdb25,7)
    for(const s of [-1,1]){
      m.pole(414+s*2.83,sy,z,.098,9.14,0xffdc30,6)
      m.pole(414+s*2.83,sy+9.1,z,.117,.35,0xff721e,6)
      m.pole(414+s*24.35,field,z,.07,.55,0xf35318,5)
    }
  }
  for(let i=-1;i<=1;i++){
    m.box(414+i*13.79,4.19,318.22,1.78,18.27,1.52,0x56616a,0,true)
  }
  m.box(414,11.69,318,36.8,14.94,1.85,graphite,0,true)
  m.panel(414,12.24,316.984,35.74,13.75,Math.PI,WHITE,Skin.Score)
  m.sign(414,15.69,318.99,31.34,5.49,0,'Georgia Tech')
  const f=m.frame(414,317.26,Math.PI)
  f.box(0,26.64,0,37.52,.56,2.28,NAVY)
  for(const [x,z] of [[381,172],[447,171],[380,300],[448,301],[482,186],[484,291],[327,186],[327,288]]){
    const yaw=Math.atan2(414-x,238.5-z)
    lights(m,x,z,Math.max(-3.8,m.land.at(x,z)-.31),x>465||x<340?31.9:33.8,yaw,11)
  }
  m.at(345,240)
  // A brick perimeter encloses the service level, with open access bays.
  for(const [x,z,yaw,n,floor] of [[482.33,237,90,7,-2],[401,117.3,180,6,-5],[331.6,239,-90,8,5]]){
    const side=m.frame(x,z,yaw*DEG)
    m.at(x,z)
    const w=n*15.4
    side.box(0,floor+10.94,0,w,1.13,4.65,pale,true)
    side.box(0,floor+12.07,0,w,1.87,1.26,NAVY,true)
    side.sign(0,floor+12.13,.67,w*.35,1.76,'Bobby Dodd Stadium')
    for(let i=0;i<n;i++){
      const a=(i+.5-n*.5)*15.4
      side.box(a,floor,-.45,8.1,11.15,2.92,brick,true,Skin.Brick)
      side.box(a,floor+10.56,-.38,8.8,.42,3.19,pale)
      side.panel(a,floor+6.89,1.057,6.5,3.48,WHITE,Skin.Grid,4,1)
      side.panel(a,floor+3.55,1.067,2.1,2.19,WHITE,Skin.Icon)
    }
  }
  m.at(410,245,true)
  // Sideline benches, padded boards and the player tunnel.
  for(const s of [-1,1]){
    const x=414+30.31*s
    for(let k=-2;k<=2;k++){
      const z=238.84+k*10
      m.box(x,field+.43,z,.62,.12,6.5,pale,0,true)
      for(let j=-1;j<=1;j++)m.box(x,field,z+j*2.74,.74,.45,.13,iron)
      m.box(x+s*.24,field+.53,z,.09,.41,6.42,iron)
    }
  }
  m.sign(383.42,-1.83,175.77,10.12,1.05,0,'Home of the Jackets')
  for(let i=0;i<10;i++){
    const x=393.23+4.62*i
    m.pole(x,4.95,316,.068,5.6,silver,6)
    m.panel(x+.92,9.28,315.97,1.86,1.25,Math.PI,WHITE,Skin.Flag)
  }
}

export function stadiums(m:Mesh,world:Data){
  football(m);arena(m);athletics(m);baseball(m,world);sportsCourts(m,world)
  softball(m,world);byers(m)
}
function arena(m:Mesh){
  const x=421.34,z=-666.65
  m.at(x,z)
  m.frustum(x,3.41,z,41.95,40.98,3.6,48,0xd2cbbe,true,41.95,0,Skin.Vertical)
  const count=48,step=11,at=(i:number,k:number):V=>{
    const a=i*TAU/count,r=41.3*(1-k/step)
    return [x+Math.cos(a)*r,7.05+13.46*(1-(r/41.3)**2),z+Math.sin(a)*r]
  }
  for(let i=0;i<count;i++){
    for(let j=0;j<step;j++){
      const a=at(i+1,j),b=at(i,j),c=at(i,j+1),d=at(i+1,j+1)
      m.face(a,b,c,d,i%2?0xcddae1:0xd3e1e7,Skin.Solid,1,1,true)
      if(i%2===0)m.beam(b,c,.108,0x748a96,4)
    }
    const a=i*TAU/count
    if(i%2===0){
      const u=x+Math.cos(a)*48.5,v=z+Math.sin(a)*48.5
      const f=m.frame(u,v,Math.PI/2-a)
      const y=m.land.at(u,v)
      if(y<2.5){
        f.box(0,y-.11,.14,.78,3.72-y,.81,brick,false,Skin.Brick)
        f.box(0,3.36,.19,1.1,.35,.92,IVORY)
      }
    }
  }
  m.frustum(x,19.66,z,8.34,8.34,1.86,28,0x384f5b,true)
  m.frustum(x,21.45,z,9.2,8.68,.43,28,0xe9eee9,true)
  // Projecting canopy and glass ticket doors on the 10th Street side.
  m.at(x,-717)
  const gate=m.frame(421.72,-716.358,Math.PI-.012)
  gate.box(0,-9.75,-1.19,31.785,14.764,3.483,0x445864,true)
  gate.panel(0,-7.97,.68,31.667,12.436,WHITE,Skin.Curtain,12,3)
  gate.box(0,-3.648,.86,31.79,.96,.746,iron,true)
  gate.sign(0,-3.519,1.263,15.883,.815,'!M C C A M I S H    P A V I L I O N')
  for(let i=-7;i<=7;i++){
    gate.box(i*1.995,-8.97,.777,.076,13.399,.118,silver)
    if(Math.abs(i)<6)gate.panel(i*1.995,-7.777,.806,1.901,4.159,WHITE,Skin.DarkDoor)
  }
  // The eave fans out from the facade and returns at both corners.
  const edge=(i:number,d:number,h:number):V=>gate.pt((i-10)*2.01,4.61+h,d*(1-.00592*(i-10)**2))
  for(let i=0;i<20;i++){
    const a=edge(i,6.922,0),b=edge(i+1,6.922,0)
    m.face(a,b,edge(i+1,6.922,.714),edge(i,6.922,.714),silver,Skin.Metal,1,1,true)
    m.face(edge(i,-4.423,0),edge(i+1,-4.423,0),b,a,iron,Skin.Metal,1,1,true)
    m.face(edge(i,6.922,.714),edge(i+1,6.922,.714),edge(i+1,-4.423,.714),edge(i,-4.423,.714),pale,Skin.Roof,1,2,true)
    if(i%2===0){
      const [u,h,v]=edge(i,5,0)
      m.pole(u,h-.097,v,.187,.1,IVORY,7)
    }
  }
  for(const s of [-1,1]){
    gate.box(17.13*s,-8.956,-.447,3.746,13.566,2.141,brick,true,Skin.Brick)
    gate.panel(16.958*s,-1.857,.717,3.352,3.323,WHITE,Skin.Icon)
    for(const du of [9.58,13.671])gate.box(du*s,-9.328,1.537,.31,14.014,.366,silver,true)
    const [a,b]=gate.p(12.673*s,8.281)
    m.scene.put('banner',a,m.land.at(a,b),b,s>0?0:Math.PI)
  }
  m.at(x,-666)
  for(let i=0;i<6;i++){
    const a=i*TAU/6
    m.box(x+Math.cos(a)*45,3.5,z+Math.sin(a)*45,5.15,1.46,3.65,0xb8c1c3,Math.PI/2-a,true,Skin.Louver)
  }
}

function vaulted(m:Mesh,x:number,z:number,angle:number,y:number,w:number,d:number,h:number,solar=false){
  m.at(x,z)
  const f=m.frame(x,z,angle),count=24
  const p=(u:number,i:number,delta=0)=>f.pt(u,y+Math.sin(i*Math.PI/count)*h+delta,(i/count-.5)*d)
  for(let i=0;i<count;i++){
    m.face(p(-w/2,i+1),p(w/2,i+1),p(w/2,i),p(-w/2,i),0xefece0,Skin.Metal,19,1,true)
    m.beam(p(-w/2,i,.05),p(w/2,i,.05),.082,0x939da1,4)
    for(const s of [-1,1]){
      const u=w*.5*s
      m.beam(p(u,i),p(u,i+1),.38,silver,6)
      const c=f.pt(u,y,(i/count-.5)*d),n=f.pt(u,y,((i+1)/count-.5)*d)
      if(s<0)m.face(c,n,p(u,i+1),p(u,i),0xa8b3b5,Skin.Vertical,1,2,true)
      else m.face(n,c,p(u,i),p(u,i+1),0xa8b3b5,Skin.Vertical,1,2,true)
    }
    if(solar&&i>=4&&i<19&&i!==11&&i!==12){
      for(let j=0;j<6;j++){
        const a=(j/6-.5)*(w-9),b=a+(w-14)/6
        m.face(p(a,i+.96,.17),p(b,i+.96,.17),p(b,i+.07,.25),p(a,i+.07,.25),WHITE,Skin.Solar,11,1)
      }
    }
  }
  for(let i=0;i<14;i++){
    const u=(i/13-.5)*w
    for(const k of [0,1,2,3,20,21,22,23])m.beam(p(u,k,.3),p(u,k+1,.3),.245,0xe9eeee,5)
  }
}
function athletics(m:Mesh){
  recreation(m)
  vaulted(m,222.1,-461.59,-91.85*DEG,11.6,107.21,73.6,8.23)
  brock(m)
  // Goals and field lights at the Stamps turf complex.
  for(const x of [-682.5,-594,-588,-499.7]){
    const z=-237+(x+591)*.066
    const side=x< -630||x===-588?1:-1
    const a=m.frame(x,z,-Math.PI*.5*side-3.8*DEG)
    a.box(0,12.78,0,7.52,.118,.132,WHITE)
    for(const s of [-1,1]){
      a.box(3.68*s,10.3,0,.12,2.55,.12,WHITE,true)
      m.beam(a.pt(3.68*s,10.32,2.14),a.pt(3.68*s,12.81,0),.076,WHITE,6)
    }
    m.face(a.pt(-3.68,10.4,2.13),a.pt(3.68,10.4,2.13),a.pt(3.68,12.8,0),a.pt(-3.68,12.8,0),WHITE,Skin.Fence,3,1)
  }
  for(let i=0;i<4;i++)for(const s of [-1,1]){
    const x=-675+i*55.1,z=-237+(x+591)*.066+s*37.43
    lights(m,x,z,m.land.at(x,z),19.19,s<0?0:Math.PI,5)
  }
  m.at(238,-608)
  for(let j=0;j<14;j++){
    const z=-614.18-j*.72
    // Leave an access aisle between the two banks of seats.
    const mid=220.8+(z+620.4)*(z> -620.4?1.16:2.98),margin=z> -619.58?2.541:4.628
    const l=mid-margin,r=mid+margin
    for(const [x,w] of [[(202+l)/2,l-202],[(274+r)/2,274-r]]){
      m.box(x,-10.61,z,w,1.95+j*.298,.73,j%3===0?IVORY:0xbdb3a4,0,true)
      m.box(x,-8.65+j*.298,z,w,.17,.37,NAVY)
    }
  }
  // Stadium supports at the northern running track.
  for(const x of [172,303])for(const z of [-598,-527])lights(m,x,z,-10.2,17.1,Math.atan2(237-x,-560-z),5)
}
function baseball(m:Mesh,world:Data){
  m.at(219,-299)
  const footprint=world.buildings.find(p=>p.id==='r3156682')!
  m.slab(footprint.xy.map(toM),-10.1,-6.98,brick,stone,Skin.Brick,true)
  // The three legs of Russ Chandler Stadium face the infield.
  const sections=[[205.82,-295.7,125.7,26,31,14.3,18],[213.4,-331.1,69.2,47.1,51.8,10.32,13],
                  [242,-288.43,180,47.22,48.8,7.27,9]]
  for(const [x,z,yaw,w,bw,d,n] of sections)seating(m,x,z,yaw*DEG,-6.54,w,bw,d,n,.39,false)
  const f=m.frame(193.6,-287.32,125.7*DEG)
  f.box(0,-8.47,0,32.8,12.14,4.32,brick,true,Skin.Brick)
  f.panel(0,.29,2.21,30,3.22,WHITE,Skin.Curtain,8,1)
  f.box(0,3.59,5.84,36.52,.48,16.14,0x4a5355,true)
  f.sign(0,2.75,14.04,24,1.47,'Russ Chandler Stadium')
  const path:Point[]=[[220,-288.3],[314,-286.7],[314.6,-358.5],[310.6,-369.8],[293.9,-387.6],[283.7,-392.7],[238.9,-394.2],[236.6,-383.8],[218.3,-344.8]]
  for(let i=0;i<path.length-1;i++){
    const p=path[i],q=path[i+1],a=xyz(p,-8.15),b=xyz(q,-8.15)
    const c=xyz(q,-4.41),d=xyz(p,-4.41)
    m.at((p[0]+q[0])/2,(p[1]+q[1])/2)
    m.face(a,b,c,d,0x254e46,Skin.Solid,1,1,true);m.hit(b,a,d,c)
    m.beam(c,d,.135,GOLD,5)
  }
  m.at(298,-372)
  m.box(303,-7.93,-371,15.63,15.26,1.22,iron,-.77,true)
  m.sign(302,-1.8,-370,14.28,4.89,-.77,'Yellow Jackets')
  m.sign(302,3.69,-370,14.28,2.65,-.77,'+Georgia Tech Baseball')
  for(const [x,z] of [[222,-343],[252,-286],[307,-281],[225,-384],[200,-301]])lights(m,x,z,-8.1,22,Math.atan2(258-x,-342-z),5)
}

function sportsCourts(m:Mesh,world:Data){
  const peters=world.buildings.find(b=>b.id==='w42706659')!
  m.at(353,-46)
  const loop=peters.xy.map(toM)
  for(let i=0;i<loop.length;i++)railRun(m,xyz(loop[i],-2.71),xyz(loop[(i+1)%loop.length],-2.71),1.28,iron,true)
  for(const a of world.areas){
    if(a.k!=='pitch'||!['tennis','pickleball','basketball','volleyball','beachvolleyball'].includes(a.tg||''))continue
    const points=a.xy.map(toM),{x,z}=bounds(points)
    const deck=x>310&&x<390&&z> -120&&z<62
    if(!deck&&(x< -1250||x>1250||z< -1190||z>790))continue
    const basket=a.tg==='basketball'
    const pitch=a.tg==='pickleball'
    let yaw=0,max=0
    for(let i=0;i<points.length;i++){
      const [u,v]=points[i],[r,t]=points[(i+1)%points.length]
      const length=Math.hypot(r-u,t-v)
      if(length>max){max=length;yaw=Math.atan2(r-u,t-v)}
    }
    const f=m.frame(x,z,yaw)
    const sides=points.map(([u,v])=>Math.abs((u-x)*Math.cos(yaw)-(v-z)*Math.sin(yaw)))
    const w=Math.min(Math.max(...sides),basket?7.64:pitch?3.05:5.5)
    const d=Math.min(max*.5,basket?14.1:pitch?6.69:11.9)
    const y=deck?-2.63:m.land.at(x,z)+.029
    m.at(x,z)
    if(deck){
      f.box(0,-2.69,0,w*2+2,.06,d*2+3.1,basket?0xb97b63:0x568b69)
      f.box(0,y,0,w*2,.04,d*2,basket?0xb77b52:0x3e7e9f)
      // The painted playing surface sits above the raw concrete deck.
      // Match both skins with walkable tops and no internal vertical seams.
      for(const [r,l,h] of [[w+1,d+1.55,y],[w,d,y+.04]])
        m.hit(f.pt(-r,h,l),f.pt(r,h,l),f.pt(r,h,-l),f.pt(-r,h,-l))
      f.box(0,y+.05,0,w*2,.01,.121,WHITE)
      for(const side of [-1,1]){
        f.box(w*side,y+.05,0,.1,.01,d*2,WHITE)
        f.box(0,y+.05,d*side,2*w,.01,.1,WHITE)
        if(!basket){
          f.box(w*.76*side,y+.05,0,.1,.01,d*2,WHITE)
          f.box(0,y+.05,d*.55*side,w*1.51,.01,.12,WHITE)
        }else{
          f.box(0,y+.061,(d-2.8)*side,4.86,.011,5.6,NAVY)
          // Three-point arc with straight tails to the baseline.
          const arc=(i:number)=>{
            const a=Math.PI*(i/28-.5)
            return f.pt(Math.sin(a)*6.55,y+.07,(d-1.56-Math.cos(a)*6.55)*side)
          }
          for(let i=0;i<28;i++)m.beam(arc(i),arc(i+1),.056,IVORY,4)
          for(const s of [-1,1])f.box(s*6.55,y+.052,(d-.785)*side,.105,.017,1.57,IVORY)
          const [cx,cz]=f.p(0,(d-5.6)*side)
          const r=ring(cx,cz,1.88,28)
          for(let i=0;i<r.length;i++)m.beam(xyz(r[i],y+.08),xyz(r[(i+1)%r.length],y+.08),.05,IVORY,4)
        }
      }
      if(!basket)f.box(0,y+.05,0,.1,.01,d*1.1,WHITE)
    }
    if(basket){
      for(const s of [-1,1]){
        const v=(d+.52)*s
        f.box(0,y-.24,v,.17,3.89,.18,graphite,true)
        f.box(0,y+3.42,v-.61*s,.19,.18,1.24,graphite)
        f.box(0,y+2.99,v-1.16*s,1.82,1.04,.105,IVORY)
        f.box(0,y+3.12,v-1.229*s,.75,.53,.035,0xd8512a)
        f.box(0,y+3.18,v-1.263*s,.65,.414,.027,WHITE)
        const [px,pz]=f.p(0,v-1.58*s)
        const net=ring(px,pz,.252,10)
        for(let i=0;i<10;i++){
          m.beam(xyz(net[i],y+3.08),xyz(net[(i+1)%10],y+3.08),.021,0xe13d18,4)
          m.beam(xyz(net[i],y+3.08),[px+(net[i][0]-px)*.63,y+2.69,pz+(net[i][1]-pz)*.63],.012,WHITE,3)
        }
      }
    }else{
      const h=a.tg?.includes('volley')?2.43:.96
      for(const s of [-1,1])f.box((w+.3)*s,y-.29,0,.078,h+.38,.11,iron,true)
      f.panel(0,y+Math.max(.045,h-1),0,2*w+.6,Math.min(.96,h),0x415465,Skin.Fence,5,1,true)
      f.box(0,y+h,0,2*w+.62,.068,.066,WHITE)
    }
  }
}

function softball(m:Mesh,world:Data){
  // Local X follows the first-base line, local Z follows third. The mapped
  // grandstand is a stepped fan, with space for the dugouts on either side.
  const yaw=-.219,base=-1.45
  const f=m.frame(383.31,-498.84,yaw)
  const plan=world.buildings.find(b=>b.id==='w42726481')!
  m.at(376,-508)
  const full=plan.xy.map(toM)
  const edge:Point[]=[[6.829,-10.074],[-1.921,-8.953],[-3.392,-8.39],[-6.874,-5.06],[-8.11,-1.227],[-8.161,6.097]]
  const concourse=[...full.slice(0,9),...edge.map(([u,v])=>f.p(u,v)),...full.slice(13)]
  m.slab(full,-2.64,-.971,brick,0xc0bab2,Skin.Brick,true)
  m.slab(concourse,-.983,-.427,brick,stone,Skin.Brick,true)
  const stairway=(a:Point,b:Point,width:number)=>{
    const [x,z]=f.p(...a)
    const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
    const s=m.frame(x,z,yaw+Math.atan2(dx,dz))
    for(let i=0;i<4;i++){
      const y=-.97+(i+1)*.136
      s.box(0,-1.137,length*(i+.5)/4,width,y+1.137,length/4+.016,0xe0d7c7,true)
      s.box(0,y-.014,length*i/4,width,.025,.062,0xd7b24f)
    }
  }
  // Transition from the two outer paths onto the main platform.
  f.box(-9.031,-1.026,6.564,1.926,.405,.963,0xcbc5b9,true)
  f.box(7.351,-1.026,-10.765,1.157,.414,2.269,0xcbc5b9,true)
  stairway([-6.317,5.074],[-8.307,4.94],1.766)
  stairway([-5.767,-2.895],[-7.886,-3.771],1.587)
  stairway([-.956,-7.711],[-1.571,-9.365],1.634)
  stairway([5.731,-8.026],[6.012,-10.271],1.78)
  const fieldWall:Point[]=[[-4.422,6.025],[-4.39,-1.546],[.034,-6.045],[6.782,-6.097]]
  for(let i=1;i<fieldWall.length;i++){
    const point=(k:number,y:number)=>f.pt(fieldWall[k][0],y,fieldWall[k][1])
    const a=point(i-1,.158),b=point(i,.158)
    m.face(point(i-1,-1.55),point(i,-1.55),b,a,NAVY,Skin.Solid,1,1,true)
    m.hit(b,a,point(i-1,-1.55),point(i,-1.55))
    m.beam(a,b,.092,silver)
  }
  // Two rows of field seats between the four access stairs.
  for(const [a,b,p,q] of [
    [[-6.842,3.818],[-6.716,-1.914],[-8.121,3.889],[-7.602,-2.359]],
    [[-5.181,-4.013],[-1.959,-7.284],[-6.294,-4.728],[-2.685,-8.23]],
    [[.326,-8.626],[4.68,-8.626],[.198,-9.308],[4.853,-9.886]],
  ]){
    const strip=(a:number[],b:number[],k:number,y:number)=>f.pt(a[0]+(b[0]-a[0])*k,y,a[1]+(b[1]-a[1])*k)
    for(let j=0;j<2;j++){
      const y=-.776+j*.241
      const A=strip(a,p,j*.5,y),B=strip(b,q,j*.5,y)
      m.face(A,B,strip(b,q,j*.5+.5,y),strip(a,p,j*.5+.5,y),WHITE,Skin.SeatsBlue,3,1,true)
      m.face(strip(a,p,j*.5,y-.237),strip(b,q,j*.5,y-.237),B,A,stone)
      m.beam(A,B,.068,silver,4)
    }
  }
  // An open concourse follows the fan between the low field seats and
  // covered bleachers. Its entrances line up with the paths on both sides.
  {
    const front:Point[]=[[-10.646,4.94],[-10.432,-4.06],[-4.172,-10.719],[5.741,-12.093]]
    const back:Point[]=[[-16.31,5.04],[-16.32,-6.18],[-5.01,-18.024],[5.88,-18.124]]
    const rows=12,rise=.324,y0=-.217
    const bottom=y0+rise*.41,top=y0+rise*(rows-.7)
    const seat=(i:number,r:number,y:number)=>{
      const o=front[i],p=back[i]
      return f.pt(o[0]+(p[0]-o[0])*r/rows,y,o[1]+(p[1]-o[1])*r/rows)
    }
    for(let i=0;i<3;i++){
      const a=seat(i,0,y0),b=seat(i+1,0,y0)
      m.face(seat(i,0,-1.86),seat(i+1,0,-1.86),b,a,stone,Skin.Solid,1,1,true)
      m.beam(a,b,.062,GOLD)
      for(let k=0;k<rows;k++){
        const y=y0+k*rise
        const p=seat(i,k,y),q=seat(i+1,k,y),u=seat(i+1,k+1,y),v=seat(i,k+1,y)
        m.face(p,q,u,v,WHITE,Skin.SeatsBlue,4,1,true)
        m.face(seat(i,k,y-rise),seat(i+1,k,y-rise),q,p,stone)
        m.at(376,-508,true)
        const edge=seat(i,k+.22,y+.073),end=seat(i+1,k+.22,y+.073)
        m.face(edge,end,seat(i+1,k+.59,y+.073),seat(i,k+.59,y+.073),0xb9c4c7)
        m.beam(edge,end,.066,0x6a7985,4)
        m.at(376,-508)
      }
      const l=seat(i,rows,top),r=seat(i+1,rows,top)
      // Close the rear below the last row on the concourse side.
      m.face(r,l,seat(i,rows,-1.19),seat(i+1,rows,-1.19),brick,Skin.Brick,3,1,true)
      m.hit(l,r,seat(i+1,rows,-1.19),seat(i,rows,-1.19))
      railRun(m,l,r,1.11,iron,true)
      if(i===1)continue
      // Lightweight covered bleachers at each end of the press box.
      for(const k of [i,i+1])m.beam(seat(k,rows,3.27),seat(k,rows,7.01),.141,iron,6)
      m.face(seat(i,.7,7.34),seat(i+1,.7,7.34),seat(i+1,rows+1,6.796),seat(i,rows+1,6.796),
        0x874b3e,Skin.Metal,4,2,true)
      m.beam(seat(i,.7,7.34),seat(i+1,.7,7.34),.177,0x704332,4)
    }
    for(const i of [0,3]){
      const p=seat(i,rows,top),q=seat(i,0,bottom),a=seat(i,0,-1.54),b=seat(i,rows,-1.54)
      m.face(q,p,b,a,stone,Skin.Concrete,4,1,true)
      m.hit(a,b,p,q);railRun(m,q,p,1.092,iron,true)
    }
  }
  const box=m.frame(...f.p(-11.67,-13.25),yaw+Math.PI/4)
  box.box(0,-.58,0,16.63,8.45,4.506,0xba7457,true,Skin.Brick)
  box.panel(0,4.279,2.267,16.16,3.082,WHITE,Skin.Curtain,5,1)
  box.box(0,7.876,.591,17.274,.306,6.063,0x5b6372,true)
  box.sign(0,7.071,3.67,16.72,1.347,'Georgia Tech Softball')
  m.sign(...box.pt(0,3.968,-2.281),13.01,.92,yaw+Math.PI*1.25,'Shirley Clements Mewborn Field')
  for(const [u,v,bearing,w] of [[15.41,-7.46,yaw,13.45],[-5.77,14.02,yaw+Math.PI/2,12.47]]){
    const g=m.frame(...f.p(u,v),bearing)
    g.box(0,base-.28,-1.26,w,3.14,.269,brick,true,Skin.Brick)
    g.box(0,base+2.778,0,w+.28,.218,3.395,NAVY,true)
    g.box(0,base+2.97,0,w+.41,.167,3.504,pale)
    g.sign(0,base+2.53,1.72,w*.757,.565,'Georgia Tech')
    for(let s of [-1,1])g.box(s*(w*.5-.128),base-.124,0,.262,3.067,2.883,brick,true,Skin.Brick)
    g.box(0,base+.424,-.55,w-.29,.132,.58,stone,true)
    g.box(0,base-.226,1.432,w-2.96,1.197,.257,NAVY,true)
    g.panel(0,base+.021,1.571,1.13,.882,WHITE,Skin.Reck)
  }
  // Leave the two field gates at the ends of the dugouts open.
  const boundary:Point[]=[[-4.18,22.67],[-.7,59.1],[25.9,59.2],[34.2,57.3],[47.1,50],
    [56.5,38.8],[61.3,23.8],[60.5,-3.1],[34.78,-6.12],[31.48,-6.51],[26.4,-7.1]]
  for(let i=1;i<boundary.length;i++){
    const p=boundary[i-1],q=boundary[i]
    if(p[0]===34.78){
      // Open gate to the stair on the first-base side.
      const gate=m.frame(...f.p(33.13,-6.315),yaw-.1176)
      for(const s of [-1,1]){
        gate.box(s*1.654,base-.17,0,.189,3.328,.191,iron,true)
        gate.box(s*1.632,base+.031,-.682,.077,2.389,1.33,NAVY,true)
      }
      gate.box(0,base+2.636,0,3.575,.747,.249,NAVY,true)
      gate.sign(0,base+2.666,.135,3.227,.658,'Georgia Tech')
      continue
    }
    const a=f.pt(p[0],base-.38,p[1]),b=f.pt(q[0],base-.38,q[1])
    const c=f.pt(q[0],base+2.452,q[1]),d=f.pt(p[0],base+2.452,p[1])
    m.at(a[0],a[2])
    m.face(a,b,c,d,0x1c3b56,Skin.Solid,1,1,true);m.hit(b,a,d,c)
    m.beam(d,c,.115,GOLD,6)
  }
  m.at(415,-438)
  const scoreboard=m.frame(...f.p(36.81,57.73),yaw-Math.PI+.482)
  for(const u of [-5,5])scoreboard.box(u,base-.92,0,.412,8.52,.536,iron,true)
  scoreboard.box(0,base+3.738,0,13.24,6.246,1.075,iron,true)
  scoreboard.panel(-3.73,base+4.46,.586,4.88,4.88,WHITE,Skin.Icon)
  scoreboard.sign(2.541,base+7.031,.596,7.68,1.63,'+Yellow Jackets')
  scoreboard.sign(2.541,base+5.19,.596,7.68,1.681,'Georgia Tech')
  for(const [u,v] of [[-2,59.5],[61.4,-2]]){
    const p=f.p(u,v);m.pole(p[0],base-.37,p[1],.087,12.64,GOLD,7,true)
  }
  for(const [u,v] of [[-16.36,8.72],[-4.783,49.64],[18.81,-12.34],[49,-6.99]]){
    const [x,z]=f.p(u,v)
    lights(m,x,z,m.land.at(x,z)-.354,18.475,Math.atan2(403-x,-469-z),4)
  }
}

function byers(m:Mesh){
  // The indoor hall has a shallow barrel roof. The four northern and six
  // southern courts are already painted from the surveyed outlines.
  const a=-.02669,y=-10.9
  vaulted(m,280.02,-722.55,a,-.383,92.51,36.892,1.77)
  const hall=m.frame(279.47,-704.367,a)
  hall.box(0,-11.37,.114,91.5,4.248,.772,0xad6144,true,Skin.Brick)
  hall.panel(0,-9.118,.541,86.414,1.781,WHITE,Skin.Louver,23,1)
  hall.sign(2,-6.577,.553,26.71,1.675,'Ken Byers Tennis Complex')
  hall.box(30,-11.34,3.856,19.62,4.792,7.753,brick,true,Skin.Brick)
  hall.panel(30,-10.964,7.804,16.824,3.726,WHITE,Skin.LowerGlass,5,1)
  hall.box(30,-6.751,4.977,21.46,.514,9.824,pale,true)
  hall.panel(30,-10.934,7.843,3.781,2.854,WHITE,Skin.WhiteDoor)
  const f=m.frame(231.47,-700.37,a)
  const blue=0x223955
  const fence=(u:number,v:number,s:number,t:number,h=3.5)=>{
    const len=Math.hypot(s-u,t-v)
    const p=f.pt(u,y-.256,v),q=f.pt(s,y-.256,t),r=f.pt(s,y+h,t),l=f.pt(u,y+h,v)
    m.at(p[0],p[2])
    m.face(p,q,r,l,blue,Skin.Solid,1,1,true)
    m.hit(q,p,l,r)
    m.beam(l,r,.076,iron,5)
    m.at(p[0],p[2],true)
    const n=Math.ceil(len/5)
    for(let i=0;i<=n;i++)m.beam(mix(p,q,i/n),mix(l,r,i/n),.068,iron,4)
    const logos=Math.round(len/14.54)
    for(let i=0;i<logos;i++){
      const u=(i+.5)/logos
      const [x,_,z]=mix(p,q,u)
      const yaw=Math.atan2(p[2]-q[2],q[0]-p[0])
      for(const side of [-1,1])m.panel(x+Math.sin(yaw)*side*.08,y+.888,z+Math.cos(yaw)*side*.08,
        2.51,1.77,yaw+(side<0?Math.PI:0),WHITE,Skin.Reck)
    }
  }
  // Gate lanes down both sides and beside the scorer's platform.
  fence(0,.5,61.43,.5)
  fence(.228,3.1,.228,35.5)
  fence(61.77,3.29,61.77,34.76)
  fence(1.51,37.19,63.06,37.19)
  fence(65.94,37.19,92.127,37.19)
  fence(.113,39.81,.113,71.88)
  fence(92.68,39.664,92.68,71.88)
  fence(.631,74.342,91.31,74.342)
  for(const [u,v] of [[.01,1.181],[31.012,.973],[63.027,1.885],[.12,37.181],
                       [31.002,37.507],[62.664,37.559],[93,37.611],[.664,74],[32,74],[60.78,74],[93,74]]){
    const [x,z]=f.p(u,v)
    lights(m,x,z,m.land.at(x,z)-.185,13.586,v>50?a+Math.PI:a,3)
  }
  for(const [x,z] of [[19,18.31],[33.6,18.31],[48.2,18.31],
    [18.54,55.77],[32.99,55.77],[47.57,55.77],[62.193,55.77],[76.568,55.77]]){
    const [px,pz]=f.p(x,z)
    m.at(px,pz,true)
    m.scene.put('bench',px,y,pz,a+Math.PI/2,.829)
    m.obstacle(px,y,pz,1.7,.5,.48,a+Math.PI/2)
    f.box(x+.098,y+1.286,z,.981,.104,.912,stone)
    f.box(x+.102,y+.078,z,.132,1.215,.154,iron)
    f.box(x+.099,y+1.378,z,.593,.135,.489,NAVY)
  }
  // Small east gallery outside the four-court bank.
  for(let j=0;j<6;j++)f.box(62.324+j*.763,y-.26,20.114,.8,.42+j*.304,28.127,stone,true)
  railRun(m,f.pt(66.6,y+1.627,6.4),f.pt(66.6,y+1.627,33.93),1.11,iron,true)
  m.at(283,-701)
  hall.box(2,-9.46,5.05,14.62,3.846,.41,iron,true)
  hall.sign(2,-7.039,5.32,14.36,1.338,'+Georgia Tech Tennis')
  hall.sign(2,-9.298,5.32,14.36,2.104,'1   •   2   •   3   •   4   •   5   •   6')
}

// Roof bands follow cross-sections measured in USGS 3DEP. The lower
// portion of the building retains the mapped outline and both passages.
function recreation(m:Mesh) {
  const yaw=-3.72*DEG
  const f=m.frame(-630,-111,yaw)
  const [x,z]=f.p(.43,-1.11)
  m.at(x,z)
  f.box(.43,21.948,-1.11,98.9,19.182,65.6,0xc1cbce,true)
  vaulted(m,x,z,yaw,41.13,99.23,66.036,7.642,true)
  for(const s of [-1,1]){
    const frame=m.frame(...f.p(.43,-1.11+s*32.83),yaw+(s===1?0:Math.PI))
    frame.panel(0,23.15,.041,98.7,16.349,0xe3f2ff,Skin.Curtain,20,3)
    frame.box(0,39.52,.27,99.34,1.16,.81,0xdae1db)
    frame.box(0,35.81,.283,99.34,.46,.58,silver)
    for(let j=-6;j<=6;j++){
      frame.box(8.08*j,21.91,.35,.864,19.71,.832,0xc0c8cf)
      frame.box(8.08*j,39.03,.75,.745,2.59,.39,iron)
    }
    const end=m.frame(...f.p(.43+s*49.48,-1.11),yaw+Math.PI*.5*s)
    end.panel(0,26.97,.082,63.486,10.91,0xd0e6fe,Skin.Curtain,11,3)
    for(let j=-4;j<=4;j++)end.box(j*7.628,22.088,.233,.561,18.07,.534,0xc7ccca)
  }
  // The roof slopes away from the pool. Each wing has its own walkable
  // roof and stepped clerestory, including the one over the front doors.
  function wing(a:number,b:number,profile:Point[]){
    const floor=21.986
    for(let j=1;j<profile.length;j++){
      const [v,l]=profile[j-1],[w,h]=profile[j]
      const p=f.pt(a,l,v),q=f.pt(a,h,w),r=f.pt(b,h,w),t=f.pt(b,l,v)
      m.face(p,q,r,t,0xe7e5de,Skin.Metal,Math.ceil((b-a)/1.64),1,true)
      m.beam(p,t,.068,0xa4aab3,4)
      for(const u of [a,b]){
        const c=f.pt(u,floor,v),d=f.pt(u,floor,w)
        const top=f.pt(u,l,v),end=f.pt(u,h,w)
        const reps=Math.max(1,Math.round((w-v)/4.95))
        if(u===a)m.face(c,d,end,top,0xbecbce,Skin.Metal,reps,1,true)
        else m.face(d,c,top,end,0xbecbce,Skin.Metal,reps,1,true)
        m.beam(top,end,.173,silver,6)
        if(u===b&&Math.min(l,h)-floor>2.387){
          const window=(z:number,y:number)=>f.pt(u+.043,y,z)
          m.face(window(w,h-2.131),window(v,l-2.131),window(v,l-.664),window(w,h-.664),
            WHITE,Skin.Curtain,reps,1)
          m.beam(window(v,l-2.178),window(w,h-2.178),.089,iron,5)
        }
      }
    }
    for(const j of [0,profile.length-1]){
      const [v,h]=profile[j]
      const e=m.frame(...f.p((a+b)/2,v),j===0?yaw+Math.PI:yaw)
      e.panel(0,floor,0,b-a,h-floor,0xc1cbce,Skin.Metal,12,1,true)
      if(h-floor>2.1)e.panel(0,h-2.15,.044,b-a,1.73,WHITE,Skin.Curtain,7,1)
    }
  }
  wing(20.62,60.01,[[30.82,28.23],[41.32,27.17],[50.9,25.97],[59.56,24.112],[67.27,22.373]])
  wing(49.68,60.31,[[-29.36,32.1],[-20.44,35.58],[-9.28,36.526],[4.92,35.519],[19.1,32.779],[29.53,28.26],[36.77,27.84]])
  wing(59.74,86.32,[[-31.51,25.812],[-24.48,29.034],[-14.316,32.796],[-6.95,33.13],[1,32.431],
    [11.57,31.659],[19.525,30.214],[27.48,28.704],[34.64,26.394],[41.39,24.218],[45.61,22.339]])
  wing(86.21,92.88,[[-28.8,24.657],[-19.31,28.174],[-12.06,29.955],[-.21,30.042],[11.56,28.351],[19.84,26.927],[27.29,25.213]])
  wing(92.84,96.36,[[-25.445,22.72],[-18.14,26.1],[-9.28,27.37],[-3.02,27.195],[5.03,26.481],[12.17,25.02],[20.24,23.75]])
  const g=m.frame(...f.p(96.062,15.74),yaw+Math.PI*.5)
  m.at(-535,-89)
  g.panel(0,18.24,.182,8.117,4.583,0xe5efff,Skin.LowerGlass,3,1)
  for(let i=-1;i<=1;i++){
    g.panel(i*2.463,18.534,.249,2.46,2.906,WHITE,Skin.PaleDoor)
    g.box(i*2.463-1.24,18.484,.262,.099,3.976,.154,0xede4ca)
  }
  // Asymmetric inclined canopy and the freestanding sign at the east entry.
  const pt=(u:number,v:number,dy=0)=>g.pt(u,24.49+.148*u+dy,v)
  m.face(pt(-8.31,-.82),pt(-8.31,12.42),pt(7.07,12.42),pt(7.07,-.82),0xe0e0d6,Skin.Metal,10,1,true)
  m.face(pt(-8.31,-.82,-.188),pt(7.07,-.82,-.188),pt(7.07,12.42,-.188),pt(-8.31,12.42,-.188),silver,Skin.Metal,10,1,true)
  for(const u of [-8.31,7.07])m.beam(pt(u,12.423,-.09),pt(u,-.821,-.09),.189,iron,4)
  for(const v of [1.089,6.517,10.52,12.42]){
    m.beam(pt(-8.314,v,-.087),pt(7.074,v,-.087),.225,v===12.42?silver:iron,4)
  }
  for(const v of [4.189,10.32]){
    const left=g.pt(-4.327,18.836,v)
    m.beam(left,pt(-7.667,v,-.151),.216,silver,6)
    m.beam(left,pt(-3.789,v,-.151),.254,silver,6)
    m.beam(left,pt(-4.741,v,-.151),.174,silver,6)
    g.box(-4.327,18.777,v,.56,.552,.557,iron,true)
    g.box(5.993,18.69,v,.22,6.361,.224,silver,true)
  }
  for(const u of [-3.309,3.309]){
    m.beam(pt(u,11.187),g.pt(u,22.73,11.187),.064,silver)
    m.beam(pt(u,10.148),g.pt(u,22.73,11.187),.046,iron)
  }
  g.box(0,22.309,11.185,8.26,.795,.229,0xe6e5d6)
  g.sign(0,22.322,11.307,8.25,.77,'!Campus Recreation Center',0x243648)
  m.at(-530,-88,true)
  for(let j=0;j<42;j++){
    const u=-8.181+j*.36
    m.beam(pt(u,-.734,-.229),pt(u,12.372,-.229),.055,0x5d6765,4)
  }
  for(const u of [-4.97,4.97])for(const v of [15.988,22.014]){
    const [x,z]=g.p(u,v)
    m.scene.put('lamp',x,m.land.at(x,z),z,0,.855)
  }
  m.scene.lights.push([-5294,227,-888])
}

function brock(m:Mesh){
  // View from Griffin Track. Braced structural bays support the roof arch.
  m.at(223.7,-515.15)
  const f=m.frame(223.65,-515.15,Math.PI-1.986*DEG)
  f.box(0,-9.663,.052,72.54,2.472,.36,0xae6c50,false,Skin.Brick)
  f.box(0,-7.218,.118,72.68,.232,.526,IVORY)
  for(let i=-5;i<=5;i++){
    const u=7.027*i
    f.box(u,-9.46,.169,.631,21.596,.54,0xa5acac)
    f.box(u,-9.369,.39,.73,2.916,.55,0xbdad90)
    if(i===0||Math.abs(i)===4){
      f.panel(u+1.842,-9.067,.255,2.616,3.307,WHITE,Skin.DarkDoor)
      f.box(u+1.842,-5.69,.741,3.384,.138,1.535,iron)
    }
    if(Math.abs(i)!==5)f.panel(u,6.432,.458,4.79,3.85,0xe1e9e8,Skin.Curtain,1,1)
  }
  f.box(0,5.871,.343,72.536,.434,.593,iron)
  f.box(0,10.97,.39,72.697,.52,.848,silver)
  f.box(0,-.846,.534,44.773,5.231,.14,NAVY)
  f.sign(0,-.782,.616,44.629,5.095,'Brock Football Practice Facility')
  for(const u of [-28.19,28.19])f.panel(u,-2.758,.591,7.92,7.92,WHITE,Skin.Icon)
  for(const v of [12.26,15.12,18.07])f.box(0,v,.322,v<14?63.53:v<17?49.373:32.13,.258,.51,0xc3cdce)
  m.at(230,-515,true)
  // Freestanding hurdles, clear of the running lanes.
  for(let i=0;i<4;i++){
    const a=14.2+i*1.069
    for(const u of [a-.444,a+.444]){
      f.box(u,-9.137,1.149,.067,.927,.066,IVORY)
      f.box(u,-9.11,1.405,.103,.075,.68,iron)
    }
    f.box(a,-8.25,1.149,.977,.098,.117,NAVY)
    for(let i=-2;i<=2;i++)f.box(a+i*.198,-8.226,1.223,.102,.054,.013,GOLD)
  }
}
