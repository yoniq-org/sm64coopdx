import {label} from './art.js'

const cream=0xf1e8d3,alum=0xc2cacb,steel=0x778997,navy=0x122d4a,glass=0x34546b
const brick=0xa45439,honey=0xcb8d4e
const east=Math.PI/2

// Window dimensions are in metres along the facade, up, and out.
function facade([group,b,c],x,y,z,angle){
  const u=Math.cos(angle),v=Math.sin(angle)
  const at=(s,h,d)=>[x+s*u+d*v,y+h,z-s*v+d*u]
  function box(s,h,d,w,t,r,color,solid=false){
    b.box(...at(s,h,d),w,t,r,color,angle)
    if(solid){
      const rim=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,k])=>{
        const [x,,z]=at(s+a*w/2,h,d+k*r/2)
        return [x,z]
      })
      c.prism(rim,y+h-t/2,y+h+t/2)
    }
  }
  function window(s,h,d,w,t,panes,rows,tint=glass,frame=alum){
    box(s,h,d,w,t,.11,tint)
    for(let i=0;i<=panes;i++)
      box(s+w*(i/panes-.5),h,d+.092,.082,t+.09,.092,frame)
    for(let i=0;i<=rows;i++)
      box(s,h+t*(i/rows-.5),d+.084,w,.092,.074,frame)
  }
  const sign=(text,s,h,d,w,t,fg='#fff5df',bg='#142d45')=>
    label(group,text,...at(s,h,d),w,t,angle,fg,bg,'900',false)
  return {box,window,at,sign}
}

export function ferst(g,b,c){
  const {box,window,at,sign}=facade([g,b,c],-157.22,3.12,-20.4,east-.011)
  // A deep red masonry arch, fanlight, and matching display cases.
  box(0,6.36,.26,12.6,13.1,.6,brick)
  window(0,5.58,.66,6.48,10.98,6,8,0x213744,steel)
  for(const k of [-1,1]){
    box(k*4.8,6.09,1.51,3.17,12.64,3.26,brick,true)
    box(k*4.8,7.93,3.2,2.1,6.67,.18,navy)
    const ink=k<0?'#124454':'#813323'
    sign(k<0?'MUSIC':'DANCE',k*4.8,8.02,3.307,1.96,.74,'#ffeba8',ink)
    for(let j=0;j<10;j++){
      const t=j/10
      box(k*4.8+.51*Math.sin(j*.8),8.89+t*1.85,3.314,.82,.18,.04,j%2?honey:cream)
    }
    for(let j=0;j<4;j++)box(k*4.8,5.34+j*.12,3.32,1.88,.054,.04,j%2?cream:honey)
    b.beam(at(0,17.03,3.21),at(k*6.5,12.38,3.21),.115,cream)
    b.tri(at(k*6.5,12.38,3.16),at(0,17,3.16),at(0,12.38,3.16),brick)
    b.quad(at(0,17,3.16),at(k*6.5,12.38,3.16),at(k*6.5,12.38,0),at(0,17,0),0x655a51)
    window(k*1.57,1.81,.91,2.93,3.58,2,2,glass,alum)
    for(let u of [9.14,13.08]){
      const s=k*u
      if(s<-11.3)continue
      box(s,3.58,.19,4.07,7.56,.62,brick)
      window(s,2.65,.56,2.14,2.35,3,3,glass,cream)
      box(s,7.39,.32,4.06,.15,.77,cream)
    }
  }
  for(let i=0;i<20;i++){
    const p=i*Math.PI/20,q=(i+1)*Math.PI/20
    const arch=(a,d)=>at(3.22*Math.cos(a),8.1+3.22*Math.sin(a),d)
    const above=a=>at(3.22*Math.cos(a),12.44,3.16)
    b.quad(arch(p,3.16),arch(q,3.16),above(q),above(p),brick)
    b.quad(arch(p,.82),arch(q,.82),arch(q,3.16),arch(p,3.16),0x773d2b)
    b.beam(arch(p,3.17),arch(q,3.17),.087,0x874031)
  }
  sign('FERST CENTER',0,4.36,1.16,6.17,1.04)
  sign('F O R   T H E   A R T S',0,3.74,1.16,6.17,.4)
  sign('GEORGIA TECH ARTS',10,5.71,.61,6.92,.82)
  for(let i=0;i<9;i++){
    const z=3.8+i*.43
    box(0,-.47-i*.124,z,8.84,1,.48,i%2?0xc08a6a:0xb07556,true)
  }
  box(0,-.48,1.81,9.13,1,3.7,0xa25d3c,true)
}

