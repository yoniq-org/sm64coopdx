import {Skin} from '../src/geo'
import {GOLD,IVORY,Mesh,NAVY,WHITE,shade} from './mesh'

const stone=0xe6e3d7, frame=0x52616b, brick=0xb86442, metal=0xb3c3ca, jade=0x155851
const half=Math.PI*.5
type Local=ReturnType<Mesh['frame']>

// Make each frontage follow the bearing of its own block. X increases to
// the right as seen from the street and the positive normal faces the curb.
function elevation(m:Mesh,x0:number,z0:number,x1:number,z1:number){
  const x=(x0+x1)*.5,z=(z0+z1)*.5
  const span=Math.hypot(x1-x0,z1-z0)
  const f=m.frame(x,z,Math.atan2(z0-z1,x1-x0))
  m.at(x,z,true)
  return {x,z,span,f}
}
function awning(m:Mesh,f:Local,x:number,y:number,w:number,col:number,v=.4){
  const a=x-w*.5,b=x+w*.5
  m.face(f.pt(a,y,v+2.02),f.pt(b,y,v+2.02),f.pt(b,y+.85,v),f.pt(a,y+.85,v),col)
  for(const u of [a,b]){
    m.tri(f.pt(u,y,v),f.pt(u,y,v+2.02),f.pt(u,y+.85,v),shade(col,.75))
    f.box(u,y-.06,v+.99,.051,.095,2.036,frame)
  }
  f.box(x,y-.262,v+2,w,.306,.055,shade(col,.93))
  f.box(x,y-.213,v+2.03,w,.025,.019,0xc7b988)
}
function shopRow(m:Mesh,x0:number,z0:number,x1:number,z1:number,storeys:number,lobbyTop:number,
  roof:number,color:number,offset=.4,shop=true){
  const {x,z,span,f}=elevation(m,x0,z0,x1,z1)
  const count=Math.max(2,Math.round(span/6.4)),w=span/count
  const y=m.land.at(x,z)
  f.box(0,lobbyTop-.2,offset,span,.34,.62,stone)
  f.box(0,lobbyTop-.25,offset+.14,span,.076,.508,frame)
  for(let i=0;i<=count;i++){
    const u=(i/count-.5)*span
    const base=m.land.at(...f.p(u,offset))
    f.box(u,base-.45,offset-.07,.62,lobbyTop-base+.32,.829,brick,false,Skin.Brick)
    f.box(u,base-.45,offset,.76,1.11,.896,stone)
    f.box(u,lobbyTop-.56,offset,.705,.24,.859,stone)
    if(i===count)continue
    const a=u+w*.5
    f.panel(a,base-.518,offset+.033,w-.4,lobbyTop-base+.4,WHITE,
      shop?Skin.Shop:Skin.LowerGlass,1,1)
    f.box(a,base-.512,offset+.08,w-.49,.936,.258,stone)
    f.box(a,base+4.1,offset+.074,w-.51,.179,.189,frame)
    if(i%3===1)f.panel(a,base-.13,offset+.235,2.139,3.121,WHITE,Skin.DarkDoor)
    if(color)awning(m,f,a,base+3.62,w-.682,color,offset+.14)
  }
  if(roof-lobbyTop>2.1){
    const top=roof-1.044
    f.panel(0,lobbyTop+.05,offset-.121,span,top-lobbyTop,0xffeee4,
      storeys===1?Skin.Strip:Skin.Classroom,Math.round(span/3.65),storeys)
    f.box(0,top,offset-.098,span+.17,1.033,.48,stone)
    f.box(0,roof-.08,offset+.44,span+.28,.161,1.61,stone)
    const n=Math.round(span/2.45)
    for(let i=0;i<=n;i++){
      const u=(i/n-.5)*span
      f.box(u,roof-.125,offset+.884,.129,.247,2.158,metal)
      if(i%3===0){
        f.box(u,top-1.938,offset+.09,.185,2.024,.196,stone)
        m.beam(f.pt(u,top-1.15,offset+.093),f.pt(u,roof,offset+1.799),.065,metal,4)
      }
    }
    f.box(0,roof+.041,offset+1.931,span+.28,.108,.09,metal)
  }
  return y
}

