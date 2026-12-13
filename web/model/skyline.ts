// The Midtown and Downtown silhouettes frame the east side of the course.
// Use the map footprints for the shafts and add the setbacks above them.
import {Building, Point, Skin, V} from '../src/geo'
import {GOLD, IVORY, Mesh, mix, rectangle, shade, WHITE, xyz} from './mesh'

const style:Record<string,[Skin,number,number,number]>={
  w39449840:[Skin.Office,0xbc9d95,0xa76c55,2.44],
  w41390676:[Skin.Curtain,0x9da7a9,0xc9cbcc,7.35],
  w39450314:[Skin.Office,0xbdbcc0,0xceab8f,4.38],
  w261043963:[Skin.Hospital,0xf1e9d6,0xece1cc,5.82],
  w26800371:[Skin.Strip,0xf0ede2,0xe4ded0,12.85]
}

export function skyline(b:Building){return style[b.id]}

export function crown(m:Mesh,b:Building,loop:Point[]){
  const [, ,trim,pitch]=style[b.id]
  const y=b.top*.1
  for(let i=0;i<loop.length;i++){
    const p=loop[i],q=loop[(i+1)%loop.length]
    const x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5
    const len=Math.hypot(p[0]-q[0],p[1]-q[1])
    const f=m.at(x,z).frame(x,z,Math.atan2(q[1]-p[1],p[0]-q[0]))
    const count=Math.max(1,Math.round(len/pitch))
    const base=b.base*.1-.17
    f.box(0,y-1.5,.14,len+.24,1.55,.49,trim)
    f.box(0,y-1.95,.05,len+.18,.37,.37,shade(trim,.56))
    for(let j=0;j<=count;j++){
      const corner=j===0||j===count
      if(!corner&&b.id==='w26800371')continue
      const width=corner?Math.min(len*.34,pitch*.449):pitch*.193
      f.box((j/count-.5)*(len-width),base,.09,width,y-base+.097,.518,corner?shade(trim,.947):trim)
    }
  }
  function tiers(x:number,z:number,angle:number){
    m.at(x,z)
    return (width:number,depth:number,base:number,h:number,col:number,skin:Skin=Skin.Office)=>{
      const path=rectangle(x,z,width,depth,angle)
      for(let i=0;i<4;i++){
        const u=Math.round((i%2===0?width:depth)/3.8)
        m.wall(path[i],path[(i+1)%4],base,base+h,col,skin,Math.max(1,u),Math.max(1,Math.round(h/3.65)),true)
      }
      m.flat(path,[],base+h,0xcccabe,Skin.Roof,true)
      m.box(x,base+h-.36,z,width+.37,.36,depth+.37,trim,angle)
    }
  }
  if(b.id==='w39449840'){
    // Stepped granite shaft with an open triangular steel lattice. The
    // central core and the aerial can be landed on between the braces.
    const x=1035.65,z=419.98,angle=.77,tier=tiers(x,z,angle)
    tier(34.45,34.45,y,4,0xb36d50,Skin.Metal)
    tier(14.4,14.4,y+4,9,0x977267,Skin.Louver)
    m.pole(x,y+13,z,2.13,36,0x88716b,10,true)
    const spike:V=[x,320.2,z]
    const lo=rectangle(x,z,36.33,36.33,angle)
    for(let i=0;i<4;i++){
      const a=xyz(lo[i],y+3),c=xyz(lo[(i+1)%4],y+3)
      const q=(s:number,t:number)=>mix(mix(a,c,s),spike,t)
      for(let j=0;j<8;j++){
        const t=j*.115,t2=(j+1)*.115
        m.beam(q(0,t),q(1,t),j%2?.191:.315,j%2?0x926b59:0xb88862,5)
        const n=j<4?4:2
        for(let k=0;k<n;k++){
          const s=k/n,u=(k+1)/n
          m.beam(q(s,t),q(u,t2),.139,0xd3a775,4)
          m.beam(q(s,t2),q(u,t),.136,0x987160,4)
        }
      }
      for(let j=0;j<6;j++){
        const edge=j===0
        m.beam(q(j/6,0),q(j/6,.94),edge?.718:.302,edge?0x926457:0x74534d,6,edge?.47:.139,edge)
      }
    }
    m.frustum(x,314.2,z,4.1,2.42,4,8,0xc8b394,true)
    m.frustum(x,318.2,z,2.44,1.14,7,8,GOLD,true)
    m.frustum(x,325.2,z,1.16,.45,15,8,0xffebac,true)
    m.ball(x,340.2,z,.32,.44,.32,0xff4d32)
  }
  if(b.id==='w41390676'){
    const x=997.18,z=1322.6,a=-.017,tier=tiers(x,z,a)
    const glass=0x8b96a0
    tier(39.2,39.2,y,14,glass)
    tier(31.4,31.4,y+14,13,glass)
    tier(22.9,22.9,y+27,12.5,glass)
    tier(13.8,13.8,y+39.5,15,glass)
    for(let i=0;i<4;i++){
      const f=m.frame(x,z,a+i*Math.PI*.5)
      for(let sign of [-1,1]){
        f.box(14.2*sign,y,19,8.4,7.42,8.4,0x536e75,true,Skin.Glass)
        f.box(8.9*sign,y+14,15.4,8.4,6.43,8.4,0x536c77,true,Skin.Glass)
      }
      f.sign(0,y+30,11.51,20.4,5.2,'!TRUIST')
    }
    m.pole(x,y+54.5,z,4.16,3.8,0xe7e7de,12,true)
    m.pole(x,y+58.3,z,.335,2.7,0x555b5c,6,true)
  }
  if(b.id==='w39450314'){
    const x=921.8,z=-1373.4,a=-.0034,tier=tiers(x,z,a)
    tier(41,41,y,9,0xd6a782,Skin.Metal)
    tier(37.8,37.8,y+9,5,0xe5c196,Skin.Concrete)
    for(let i=0;i<4;i++){
      const f=m.frame(x,z,a+i*Math.PI*.5)
      for(let k=-3;k<=3;k++){
        f.box(k*5.5,y,20.4,1.11,8.5,1.21,trim,true)
        const [u,v]=f.p(k*5.5,20.4)
        m.frustum(u,y+8.5,v,1.09,0,3.15,4,0x887160)
        if(k<3)f.panel(k*5.5+2.75,y+.26,20.58,3.86,7.16,0xb1b7bc,Skin.Glass)
      }
      m.beam(f.pt(-19,y+14,19),[x,y+38.4,z],.34,0xc1a777,5)
    }
    m.frustum(x,y+14,z,26.87,1.36,23.47,4,0x68746f,true,26.87,Math.PI*.25-a,Skin.Slate)
    m.pole(x,y+37.47,z,.93,4.3,GOLD,8,true)
    m.frustum(x,y+41.77,z,1.72,.27,4.23,6,GOLD,true)
  }
  if(b.id==='w261043963'){
    const angle=-.013
    for(const side of [-1,1]){
      const x=967.8+side*30,z=1729.6+side*.39,tier=tiers(x,z,angle)
      tier(31,31,y,9,0xf7eeeb,Skin.Hospital)
      tier(23.7,23.7,y+9,8,trim,Skin.Stone)
      tier(18.3,18.3,y+17,14.93,trim,Skin.Concrete)
      for(let j=0;j<4;j++){
        const f=m.frame(x,z,angle+j*Math.PI*.5)
        for(let k=-1;k<=1;k++)f.panel(k*5.74,y+17.65,9.18,5.58,11.56,WHITE,Skin.OldArched)
        f.box(0,y+30.46,9.12,19.89,1.47,1.52,IVORY)
        for(let u of [-8.87,0]){
          const [a,c]=f.p(u,8.87)
          m.ball(a,y+32.89,c,1.11,1.11,1.11,trim,9)
        }
      }
    }
  }
  if(b.id==='w26800371'){
    const x=995.54,z=211.35,a=-.082,tier=tiers(x,z,a)
    tier(37.7,52.1,y,8,trim,Skin.Metal)
    tier(29.3,41,y+8,5,0xa8a8a1,Skin.Louver)
    tier(22,28,y+13,2,trim,Skin.Metal)
  }
}
