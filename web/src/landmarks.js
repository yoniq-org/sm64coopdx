import {computing,pavilion,exhibition,ferst,klaus,kendeda,recreation} from './frontages.js'
import {commons} from './commons.js'
import * as T from 'three'
import {Batch,TAU,label} from './art.js'
const cream=0xffe4bb,slate=0x47536a,gold=0xffcc48,brick=0xac5034,glass=0x365974,navy=0x0b3653

// Use the same taper, phase and number of sides as the rendered roof.
function roofRing(c,x,y,z,r,top,R,sides,phase=0){
  const at=(i,height,radius)=>{
    const a=TAU*i/sides+phase
    return [x+radius*Math.cos(a),height,z+radius*Math.sin(a)]
  }
  for(let i=0;i<sides;i++){
    const p=at(i,y,r),q=at(i+1,y,r),s=at(i,top,R),t=at(i+1,top,R)
    c.floor(p,s,q)
    if(R>.001)c.floor(q,s,t)
  }
}

function tower(g,b,c,h){
  const x=241,z=258.45,y=h(241,265)
  // The old administration building and its separate belfry footprint.
  const box=(X,Y,Z,w,t,d,col)=>b.box(x+X,y+Y,z+Z,w,t,d,col)
  function level(Y,w,t,col){
    box(0,Y,0,w,t,w,col)
  }
  level(20.1,7.8,10.3,brick)
  level(25.4,8.55,.65,cream)
  level(25.85,8.25,.42,0x814337)
  level(26.2,8.75,.38,cream)
  level(28.45,7.25,4.2,0x42414a)
  level(30.65,8.45,.5,cream)
  b.tube(x,y+30.9,z,6.05,9.7,slate,.35,4,Math.PI/4)
  b.tube(x,y+40.6,z,.27,2.1,0x7e6947,.08)
  b.tube(x,y+42.7,z,.34,.6,gold,.02)
  c.box(x,y+22.4,z,7.9,17,7.9)
  roofRing(c,x,y+30.9,z,6.05,y+40.6,.35,4,Math.PI/4)
  c.trunk(x,y+40.45,z,.26,2.85)
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2,s=Math.sin(a),k=Math.cos(a)
    const panel=(u,v,d,w,ht,t,col)=>b.box(x+u*k+d*s,y+v,z-u*s+d*k,w,ht,t,col,a)
    for(let j=-1;j<=1;j++){
      panel(1.66*j,21.08,3.98,1.47,4.24,.17,cream)
      panel(1.66*j,21,4.1,1.11,3.96,.12,glass)
      panel(1.66*j,21.42,4.18,1.17,.12,.09,cream)
      for(let l=0;l<4;l++)panel(1.66*j,22.5-l*.32,4.19,1.11,.065,.07,0xabb9b4)
    }
    for(let j=-3;j<=3;j++)panel(j,24.85,4.02,.34,.52,.35,cream)
    label(g,'T E C H',x+s*4.06,y+28.51,z+k*4.06,7.85,3.21,a,'#ffda43',null,'1000',false)
    const px=x+3.54*(k+s),pz=z+3.54*(k-s)
    b.tube(px,y+26.4,pz,.54,4.8,cream,.5,6)
    b.tube(px,y+31.2,pz,.81,2.95,slate,0,6)
    b.tube(px,y+34.1,pz,.08,.7,gold,.03)
  }
  for(const side of [-1,1]){
    const px=side*10.6
    // Front gable, fanlight and lintel.
    const front=z+4.16
    b.tri([x+px-4.2,y+15.85,front],[x+px+4.2,y+15.85,front],[x+px,y+19.65,front],brick)
    for(const r of [-1,1]){
      b.beam([x+px+4.25*r,y+15.9,front+.1],[x+px,y+19.78,front+.1],.17,cream)
      b.quad([x+px,y+19.77,front],[x+px+4.3*r,y+15.9,front],[x+px+4.3*r,y+15.9,front-9],[x+px,y+19.77,front-9],slate)
    }
    box(px,16.98,4.27,1.5,1.33,.18,cream)
    box(px,16.98,4.38,1.22,1.07,.13,glass)
  }
  box(0,8.4,4.75,7.75,16.55,1.7,brick)
  box(0,8.06,5.7,4.2,12.4,.28,cream)
  box(0,8.25,5.89,3.68,12.55,.24,glass)
  for(let i=-1;i<=1;i++)box(i*.93,9.25,6.04,.1,10.46,.1,cream)
  for(let i=0;i<4;i++)box(0,4+i*3.42,6.09,3.9,.23,.16,cream)
  for(let i=0;i<12;i++){
    const p=i/12*Math.PI,q=(i+1)/12*Math.PI
    b.beam([x+Math.cos(p)*1.97,y+13.52+Math.sin(p)*1.97,z+6.04],[x+Math.cos(q)*1.97,y+13.52+Math.sin(q)*1.97,z+6.04],.15,cream)
  }
  // Entrance portico, pillars, railings and playable stone steps.
  box(0,3,6.18,3.52,3.63,.4,0x372724)
  for(let i of [-1,1]){
    box(i*.78,3.41,6.42,1.21,1.55,.09,glass)
    box(i*.78,1.99,6.42,1.14,.79,.09,0x693e2a)
    for(let k of [1.95,2.58]){
      b.tube(x+i*k,y+1.34,z+7.62,.24,3.27,cream,.19)
      box(i*k,4.56,7.62,.59,.31,.59,cream)
    }
    b.beam([x+i*2.86,y+2.43,z+8.5],[x+i*2.86,y+.8,z+13.2],.066,slate)
    for(let k=0;k<4;k++)box(i*2.86,1.93-k*.55,8.5+1.55*k,.1,1.04,.1,slate)
  }
  box(0,4.87,7,6.41,.5,3.54,cream)
  box(0,5.2,7,6.59,.24,3.7,slate)
  c.box(x,y+4.95,z+7,6.4,.65,3.55)
  c.box(x,y+7.5,z+5.1,7.75,17,1.7)
  for(let i=0;i<12;i++){
    const yc=1.44-i*.151
    box(0,yc-.48,8.45+i*.41,6.02,.96,.42,i%2?0xc8c4b7:0xdbd6c7)
    c.box(x,y+yc-.48,z+8.45+i*.41,6.02,.96,.42,false)
  }
  box(0,.42,7,6,2.07,2.58,0xc5bbad)
  c.box(x,y+.42,z+7,6,2.07,2.58)
  for(const i of [-1,1]){
    box(3.4*i,8.24,5.78,.54,16.58,.5,cream)
    for(let k=0;k<4;k++)box(3.38*i,4.1*k+1.21,5.98,.77,.29,.56,cream)
  }
  // Historic power plant stack, visible from the Old Campus.
  const sy=h(234,177)
  b.tube(234,sy-1,177,2.55,41,0xa7533d,1.9,16)
  for(let i=0;i<9;i++)b.tube(234,sy+12+i*3,177,2.5-i*.05,.45,0x603c34,2.5-i*.05,16)
  b.tube(234,sy+39,177,2.45,1,0x7b4539,2.45,16)
  c.trunk(234,sy,177,2.29,40)
}