function corner(m:Mesh,x1:number,z1:number,x2:number,z2:number,high:number,hotel:boolean){
  const {x,z,span,f}=elevation(m,x1,z1,x2,z2)
  const y=m.land.at(x,z),top=high+3.09,gate=y+4.22
  // The two diagonal entrances share a projecting glass screen suspended
  // from steel fins. Each corner has its own proportions and sign.
  m.at(x,z)
  f.box(0,y-.7,.02,span+.23,high-y+.76,.537,stone,true)
  f.panel(0,y-.06,.345,span-.631,4.339,WHITE,Skin.LowerGlass,2,1)
  f.box(0,gate-.408,.89,span+.39,1.181,1.422,stone,true)
  f.box(0,gate+.771,.55,span-.088,top-gate-1.41,.39,0x507289,true)
  f.panel(0,gate+.806,.821,span-.231,top-gate-.81,0xd9f7ff,Skin.Glass,3,1)
  m.at(x,z,true)
  f.panel(0,y-.235,.407,5.62,3.611,WHITE,Skin.WhiteDoor)
  for(const s of [-1,1]){
    f.box(s*(span*.5-.126),y-.45,.418,.713,high-y+.64,1.08,stone,true)
    f.box(s*(span*.5-.662),gate+.4,.918,.125,top-gate-.394,.711,frame)
  }
  const panes=hotel?11:9
  for(let i=0;i<=panes;i++){
    const h=gate+.756+(top-gate-.76)*i/panes
    f.box(0,h,1.16,span+.46,.085,.81,metal)
    f.box(0,h-.053,1.51,span+.64,.096,.167,frame)
  }
  for(let i=-3;i<=3;i++)f.box(i*span/7,gate+.809,.953,.071,top-gate-.81,.148,metal)
  const sign=hotel?'!Georgia Tech Hotel':'!Barnes & Noble'
  f.sign(0,gate-.357,1.63,span-.71,1.08,sign,hotel?NAVY:0x283935)
  if(!hotel){
    f.box(0,gate+1.894,1.667,span*.898,2.481,.102,NAVY)
    f.sign(0,gate+2.563,1.723,span*.846,1.132,'!Georgia Tech')
    f.box(0,gate+2.094,1.731,span*.728,.071,.041,GOLD)
  }
}

function lobby(m:Mesh,x:number,z:number,yaw:number,w:number,top:number,name:string){
  const f=m.frame(x,z,yaw),y=m.land.at(x,z)
  m.at(x,z,true)
  f.panel(0,y-.445,1.136,w,top-y+.509,WHITE,Skin.Curtain,3,Math.max(1,Math.round((top-y)*.238)))
  f.panel(0,y-.128,1.175,8.65,3.746,WHITE,Skin.WhiteDoor)
  for(let sign of [-1,1]){
    f.box(sign*(w*.5-.161),y-.37,.807,.695,top-y+.484,1.33,stone,true)
    const [u,v]=f.p(sign*(w*.5-1.24),2.739)
    m.pole(u,y-.55,v,.332,4.683,metal,8,true)
    m.pole(u,y-.27,v,.44,.559,frame,8)
  }
  const h=y+4.076
  f.box(0,h,2.728,w+.47,.11,3.635,0xbad6e1,true)
  for(let i=0;i<=7;i++)f.box((i/7-.5)*w,h-.22,2.435,.12,.46,4.096,0xf6f5f0)
  f.box(0,h-.229,4.597,w+.59,.779,.234,stone)
  f.sign(0,h-.196,4.753,w*.891,.706,'!'+name,NAVY)
  for(let j=0;j<3;j++)f.box(0,h+1.24+j*3.9,1.496,w+.113,.134,.97,metal)
}

