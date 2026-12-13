import {Data, Point, Skin, V, distanceTo, inside, random, toM} from '../src/geo'
import {Mesh} from './mesh'

const ink=0x374956, rust=0x994d32, timber=0xb38055, steel=0xafbfcd, rock=0xc4b399

// Canted across the outcrop, facing down the hill into the meadow.
// The centre strip uses CoopDX's own very slippery floor class. Guardrails
// and the runout use ordinary collision so the player can walk away.
function slides(m:Mesh){
  m.at(-283,-460)
  const yaw=Math.PI+.396,f=m.frame(-282.77,-456.83,yaw)
  const profile:Point[]=[[0,3.96],[.69,3.942],[1.37,3.794],[2.11,3.48],
    [4.31,2.433],[7.05,1.18],[9.84,-.097],[11.86,-.96],[12.9,-1.327],
    [13.66,-1.451],[14.51,-1.526],[15.47,-1.533]]
  const rng=random(2052)
  for(let i=0;i<8;i++){
    const u=-6.531+i*1.866
    f.box(u,3.042,-1.22,1.866,.879,2.501,i%2?rock:0xc9bca6,true,Skin.Stone)
    f.box(u,3.905,-1.22,1.854,.032,2.487,i%3===0?0xd2c5ac:0xe2d3b7)
  }
  for(const u of [-4.57,0,4.57]){
    const pt=(i:number,w:number,up:number)=>f.pt(u+w,profile[i][1]+up,profile[i][0])
    for(let i=1;i<profile.length;i++){
      const p=(w:number,h:number)=>pt(i-1,w,h)
      const q=(w:number,h:number)=>pt(i,w,h)
      const a=p(-.951,0),b=q(-.951,0),c=q(.951,0),d=p(.951,0)
      m.face(a,b,c,d,0xe4ebef,Skin.Metal,2,1)
      m.slide(a,b,c,d)
      m.face(p(-.979,-.09),p(.979,-.09),q(.979,-.09),q(-.979,-.09),0x6c7985)
      for(const s of [-1,1]){
        const h1=i>10?.283:i<3?.645:.441,h2=i>9?.283:i<2?.645:.441
        const l=p(.887*s,.107),r=q(.887*s,.107)
        const e=p(.944*s,h1),g=q(.944*s,h2)
        m.face(p(.764*s,.002),q(.764*s,.002),r,l,0xc2d3db)
        m.face(l,r,g,e,steel,Skin.Metal,2,1)
        m.beam(e,g,.074,0xf7f4e7,7)
        if(i<10){
          const a=p(.967*s,-.19),b=q(.967*s,-.19)
          const c=q(.967*s,Math.max(.808,h2)),d=p(.967*s,Math.max(.808,h1))
          m.hit(a,b,c,d);m.hit(b,a,d,c)
        }
      }
      if(i===4||i===6||i===8){
        const [x,y,z]=b,h=m.land.at(x,z)
        f.box(u,h-.206,profile[i][0],1.615,y-h+.141, .21,ink)
      }
    }
    // Round starter hoops and bars in brushed steel.
    for(const s of [-1,1]){
      const a=f.pt(u+s*.981,3.719,-.256),b=f.pt(u+s*.981,6.237,-.256)
      m.beam(a,b,.081,ink,8)
      m.beam(f.pt(u+s*.981,4.62,-.256),f.pt(u+s*.981,4.422,1.192),.069,steel,6)
      f.box(u+s*.981,3.862,-.256,.295,.195,.36,steel)
    }
    for(const h of [6.157,6.462])m.beam(f.pt(u-.976,h,-.256),f.pt(u+.976,h,-.256),.082,steel,8)
    for(let i=0;i<3;i++){
      const [x,z]=f.p(u+(i-1)*.68,15.47)
      m.box(x,-1.694,z,.682,.17,.096,steel,yaw)
    }
  }
  // Granite blocks between the channels and pockets of native planting.
  for(const u of [-6.84,-2.32,2.32,6.84]){
    for(let j=0;j<6;j++){
      const v=.344+j*.963, [x,z]=f.p(u+rng()*.16,v)
      const h=m.land.at(x,z)
      m.ball(x,h+.1,z,1.234,.75+rng()*.412,1.022,rng()>.5?rock:0xa59887,7,4)
    }
    for(let j=0;j<9;j++){
      const v=3.81+j*1.174, [x,z]=f.p(u+rng()*.26-.13,v)
      const h=m.land.at(x,z)
      m.scene.put('shrub',x,h-.14,z,rng()*6,1.036+rng()*.241,1.827,1.226)
      m.scene.put('bloom',x+.275,h+.58,z,rng()*6,1.6)
    }
  }
}

