import {label,random,TAU} from './art.js'
const chalk=0xf1e7cd,alu=0xd1d6d4,navy=0x123452,brass=0xf0c75c
const rust=0xa95739,blue=0x335773
function garden(b,x,y,z,length,seed,flower=false){
  const r=random(seed)
  const tint=[0x397343,0x548945,0x65923b,0x417639]
  for(let i=0;i<length*2;i++){
    let X=x+(r()-.5)*.79,Z=z-length/2+i*.5
    const a=.43+r()*.42
    b.tube(X,y-.12,Z,a*.86,a*.92,tint[i%4],a*.5,6,i)
    if(flower&&r()<.86)for(let j=0;j<4;j++) {
      let k=r()*TAU
      b.tube(X+Math.cos(k)*a*.44,y+a*.92-.13,Z+Math.sin(k)*a*.44,.084,.117,j%2?0xffbf33:0xfff4bc,.098,5)
    }
  }
}

function placard(b,g,c,h,x,z,name,angle=0){
  const y=h(x,z),sin=Math.sin(angle),cos=Math.cos(angle)
  const box=(v,d,w,t,thick,color)=>b.box(x+d*sin,y+v,z+d*cos,w,t,thick,color,angle)
  box(.2,0,3.4,.72,.69,0x9a583d)
  box(.56,0,3.59,.19,.83,chalk)
  box(1.45,0,3.07,1.68,.35,navy)
  box(2.3,0,3.26,.078,.43,brass)
  box(1.16,.19,2.77,.027,.019,brass)
  label(g,'GT',x+.19*sin,y+1.95,z+.19*cos,1.32,.59,angle,'#f4cd72',null,'1000',false)
  label(g,name,x+.2*sin,y+1.47,z+.2*cos,2.66,.42,angle,'#fffdf5',null,'800',false)
  label(g,'G E O R G I A   T E C H',x+.2*sin,y+.91,z+.2*cos,2.19,.17,angle,'#efd391',null,'800',false)
  c.prism([[-1.65,-.26],[1.65,-.26],[1.65,.26],[-1.65,.26]].map(([u,v])=>[x+cos*u+sin*v,z-sin*u+cos*v]),y-.47,y+2.32)
}