function stadium(g,b,c,h){
  const x=411.6,z=244,y=h(x,z)
  const lawn=0x35854b
  b.box(x,y+.025,z,56,.052,114,lawn)
  c.box(x,y-.4,z,56,1.0,114,false)
  for(let i=0;i<24;i++){
    b.box(x,y+.055,z+(i-11.5)*4.572,48.8,.04,4.573,i%2?0x349551:0x388f52)
  }
  const white=0xfff8de
  for(let i=-10;i<=10;i++){
    b.box(x,y+.1,z+i*4.572,48.8,.04,.18,white)
    for(let k=1;k<5;k++)for(const X of [-5.55,5.55,-23.7,23.7])
      b.box(x+X,y+.1,z+(i+k*.2)*4.572,.77,.035,.106,white)
  }
  for(let sign of [-1,1]){
    b.box(x+sign*24.6,y+.11,z,.45,.06,110,white)
    b.box(x,y+.11,z+sign*50.3,49,.055,9.15,navy)
    const end=label(g,sign<0?'GEORGIA TECH':'YELLOW JACKETS',x,y+.18,z+sign*50.3,42,7,0,'#f7d582',null,'1000',false)
    end.rotation.order='YXZ'
    end.rotation.x=-Math.PI/2
    end.rotation.y=sign<0?0:Math.PI
    let Z=z+sign*55.1
    b.tube(x,y,Z,.17,3.15,gold)
    b.box(x,y+3.15,Z,5.74,.16,.17,gold)
    for(const k of [-1,1])b.tube(x+k*2.82,y+3.14,Z,.096,6.7,gold)
    c.trunk(x,y,Z,.18,3.1)
    for(let n=0;n<11;n++){
      const num=n<6?n*10:(10-n)*10
      if(!num)continue
      let text=label(g,String(num),x+sign*16,y+.146,z+(n-5)*9.144,3.6,2.55,0,'white',null,'900',false)
      text.rotation.order='YXZ'
      text.rotation.x=-Math.PI/2
      text.rotation.y=sign===1?-Math.PI/2:Math.PI/2
    }
  }
  const center=label(g,'GT',x,y+.17,z,16,12,0,'#ffdb77',null,'1000',false)
  center.rotation.x=-Math.PI/2
  function stands(side,dist,along,n,length,depth,rise,base){
    const east=side==='E'||side==='W',sign=side==='W'||side==='N'?-1:1
    function box(from,height,width,t,d,tint,offset=0,hit=false){
      let X=east?x+sign*from:x+along+offset,Z=east?z+along+offset:z+sign*from
      let args=[X,y+height,Z,east?d:width,t,east?width:d]
      b.box(...args,tint)
      if(hit)c.box(...args)
    }
    box(dist+n*depth*.5,(base-1)*.5,length,base+1,depth*n,0xb6b0a1,0,true)
    for(let j=0;j<n;j++){
      let v=base+j*rise,u=dist+(j+.5)*depth
      box(u,(base+v)*.5,length,v-base+.28,depth+.024,0xe6dec4)
      box(u,v+.31,length-.6,.39,depth*.78,j%9===0?navy:0xd2ad5a)
      for(let s=-length/2+6;s<length/2;s+=13.5)
        box(u,v+.43,1.22,.18,depth+.1,0xfcf2d9,s)
    }
    // A continuous incline under the individual ranks lets Mario climb them.
    const pt=(alongOffset,far)=>[east?x+sign*(dist+far*n*depth):x+along+alongOffset,
      y+base+.34+far*n*rise,east?z+along+alongOffset:z+sign*(dist+far*n*depth)]
    const l=length*.5
    let a=pt(-l,0),d=pt(l,0),e=pt(l,1),f=pt(-l,1)
    c.floor(a,d,e);c.floor(a,e,f)
    box(dist+n*depth-.27,base+n*rise/2,length,n*rise+.6,.74,0x925340,0,true)
    if(side==='W'){
      box(dist+n*depth,base+n*rise+2.2,length-18,5.2,6.2,cream,0,true)
      box(dist+n*depth-3.16,base+n*rise+2.1,length-18,2.8,.37,glass)
      box(dist+n*depth,base+n*rise+5,length-14,.72,9.4,navy)
    }
  }
  stands('W',32,-5,40,154,1.17,.54,2.9)
  stands('E',32,-3,32,135,1.06,.48,2.7)
  stands('N',61,-9,34,111,1.14,.52,2.9)
  stands('S',61,0,13,87,1.15,.49,2.5)
  for(const side of [-1,1]){
    for(const zoff of [-49,49]){
      const X=x+side*63,Z=z+zoff
      b.tube(X,y,Z,.48,42,0x626775,.31)
      b.box(X,y+42,Z,.87,4.9,14.7,0x5b6269)
      for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)
        b.box(X-side*.52,y+40.6+j*1.36,Z+i*1.26,.35,.97,.94,white)
    }
  }
  b.box(x,y+17,z+72,38,13,1.6,navy)
  c.box(x,y+17,z+72,38,13,1.6)
  label(g,'GEORGIA TECH',x,y+17,z+71.14,36,9,Math.PI,'#ffdf88',null,'1000',false)
  label(g,'BOBBY DODD STADIUM',x,y+17,z+72.85,36,7,0,'#ffdf88',null,'1000',false)
}

