import {random, Skin, TAU, V} from '../src/geo'
import {GOLD, IVORY, Mesh, NAVY, ring, shade, WHITE} from './mesh'

const iron=0x23343c, metal=0x849192, wood=0xaf6a3d, brown=0x835234, brass=0xbe934b
const red=0xbd302c,blue=0x2d739d,green=0x2e594c,lemon=0xe6ac32
const quarter=Math.PI/2

function lantern(m:Mesh,banner:boolean){
  const h=banner?5.27:4.32
  m.pole(0,-.21,0,.197,.428,iron,6)
  m.frustum(0,.188,0,.155,.091,.83,6,iron)
  m.frustum(0,.977,0,.079,.057,h-1.022,6,iron)
  for(const [y,r] of [[.204,.176],[.96,.122],[h-.279,.1],[h-.06,.145]])m.pole(0,y,0,r,.074,iron,7)
  m.pole(0,h,0,.224,.072,iron,6)
  m.frustum(0,h+.06,0,.185,.285,.412,6,0xffe9a3,false,.185,0,Skin.Light)
  for(const i of [-1,1]){
    m.beam([.167*i,h+.063,.084],[.267*i,h+.51,.084],.02,iron,4)
  }
  m.frustum(0,h+.462,0,.345,.083,.196,6,iron)
  m.pole(0,h+.65,0,.061,.146,iron,5)
  if(banner){
    for(const y of [h-2.573,h-.627]){
      m.box(.604,y,0,1.348,.059,.063,iron)
      m.pole(0,y-.029,0,.109,.114,brass,6)
    }
    m.panel(.66,h-2.528,.012,1.067,1.901,0,WHITE,Skin.Banner)
    m.panel(.66,h-2.528,-.012,1.067,1.901,Math.PI,WHITE,Skin.Banner)
  }
}
function bench(m:Mesh){
  for(const s of [-.784,.784]){
    m.box(s,-.487,0,.094,.907,.416,iron)
    m.box(s,-.455,0,.143,.536,.537,iron)
    m.box(s,.408,.012,.115,.066,.615,iron)
    m.beam([s,.42,-.211],[s,.966,-.361],.058,iron,4)
    m.beam([s,.423,.215],[s,.684,.162],.044,iron,4)
    m.box(s,.642,0,.097,.061,.394,iron)
  }
  for(let i=0;i<4;i++){
    m.box(0,.455,-.162+i*.132,2.078,.061,.112,i%2?wood:brown)
    m.box(0,.574+i*.115,-.247-i*.031,2.078,.066,.075,i%2?brown:wood)
  }
}
function hydrant(m:Mesh){
  m.pole(0,-.107,0,.162,.29,red)
  m.pole(0,.18,0,.118,.5,red)
  m.pole(0,.639,0,.169,.09,red)
  m.frustum(0,.728,0,.139,.041,.124,7,red)
  m.beam([-.202,.444,0],[.202,.444,0],.071,red,6)
  m.beam([0,.409,0],[0,.409,.181],.09,red,7,.104)
  for(const s of [-1,1])m.box(s*.212,.407,0,.065,.069,.069,iron)
  m.box(0,.382,.196,.103,.082,.062,iron)
  m.pole(0,.855,0,.044,.056,metal,6)
}
function rack(m:Mesh){
  for(let i=-1;i<=1;i++){
    for(const s of [-1,1])m.pole(i*.793,-.106,s*.347,.04,.857,metal,5)
    m.beam([i*.793,.739,-.343],[i*.793,.739,.343],.042,metal)
  }
}
function bike(m:Mesh,col:number){
  for(const z of [-.561,.552]){
    for(let i=0;i<10;i++){
      const p=(i:number,r:number):V=>[0,.35+r*Math.sin(i*TAU/10),z+r*Math.cos(i*TAU/10)]
      m.face(p(i,.352),p(i+1,.352),p(i+1,.301),p(i,.301),iron)
      if(i%2===0)m.beam(p(i,.31),[0,.35,z],.006,metal,3)
    }
  }
  const f:V=[0,.35,.552],r:V=[0,.35,-.561],s:V=[0,.893,-.298],h:V=[0,.866,.416],b:V=[0,.347,-.067]
  for(const [x,y] of [[r,s],[r,b],[b,s],[b,h],[h,s],[f,h]])m.beam(x,y,.027,col,5)
  m.beam([0,.881,-.297],[0,.974,-.335],.022,metal)
  m.box(0,.976,-.332,.193,.051,.232,iron)
  m.beam([0,.854,.416],[0,1.028,.411],.024,metal)
  m.beam([-.279,1.026,.408],[.279,1.026,.408],.022,iron)
  for(const sign of [-1,1])m.box(sign*.086,.302+sign*.089,-.058,.093,.035,.123,iron)
}
function table(m:Mesh,umbrella:boolean){
  m.pole(0,-.192,0,.084,.978,iron)
  m.pole(0,.776,0,.766,.084,wood,10)
  for(let i=0;i<4;i++){
    const x=Math.cos(i*quarter),z=Math.sin(i*quarter)
    m.beam([0,.222,0],[x*1.118,.224,z*1.118],.048,iron,5)
    m.pole(x*1.116,-.158,z*1.116,.054,.599,iron,5)
    m.pole(x*1.116,.442,z*1.116,.246,.063,wood,7)
  }
  if(!umbrella)return
  m.pole(0,.841,0,.035,1.848,iron,6)
  const pts=ring(0,0,1.577,8)
  for(let i=0;i<8;i++){
    const [x,z]=pts[i],[u,v]=pts[(i+1)%8]
    m.tri([x,2.291,z],[u,2.291,v],[0,2.839,0],i%2?GOLD:NAVY)
    m.face([x,2.174,z],[u,2.174,v],[u,2.291,v],[x,2.291,z],i%2?GOLD:NAVY)
  }
}
function sprig(m:Mesh,bloom:boolean){
  const rng=random(bloom?9021:5421)
  for(let i=0;i<(bloom?6:10);i++){
    const a=i*2.398,r=rng()*.533,h=.149+rng()*.2
    const x=r*Math.cos(a),z=r*Math.sin(a)
    const p:V=[x+.12*Math.cos(a*6),h,z+.13*Math.sin(a*6)]
    const w=bloom?.083:.038
    m.tri([x-w,-.061,z-.033],[x+w,-.061,z+.042],p,i%2?0x528037:0x659931)
    if(bloom){
      const [u,y,v]=p
      m.tri([u,y-.034,v-.073],[u-.099,y+.059,v+.047],[u+.088,y+.08,v+.043],i%2?0xffdf4f:0xf7f3ce)
      m.tri([u,y-.034,v+.066],[u+.09,y+.058,v-.065],[u-.065,y+.064,v-.086],i%2?0xf9b432:0xffeec5)
    }
  }
}
function shrub(m:Mesh){
  const rng=random(8302)
  for(let i=0;i<4;i++){
    const a=2.394*i,h=.191+rng()*.123
    m.ball(.336*Math.cos(a),h,.327*Math.sin(a),.52,.225+h,.535,[0x4c7f39,0x588b40,0x648e36,0x608833][i],6,3,rng)
  }
}