export function ecoCommons(m:Mesh,world:Data){
  slides(m)
  learningDeck(m,world)
  hammockGarden(m,world)
  unityPlaza(m,world)
}

function learningDeck(m:Mesh,world:Data){
  // Short cantilevered walk from the north-south boardwalk. The timber
  // floor extends across the bioswale. Keep the walking line unobstructed.
  const deck=-3.562,x=-277.12,z=-513.63,width=18.96,depth=6.79
  m.at(x,z)
  const f=m.frame(x,z,0)
  f.box(0,deck-.321,0,width,.315,depth,0x634832,true)
  f.box(0,deck-.213,-depth*.5,width,.301,.082,rust)
  m.face(f.pt(-width*.5,deck,-depth*.5),f.pt(-width*.5,deck,depth*.5),
    f.pt(width*.5,deck,depth*.5),f.pt(width*.5,deck,-depth*.5),0xdab88c,Skin.Deck,6,3)
  for(let i=0;i<9;i++){
    const u=-9.03+i*2.25
    f.box(u,deck-.349,-2.91,.17,3.627,.177,0x6d6252,true)
    m.beam(f.pt(u,deck+3.214,-3.673),f.pt(u,deck+3.909,1.47),.173,timber,4)
    m.beam(f.pt(u,deck+1.952,-2.92),f.pt(u,deck+3.536,-1.66),.106,0xa7896c,4)
    m.beam(f.pt(u,deck+2.686,-2.899),f.pt(u,deck+3.378,-3.573),.085,steel,4)
    f.box(u,deck-.426,2.988,.243,.391,.264,rust)
  }
  for(const v of [-3.559,-2.947,-.989,1.39]){
    f.box(0,deck+3.43+(v+3.55)*.136,v,width+.744,.185,.183,timber)
  }
  const roof=(u:number,v:number)=>f.pt(u,deck+3.621+(v+3.55)*.136,v)
  m.face(roof(-9.79,-3.654),roof(-9.79,1.533),roof(9.79,1.533),roof(9.79,-3.654),0xe1dfcc,Skin.Metal,7,1,true)
  m.at(x,z,true)
  for(let j=0;j<40;j++)m.beam(roof(-9.76+j*.5,-3.64),roof(-9.76+j*.5,1.518),.031,0xb2af9f,4)
  const benches=(x:number,z:number,yaw:number,len:number)=>{
    const g=m.frame(x,z,yaw)
    for(let i=0;i<6;i++){
      const color=i%2?0xa27551:0xb78459
      g.box(0,deck+.472,(i-2.5)*.105,len,.085,.098,color)
      if(i<5)g.box(0,deck+.568+i*.109,-.294-.016*i,len,.1,.071,color)
    }
    const n=Math.ceil(len/1.799)
    for(let j=0;j<=n;j++){
      const u=(j/n-.5)*(len-.292)
      g.box(u,deck,-.282,.093,1.094,.084,ink)
      g.box(u,deck,.183,.097,.47,.088,ink)
      g.box(u,deck+.419,0,.082,.057,.694,ink)
    }
    m.obstacle(x,deck-.112,z,len,.638,.59,yaw)
  }
  for(const u of [-5.376,1.354])benches(x+u,z-2.457,0,6.311)
  for(const u of [-6.617,5.634])benches(x+u,z+2.921,Math.PI,4.574)
  benches(x+8.84,z-1.991,-Math.PI*.5,1.983)
  f.sign(-7.66,deck+2.64,-2.79,3.861,.485,'Learning Deck')
  // Timbers on the adjoining walks follow the local grade. All joins
  // use the same elevation at shared nodes.
  for(const r of world.roads){
    if(!['w1119259558','w1119259559','w934469401','w1453230969','w1453230970'].includes(r.id))continue
    for(let i=1;i<r.xy.length;i++){
      if(r.id==='w1119259559'&&i===1){
        for(const [a,b] of [[-294,-286.589],[-267.65,-263.7]]){
          const h=-3.634
          m.box((a+b)*.5,h-.353,z,b-a,.345,2.596,0x775945,0,true)
          m.face([a,h,z-1.295],[a,h,z+1.295],[b,h,z+1.295],[b,h,z-1.295],0xc7a07a,Skin.Wood,3,2)
          for(const sign of [-1,1])m.box((a+b)*.5,h-.241,z+sign*1.296,b-a,.312,.082,rust)
        }
        continue
      }
      const a=toM(r.xy[i-1]),b=toM(r.xy[i])
      const d=Math.hypot(a[0]-b[0],a[1]-b[1])
      const count=Math.ceil(d/2.673),g=m.frame(a[0],a[1],Math.atan2(b[0]-a[0],b[1]-a[1]))
      const pos=(j:number,s:number,h=0)=>{
        const v=d*j/count
        const y=m.land.at(...g.p(0,v))+.128
        return g.pt(s*1.215,y+h,v)
      }
      m.at(...a)
      for(let j=0;j<count;j++){
        const p=pos(j,-1),q=pos(j+1,-1),l=pos(j+1,1),t=pos(j,1)
        m.face(p,q,l,t,0xc89d6b,Skin.Wood,.963,1.4,true)
        for(const s of [-1,1]){
          m.face(pos(j,s,-.396),pos(j+1,s,-.396),pos(j+1,s,.03),pos(j,s,.03),rust)
          m.beam(pos(j,s,.012),pos(j+1,s,.012),.047,rust,4)
        }
      }
    }
  }
  const rng=random(1009)
  for(let j=0;j<123;j++){
    const u=(rng()-.5)*31,v=(4.03+rng()*7.2)*(rng()<.52?1:-1)
    if(u>11&&v<0)continue
    const a=x+u,b=z+v,y=m.land.at(a,b)
    m.scene.put('tuft',a,y,b,rng()*6.3,1.796,2.57,1.76)
    if(j%3===0)m.scene.put('shrub',a,y,b,rng()*6.3,1+rng()*.635)
  }
}