function green(g,b,c,h){
  const x=-82,z=44,y=h(x,z)
  b.tube(x,y-.8,z,8,1.31,0xe8d8bd,8,40)
  b.tube(x,y+.51,z,7.34,.045,0x3cb7cc,7.34,40)
  b.tube(x,y+.5,z,2.46,1.07,0x72645c,1.96,12)
  c.trunk(x,y,z,1.42,23)
  c.prism(Array.from({length:32},(_,i)=>[x+7.97*Math.cos(TAU*i/32),z+7.97*Math.sin(TAU*i/32)]),y-.85,y+.54,false)
  for(let i=0;i<8;i++){
    const a=i*TAU/8
    for(let j=0;j<4;j++){
      const start=1.46+j*5.65
      const at=(p,k,r)=>[x+Math.sin(p)*r,y+k,z+Math.cos(p)*r]
      let r=1.64-j*.24
      b.quad(at(a,start,r),at(a+.71,start,r),at(a+1.62,start+5.65,r-.24),at(a+.85,start+5.65,r-.24),i%2?0xc7d1d8:0x88989f)
      b.beam(at(a,start,r),at(a+.85,start+5.65,r-.24),.16,0xe3e5d6)
    }
  }
  b.tube(x,y+23.85,z,.89,1.98,0xc1b291,.12,8)
  commons(g,b,c,h)

}

