import {area, Building, Data, DEG, Point, random, Skin, TAU, toM, V} from '../src/geo'
import {GOLD, IVORY, Mesh, NAVY, rectangle, ring, shade, WHITE, xyz} from './mesh'
import {railRun} from './roads'

const steel=0xb5c4c9, cream=0xeee8d9, stone=0xd4c8b7, brick=0xab5538, glass=0x516e7c, white=0xf3f0df
const sill=0xe6e1d8, rail=0x374653, dark=0x233749
const half=Math.PI/2

// From the upper landing, +v runs downhill. Riser heights stay below
// CoopDX's step threshold so the stairs can be run in either direction.
export function stair(m:Mesh,x:number,z:number,yaw:number,width:number,length:number,up:number,low:number,n:number,divider=false){
  m.at(x,z)
  const f=m.frame(x,z,yaw),d=length/n
  const rise=(up-low)/n
  for(let i=0;i<n;i++){
    const y=up-i*rise,v=i*d
    f.box(0,y-rise-.345,v+d*.5,width,.345+rise,d+.006,stone,true)
    f.box(0,y-.037,v+d-.048,width+.014,.036,.106,i===0||i===n-1?GOLD:sill)
  }
  const edge=width*.5
  for(const s of [-1,1]){
    const u=s*edge
    railRun(m,f.pt(u,up+.06,0),f.pt(u,low+.06,length),.962,rail,true,false)
    const a=f.pt(u,up-.154,0),b=f.pt(u,low-.154,length)
    m.beam(a,b,.181,stone,5)
    m.beam(a,b,.209,brick,4)
  }
  // The wider tunnel has three lanes, including a clear centre aisle.
  if(divider)for(const u of width>10?[-2.075,2.075]:[0])
    railRun(m,f.pt(u,up,0),f.pt(u,low,length),.958,rail,true,false)
}

function garden(m:Mesh,x:number,z:number,width:number,depth:number,yaw=0){
  const y=m.land.at(x,z),f=m.frame(x,z,yaw)
  m.at(x,z,true)
  f.box(0,y-.406,0,width,.952,depth,brick,true,Skin.Brick)
  f.box(0,y+.537,0,width+.176,.123,depth+.144,sill,true)
  f.box(0,y+.665,0,width-.232,.022,depth-.244,0x694831)
  const rng=random(Math.round(x*183+z*233))
  const rows=Math.max(1,Math.round(depth/1.252)),cols=Math.max(1,Math.round(width/1.29))
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const [a,b]=f.p(((i+.5)/cols-.5)*(width-.359),((j+.5)/rows-.5)*(depth-.23))
    m.scene.put('shrub',a,y+.651,b,rng()*6.28,.843+rng()*.37)
    if((i+j)%2===0)m.scene.put('bloom',a,y+1.018,b,rng()*6.28,1.43)
  }
}

