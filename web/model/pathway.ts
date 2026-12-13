import {Point,Skin} from '../src/geo'
import {Mesh,WHITE} from './mesh'
import {railRun} from './roads'
import {stair} from './academic'

const metal=0xe1e3df,frame=0x59656b,edge=0xaebbbb,iron=0x293842,stone=0xd3d0c6
const half=Math.PI*.5
const table=(m:Mesh,x:number,z:number,y=m.land.at(x,z),yaw=0)=>{
  m.scene.put('table',x,y,z,yaw)
  m.obstacle(x,y-.17,z,1.3,1.02,1.3,yaw)
}

function exhibition(m:Mesh){
  // Model the shell inside the mapped roof line to open up the covered
  // north terrace. The brick court reaches all the way to the front doors.
  m.at(-395,-9)
  const loop:Point[]=[[-438.56,-13.51],[-360.39,-12.86],[-360.03,32.8],[-421.7,33.28],
                       [-421.83,26.5],[-438.27,26.73]]
  const roof=26.64
  m.slab(loop,14.56,roof,0xb6bfbe,0xcdd3d3,Skin.Vertical,true)
  const ring:Point[]=[[-438.6,-19.9],[-382.8,-20.3],[-382.71,-12.73],[-360.4,-12.9],
                      [-360,32.8],[-421.7,33.3],[-421.8,26.5],[-438.3,26.7]]
  m.slab(ring,roof,roof+.32,frame,0xdfe3dc,Skin.Metal,true)
  const glass=(x:number,z:number,yaw:number,w:number,y:number,top:number,n:number)=>{
    const f=m.frame(x,z,yaw)
    f.panel(0,y,.07,w,top-y,WHITE,Skin.Curtain,n,2)
    f.box(0,21.57,.146,w,.398,.295,iron)
    f.box(0,top-.2,.144,w,.304,.353,frame)
    m.at(x,z,true)
    for(let i=0;i<=n;i++)f.box(-w/2+w*i/n,y,.185,.081,top-y,.177,metal)
    m.at(x,z)
  }
  glass(-399.48,-13.294,Math.PI+.00833,78.12,16.52,26.55,26)
  glass(-360.19,3.35,half+.0079,32.46,15.97,26.56,12)
  glass(-411.15,33.277,.00778,21.05,15.27,26.42,8)
  glass(-438.44,-3,-half+.00719,20.86,16.83,26.4,8)
  for(const [x,z,w] of [[-414.4,-13.43,6.1],[-402.85,-13.32,4.08],[-376.58,-13.13,4.43]]){
    m.box(x,16.79,z-.27,w,9.92,.63,metal,0,true,Skin.Vertical)
  }
  for(const x of [-388.8,-385.45,-364.4]){
    const y=m.land.at(x,-13.43)
    m.panel(x,y-.04,-13.712,3.36,3.84,Math.PI,WHITE,Skin.WhiteDoor)
    m.box(x,y+3.596,-13.61,3.389,.186,.64,metal)
  }
  // Column line, silver canopy and the timber soffit over the entry.
  m.box(-410.57,26.357,-17.79,56.28,.375,9.995,metal,0,true)
  m.box(-410.57,26.44,-22.788,56.28,.584,.214,frame)
  for(let i=0;i<=8;i++){
    const x=-438.19+6.91*i,y=m.land.at(x,-22.29)
    m.box(x,y-.34,-22.29,.218,26.89-y,.254,metal,0,true)
    m.box(x,25.916,-17.88,.23,.474,9.74,metal)
    m.at(x,-20,true)
    for(let k=0;k<4;k++)m.box(x,26.018,-14.31-k*2.34,.197,.21,1.86,0xfff5cd,0,false,Skin.Light)
    m.at(x,-19)
  }
  // The stair reverses on a broad landing, leading out onto the balcony
  // above the doors. Keep the passage open beneath the upper deck.
  const mid=19.61,upper=21.82,lo=m.land.at(-392,-20.29)
  stair(m,-396.48,-20.29, half,2.756,4.48,mid,lo,13)
  stair(m,-392,-17.16,-half,2.756,4.48,upper,mid,13)
  m.box(-398.21,mid-.39,-18.73,3.48,.39,5.99,metal,0,true)
  for(const x of [-399.73,-396.71])for(const z of [-21.45,-16.02])
    m.box(x,16.9,z,.155,mid-16.9,.155,metal,0,true)
  m.box(-387.48,upper-.51,-17.43,9.107,.51,8.944,stone,0,true)
  m.box(-387.48,upper-.61,-17.43,9.124,.112,8.921,0xb08860,0,false,Skin.Wood)
  m.box(-387.45,20.813,-21.903,8.9,.929,.17,metal)
  m.sign(-387.45,20.87,-22.006,8.39,.816,Math.PI,'!Exhibition Hall',iron)
  for(const [x,z,X,Z,y] of [
    [-396.47,-21.711,-399.93,-21.711,mid],[-399.93,-21.711,-399.93,-15.75,mid],
    [-399.93,-15.75,-396.47,-15.75,mid],[-392,-18.56,-392,-21.83,upper],
    [-392,-21.83,-382.99,-21.83,upper],[-382.99,-21.83,-382.99,-13.5,upper]
  ])railRun(m,[x,y,z],[X,y,Z],1.092,edge,true)
  table(m,-385.1,-19.56,upper,.42)
  // The event terrace at the west corner has a louvered upper level.
  m.box(-428.13,21.63,-17.5,20.75,.323,8.62,metal,0,true)
  for(const [x,z,X,Z] of [[-438.46,-21.79,-417.78,-21.79],[-417.78,-21.79,-417.78,-13.7],
                         [-438.46,-21.79,-438.46,-13.7]])
    railRun(m,[x,21.95,z],[X,21.95,Z],1.12,edge,true)
  for(let i=0;i<24;i++){
    m.box(-438.35+.865*i,21.32,-22.41,.079,5.49,1.058,edge,.345)
    if(i<12)m.box(-438.63,21.32,-22.3+i*.804,1.037,5.49,.079,edge,.319)
  }
  for(const x of [-436.1,-431.34,-426.93,-421.47])table(m,x,-18,21.96)
  for(const [x,z] of [[-377.4,-17.2],[-372.6,-17.2],[-373.2,-21.4],[-368.9,-19.3]])table(m,x,z)
  for(const x of [-429,-417,-406]){
    for(let k=-3;k<=3;k++){
      const u=x+k*1.086
      m.scene.put('shrub',u,m.land.at(u,-21.96),-21.96,k*2.33,.85,.612,.82)
    }
  }
  m.at(-386,6)
  for(let j=0;j<5;j++){
    const x=-406.7+6.7*j
    m.box(x,26.91,10,5.25,1.48,9.41,0xaeb7bc,0,true,Skin.Louver)
    m.box(x,28.32,10,5.35,.166,9.58,0xc0c6c8)
    for(const z of [7.94,11.88])m.pole(x,28.48,z,1.47,.118,0x67747c,9)
  }
}