// The west elevation has a shaded pedestrian arcade, copper brick ribbons,
// projecting glazed stair towers and three small rooftop gardens.
export function commons(g,b,c,h){
  const top=17.14
  const block=(x,y,z,d,t,w,col)=>b.box(x,y,z,d,t,w,col)
  for(let i=0;i<19;i++){
    const z=-36.5+i*4
    const base=h(58,z)
    const wall=55.72
    block(wall,10.41,z,.41,10.9,4.04,rust)
    block(wall,16.09,z,.56,.4,4.06,chalk)
    block(wall,5.04,z,.76,.37,4.06,0x77402d)
    for(let j=0;j<2;j++){
      const y=8.07+j*4.76
      block(wall-.27,y,z,.25,1.82,3.98,blue)
      block(wall-.45,y+.41,z,.11,.085,4,alu)
      block(wall-.81,y-.96,z,1.23,.14,4,0x737878)
      block(wall-.49,y+.95,z,.69,.15,4,chalk)
      for(let k=-1;k<=1;k++)block(wall-.42,y,z+k*1.33,.12,1.8,.094,alu)
    }
    block(56.78,4.71,z,3.08,.44,4.07,0x6f777a)
    block(58,(4.54+base)*.5,z,.55,4.54-base,4.04,0x325474)
    for(let j=0;j<6;j++){
      block(57.48,3.87-.39*j,z,.99,.12,4.01,alu)
    }
    for(let j=-1;j<=1;j++){
      block(57.68,(4.54+base)/2,z+j*1.32,.12,4.54-base,.073,0xbec8cb)
    }
    if(i%3===0) b.tube(56.6,base-.3,z,.31,5.14-base,alu,.32,10)
  }
  for(let z of [-23,-2,29,38]){
    let wide=z===29?8.15:4.69
    let X=z===29?53.25:54.62,base=z===29?h(X,z):3.19
    block(X+1.81,(top+base)*.5,z,3.7,top-base,wide,0x4b7792)
    for(let k=0;k<=5;k++){
      let y=base+k*(top-base)/5
      block(X+1.6,y,z,3.9,.47,wide+.14,alu)
      block(X-.23,y+.67,z,.14,.084,wide,0xb6d0dd)
    }
    for(let k=-2;k<=2;k++)block(X-.21,(top+base)/2,z+k*wide*.25,.16,top-base,.11,0xeae7d6)
    block(X+1.71,top+.33,z,4.62,.41,wide+.6,chalk)
    c.box(X+1.81,(top+base)*.5,z,3.7,top-base,wide)
  }
  c.box(55.72,10.5,-.5,.65,11.5,76)
  c.box(58,.5,-.5,.55,8.1,76)
  // Silver clerestory, white fins, roof trellises, and a photovoltaic array.
  c.box(81,top+2.73,-3,19,5.52,78)
  block(81,top+2.64,-3,19,5.32,78,0x9faeaf)
  for(let n=0;n<12;n++){
    block(71.44,top+.25+n*.42,-3,.126,.05,77.98,0x6a7779)
  }
  for(let i=0;i<9;i++)for(let j=0;j<14;j++)
    block(73+i*1.9,top+5.42,-37+j*5.2,1.79,.14,5,0x3f637d)
  c.box(64,top+.15,0,16,.39,73,false)
  block(64,top+.15,0,16,.39,73,0x628f4d)
  for(let z of [-30,-11,10,31]){
    c.box(67,top+1.68,z,1.3,3.17,10.4)
    c.box(62,top+3.64,z,17.16,.35,10.7)
    block(67,top+1.68,z,1.3,3.17,10.4,0x577681)
    block(62,top+3.64,z,17.16,.35,10.7,0xf6f0dc)
    for(let k of [-1,1]){
      b.beam([60,top+.1,z+k*4],[58,top+3.49,z+k*4],.11,alu)
      b.beam([60,top+.1,z+k*4],[62,top+3.49,z+k*4],.11,alu)
    }
    garden(b,58,top+.29,z+5,8,z+233)
  }
  c.box(54.71,1.75,-5,6.62,.33,16.24)
  block(54.71,1.75,-5,6.62,.33,16.24,alu)
  label(g,'G. WAYNE CLOUGH COMMONS',51.34,1.72,-5,14.2,.98,-Math.PI/2)
  for(let i=0;i<3;i++){
    const z=-9+4*i,Y=h(56,z)
    block(57.11,Y+1.63,z,.45,3.29,3.79,alu)
    block(56.82,Y+1.53,z,.21,3.06,3.48,blue)
    block(56.69,Y+1.5,z,.1,3.02,.09,alu)
  }
  for(let z=-39;z<53;z+=2){
    const x=46.97-z*.014
    if((z>=-11&&z<3)||(z>24&&z<34))continue
    const y=h(x,z)
    block(x,y+.08,z,.54,.81,2.04,0xa06145)
    block(x,y+.52,z,.68,.18,2.04,0xe7dcc2)
    c.box(x,y+.085,z,.55,1.03,2.03,false)
    garden(b,x+1,h(x+1,z)+.18,z,2,z+125,true)
  }
  for(let side of [-1,1]){
    for(let z=-40;z<52;z+=16){
      const x=(side<0?35.6:45.8)-z*.015
      const y=h(x,z)
      b.tube(x,y-.15,z,.14,.67,navy,.119)
      b.tube(x,y+.5,z,.073,4.15,navy,.056)
      b.tube(x,y+4.65,z,.13,.48,0xfff3cc,.252,6)
      b.tube(x,y+5.13,z,.324,.19,navy,.024)
      const X=x+.46*side
      block(X,y+3.27,z,.84,1.77,.054,navy)
      block(X,y+2.5,z,.85,.17,.084,brass)
      block(X,y+4.1,z,.87,.074,.084,brass)
      label(g,'GT',X,y+3.38,z+.035,.78,.4,0,'#ffcf43',null,'1000',false)
      label(g,'GT',X,y+3.38,z-.035,.78,.4,Math.PI,'#ffcf43',null,'1000',false)
      c.trunk(x,y,z,.12,4)
    }
  }
  placard(b,g,c,h,34,17,'TECH GREEN',.335)
  placard(b,g,c,h,231,279,'TECH TOWER',.35)
  placard(b,g,c,h,-64,56,'STUDENT CENTER',.53)
  placard(b,g,c,h,36,-258,'KLAUS',1.64)
  placard(b,g,c,h,-508,-106,'RECREATION CENTER',1.29)
  placard(b,g,c,h,807,-86,'TECH SQUARE',-1.27)
  placard(b,g,c,h,-381,48,'EXHIBITION HALL',-.38)
  placard(b,g,c,h,-15,-263,'COMPUTING',.15)
  for(const [x,z] of [[34,17],[231,279],[-64,56]]){
    for(let i=-2;i<=2;i++){
      garden(b,x+i,h(x+i,z+1),z+1,.97,i+37,true)
    }
  }
}