function klaus(m:Mesh,b:Building){
  // The curved, gently changing radius along Ferst follows the survey points.
  const path=b.xy.map(toM)
  for(const i of [42,43,44,45,46,47,0,1,2,3,4,5]){
    const [x,z]=path[i],[u,v]=path[(i+1)%path.length]
    const width=Math.hypot(u-x,v-z),mid=(x+u)*.5,cz=(z+v)*.5
    const h=m.land.at(mid,cz)
    const yaw=Math.atan2(v-z,x-u)
    const f=m.at(mid,cz).frame(mid,cz,yaw),bays=Math.max(2,Math.round(width/1.653))
    if(i!==2){
      f.panel(0,h-2.317,.24,width+.235,6.138-h,0xa4563f,Skin.Brick,width/3,(6-h)/3)
      for(let j=0;j<bays;j+=3){
        const dx=(j/bays-.36)*width
        f.panel(dx,h+1.095,.284,.816,Math.max(1.56,2.051-h),WHITE,Skin.Curtain,1,2)
      }
      f.box(0,3.742,.164,width+.018,.26,.733,white)
    }
    f.panel(0,3.891,.396,width+.227,11.187,WHITE,Skin.Curtain,bays,3)
    f.box(0,15.064,.552,width+.376,.395,2.272,cream,true)
    m.at(mid,cz,true)
    for(let j=0;j<=bays;j++){
      const dx=(j/bays-.5)*width
      f.box(dx,3.912,.458,.061,11.106,.093,steel)
      f.box(dx,15.319,1.589,.091,.218,4.197,white)
    }
    for(let j=0;j<3;j++){
      const y=4+j*3.711
      f.box(0,y,.54,width+.126,.184,.409,j?glass:steel)
      for(let l=0;l<3;l++)f.box(0,y+2.4+l*.497,.791,width+.187,.094,.621,0xc6d1cd)
    }
    for(const v of [2.433,3.587])f.box(0,15.347,v,width+.656,.155,.121,white)
  }

  // Broad main stair through the east wing, a sheltered path into the quad.
  m.at(143,-253.4)
  const f=m.frame(143.2,-253.412,half)
  f.box(0,3.526,.79,14.04,.546,1.721,white,true)
  f.sign(0,3.433,1.668,13.757,1.023,'Klaus Advanced Computing Building')
  for(const u of [-6.459,-2.075,2.075,6.459]){
    const [x,z]=f.p(u,.536)
    m.pole(x,-5.37,z,.227,9.14,cream,9,true)
    m.pole(x,-4.58,z,.309,.21,steel,9)
  }
  for(let i=0;i<6;i++){
    f.box(0,3.636,-2-i*3.16,12.798,.125,.195,steel)
    f.box(0,3.55,-2-i*3.16,3.94,.084,.205,IVORY,false,Skin.Light)
  }
  stair(m,124,-253.436,half,12.189,14.429,-.617,-3.296,18,true)
  m.box(139.58,-4.24,-253.436,2.38,.961,12.245,stone,0,true)
  stair(m,140.722,-253.436,half,12.213,12.71,-3.286,-6.547,18,true)
  for(const v of [-9.78,9.78]){
    garden(m,149.24,-253.46+v,8.33,2.46,.007)
    m.scene.put('banner',154.19,m.land.at(154.19,v-253.46),v-253.46,v>0?half:-half)
  }
  // A second stair turns off the elevated binary walkway on the west side.
  m.at(60.6,-268)
  m.box(61.037,5.49,-265.382,3.321,.315,2.103,sill,0,true)
  m.panel(62.669,5.763,-268.006,3.18,3.211,-half,WHITE,Skin.DarkDoor)
  m.sign(62.604,9.015,-267.952,7.546,.697,-half,'Klaus • West')
  m.box(62.478,9.75,-268.167,.912,.213,9.79,steel,0,true)
  stair(m,61.024,-264.334,0,3.224,11.06,5.804,-.079,35)
  m.at(80,-263,true)
  for(let i=0;i<8;i++){
    const u=81.591+i*2.879
    m.box(u,.113,-264.064+i*.06,.198,15.791,.347,white)
    m.box(u,15.4,-263.82+i*.06,.195,.244,5.82,cream)
  }
  m.box(91.57,15.305,-263.791,23.5,.34,3.694,white,-.02,true)
  m.sign(91.6,9.167,-263.68,17.36,.991,-.019,'Klaus Advanced Computing')
  for(const x of [81.18,105.01]){
    garden(m,x,-258.61,7.17,2.155)
    m.scene.put('bench',x,m.land.at(x,-256.642),-256.642)
    m.obstacle(x,m.land.at(x,-256.642)-.15,-256.642,2.04,.759,.651)
  }
  for(let j=0;j<5;j++){
    const u=76.7+j*8.38,v=-295.39-j*2.64
    m.box(u,15.211,v,5.627,1.087,5.038,0xaeada3,.354,true,Skin.Louver)
    for(let k=0;k<2;k++)m.pole(u+1.32-k*2.63,16.299,v,.986,.216,0x50575f,9)
  }
  for(let i=0;i<6;i++){
    const angle=-.563+i*.181,u=107*Math.cos(angle)+19.5,v=107*Math.sin(angle)-253.5
    const f=m.frame(u,v,half-angle)
    f.box(0,15.198,0,13.5,1.047,5.21,steel,true,Skin.Louver)
    for(const t of [-4.3,0,4.3])f.box(t,16.231,0,3.4,.143,3.38,glass,false,Skin.Solar)
  }
}

