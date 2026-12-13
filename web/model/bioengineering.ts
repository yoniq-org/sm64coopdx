import {Building,Data,Skin,toM} from '../src/geo'
import {IVORY,Mesh,WHITE} from './mesh'

const red=0xa7513e,cap=0xe4ded1,mullion=0xb9c7c8,metal=0x93a3ad,glass=0xcbf6e7
const half=Math.PI/2

// The two rounded lecture halls, the Whitaker street front, and Ford's
// courtyard entrance all follow their own sequence of surveyed chords.
function frontage(m:Mesh,b:Building,i:number){
  const [x,z]=toM(b.xy[i]),[u,v]=toM(b.xy[(i+1)%b.xy.length])
  const w=Math.hypot(x-u,z-v),yaw=Math.atan2(v-z,x-u)
  const mx=(x+u)/2,mz=(z+v)/2
  return {f:m.at(mx,mz).frame(mx,mz,yaw),w,yaw,mx,mz,top:b.top*.1,ground:m.land.at(mx,mz)}
}
function bays(m:Mesh,b:Building,edges:number[]){
  for(const i of edges){
    const {f,w,top,mx,mz,ground}=frontage(m,b,i)
    const y=b.soffit?b.soffit*.1:ground-.41
    const n=Math.max(1,Math.round(w/5.974)),d=w/n
    f.panel(0,y,.236,w+.19,top-y,red,Skin.Brick,w/3.3,(top-y)/3.22)
    f.box(0,top-.064,.284,w+.185,.794,.755,cap)
    if(b.soffit)f.box(0,y,.315,w+.14,.33,.772,cap)
    for(let j=0;j<n;j++){
      const u=(j+.5)*d-w*.5
      const low=y+(b.soffit?.359:1.022)
      f.panel(u,low,.304,d-1.39,top-low-.494,glass,Skin.Curtain,1,Math.max(2,Math.round((top-low)/3.47)))
      f.box(u,low-.246,.289,d-1.31,.221,.452,cap)
      f.box(u,top-.568,.319,d-1.18,.176,.604,cap)
      m.at(mx,mz,true)
      for(const side of [-1,1]){
        const px=u+side*(d-.563)*.5
        f.box(px,y,.283,.411,top-y,.327,red,false,Skin.Brick)
        f.box(px,top+.5,.271,.481,.32,.537,metal)
      }
    }
  }
}

function lectureHall(m:Mesh,b:Building,edges:number[]){
  for(const i of edges){
    const {f,w,top,ground,mx,mz}=frontage(m,b,i)
    const n=Math.max(1,Math.round(w/3.81)),d=w/n
    f.panel(0,ground-1.05,.296,w+.226,top-ground+1.05,red,Skin.Brick,w/3.13,4)
    f.box(0,top-.2,.39,w+.438,.689,1.016,cap,true)
    f.box(0,top-.391,.442,w+.244,.221,.521,metal)
    for(let j=0;j<n;j++){
      const u=(j+.5)*d-w*.5
      f.panel(u,ground+.918,.377,d-.76,top-ground-1.73,glass,Skin.Curtain,1,3)
      for(const k of [-1,1])f.box(u+.5*k*(d-.731),ground+.512,.351,.118,top-ground-.829,.67,mullion)
      m.at(mx,mz,true)
      for(let row=0;row<3;row++){
        const h=top-.743-(2-row)*(top-ground-1.41)/3
        f.box(u,h-.066,.867,d-.472,.096,1.05,cap)
        for(let j=0;j<3;j++)f.box(u,h-.276-j*.192,1.312,d-.515,.048,.174,0xeaece9)
        for(const dx of [-1,1])f.box(u+dx*(d-.775)*.42,h-.72,1.298,.062,.752,.079,metal)
      }
    }
  }
}