export function recreation(g,b,c){
  const {box,window,at,sign}=facade([g,b,c],-536.9,12.59,-105,east-.098)
  for(let k=-7;k<=7;k++){
    const u=k*3.15
    const roof=13.3-.0064*u*u+.091*u
    const d=.91-.0015*u*u
    box(u,roof/2-1.4,d-1.75,3.19,roof+2.8,3.76,alum)
    window(u,roof-2.39,d+.23,3.12,3.21,3,2,glass,cream)
    for(let j=0;j<4;j++)box(u,5.55+.73*j,d+.17,3.15,.044,.045,steel)
    box(u,roof+.1,d-.4,3.24,.26,1.84,0xe9e9e1)
    if(Math.abs(k)<5)window(u,2.54,d+.26,3.13,5,3,2,0x2e4558,steel)
  }
  box(0,2.53,1.11,9.4,5.12,2.41,navy,true)
  window(0,2.28,2.39,8.68,4.51,8,3)
  sign('CAMPUS RECREATION CENTER',0,4.84,2.78,12.5,1.16,'#132f48','#f8f1de')
  box(0,6.16,4.16,16.39,.34,7.73,cream,true)
  for(let side of [-1,1]){
    b.beam(at(6.8*side,0,3.22),at(6.8*side,6.03,7.8),.177,alum)
    b.beam(at(6.8*side,0,3.22),at(6.8*side,6.03,3.72),.24,steel)
    b.beam(at(6.8*side,11.09,1.23),at(6.8*side,6.16,7.8),.046,steel)
    for(let offset of [0,2]){
      const u=10+offset
      b.beam(at(u,13,side),at(u,22.08,side),.129,alum)
      for(let j=0;j<4;j++){
        const h=13+j*2.25
        b.beam(at(u,h,side),at(22-u,h+2.25,side),.067,cream)
        b.beam(at(u,h+2.25,side),at(22-u,h+2.25,side),.096,steel)
      }
    }
  }
  for(let i=-4;i<=4;i++)box(i*1.8,6.41,4.21,.13,.18,7.54,steel)
  box(0,3.39,-1.76,41,9.92,3.97,alum,true)
}

export function kendeda(g,b,c,h){
  const {box,window,sign,at}=facade([g,b,c],-190.32,-8.73,-435.5,east)
  // Timber siding and two tiers of curtain wall behind the solar porch.
  box(0,5.46,.14,34.43,10.57,.6,honey)
  for(let i=0;i<48;i++)box(0,5.2+i*.114,.46,34.4,.013,.024,0x985e36)
  for(let i=-3;i<=3;i++){
    window(i*4.73,2.28,.51,4.66,4.82,3,2,0x395562,steel)
    if(i!==-2&&i!==2)window(i*4.73,7.64,.5,4.36,4.26,3,2,0x496976,steel)
    box(i*4.73,4.97,.68,4.75,.27,.76,0x996033)
  }
  window(0,1.94,.68,4.28,3.8,4,2,0x2a4255,alum)
  sign('THE KENDEDA BUILDING',0,4.61,.94,9.68,.87)
  box(0,5.11,2.43,10.5,.23,4.2,0x966346,true)
  for(let u=-14;u<16;u+=4.2){
    box(u,11.04,2.43,.17,.38,9.03,steel)
    box(u,11.28,2.43,.31,.17,9.03,cream)
  }
  for(let i=-4;i<4;i++){
    const u=i*4.32
    const [x,,z]=at(u,0,5.28)
    let top=10.92
    const start=[x,h(x,z),z]
    b.beam(start,at(u,top,5.28),.087,alum)
    for(let sign of [-1,1])b.beam(start,at(u+sign*1.41,top,5.28),.034,steel)
    c.trunk(x,start[1],z,.112,top-8.73-start[1])
  }
}