function vanLeer(m:Mesh){
  const x=-4.79,z=-93.197,y=4.718
  m.at(x,z)
  // The round lecture hall projects south toward Tech Green. The open
  // colonnade leaves the east-west walkway under the classroom block clear.
  m.frustum(x,2.86,z,11.762,12.961,1.747,32,0xa39c8e,true)
  m.pole(x,y-.148,z,13.162,.307,cream,36,true)
  m.frustum(x,y+.149,z,12.934,12.934,7.198,36,brick,true,12.934,0,Skin.Brick)
  m.pole(x,12.043,z,13.092,.416,sill,36,true)
  m.pole(x,12.434,z,12.738,.136,steel,36)
  m.pole(x,12.57,z,8.233,.135,0x999b9f,25,true)
  m.at(x,z,true)
  const segments=38
  for(let i=0;i<segments;i++){
    const a=i*TAU/segments,u=x+13.006*Math.sin(a),v=z+13.006*Math.cos(a)
    const f=m.frame(u,v,a)
    if(Math.cos(a)>-.5){
      f.panel(0,4.845,0,2.177,3.265,WHITE,Skin.Strip,1,1)
      f.box(0,8.11,0,2.189,.214,.212,cream)
    }
    if(i%2===0)f.box(0,8.39,0,.131,3.52,.136,0x9f4838)
    if(i%5===2){
      const g=m.land.at(u,v)
      m.pole(u,g-.282,v,.261,4.829-g,sill,7,true)
    }
  }
  const f=m.frame(-4.57,-80.048,0)
  f.sign(0,9.681,.085,9.236,.69,'!Van Leer')
  m.at(13,-120)
  for(let j=0;j<=9;j++){
    const u=1.616+j*4.921
    m.box(u,-1.812,-118.32,.407,7.26,.385,cream,0,true)
    m.box(u,5.35,-118.32,.741,10.788,.44,sill)
    m.box(u,5.219,-118.127,.88,.27,.778,white)
  }
  for(let i=0;i<3;i++){
    m.box(22.959,5.36+i*3.495,-118.173,46.201,.277,.675,steel)
    m.panel(22.95,5.758+i*3.5,-118.025,46.18,2.918,.004,WHITE,Skin.Strip,10,1)
  }
  m.box(16.51,16.018,-166.33,45.37,2.155,9.21,steel,0,true,Skin.Vertical)
  m.sign(29,3.959,-117.81,14.76,.96,0,'School of ECE • Van Leer')
  for(const u of [7.58,21.96,36.35]){
    garden(m,u,-115.39,7.12,1.467)
    m.scene.put('bench',u,m.land.at(u,-113.682),-113.682)
  }
}

function skiles(m:Mesh){
  m.at(94,117)
  const f=m.frame(99.613,116.847,-.0092)
  for(const s of [-1,1]){
    const z=27.949*s
    for(let j=0;j<3;j++)f.box(0,12.482+3.039*j,z,84.434,.266,1.26,sill)
    f.box(0,21.508,z,85.83,.513,2.133,white,true)
    f.box(-5.794,12.172,z,11.825,.428,4.018,cream,true)
    const door=m.frame(...f.p(-5.81,z+s*2.157),(s>0?0:Math.PI)-.0092)
    door.sign(0,11.786,0,9.772,.803,'William Vernon Skiles')
    for(const dx of [-3.703,3.687])f.box(-5.842+dx,5.665,z,.331,6.879,.408,steel,true)
    for(let i=0;i<5;i++){
      f.box(-5.776,12.266,s*(14.572+3.036*i),2.78,.149,.279,IVORY,false,Skin.Light)
    }
    for(const x of [65,79.268,110.346,131.189]){
      garden(m,x,117.093+s*30.323,7.046,1.368,-.01)
    }
  }
  // Brick seat walls, planters and the central lantern court.
  for(let j=0;j<2;j++)for(const s of [-1,1]){
    const x=87.71+j*12.699,z=116.611+7.621*s
    garden(m,x,z,4.976,1.264)
  }
  for(const [x,z,yaw] of [[79.22,110.369,.3],[79.356,123.203,1.9],[103.8,120.166,2.42],[99.346,112.473,.04]]){
    const h=m.land.at(x,z)
    m.scene.put('bench',x,h,z,yaw)
    m.obstacle(x,h-.158,z,2.058,.755,.647,yaw)
  }
  for(const x of [88.65,99.396])for(const z of [112.678,120.636])m.scene.put('lamp',x,m.land.at(x,z),z,0,.865)
  for(const s of [-1,1]){
    const g=m.frame(94,116.827+s*13.07,s>0?Math.PI:0)
    g.box(0,12.385,0,43.206,.353,.706,cream)
    g.box(0,21.579,0,43.724,.395,1.076,white)
    for(let i=-4;i<=4;i++)g.box(i*4.76,12.397,0,.136,9.385,.307,sill)
    g.sign(0,12.025,.442,8.143,.636,'+Skiles Courtyard')
  }
  for(const x of [78,125]){
    m.box(x,21.65,95.742,14.255,1.855,6.671,steel,0,true,Skin.Louver)
    for(let i=-1;i<=1;i++)m.pole(x+i*4.668,23.513,95.742,1.634,.184,dark,9)
  }
}


