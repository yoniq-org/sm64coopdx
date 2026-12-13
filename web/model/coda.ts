import {Building,Data,Point,Skin,V,toM} from '../src/geo'
import {GOLD,IVORY,Mesh,WHITE,rectangle,xyz} from './mesh'

const half=Math.PI*.5
const stone=0xe4d6ba,brick=0xa54b3c,cream=0xffedcf,ink=0x334358
const silver=0xb5c4c7,glass=0x789aa8,cyan=0xb3dce2

// Spring Street end of the block. Preserve the walk-in portico instead of
// filling in the footprint across the three deeply recessed openings.
function crum(m:Mesh,b:Building){
  const yaw=-half-.02074
  const f=m.at(812,-116).frame(804.95,-115.85,yaw)
  const plan=b.xy.map(toM)
  plan.splice(6,0,f.p(6.533,0),f.p(6.533,-2.93),f.p(-6.533,-2.93),f.p(-6.533,0))
  const eave=24.696,deck=12.81
  for(let i=0;i<plan.length;i++){
    const p=plan[i],q=plan[(i+1)%plan.length]
    const w=Math.hypot(q[0]-p[0],q[1]-p[1])
    m.wall(p,q,9.1,eave,brick,Skin.Brick,w/3.03,5,true)
  }
  m.flat(b.xy.map(toM),[],eave,0x7f4534,Skin.Roof,true)
  const frame=m.frame(812.022,-115.69,yaw)
  const ridge=[frame.pt(-4.943,27.48,-.31),frame.pt(4.943,27.48,-.31)]
  for(const s of [-1,1]){
    const lo=frame.pt(-12.54,eave,7.388*s),hi=frame.pt(12.54,eave,7.388*s)
    if(s>0)m.face(lo,hi,ridge[1],ridge[0],0x9a6152,Skin.RedTile,8,3,true)
    else m.face(hi,lo,ridge[0],ridge[1],0x8f5948,Skin.RedTile,8,3,true)
    const a=frame.pt(s*12.54,eave,-7.388),k=frame.pt(12.54*s,eave,7.388)
    const peak=ridge[s>0?1:0]
    m.tri(s>0?k:a,s>0?a:k,peak,0x9e5843,Skin.RedTile,true)
    m.beam(a,peak,.114,0x834538)
    m.beam(k,peak,.114,0x834538)
  }
  f.box(0,24.348,.104,24.953,.37,.991,ink)
  f.box(0,21.244,.066,24.157,.273,.472,stone)
  f.box(0,21.037,.061,24.121,.102,.338,cream)
  f.box(0,20.892,-1.443,13.131,3.467,2.913,brick,true,Skin.Brick)
  f.box(0,10.82,-1.129,13.331,deck-10.82,3.651,stone,true)
  f.box(0,deck-.056,-1.21,12.856,.062,3.22,0xd7b9a4)
  for(let j=0;j<8;j++){
    const v=.793+j*.368,h=deck-j*.161
    f.box(0,h-.64,v,13.571,.64,.379,stone,true)
    f.box(0,h-.069,v+.143,13.614,.061,.132,cream)
  }
  for(const u of [-6.486,-2.162,2.162,6.486]){
    const [x,z]=f.p(u,.066)
    m.frustum(x,deck-.008,z,.296,.231,5.748,12,stone,true)
    for(const [y,r,h] of [[deck,.384,.336],[deck+.308,.34,.163],[18.169,.292,.283],[18.436,.398,.198]]){
      m.pole(x,y,z,r,h,cream,12)
    }
    f.box(u,18.64,.033,.874,.133,.879,cream)
  }
  const center=18.726
  for(const u of [-4.324,0,4.324]){
    const arch=(j:number,r:number,v:number):V=>{
      const rad=Math.PI*j/18
      return f.pt(u+r*Math.cos(rad),center+r*Math.sin(rad),v)
    }
    for(let j=0;j<18;j++){
      const a=arch(j,1.903,.339),k=arch(j+1,1.903,.339)
      const c=arch(j+1,2.19,.339),d=arch(j,2.19,.339)
      m.face(a,k,c,d,j%2?stone:cream)
      m.face(a,arch(j,1.903,-2.89),arch(j+1,1.903,-2.89),k,stone)
      m.face(c,d,[d[0],21.058,d[2]],[c[0],21.058,c[2]],brick)
    }
    f.box(u,20.576,.379,.412,.624,.223,cream)
    f.panel(u,deck-.026,-2.887,u?2.441:3.515,u?4.266:7.686,u?WHITE:0xb4cad1,u?Skin.Grid:Skin.Curtain,1,u?1:3)
    if(!u){
      f.panel(u,deck,-2.802,3.574,3.81,WHITE,Skin.DarkDoor)
      f.box(0,deck+3.821,-2.732,3.67,.181,.207,ink)
      for(const dx of [-1.753,1.753])f.box(dx,deck,-2.802,.117,5.982,.144,ink)
    }
    f.box(u,18.581,-2.769,3.992,.141,.251,stone)
  }
  for(let i=-4;i<=4;i++){
    const u=2.343*i
    f.panel(u,21.799,.109,1.139,1.979,0xcecfcb,Skin.Grid)
    f.box(u,21.678,.131,1.382,.139,.327,stone)
  }
  for(const s of [-1,1]){
    const u=9.239*s
    f.box(u,11.176,.061,5.339,.804,.276,stone)
    f.box(u,12.693,.197,2.351,.242,.601,stone)
    f.panel(u,12.918,.188,1.931,3.465,WHITE,Skin.Grid)
    f.panel(u,18.153,.187,1.33,1.67,0xc9d0cf,Skin.Grid)
    for(const dx of [-1.117,1.117]){
      f.box(u+dx,12.19,.206,.287,4.399,.391,stone)
      m.beam(f.pt(u+dx*1.206,16.835,.258),f.pt(u,17.504,.258),.144,cream,4)
    }
    f.box(u,16.541,.213,2.92,.255,.547,stone)
    const axis=m.frame(...f.p(12.083*s,-6.753),yaw+half*s)
    for(const a of [-4.61,-1.55,1.55,4.61]){
      for(const h of [13.014,18.079,21.869]){
        axis.panel(a,h,.112,1.171,h<14?3.258:1.868,WHITE,Skin.Grid)
        axis.box(a,h-.119,.122,1.316,.142,.291,stone)
      }
    }
    axis.box(0,21.263,.198,13.593,.237,.437,stone)
    axis.box(0,24.365,.155,13.931,.339,.693,ink)
  }
}