// Fabric and the walkable centre share a sag curve. Only model the ropes
// visually so that Mario can jump through the open end of the hammock.
const sag=(v:number)=>.461+.657*(v/1.423)**2
function hammock(m:Mesh){
  for(const s of [-1,1]){
    const end:V=[0,1.941,2.326*s]
    m.pole(0,-.161,end[2],.089,2.54,ink)
    m.pole(0,1.826,end[2],.12,.163,steel)
    m.pole(0,-.088,end[2],.192,.182,ink)
    m.beam([-.716,1.118,1.423*s],[.716,1.118,1.423*s],.057,timber,6)
    for(let i=-4;i<=4;i++)m.beam([i*.167,1.118,1.423*s],end,.016,0xfdf3d9,4)
  }
  const pt=(j:number,u:number):V=>{
    const v=(j/5-1)*1.423
    return [u,sag(v)+u*u*(.235-.115*v*v),v]
  }
  for(let i=0;i<10;i++){
    for(let j=0;j<6;j++){
      const u=(j-3)*.221
      m.face(pt(i,u),pt(i+1,u),pt(i+1,u+.221),pt(i,u+.221),j%2?0xf3e8ce:0xfeeecb)
    }
    for(const u of [-.67,.67])m.beam(pt(i,u),pt(i+1,u),.031,0xcbb589,4)
  }
}