// A prism of occupied stories with correctly scaled bays, capped by a
// walkable roof and parapet. Ribs are only drawn at street distances.
function volume(m:Mesh,x:number,z:number,w:number,d:number,lo:number,top:number,floors:number,
  style:Skin,tint:number,ribs=0){
  m.at(x,z)
  m.box(x,lo,z,w,top-lo,d,0xcccbc4,0,true)
  for(let j=0;j<4;j++){
    const yaw=j*half,width=j%2?d:w,depth=j%2?w:d
    const f=m.frame(x+Math.sin(yaw)*depth*.5,z+Math.cos(yaw)*depth*.5,yaw)
    m.at(x,z)
    const bays=Math.ceil(width/(style===Skin.Dorm?3.27:4.49))
    f.panel(0,lo,.056,width,top-lo,tint,style,bays,floors)
    f.box(0,top-.23,.108,width+.64,.365,.492,stone)
    m.at(x,z,true)
    if(ribs>0){
      const n=Math.round(width/ribs)
      for(let i=0;i<=n;i++)f.box(width*(i/n-.5),lo-.18,.201,.192,top-lo+.227,.45,stone)
      for(let k=1;k<floors;k++){
        const h=lo+(top-lo)*k/floors
        if(k%3===0)f.box(0,h-.07,.289,width+.324,.15,.672,metal)
      }
    }
  }
}
function hotel(m:Mesh){
  const navy=0x21446b
  // The conference podium extends farther south than the rooms above it.
  volume(m,741.09,-218.06,49.82,15.815,21.7,39.1,5,Skin.Dorm,0xffe7d9)
  volume(m,764.847,-194.776,17.43,46.63,21.7,39.1,5,Skin.Dorm,0xffe7d9)
  volume(m,764.242,-218.863,9.1,9.286,39.1,41.72,1,Skin.Louver,stone)
  shopRow(m,766.7,-227.15,706.42,-228.567,5,21.699,39.1,navy,.46)
  shopRow(m,774.23,-175.13,775.04,-218.99,5,21.699,39.1,navy,.39)
  corner(m,775.04,-218.99,766.75,-227.2,39.1,true)
  m.at(735,-228,true)
  const f=m.frame(735.2,-227.91,Math.PI-.023)
  f.sign(0,20.183,1.034,17.51,1.227,'Georgia Tech Hotel')
  f.box(0,15.59,2.42,13.88,.353,4.181,navy,true)
  for(const s of [-1,1]){
    const [a,b]=f.p(s*6.568,4.30)
    m.pole(a,m.land.at(a,b)-.37,b,.17,5.39,metal,7,true)
  }
}

function northBlock(m:Mesh){
  // George and Scheller towers share a three-storey transparent base.
  volume(m,844.59,-298.01,65.15,32.869,25.4,76.45,11,Skin.Curtain,0x89acbf)
  volume(m,850.89,-269.21,82.36,26.43,25.4,62.94,8,Skin.LowerGlass,0xf1f6fd,1.797)
  volume(m,858.68,-298.07,31.96,15.31,76.45,80.29,1,Skin.Louver,0xa8bdc5)
  m.at(812,-290)
  m.panel(811.89,69.8,-309.24,5.379,4.442,-half,IVORY,Skin.Icon)
  const corner:[number,number,number,number][]=[[801.14,-250.54,914,-249.926],[801.4,-320.6,801.04,-250.45]]
  for(const a of corner){
    const {span,f}=elevation(m,...a)
    const ground=12.007
    f.panel(0,ground-.65,.528,span,14.079,0xeaf2f5,Skin.Curtain,Math.round(span/5),3)
    f.box(0,25.334,.545,span,.321,1.471,stone)
    const n=Math.round(span/1.927),front=a[0]===801.14
    for(let i=0;i<=n;i++){
      const w=span*(i/n-.5)
      const near=front?w+span*.5:span*.5-w
      const low=Math.max(16.808,21.168-near*.175)
      f.box(w,low,.903,.178,25.53-low,.976,stone)
      if(i===n)continue
      const end=Math.max(16.808,21.168-(near+(front?1:-1)*span/n)*.175)
      m.beam(f.pt(w,low,1.082),f.pt(w+span/n,end,1.082),.498,stone,4)
    }
  }
  lobby(m,834.7,-250.362,-.005,19.2,25.4,'George Tower  •  Scheller Tower')
  shopRow(m,741.22,-257.852,778.49,-257.786,3,19.187,33.3,0x344850,.51,false)
  lobby(m,758.8,-257.78,-.0019,10.3,33.3,'Centergy')
  shopRow(m,650.76,-259.221,687.51,-259.221,3,17.61,33.3,NAVY,.41,false)
  lobby(m,670.1,-259.2,0,14.9,33.3,'Technology Square Research Building')
}