export function klaus(g,b,c,h,map){
  const site=[g,b,c]
  const building=map.buildings.find(p=>p.id===42706123)
  if(!building)return
  const ring=building.rings[0]
  // Wrap a continuous sunshade around the building's curved east side.
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
    if(X<88||x<88||Z<=z||z>-201||((x+X)/2)<140-.0064*((z+Z)/2+251)**2)continue
    const w=Math.hypot(X-x,Z-z)
    const {box,window}=facade(site,(x+X)/2,-6.36,(z+Z)/2,Math.atan2(Z-z,x-X))
    window(0,11.59,.36,w+.22,9.69,Math.max(1,Math.round(w/2.5)),4,0x466574)
    for(let k=0;k<10;k++)box(0,10.7+k*.64,.71,w+.35,.105,.97,alum)
    box(0,17.02,1,w+.52,.26,2.21,cream)
    box(0,6.58,.53,w+.38,.26,1.26,cream)
  }
  for(const [x,z,a,w] of [[89.94,-260.43,-.02,24.62],[96.22,-236.98,-east-.02,16.72],[120.82,-249.83,-east,10.65]]){
    const {box,window,at}=facade(site,x,-6.07,z,a)
    const n=Math.round(w/2.76)
    window(0,2.21,.53,w,4.81,n*2,2,0x213f51)
    window(0,10.28,.87,w,11.47,n*2,5,0x4f7182)
    for(let i=0;i<=n;i++){
      const s=w*(i/n-.5)
      box(s,10.3,1.37,.17,12.95,.29,alum)
      const p=at(s,0,1.1)
      b.beam(p,at(s,16.77,1.35),.127,cream)
      c.trunk(p[0],p[1],p[2],.14,16.7)
    }
    for(let j=0;j<12;j++)box(0,5.12+j*.97,1.15,w,.081,.8,j%2?alum:steel)
    box(0,4.58,1.28,w,.4,2.21,cream,true)
    box(0,16.55,1.06,w,.33,2.17,alum,true)
  }
  const {box,window,sign,at}=facade(site,94.63,-6.04,-235.77,-east)
  box(0,8.64,-.74,5.97,17.34,1.99,brick,true)
  window(0,2.3,.33,5.79,4.81,6,2,glass,alum)
  window(0,10.4,.33,2.76,11.92,3,6,glass,alum)
  box(0,4.89,1.27,8,.31,3.62,alum,true)
  sign('KLAUS ADVANCED COMPUTING',0,4.51,3.13,8,.76)
  for(let k of [-1,1])b.beam(at(3.54*k,0,2.45),at(3.54*k,4.89,2.45),.13,cream)
}

export function computing(g,b,c){
  const {box,window,sign,at}=facade([g,b,c],-17.19,1.86,-266.93,-.765)
  const red=0x763748
  box(0,4.46,.19,8.43,9.98,.88,0xa4583f,true)
  box(0,9.38,.3,8.57,.2,1.02,cream)
  window(0,1.39,.78,3.56,2.79,4,1,0x243448,red)
  window(0,5.62,.72,3.84,5.42,2,1,0x433b40,red)
  for(const side of [-1,1]){
    box(side*2.03,5.52,1.01,.19,5.65,.74,red)
    for(let i=0;i<7;i++){
      const v=3.13+i*.72
      b.beam(at(0,v,1.53),at(1.98*side,v+.95,.98),.078,0xc6777e,.078,4)
    }
  }
  box(0,5.68,1.53,.13,5.32,.12,red)
  box(0,2.84,1.38,4.58,.33,1.84,red,true)
  sign('COLLEGE OF COMPUTING',0,2.87,2.32,4.27,.37,'#fff9ee',null)
  sign('801',3.06,3.94,.74,.85,.43,'#fff9ee',null)
  for(let k=0;k<4;k++){
    const x=-27.31+k*3.13
    b.box(x,4.97,-288.44,3.16,10.7,.51,0xce8355)
    b.box(x,9.21,-288.05,3.09,1.99,.24,glass)
    b.box(x,5.93,-288.09,1.72,1.89,.28,cream)
    b.box(x,5.93,-287.84,1.56,1.74,.28,0x354356)
    b.box(x,7.66,-288.02,.48,.48,.43,cream)
  }
}