function westVillage(m:Mesh){
  const x=-691.918,z=-540.681,yaw=Math.PI-2*DEG
  m.at(x,-524)
  m.box(-695.76,19.209,-517.183,42.96,.534,49.91,sill,-.021,true)
  m.box(-695.79,19.764,-517.237,41.766,.118,48.781,0xc0c5c1,-.021)
  // The canopy wraps the dining terraces on 8th Street and McMillan Street.
  for(const [gx,gz,angle,w] of [[x,z,yaw,31.094],[-676.899,-517.594,half-1.552*DEG,44.87]]){
    const f=m.frame(gx,gz,angle)
    const base=m.land.at(gx,gz)
    f.box(0,19.144,1.884,w+5.286,.528,4.62,sill,true)
    f.box(0,18.743,2.64,w+4.81,.428,2.815,steel)
    const count=Math.ceil(w/5.269)
    for(let i=0;i<count;i++){
      const u=w*((i+.5)/count-.5)
      const y=m.land.at(...f.p(u,0))
      f.panel(u,y-.339,.313,w/count+.009,19.417-y,WHITE,Skin.Curtain,2,3)
    }
    m.at(gx,gz,true)
    for(let i=0;i<=count;i++){
      const u=w*(i/count-.5)
      f.box(u,1.633,2.994,.196,17.54,.234,white,true)
      f.box(u,19.506,1.859,.145,.269,4.581,white)
      for(let j=1;j<=3;j++){
        const y=base+(19.316-base)*j/3
        f.box(u,y-.643,1.669,.142,.207,3.315,cream)
      }
    }
    for(let j=0;j<2;j++){
      const center=w*(j?-.196:.122),bay=w*(j?.567:.72)
      const p=base+(19.24-base)*(j+1)/3
      f.box(center,p-.231,1.926,bay,.42,3.88,sill,true)
      f.box(center,p-.427,2.284,bay,.191,2.609,steel)
      railRun(m,f.pt(center-bay*.5,p+.186,3.744),f.pt(center+bay*.5,p+.186,3.744),1.194,rail,true)
      for(const side of [-1,1])railRun(m,f.pt(center+side*bay*.5,p+.186,3.746),f.pt(center+side*bay*.5,p+.186,.316),1.194,rail,true)
    }
    m.at(gx,gz)
    f.box(1.423,base+3.041,1.944,11.933,.287,3.938,white,true)
    f.sign(1.423,base+2.747,4.002,9.09,.698,'WEST VILLAGE')
    f.panel(1.423,base-.65,.429,6.312,3.686,WHITE,Skin.DarkDoor)
  }
  m.at(-692,-528,true)
  m.box(-702,19.884,-518,10.15,1.574,25.712,steel,-.014,true,Skin.Louver)
  for(let j=0;j<5;j++)m.pole(-702,21.456,-528+j*4.854,1.81,.159,rail,10)
  for(let i=0;i<5;i++){
    const z=-513.31-i*4.786,x=-669.2
    m.scene.put('parasol',x,m.land.at(x,z),z,i*.52)
    m.obstacle(x,m.land.at(x,z)-.17,z,1.29,1.01,1.34)
  }
  for(const z of [-521,-535])garden(m,-673.188,z,1.446,6.18,-.041)
}

export function academic(m:Mesh,world:Data){
  klaus(m,world.buildings.find(b=>b.id==='w42706123')!)
  vanLeer(m)
  skiles(m)
  westVillage(m)
}