function more(g,b,c,h,map){
  // McCamish Pavilion's ribbed shallow dome.
  const x=419,z=-665,y=-.5
  for(let j=0;j<6;j++){
    const r=47*Math.cos(j*Math.PI/12),t=47*Math.cos((j+1)*Math.PI/12)
    const bottom=y+13*Math.sin(j*Math.PI/12),top=y+13*Math.sin((j+1)*Math.PI/12)
    b.tube(x,bottom,z,r,top-bottom,0xece2c1,t,40)
    roofRing(c,x,bottom,z,r,top,t,40)
    for(let i=0;i<20;i++){
      const a=i*TAU/20
      b.beam([x+Math.sin(a)*r,bottom,z+Math.cos(a)*r],[x+Math.sin(a)*t,top,z+Math.cos(a)*t],.17,0xc8bd98)
    }
  }
  label(g,'McCAMISH PAVILION',418,0,-597,23,2.4,0)
  // Broad photovoltaic canopy at Kendeda.
  for(let j=-8;j<9;j++){
    b.box(-205,3,-452+j*4.2,44,.39,3.78,0xbab3a3)
    for(let side of [-1,1])b.box(-205,2.72,-452+j*4.2+side*1.76,44,.32,.13,0x817a72)
  }
  c.box(-205,3.06,-452,44,.74,73)
  for(let i=-4;i<5;i++)for(let j=-8;j<9;j++)b.box(-205+i*4.76,3.34,-452+j*4.2,4.6,.19,3.84,navy)
  for(let X of [-226,-187])for(let Z=-484;Z<-417;Z+=9.2)b.tube(X,h(X,Z),Z,.23,3-h(X,Z),0xbc9960)
  // CRC roof and trusses.
  for(let j=-5;j<5;j++){
    let high=i=>28.8+4.3*Math.cos(i*Math.PI/10)
    const p=[-685,high(j),-99+j*8],q=[-685,high(j+1),-99+(j+1)*8]
    const t=[-550,high(j+1),-99+(j+1)*8],u=[-550,high(j),-99+j*8]
    b.quad(p,q,t,u,0xf6e9d0)
    b.beam(p,u,.08,0xd8c9b4,.08,4)
    for(let i=-684;i<=-550;i+=7.4){
      b.beam([i,p[1]+.01,p[2]],[i,q[1]+.01,q[2]],.063,0xd8cdba,.063,4)
    }
    c.floor(p,q,t);c.floor(p,t,u)
  }
  label(g,'KLAUS ADVANCED COMPUTING',92,7.86,-293,21,1.72,-Math.PI/2)
  label(g,'C O D A',850,117,-77,20,6,-Math.PI/2)
  // Baseball diamonds and stepped seating.
  for(const [cx,cz,scale] of [[247,-320,1],[390,-456,.64]]){
    const base=h(cx,cz)
    const r=19.3*scale
    b.box(cx,base+.12,cz,r*2,.11,r*2,0xc38656,Math.PI/4)
    b.box(cx,base+.2,cz,r*1.68,.11,r*1.68,0x76af54,Math.PI/4)
    for(const [dx,dz] of [[0,1],[1,0],[0,-1],[-1,0]])
      b.box(cx+dx*r*1.29,base+.29,cz+dz*r*1.29,1.3,.2,1.3,cream)
    for(let j=0;j<10;j++){
      const q=j*1.11
      b.box(cx,base+q*.27,cz+(36+q)*scale,51*scale,q*.54+1,1.23,j%3===0?navy:0xd9bf83)
      c.box(cx,base+q*.27,cz+(36+q)*scale,51*scale,q*.54+1,1.23,false)
    }
  }
  for(const [x,z,X,Z,width] of map.bridges){
    const y=h(x,z)+.12,Y=h(X,Z)+.12,dx=X-x,dz=Z-z,length=Math.hypot(dx,dz)
    const at=(k,off,up=0)=>[x+dx*k-dz/length*off,y+(Y-y)*k+up,z+dz*k+dx/length*off]
    function strip(l,r,up,col){
      const a=at(0,l,up),d=at(1,l,up),e=at(1,r,up),f=at(0,r,up)
      b.quad(a,f,e,d,col)
      if(up===0){c.floor(a,d,e);c.floor(a,e,f)}
    }
    strip(-width/2,width/2,0,width<10?0xd1bf9a:0x787b80)
    for(const side of [-1,1]){
      if(width>10){
        strip(side*.13,0,.012,gold)
        strip(side*(width/2-3),side*width/2,.04,0xd7ccb9)
        if(width>30) strip(side*6.4,side*15,.052,0x7aa850)
      }
      let a=at(0,side*width/2),d=at(1,side*width/2)
      b.beam(a,d,.59,0xb0aca6,.59,4)
      b.beam(at(0,side*width/2,1.17),at(1,side*width/2,1.17),.11,slate)
      for(let i=0;i<length;i+=3)b.beam(at(i/length,side*width/2),at(i/length,side*width/2,1.2),.07,slate)
    }
  }
}

export function landmarks(scene,map,physics,terrain,sets){
  const h=terrain.h.bind(terrain)
  for(const [fn,x,z,r] of [[computing,-17,-267,284],[exhibition,-394,38,300],[pavilion,468,-707,390],[ferst,-157,-20,340],[klaus,105,-267,420],[kendeda,-192,-437,360],[recreation,-537,-100,370],[tower,241,258,540],[stadium,412,244,540],[green,0,0,540],[more,0,0,3000]]){
    const g=new T.Group(),b=new Batch()
    fn(g,b,physics,h,map)
    b.add(g)
    scene.add(g)
    sets.push({object:g,x,z,dist:r})
  }
}