// The tower turns the corner over the computing centre. Keep the dark
// glass blades, clear podium and curved stair enclosure separate.
function tower(m:Mesh,b:Building){
  const path=b.xy.map(toM)
  const top=b.top*.1-6.88
  const lobby=28.571,belt=35.126
  m.at(862,-81)
  m.flat(path,[],top,0xcfd6d6,Skin.Roof,true)
  for(let i=0;i<path.length;i++){
    const p=path[i],q=path[(i+1)%path.length]
    const cx=(p[0]+q[0])/2,cz=(p[1]+q[1])/2
    const d=Math.hypot(q[0]-p[0],q[1]-p[1])
    const f=m.at(cx,cz).frame(cx,cz,Math.atan2(q[1]-p[1],p[0]-q[0]))
    const n=Math.max(1,Math.round(d/3.243)),width=d/n
    const stair=i>=5&&i<=8
    m.hit(xyz(q,10.671),xyz(p,10.671),xyz(p,top),xyz(q,top))
    m.wall(p,q,10.671,lobby,0xd8efe9,Skin.Curtain,n,2)
    f.box(0,lobby-.787,0,d+.578,.858,.978,0xe8e7dc)
    f.box(0,belt-.651,.14,d+.332,.606,.642,silver)
    f.panel(0,lobby,.108,d+.143,belt-lobby-.53,cyan,Skin.Curtain,n,1)
    const hue=stair?0xbeced3:glass
    f.panel(0,belt-.102,0,d+.161,top-belt+.107,hue,Skin.Office,n,17)
    if(i===3||i===4||i===2)f.panel(0,96.573,.063,d,10.331,cyan,Skin.Curtain,n,2)
    f.box(0,top-.467,.017,d+.246,.712,.528,ink)
    m.at(cx,cz,true)
    for(let k=0;k<=n;k++){
      const u=k*width-d/2
      f.box(u,10.882,.174,.191,lobby-11.567,.374,0xe1e5de)
      f.box(u,lobby+.011,.271,.143,belt-lobby-.416,.198,0xcbd6d4)
      f.box(u,belt,.133,.091,top-belt,.281,stair?0xedede1:silver)
      if(k%4===0&&i<5){
        const y=m.land.at(...f.p(u,.27))
        f.box(u,y-.479,.221,.578,lobby-y,.554,0xf4f0e9)
      }
    }
  }
  // Cantilever over the Spring Street end, and the corner elevator crown.
  const prow=rectangle(799.811,-67.818,5.834,10.715,-.0174)
  for(let i=0;i<4;i++)m.wall(prow[i],prow[(i+1)%4],107.084,top-.042,glass,Skin.Office,i%2?4:2,4,true)
  m.flat(prow,[],107.084,0xc0ccd1,Skin.Metal,true,true)
  m.flat(prow,[],top-.042,0xd6dce0,Skin.Roof,true)
  m.box(801.49,106.766,-67.731,9.506,.362,11.066,ink,-.0174,true)
  const core:Point[]=[...path.slice(5,10),[888.956,-78.12],[874.77,-78.34]]
  m.at(882,-90)
  for(let i=0;i<core.length;i++){
    const a=core[i],q=core[(i+1)%core.length]
    const len=Math.hypot(a[0]-q[0],a[1]-q[1])
    m.wall(a,q,top-.116,b.top*.1-.28,cyan,Skin.Curtain,Math.round(len/2.65),1,true)
    m.beam(xyz(a,b.top*.1-.072),xyz(q,b.top*.1-.072),.305,0xcecfcd)
  }
  m.flat(core,[],b.top*.1,0xe5e9e4,Skin.Metal,true)
  m.sign(874.56,121.383,-86.93,9.6,1.544,-half,'!Georgia Tech',GOLD)
  for(const x of [822,856.37,900]){
    const z=x===900?-105.4:-72.103
    const rot=x===900?half:-.017
    m.box(x,top-.066,z,23.118,3.49,9.372,0x9dadaf,rot,true,Skin.Louver)
    m.box(x,top+3.41,z,23.279,.327,9.435,0xe0e3de,rot,true)
  }
  const lobbyFrame=m.frame(802.62,-71.047,-half-.009)
  lobbyFrame.box(0,22.198,1.187,15.563,1.371,2.885,WHITE,true)
  lobbyFrame.sign(0,22.342,2.651,7.209,1.152,'!Coda',0x4a514d)
  lobbyFrame.panel(0,11.829,.42,9.111,5.84,WHITE,Skin.DarkDoor,3,1)
  for(const s of [-1,1])lobbyFrame.box(s*7.332,11.702,1.193,.986,10.641,2.811,WHITE,true)
  for(const x of [816,843.19,863.18]){
    const f=m.frame(x,-83.088,Math.PI)
    const y=m.land.at(x,-84)
    f.panel(0,y-.315,.289,6.575,4.56,WHITE,Skin.DarkDoor,2,1)
    f.box(0,y+4.111,1.115,9.197,.305,2.63,ink,true)
    for(const dx of [-3.5,3.5])m.beam(f.pt(dx,y+4.212,2.359),f.pt(dx,y+6.111,.285),.045,silver)
  }
}