function atrium(m:Mesh,b:Building){
  for(const i of [54,55,56,57]){
    const {f,w,mx,mz}=frontage(m,b,i)
    const n=Math.max(1,Math.round(w/2.116))
    // There is a public walkway under the building at either end.
    f.panel(0,3.582,.44,w+.137,13.97,0xafd7cb,Skin.Curtain,n,3)
    f.box(0,17.473,.566,w+.258,.324,.847,cap)
    f.box(0,3.227,.312,w+.268,.703,.631,cap)
    m.at(mx,mz,true)
    for(let j=0;j<n;j++){
      const u=(j/n-.5)*w
      f.box(u,3.923,.507,.096,13.547,.254,mullion)
      f.box(u,3.923,.604,.026,13.547,.156,WHITE)
    }
    for(let j=0;j<5;j++)f.box(0,6.012+j*2.321,.552,w+.092,.082,.155,cap)
  }
  const x=117.312,z=-494.093
  m.at(x,z)
  // Four open corner piers extend past the mechanical screen.
  m.box(x,16.935,z,4.351,17.564,4.36,red,0,true,Skin.Brick)
  for(let k=0;k<4;k++){
    const f=m.frame(x,z,k*half)
    f.panel(0,25.021,2.197,2.443,9.449,0xe1e6db,Skin.Louver,1,3)
    f.box(0,33.281,2.33,3.149,.195,.465,cap)
    f.box(0,34.435,2.33,3.851,.289,.529,cap)
    f.box(-2.213,17.26,2.159,.904,18.112,.898,0xbe7c5a,true,Skin.Brick)
    f.box(-2.213,34.882,2.159,1.022,1.537,1.04,cap,true)
    f.box(-2.213,36.41,2.159,.58,.748,.575,IVORY,true)
  }
  m.box(121.74,16.942,-458.793,10.997,5.391,87.985,0xada7a0,0,true,Skin.Louver)
  m.box(121.74,22.278,-458.793,11.329,.216,88.307,cap,0,true)
  for(const z of [-518.45,-413.57]){
    m.box(122.22,17.192,z,48.31,4.758,11.319,red,0,true,Skin.Brick)
    m.box(122.22,21.86,z,48.532,.485,11.618,cap,0,true)
    for(const side of [-1,1])m.panel(122.22,18.119,z+side*5.691,43.67,3.173,0,0xa4998b,Skin.Louver,12,1)
  }
}

function whitaker(m:Mesh,b:Building){
  for(const i of [5,6,7,8]){
    const {f,w,ground}=frontage(m,b,i)
    f.panel(0,ground-.61,.271,w+.214,7.816-ground,red,Skin.Brick,w/2,1)
    f.panel(.21,ground+.39,.36,1.403,6.771-ground,WHITE,Skin.LowerGlass,1,1)
    f.box(0,7.177,.413,w+.268,.407,.615,cap)
    f.panel(0,7.495,.37,w+.274,13.493,0xd4eeff,Skin.Curtain,2,4)
    for(let j=0;j<4;j++)f.box((j/4-.5)*w,7.188,.463,.112,13.886,.248,WHITE)
    for(const y of [20.911,22.76]){
      f.box(0,y,.612,w+.35,.236,1.24,cap)
      f.box(0,y,2.139,w+1,.215,.171,WHITE)
    }
    for(let j=0;j<12;j++)f.box((j/12-.5)*w,20.974,1.385,.154,.139,1.411,WHITE)
    for(const s of [-1,1]){
      m.beam(f.pt(s*w*.438,20.972,.69),f.pt(s*w*.464,22.838,2.105),.109,WHITE,4)
    }
  }
  m.at(51.2,-425.61)
  m.box(55.32,20.893,-423.22,53.61,2.988,19.29,metal,-.015,true,Skin.Metal)
  m.box(55.32,23.864,-423.22,53.744,.242,19.499,cap,-.015,true)
  m.box(33.16,24.032,-423.18,6.919,1.5,12.808,0xbbc1ba,-.015,true,Skin.Louver)
  const {f}=frontage(m,b,12)
  f.panel(9.653,3.372,.633,8.42,3.559,WHITE,Skin.DarkDoor,2,1)
  f.box(9.653,6.754,1.968,10.185,.62,3.989,cap,true)
  f.sign(9.653,6.684,3.99,9.31,.641,'!Whitaker Biomedical Engineering',0x263047)
  for(let i=0;i<5;i++)f.box(9.653,7.399+i*.546,1.619,9.831,.152,1.942,cap)
}