function hammockGarden(m:Mesh,world:Data){
  const path=world.commons.garden.map(toM),rng=random(627)
  m.scene.template('hammock',126,hammock,m.land)
  for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],[c,d]=path[i]
    const len=Math.hypot(c-a,d-b),yaw=Math.atan2(c-a,d-b)
    const f=m.frame((a+c)*.5,(b+d)*.5,yaw)
    const [x,z]=f.p(-.248,0),y=m.land.at(x,z)
    m.at(x,z,true)
    if(i%3!==1){
      const rot=yaw+Math.PI*.5,g=m.frame(x,z,rot)
      m.scene.put('hammock',x,y,z,rot)
      for(const end of [-2.326,2.326]){
        const [px,pz]=g.p(0,end)
        m.obstacle(px,y-.162,pz,.175,2.551,.175,rot)
      }
      const pt=(j:number,u:number)=>{
        const v=(j/3-1)*1.423
        return g.pt(u,y+sag(v),v)
      }
      for(let j=0;j<6;j++)m.hit(pt(j,-.662),pt(j+1,-.662),pt(j+1,.662),pt(j,.662))
    }else{
      const [tx,tz]=f.p(-2.24,0)
      m.scene.put('table',tx,m.land.at(tx,tz),tz,yaw)
      m.obstacle(tx,y-.092,tz,1.34,.926,1.34,yaw)
    }
    // Corten border just inside the gravel. A short, stepped lip keeps
    // walking and jumping possible between the seating and the meadow.
    const [ax,az]=f.p(-4.975,0),low=m.land.at(ax,az)
    f.box(-4.975,low-.28,0,.164,.842,len+.04,rust,true)
    f.box(-4.975,low+.539,0,.196,.048,len+.049,0xb3663d)
    for(let j=0;j<12;j++){
      const [u,v]=f.p(-5.86-rng()*.71,(j/12-.5)*len)
      const h=m.land.at(u,v)
      m.scene.put('tuft',u,h+.129,v,rng()*6.283,1.23,2.69,1.43)
      if(j%2===0)m.scene.put('shrub',u,h-.029,v,rng()*6.283,1.2,1.413,1.236,1.13)
    }
  }
  const lawn=[...path,[-367.1,-505.6],[-349.2,-503.05]] as Point[]
  for(let i=0;i<569;i++){
    const x=-398+60*rng(),z=-508+46*rng()
    if(!inside(x,z,lawn)||path.some((p,i)=>i&&distanceTo(x,z,path[i-1],p)<6.07))continue
    const y=m.land.at(x,z)
    m.scene.put('tuft',x,y,z,rng()*6.283,1.96,2.846+rng()*.718,2.115)
    if(i%3===0)m.scene.put('bloom',x,y+.283,z,rng()*6.283,1.652)
  }
}

function unityPlaza(m:Mesh,world:Data){
  const yaw=Math.atan2(27.2,33.3)
  const f=m.frame(-388.7,-496.4,yaw),y=-2.25
  m.at(-388.7,-496.4)
  for(let i=0;i<3;i++){
    const u=6.28*(i-1),bench=i===1?-13.65:-16.61
    // Three narrow plinths on the meadow edge aligned with the original
    // benches. Leave the wide southwest-northeast gallery continuous.
    f.box(u,y-.216,3.359,1.94,4.72,.67,0x434848,true,Skin.Metal)
    f.box(u,y+4.47,3.359,1.99,.06,.716,0x64696e)
    f.box(u,y-.237,3.08,2.012,.332,.76,0x252b31)
    f.box(u,y-.046,(3.015+bench-2.47)*.5,1.92,.069,3.02-bench+2.47,0xe0dacb)
    // Floating slats above a dark base with slim light strips.
    f.box(u,y+.068,bench,1.66,.338,4.495,0x4c3d32)
    for(let j=0;j<7;j++){
      const x=u+(j-3)*.27
      f.box(x,y+.112,bench,.23,.414,4.835,j%2?0xb2885c:0x966c4e)
      if(j>0)f.box(x-.135,y+.483,bench,.024,.011,4.795,0xffedb4,false,Skin.Light)
    }
    const [a,b]=f.p(u,bench)
    m.obstacle(a,y-.17,b,1.845,.7,4.81,yaw)
    for(const v of [3.02,bench]){
      const [x,z]=f.p(u,v)
      m.scene.lights.push([Math.round(x*10),Math.round((y+(v>0?.224:.494))*10),Math.round(z*10)])
    }
  }
  for(const [u,width] of [[-13.29,11.86],[-3.14,4.034],[3.14,4.034],[11.98,9.19]]){
    f.box(u,y-.226,3.392,width,1.528,.445,0xccc3ac,true,Skin.Stone)
    f.box(u,y+1.286,3.392,width,.085,.48,0xe6dbca)
    f.box(u,y+.115,3.14,width-.21,.056,.037,0xffedaf,false,Skin.Light)
  }
  // Low edge around the crescent, open on both sides of the walking path.
  const path=world.commons.plaza.map(toM)
  m.at(-393.7,-507.8,true)
  for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],[x,z]=path[i]
    if(i<3||i>path.length-3)continue
    const d=Math.hypot(a-x,b-z),rot=Math.atan2(b-z,x-a)
    m.box((a+x)/2,y-.284,(b+z)/2,d+.027,.641,.21,0xc7c2b5,rot,true,Skin.Stone)
  }
}