function computingCentre(m:Mesh,b:Building){
  const plan=b.xy.map(toM)
  m.at(858,-115)
  const top=b.top*.1
  for(let i=0;i<4;i++){
    const p=plan[i],q=plan[(i+1)%4]
    const d=Math.hypot(p[0]-q[0],p[1]-q[1])
    m.wall(p,q,10.6,top-.13,0xe8e9e3,Skin.Metal,d/3.126,6,true)
    const f=m.frame((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(q[1]-p[1],p[0]-q[0]))
    f.panel(0,14.639,.082,d+.014,1.497,silver,Skin.Louver,d/2,1)
    f.box(0,21.249,.059,d+.115,.122,.236,ink)
    f.box(0,top-.31,.118,d+.317,.967,.448,WHITE)
    f.panel(0,top+.321,.103,d,5.847,0xc2c4c1,Skin.Vertical,d/2,2)
    f.box(0,top+6.112,.134,d+.514,.268,.518,silver)
  }
  m.flat(plan,[],top-.126,0x9b9f9d,Skin.Roof,true)
  for(let i=0;i<6;i++){
    const x=833.79+9.662*i
    m.box(x,top-.151,-114.57,7.435,3.17,14.517,silver,0,true,Skin.Louver)
    for(const v of [-118.233,-110.914]){
      m.pole(x,top+2.992,v,2.995,.336,ink,12,true)
      m.pole(x,top+3.326,v,.541,.315,0xc5d1d4,8)
      for(let j=0;j<8;j++){
        const yaw=j*Math.PI/4
        m.box(x+1.472*Math.cos(yaw),top+3.361,v-1.472*Math.sin(yaw),2.668,.069,.455,silver,yaw+.128)
      }
    }
  }
}

// A free-standing orange word sculpture at the edge of the pedestrian way.
// Use the local grade at each letter, keeping the centre aisle open.
function plaza(m:Mesh){
  const f=m.at(814.22,-87.132).frame(814.22,-87.132,-half)
  const orange=0xf78e28
  const letters=[-2.886,-1.038,1.035,3.485]
  for(let i=0;i<letters.length;i++){
    const u=letters[i],[x,z]=f.p(u,0),y=m.land.at(x,z)
    const a0=i===0?.617:0,a1=2*Math.PI-a0
    const pt=(j:number,r:number,v:number)=>{
      const t=a0+j/22*(a1-a0)
      return f.pt(u+Math.cos(t)*r,y+.971+Math.sin(t)*r,v)
    }
    for(let j=0;j<22;j++){
      for(const v of [-.257,.257])m.face(pt(j,.436,v),pt(j,.962,v),pt(j+1,.962,v),pt(j+1,.436,v),orange)
      for(const r of [.436,.962])m.face(pt(j,r,-.257),pt(j+1,r,-.257),pt(j+1,r,.257),pt(j,r,.257),orange)
    }
    if(i===0)for(const j of [0,22])m.face(pt(j,.436,-.257),pt(j,.436,.257),pt(j,.962,.257),pt(j,.962,-.257),orange)
    if(i===2)f.box(u+.724,y+.96,0,.476,1.854,.511,orange,true)
    if(i===3)f.box(u+.734,y,0,.456,1.021,.511,orange)
    m.obstacle(x,y-.124,z,.464,1.969,1.772)
  }
  for(const x of [808.1,819.7,839.28,851.61,866.62]){
    const z=-88.9,y=m.land.at(x,z)
    m.pole(x,y-.087,z,.942,.117,ink,10)
    for(const d of [-1,1]){
      const a=x+d*2.248,h=m.land.at(a,z)
      m.scene.put('bench',a,h,z,Math.PI)
      m.obstacle(a,h-.068,z,2.02,.651,.631)
    }
  }
  for(const x of [806.1,817.35,833.68,851.6,866.75]){
    const z=-99.4,y=m.land.at(x,z)
    m.scene.put('lamp',x,y,z)
    m.obstacle(x,y-.098,z,.171,4.669,.172)
  }
  for(let j=0;j<4;j++){
    const x=832.44+10.87*j,z=-100.956,y=m.land.at(x,z)
    m.box(x,y-.392,z,8.76,.941,1.855,0xc1bcae,0,true,Skin.Stone)
    m.box(x,y+.491,z,8.84,.086,1.936,IVORY)
    for(let i=0;i<7;i++)m.scene.put('shrub',x+(i-3)*1.21,y+.529,z,i*.73,1.12)
  }
}

export function coda(m:Mesh,world:Data){
  const get=(id:string)=>world.buildings.find(b=>b.id===id)!
  crum(m,get('w42792936'))
  computingCentre(m,get('w791413998'))
  tower(m,get('w714119667'))
  plaza(m)
}