function petit(m:Mesh,b:Building){
  // Masonry end gable north of the quad.
  const {f}=frontage(m,b,0)
  f.box(11.34,1.014,.371,7.27,19.732,.869,red,true,Skin.Brick)
  m.tri(f.pt(7.704,20.722,.81),f.pt(14.979,20.722,.81),f.pt(11.34,23.158,.81),red,Skin.Brick)
  f.panel(11.34,3.02,.831,4.698,11.315,glass,Skin.Curtain,1,3)
  f.box(11.34,14.303,.924,4.84,.262,.335,cap)
  f.box(11.34,15.782,.81,4.78,1.895,.13,cap)
  f.sign(11.34,16.662,.909,4.65,.714,'!Parker H. Petit',0x4a392e)
  f.sign(11.34,16.113,.909,4.65,.513,'!Biotechnology Building',0x4a392e)
  for(const s of [-1,1]){
    f.box(11.34+s*3.343,.892,.859,.729,20.059,.382,red)
    m.beam(f.pt(11.34+s*3.641,20.789,.92),f.pt(11.34,23.207,.92),.133,cap,5)
    for(let i=0;i<13;i++)f.box(11.34+s*2.899,3.713+i*1.374,.849,.425,.181,.12,cap)
  }
  m.box(15.27,16.738,-468.55,12.548,5.711,43.843,metal,0,true,Skin.Louver)
  m.box(15.27,22.408,-468.55,13.053,.571,44.241,cap,0,true)
  for(const x of [12.37,17.51])for(let j=0;j<8;j++){
    m.scene.put('ac',x,22.985,-486+j*5.139,0,1.327)
  }
  for(const z of [-516.751,-441.16]){
    const x=z< -485?20.76:-6.981
    m.box(x,16.75,z,21.667,5.082,12.93,red,0,true,Skin.Brick)
    m.box(x,21.795,z,22.069,.252,13.192,cap,0,true)
  }
}

export function bioengineering(m:Mesh,world:Data){
  const get=(k:string)=>world.buildings.find(b=>b.id===k)!
  const west=get('w42796745'),south=get('w43332682'),east=get('w42796800')
  bays(m,west,[0,3,15,21,27,29,35])
  bays(m,south,[4,11,12,13])
  bays(m,east,[0,8,12,17,31,38,42,49,50,51,52,59,60,61])
  lectureHall(m,west,[5,6,7,8,9,10,11,12,13])
  lectureHall(m,east,[21,22,23,24,25,26,27])
  whitaker(m,south)
  atrium(m,east)
  petit(m,west)
  for(const [x,z,yaw,label] of [
    [52.48,-441.22,.022,'Whitaker Biomedical Engineering'],
    [43.53,-456.03,half,'Petit Biotechnology'],
    [87.107,-476.136,-half,'Ford Environmental Science']
  ] as const){
    const y=m.land.at(x,z),f=m.frame(x,z,yaw)
    m.at(x,z,true)
    f.box(0,y-.183,0,2.464,1.671,.244,0xe4e3da,true)
    f.box(0,y+.032,.125,2.31,.151,.035,0xd8ae4f)
    f.sign(0,y+.857,.152,2.349,.291,'!'+label,0x132b47)
    f.sign(0,y+.332,.152,1.636,.22,'!Georgia Tech',0x7d5412)
  }
}