function pavilion(m:Mesh,x:number,z:number,yaw:number,depth:number,roof:number,name:string){
  // A flat steel canopy stands independently of the glazed rooms. Leave
  // a continuous sidewalk behind the columns and in front of the tables.
  m.at(x,z)
  const f=m.frame(x,z,yaw),front=depth/2-5.61,back=-depth/2+.23
  const low=m.land.at(x,z)-.94
  f.box(0,low,(front+back)/2,29.12,roof-low,front-back,frame,true,Skin.Vertical)
  f.box(0,roof,0,29.94,.475,depth,frame,true)
  f.box(0,roof+.405,0,30.07,.142,depth+.165,edge)
  f.panel(0,low+.477,front+.062,28.78,roof-low-.516,WHITE,Skin.LowerGlass,6,1)
  for(const u of [-11.23,0,11.23]){
    const [ex,ez]=f.p(u,front+.21)
    const y=m.land.at(ex,ez)
    f.panel(u,y-.075,front+.12,2.484,3.521,WHITE,Skin.DarkDoor)
    f.box(u,y+3.419,front+.18,2.61,.118,.411,metal)
  }
  for(let i=-3;i<=3;i++){
    const u=i*4.74,v=depth/2-.336
    const [tx,tz]=f.p(u,v),y=m.land.at(tx,tz)
    f.box(u,y-.24,v,.184,roof-y+.29,.212,metal,true)
    f.box(u,roof-.231,v-2.39,.176,.283,5.426,metal)
    f.box(u,low,front+.09,.188,roof-low,.24,metal)
    if(i!==0){
      const [px,pz]=f.p(u-Math.sign(i)*1.81,front+1.86)
      table(m,px,pz,undefined,yaw)
    }
  }
  for(const a of [1,2,3,4])f.box(0,roof-.113,front+1.16*a,29.94,.12,.137,metal)
  f.box(0,roof-.393,depth/2-.276,29.98,.417,.245,edge)
  f.sign(0,roof-.311,depth/2+.027,9.01,.86,name)
  for(const s of [-1,1]){
    const [ex,ez]=f.p(s*14.595,(front+back)*.5)
    m.panel(ex,low+.37,ez,front-back-.12,roof-low-.47,yaw+s*half,WHITE,Skin.Curtain,4)
    f.box(s*14.63,low,(front+back)*.5,.184,roof-low,.344,metal)
    f.box(s*5.13,roof+.55,-2.36,3.829,.862,2.958,0xa0adae,true,Skin.Louver)
    const [ax,az]=f.p(s*13,depth/2-.81)
    m.scene.put('planter',ax,m.land.at(ax,az),az,yaw)
  }
}

function cafe(m:Mesh){
  // The two adjacent takeout counters face downhill across the Pathway.
  m.at(-301,-41)
  const f=m.frame(-299.4,-38.6,-.169)
  for(const [u,width] of [[-6.94,13.817],[3.176,6.262]]){
    f.panel(u,15.31,.14,width,5.5,WHITE,Skin.LowerGlass,Math.round(width/4),1)
    f.box(u,19.16,.69,width+.09,.283,1.58,metal)
    f.sign(u,19.262,1.542,width*.791,.812,u<0?'+Dunkin\'':'#Jimmy John\'s')
    f.box(u,20.161,.146,width+.083,1.418,.18,frame,false,Skin.Vertical)
    f.box(u,21.558,.14,width+.093,.366,.621,edge)
    f.panel(u,15.316,.25,2.16,3.84,WHITE,Skin.WhiteDoor)
  }
  for(let i=-3;i<2;i++)f.box(i*4.06,15.31,.231,.136,3.889,.27,metal)
}

export function pathway(m:Mesh){
  exhibition(m)
  pavilion(m,-337.31,-17.35,Math.PI+.0362,14.17,21.23,'The Pavilion')
  pavilion(m,-298.36,-13.19,Math.PI-.161,16.64,20.63,'The Pavilion')
  cafe(m)
}