export function furniture(m:Mesh){
  const add=(n:string,r:number,fn:(q:Mesh)=>void)=>m.scene.template(n,r,fn,m.land)
  add('lamp',178,q=>lantern(q,false))
  add('banner',209,q=>lantern(q,true))
  add('bench',128,bench)
  add('hydrant',98,hydrant)
  add('bikes',102,rack)
  add('bicycle',88,q=>bike(q,blue))
  add('yellow',88,q=>bike(q,lemon))
  add('table',108,q=>table(q,false))
  add('parasol',165,q=>table(q,true))
  add('bloom',61,q=>sprig(q,true))
  add('tuft',51,q=>sprig(q,false))
  add('shrub',109,shrub)
  add('planter',113,q=>{
    q.frustum(0,-.158,0,.416,.658,.771,8,0x9e6143)
    q.pole(0,.523,0,.68,.134,0xb97d55,8)
    q.pole(0,.651,0,.605,.035,brown,8)
    q.ball(0,.827,0,.554,.368,.534,0x4b8134,7,3)
    for(let i=0;i<5;i++)q.ball(.415*Math.cos(i*TAU/5),1.057,.415*Math.sin(i*TAU/5),.09,.126,.092,i%2?GOLD:IVORY,5,2)
  })
  add('bin',87,q=>{
    q.pole(0,-.182,0,.314,1.021,green,8)
    for(const y of [.07,.741])q.pole(0,y,0,.343,.083,iron,8)
    q.frustum(0,.838,0,.344,.206,.119,8,green)
    q.pole(0,.954,0,.166,.01,0x202424,8)
  })
  add('stop',155,q=>{
    q.pole(0,-.201,0,.044,2.782,metal,5)
    q.panel(0,1.865,.064,.972,.972,0,WHITE,Skin.Stop)
  })
  add('signal',204,q=>{
    q.pole(0,-.256,0,.083,4.632,0x434744,7)
    q.pole(0,-.074,0,.149,.663,iron,7)
    q.box(0,3.256,.147,.446,1.226,.283,lemon)
    q.box(0,3.316,.303,.334,1.107,.13,iron)
    for(let i=0;i<3;i++){
      q.ball(0,3.503+i*.372,.377,.121,.123,.061,[0x55dc92,0x7f5321,0x7c3236][i],6,3)
      q.box(0,3.628+i*.372,.429,.317,.046,.194,iron)
    }
    q.box(.177,2.074,0,.415,.439,.238,lemon)
    q.box(.181,2.114,.118,.34,.364,.052,iron)
    q.box(.18,2.207,.154,.117,.194,.016,0xed7450)
  })
  add('bus',170,q=>{
    q.pole(0,-.201,0,.048,3.049,iron,6)
    q.box(0,1.918,0,.786,.99,.094,NAVY)
    for(const s of [-1,1])q.panel(0,1.95,s*.056,.727,.924,s===1?0:Math.PI,WHITE,Skin.Bus)
    q.box(0,1.121,.057,.356,.585,.079,WHITE)
    for(let i=0;i<5;i++)q.box(0,1.176+i*.103,.102,.263,.037,.019,i%2?blue:brass)
  })
  add('shelter',192,q=>{
    for(const s of [-1,1]){
      for(const z of [-.68,.693])q.pole(s*1.935,-.244,z,.068,2.749,iron,6)
      q.box(s*1.923,.033,0,.105,.36,1.444,iron)
      q.box(s*1.922,1.961,0,.099,.072,1.435,metal)
    }
    q.box(0,2.381,0,4.306,.151,1.946,iron)
    q.box(0,2.525,0,4.04,.121,1.69,0x55616d)
    q.box(0,2.308,.969,4.229,.274,.08,0x172d46)
    q.sign(0,2.314,1.02,2.293,.264,0,'!GEORGIA TECH')
    q.box(0,.432,-.195,3.338,.121,.469,wood)
    q.box(0,.659,-.496,3.362,.295,.121,wood)
    for(const i of [-1.392,0,1.392])q.box(i,-.188,-.246,.146,.673,.398,iron)
  })
  add('callbox',113,q=>{
    q.box(0,-.205,0,.349,2.517,.271,NAVY)
    q.panel(0,1.109,.147,.277,.311,0,WHITE,Skin.Icon)
    q.box(0,1.524,.152,.213,.436,.059,chromeColor)
    q.box(0,1.547,.199,.111,.094,.019,red)
    q.box(0,2.284,0,.414,.089,.39,iron)
    q.pole(0,2.375,0,.112,.231,0x2d9fff)
  })
  add('flagpole',294,q=>{
    q.pole(0,-.245,0,.256,.543,0xb6b3a7)
    q.frustum(0,.277,0,.096,.051,10.874,7,metal)
    q.ball(0,11.195,0,.102,.113,.099,GOLD,6,3)
    q.panel(1.248,9.396,0,2.431,1.585,0,IVORY,Skin.Flag)
  })
  add('gate',100,q=>{
    for(const s of [-1,1])q.pole(s*1.429,-.192,0,.061,1.301,metal,6)
    q.box(0,.833,0,2.939,.143,.11,IVORY)
    for(let i=-4;i<=4;i++)q.box(i*.31,.834,0,.15,.144,.114,red)
  })
  add('bollard',79,q=>{
    q.pole(0,-.187,0,.095,1.103,iron,6)
    q.pole(0,.789,0,.098,.067,GOLD,6)
  })
  add('water',76,q=>{
    q.box(0,-.136,0,.297,1.027,.356,metal)
    q.box(0,.882,.109,.448,.12,.521,chromeColor)
    q.pole(0,.998,.033,.036,.091,iron,5)
  })
  add('fountain',107,q=>{
    q.pole(0,-.194,0,.594,.582,0xcec1af,10)
    q.pole(0,.394,0,.529,.045,0x3f9fbc,10)
    q.pole(0,.424,0,.043,.37,0xbde8fc,5)
  })
  add('bikepump',83,q=>{
    q.pole(0,-.173,0,.111,1.404,0x489a68,7)
    q.box(0,1.239,0,.578,.091,.061,iron)
    q.beam([0,.244,.079],[.225,.991,.082],.027,darkColor)
  })
  add('bikeshare',103,q=>{
    q.box(0,-.163,0,.325,1.845,.377,0x6988a7)
    q.box(0,1.459,.184,.671,.687,.14,0xe6edec)
    q.box(0,1.503,.271,.528,.529,.062,NAVY)
  })
  add('vending',91,q=>{
    q.box(0,-.111,0,1.099,1.974,.786,red)
    q.panel(-.125,.416,.4,.736,1.31,0,WHITE,Skin.Icon)
    q.box(.378,.772,.401,.147,.72,.053,darkColor)
    q.box(-.094,.127,.41,.686,.174,.032,iron)
  })
  add('ac',90,q=>{
    q.box(0,-.155,0,.932,.891,.921,0xbdbbb5,0,false,Skin.Louver)
    q.pole(0,.736,0,.353,.041,iron)
  })
  add('postbox',91,q=>{
    q.box(0,-.136,0,.686,1.279,.497,0x2c5081)
    q.box(0,.834,.239,.537,.147,.093,darkColor)
    q.box(0,.607,.253,.214,.17,.046,IVORY)
  })
  add('manhole',67,q=>q.pole(0,-.043,0,.407,.063,0x6b6d72,10))
}
const chromeColor=0xbac9cc,darkColor=0x171b22