function signals(m:Mesh){
  // Paired mast arms leave room for both the crosswalks and the coin line
  // along Fifth. Only the posts are solid at street level.
  for(let j=0;j<4;j++){
    const yaw=j*half-.018
    const origin=m.frame(789.93,-241.27,yaw)
    const [x,z]=origin.p(-8.745,-9.38)
    const f=m.frame(x,z,yaw),y=m.land.at(x,z)
    const mast=0x323f42
    m.at(x,z,true)
    m.pole(x,y-.276,z,.151,7.66,mast,7,true)
    m.pole(x,y-.071,z,.259,.774,mast,7)
    f.box(6.465,y+6.826,0,13.136,.193,.178,mast)
    m.beam(f.pt(0,y+5.883,0),f.pt(2.883,y+6.953,0),.084,mast,5)
    f.box(3.338,y+6.084,.146,3.442,.695,.163,0x285d50)
    f.sign(3.338,y+6.123,.245,3.22,.624,j%2?'!Spring St NW':'!5th St NW')
    for(let u of [6.637,11.142]){
      f.box(u,y+6.037,0,.122,.913,.145,mast)
      f.box(u,y+5.035,.153,.526,1.63,.277,0xe2a526)
      f.box(u,y+5.125,.308,.442,1.45,.106,0x25292c)
      for(let k=0;k<3;k++){
        const on=k===(j%2?0:2)
        const c=on?(k?0xff3739:0x54e9a0):[0x34463f,0x534334,0x573335][k]
        f.panel(u,y+5.258+k*.466,.366,.264,.264,c,Skin.Solid)
        f.box(u,y+5.515+k*.461,.433,.319,.05,.246,mast)
      }
    }
    f.box(.222,y+2.13,.085,.473,.61,.23,0xd69d24)
    f.box(.222,y+2.166,.212,.395,.528,.036,0x25292c)
    f.box(.221,y+2.296,.24,.181,.239,.017,j%2?IVORY:0xfe8845)
  }
}

export function techSquare(m:Mesh){
  northBlock(m)
  hotel(m)
  shopRow(m,833.75,-224.97,814.014,-225.303,2,21.141,33.5,jade)
  shopRow(m,803.467,-217.716,802.48,-164.324,2,21.141,33.5,jade)
  corner(m,810.75,-224.18,803.46,-217.7,33.5,false)
  shopRow(m,879.39,-224.088,841.15,-224.83,2,21.24,33.5,0,.4,false)
  lobby(m,854.38,-224.584,Math.PI-.018,17.661,33.5,'Scheller College of Business')
  shopRow(m,699.11,-228.125,649.39,-229.218,3,16.69,29.9,NAVY,.34,false)
  lobby(m,679.01,-228.562,Math.PI-.022,14.56,29.9,'Global Learning Center')
  signals(m)
  for(const [x,z,yaw] of [[774.88,-246.79,-half],[805.63,-242.28,half],[723.1,-234.86,0],
                         [747.45,-248.9,Math.PI],[825.9,-249.61,Math.PI],[843.51,-231.81,0]]){
    const g=m.land.at(x,z)
    m.scene.put('banner',x,g,z,yaw)
    m.obstacle(x,g-.17,z,.188,5.94,.188)
  }
}