export function exhibition(g,b,c){
  const {box,window,at,sign}=facade([g,b,c],-394,11.67,37.58,.008)
  window(0,5.37,.53,58.38,10.96,32,4,0x476375,steel)
  box(0,5.57,.9,59.18,.49,.91,navy)
  box(0,11.25,2.15,61,.59,6.65,0x393648,true)
  for(let j=-6;j<=6;j++){
    const x=4.7*j
    box(x,10.82,2.49,.23,.34,5.56,cream)
    if(j%2===0){
      box(x,5.21,4.69,.34,11.31,.39,0x343947,true)
      box(x,10.71,4.69,.44,.68,.45,steel)
    }
    if(Math.abs(j)>2){
      for(let side of [-1,1])b.beam(at(x+side*2.15,.11,.94),at(x-side*2.15,5.35,.94),.112,alum)
    }
  }
  for(let i=-2;i<3;i++)window(i*2.19,1.74,.91,2.17,3.48,2,2,0x344857,cream)
  box(0,5.23,2.85,13.68,.41,6.08,0x514659,true)
  sign('EXHIBITION HALL',0,5.37,5.93,11.38,.87,'#fff6e1','#373442')
  for(let i=0;i<26;i++){
    const s=5.91+.34*i,t=.175*(i+1)
    box(s,t/2,2.45,.351,t,1.89,0xb7b7b1,true)
    if(i%3===0)box(s,t+.5,3.34,.074,1.11,.08,alum)
  }
  b.beam(at(5.77,1.04,3.34),at(14.67,5.63,3.34),.061,alum)
  for(let k=-2;k<3;k++){
    const x=-18+k*2.39
    box(x,5.46,2.58,2.4,.25,3.9,steel)
    box(x,6.09,4.43,.089,1.28,.087,alum)
    box(x,6.74,4.43,2.45,.079,.12,cream)
  }
}

export function pavilion(g,b,c){
  const site=[g,b,c],angle=2.32
  const {box,window,sign,at}=facade(site,468.17,-8.63,-707.15,angle)
  // Glazed corner lobby and broad fan of steps at Tenth and Techwood.
  for(let i=-4;i<=4;i++){
    const s=4.35*i,turn=i*.115,d=2.85-.013*s*s
    const [x,,z]=at(s,0,d)
    const w=facade(site,x,-8.63,z,angle+turn)
    w.box(0,.67,-3.9,4.72,15.28,7.7,0x596675,true)
    w.window(0,4.22,0,4.51,8.45,2,4,i%2?0x48647b:0x3e5e70,0x525965)
    w.box(0,8.47,.85,4.91,.67,3.71,alum,true)
    if(Math.abs(i)<3)w.window(0,1.41,.18,4.38,2.86,4,1,0x253943,0x9d9f99)
    if(i%2===0)w.box(0,4.09,.34,.15,8.35,.16,steel)
  }
  box(0,3.29,3.52,19.99,.81,2.37,0x1e2d3b,true)
  sign('M c C A M I S H   P A V I L I O N',0,3.36,4.74,16.71,1.07,'#fff5dc','#1e2d3b')
  sign('GT',13.7,4,2.04,4.61,3.36,'#edc768',null)
  box(0,-2,4.13,31,4,6.84,0xc0b6aa,true)
  for(let i=0;i<18;i++){
    const d=7.78+i*.53,y=-.147*(i+1)
    box(0,y-1.69,d,21+.39*i,3.38,.54,i%2?0xe5ded0:0xd4caba,true)
    for(let k=-2;k<=2;k++){
      const s=k*4.94
      if(i%4===0)box(s,y+.48,d,.078,1.04,.079,steel)
      if(i===0)b.beam(at(s,1.02,7.51),at(s,-1.66,16.94),.069,steel)
    }
  }
}
