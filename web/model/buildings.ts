import earcut from 'earcut'
import {area, bounds, Building, clamp, Data, hashId, inside, Point, random, Skin, toM,V} from '../src/geo'
import {GOLD, IVORY, Mesh, NAVY, rectangle, shade, WHITE, xyz} from './mesh'
import {pitched,techTower} from './historic'
import {collegeHouse} from './housing'
import {crown, skyline} from './skyline'

const northAvenue=new Set(['w43890894','w43890968','w43891014','r4041025'])
const greek=/\b(Alpha|Beta|Gamma|Delta|Sigma|Phi|Chi|Pi|Tau|Upsilon|Zeta|Epsilon|Kappa|Theta)\b/
const override:Record<string,Skin>={
  w43890921:Skin.Classroom,r4041026:Skin.Modern,
  w42706760:Skin.OldBrick, w42706762:Skin.OldBrick,w42706747:Skin.OldArched,w454804208:Skin.Curtain,
  w42706741:Skin.OldDouble,w42706750:Skin.OldBrick,w42706759:Skin.OldDouble,w42796721:Skin.OldBrick,
  w42706123:Skin.Modern,w42706125:Skin.Dorm,w42706132:Skin.GoldBrick,w42706129:Skin.Laboratory,
  r302115:Skin.Strip,r3178620:Skin.Curtain,r3178621:Skin.Modern,r3178622:Skin.Strip,
  r3178630:Skin.Curtain,w42706710:Skin.OldArched,w42706711:Skin.OldBrick,w42706714:Skin.OldArched,
  w42830543:Skin.OldBrick,w42830610:Skin.OldArched,w42831050:Skin.OldDouble,w42706705:Skin.OldBrick,
  w42831047:Skin.OldBrick,w43332730:Skin.Vertical,w42877900:Skin.Vertical,
  w977377065:Skin.LowerGlass,w1280334945:Skin.LowerGlass,w516716115:Skin.Curtain,
  w179224195:Skin.Laboratory,w42726641:Skin.GoldBrick,w42796835:Skin.Laboratory,
  w42796800:Skin.Strip,w42796745:Skin.Strip,w43332682:Skin.Modern,w42831367:Skin.Strip,w42706824:Skin.Office,
  w42877787:Skin.Vertical,w179047236:Skin.Classroom,w42706834:Skin.Classroom,r3321072:Skin.Dorm,r3321073:Skin.Classroom,
  w792229255:Skin.Modern,w42706826:Skin.Curtain,w1355836113:Skin.Curtain,
  w560915363:Skin.Modern,w42829998:Skin.Laboratory,w179220688:Skin.GoldBrick
}
const historic=new Set(['w42706710','w42830543','w42830610','w42831050','w42706705','w42831047','w42706711'])
const specialRoof=new Set(['w42796800','w42796745','w43332682','w43890894','w43890968','w43891014','r4041025','r4041026','w43890921','w42706747','w42877787','w179047236','w42706834','r3321072','r3321073','w792229255','w42706824','w1355836113','r3178622','w42726641','w977377065','w1280334945','w179224195','w42706659','w42877900','r3178620','w42706123','w42706132','r302115','w516716115'])
const custom=new Set(['w837935643','w974793133','w974793134','w42792936','w714119667','w791413998','w43890922','w42726481','w42726485','w43332687','w1280334945','w28951319','w42706709','w42706712','w245699027','w884952820','r3156682'])

function skin(b:Building,id:number):Skin{
  const t=b.t,n=b.n||'',height=(b.top-b.base)/10
  if(skyline(b))return skyline(b)[0]
  if(override[b.id])return override[b.id]
  if(northAvenue.has(b.id))return Skin.OldDouble
  if(b.cp&&greek.test(n))return [Skin.OldBrick,Skin.OldDouble,Skin.Porch,Skin.Dorm][id%4]
  if(t==='roof'||b.am==='shelter')return Skin.Concrete
  if(/parking (deck|garage)|parking lot|garage/i.test(n)||['parking','garage','garages'].includes(t))return Skin.Garage
  if(b.bm==='glass'||t==='office'||height>55)return [Skin.Office,Skin.Curtain,Skin.Hospital,Skin.Laboratory][id%4]
  if(t==='house'||t==='detached'||t==='semidetached_house')return [Skin.RowHouse,Skin.OldBrick,Skin.Porch,Skin.RowHouse][id%4]
  if(t==='church'||t==='school')return Skin.OldArched
  if(t==='dormitory'||/Residence|Apartments|Hall|House|Alpha|Sigma|Phi |Beta |Delta |Gamma /.test(n))return [Skin.OldBrick,Skin.OldDouble,Skin.Dorm,Skin.Dorm,Skin.GoldBrick][id%5]
  if(b.bm==='brick')return Skin.OldDouble
  if(b.bm==='concrete')return Skin.Hospital
  if(t==='industrial'||t==='warehouse'||t==='service'||t==='shed')return Skin.Warehouse
  if(t==='retail'||t==='commercial'||t==='hotel'||height>34)return [Skin.Modern,Skin.Hospital,Skin.Strip,Skin.Classroom][id%4]
  if(b.cp)return [Skin.Dorm,Skin.GoldBrick,Skin.Classroom,Skin.Laboratory,Skin.Modern,Skin.GoldBrick][id%6]
  if(height<5.5)return [Skin.Porch,Skin.Warehouse,Skin.Brick,Skin.LowerGlass][id%4]
  return [Skin.RowHouse,Skin.Dorm,Skin.Classroom,Skin.OldBrick,Skin.Office,Skin.Strip][id%6]
}

function roofEquipment(m:Mesh,b:Building,loop:Point[],holes:Point[][],id:number,rng:()=>number){
  const {x,z,w,d,l,t}=bounds(loop),top=b.top*.1
  if(w<5||d<5||specialRoof.has(b.id)||b.part||b.t==='parking'||b.t==='garage')return
  const count=Math.min(6,Math.floor(w*d/620)+1)
  for(let i=0;i<count;i++){
    const cx=l+(rng()*.66+.17)*w,cz=t+(rng()*.66+.17)*d
    const size=clamp(Math.sqrt(w*d)*.05,.64,2.15)
    const tall=1.2*size
    const fit=rectangle(cx,cz,size*2.5,size*1.83).every(([x,z])=>inside(x,z,loop)&&!holes.some(r=>inside(x,z,r)))
    if(!fit)continue
    const col=[0xbbbcb5,0xd1cebc,0xb2af9f,0x909997][id%4]
    m.box(cx,top,cz,size*2.4,tall,1.6*size,col,0,true,Skin.Louver)
    m.box(cx,top+tall,cz,size*2.45,.095,size*1.66,0xd4d4c9)
    m.pole(cx+.48*size,top+tall+.095,cz,.56*size,.12,0x454c51,8)
    m.pole(cx+.48*size,top+tall+.20,cz,.18*size,.11,0x797c77,6)
    if(rng()<.39){
      m.pole(cx-size*.87,top+tall,cz,.056,3.18,0x777777,5)
      m.box(cx-size*.87,top+tall+2.9,cz,.95,.063,.063,col)
    }
  }
}

function groundFloor(m:Mesh,b:Building){
  const y=b.bottom*.1,top=b.soffit!*.1
  const masonry=b.id==='w42706123'||b.id==='r302115'||b.id==='w42706132'||b.id==='w42706752'||b.id==='w42706743'
  const base=masonry?0xa95540:0xafa390
  for(const part of b.lower!){
    for(const contour of [part.xy,...part.holes??[]]){
      const path=contour.map(toM)
      if((area(path)<0)===(contour===part.xy))path.reverse()
      for(let i=0;i<path.length;i++){
        const p=path[i],q=path[(i+1)%path.length]
        const len=Math.hypot(p[0]-q[0],p[1]-q[1])
        const x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5
        m.at(x,z)
        m.wall(p,q,y,top,base,masonry?Skin.Brick:Skin.Stone,len/3,(top-y)/3,true)
        if(len<5||b.id==='w269885921'||b.id==='r4041026'&&x<528)continue
        const yaw=Math.atan2(q[1]-p[1],p[0]-q[0]),f=m.frame(x,z,yaw)
        m.at(x,z,true)
        const g=m.land.at(x,z)
        f.box(0,top-.275,.029,len+.036,.233,.159,0xebe6dc)
        if(top-g<3.22)continue
        const n=Math.ceil(len/5.1)
        for(let j=0;j<n;j++){
          const u=((j+.5)/n-.5)*len,wy=m.land.at(...f.p(u,0))
          if(top-wy<2.45)continue
          const h=Math.min(2.815,top-wy-1)
          const skin=j===Math.floor(n*.5)&&n>=4?Skin.DarkDoor:Skin.LowerGlass
          const entry=skin===Skin.DarkDoor
          f.panel(u,wy+(entry?-.084:.688),.029,len/n-.655,h+(entry?.796:0),WHITE,skin)
        }
      }
    }
  }
}

// Lidar fits the elevation of the eaves and the pitch. Triangulate the
// straight-skeleton polygons in plan view, with a common height along each
// contour. Each hip, valley and ridge is shared by the two adjacent planes.
function roofShell(m:Mesh,b:Building,col:number){
  const {nodes,faces}=b.roof!
  const eave=b.top*.1+.024
  const points=nodes.map(([x,z,h]):V=>[x*.01,eave+h*.01,z*.01])
  for(const path of faces){
    const pts=path.map(i=>points[i])
    const [a,c]=pts,dx=c[0]-a[0],dz=c[2]-a[2]
    const length=Math.hypot(dx,dz)
    const uv=pts.map(([x,y,z]):Point=>[((x-a[0])*dx+(z-a[2])*dz)/(length*3.47),-(y-eave)/2.15])
    const ix=earcut(pts.flatMap(p=>[p[0],p[2]]))
    m.at(a[0],a[2])
    for(let j=0;j<ix.length;j+=3){
      const u=ix[j],v=ix[j+2],w=ix[j+1]
      m.tri(pts[u],pts[v],pts[w],col,Skin.Slate,true,[uv[u],uv[v],uv[w]])
    }
    if(!b.cp)continue
    m.at(a[0],a[2],true)
    if(length>2.54)m.beam(a,c,.088,0xe6e1cf,4)
    for(let j=1;j<path.length;j++){
      if(path[j]>path[(j+1)%path.length])continue
      const p=pts[j],q=pts[(j+1)%pts.length]
      if(p[1]-eave<.55||q[1]-eave<.55||Math.hypot(q[0]-p[0],q[2]-p[2])<2.12)continue
      m.beam(p,q,.101,shade(col,1.26),5)
    }
  }
}

// Opaque vertical rectangles strictly inside unbroken building volumes.
// Use facade spans and internal cross-sections so even a stepped frontage
// can shelter a full block. Preserve courtyards, arcades and raised floors.
function occluders(m:Mesh,outer:Point[],holes:Point[][],y:number,top:number){
  if(top-y<3.1)return
  const add=(x1:number,z1:number,x2:number,z2:number)=>{
    if((x2-x1)**2+(z2-z1)**2<6.5**2)return
    m.scene.occluders.push([x1,z1,x2,z2,y,top].map(v=>Math.round(v*100)))
  }
  const {l,t,w,d}=bounds(outer)
  for(let i=0;i<outer.length;i++){
    const p=outer[i],q=outer[(i+1)%outer.length]
    add(p[0],p[1],q[0],q[1])
  }
  if(outer.length<=4||Math.min(w,d)<4.5)return
  for(const axis of [0,1]){
    const across=1-axis
    for(let j of [.21,.505,.79]){
      const level=(axis?t:l)+(axis?d:w)*j
      const crossings:number[]=[]
      for(let loop of [outer,...holes])for(let i=0;i<loop.length;i++){
        const p=loop[i],q=loop[(i+1)%loop.length]
        if((p[axis]>level)===(q[axis]>level))continue
        crossings.push(p[across]+(q[across]-p[across])*(level-p[axis])/(q[axis]-p[axis]))
      }
      crossings.sort((a,b)=>a-b)
      for(let i=1;i<crossings.length;i+=2){
        const a=crossings[i-1],b=crossings[i]
        if(axis)add(a,level,b,level)
        else add(level,a,level,b)
      }
    }
  }
}

function facade(m:Mesh,b:Building) {
  const top=b.top*.1,y=(b.soffit??b.bottom)*.1,base=b.base*.1
  if(b.lower)groundFloor(m,b)
  const id=hashId(b.id),rng=random(id),style=skin(b,id)
  const loop=(b.id==='w42706132'?[...b.xy.slice(0,3), ...b.xy.slice(19)]:b.xy).map(toM),holes=(b.holes??[]).map(r=>r.map(toM))
  // Recessed, diagonal lobby faces at Fifth and Spring. The mapped outline
  // wraps around each entrance and would otherwise fill the two door bays.
  if(b.id==='w179047236')loop.splice(14,3,[803.46,-217.7],[810.75,-224.18])
  if(b.id==='r3321072')loop.splice(8,2,[766.75,-227.2],[775.04,-218.99])
  if(area(loop)<0)loop.reverse()
  for(const h of holes)if(area(h)>0)h.reverse()
  const {x,z,w,d}=bounds(loop)
  const campus=x>-1110&&x<1290&&z>-1040&&z<778
  const isOld=style>=Skin.OldBrick&&style<=Skin.OldArched
  const little=['house','detached','semidetached_house'].includes(b.t)
  const isGarage=style===Skin.Garage
  const thin=top-y<=.85||b.t==='roof'
  const isHistoric=historic.has(b.id)
  const highRise=top-base>35
  const detailing=campus&&!thin&&w>3.4&&d>3.4
  if(!thin&&x>-1500&&x<1610&&z>-1410&&z<903){
    occluders(m,loop,holes,b.lower||b.mh||b.part?y:-120,top)
  }
  const roofed=!!b.roof||(!thin&&!isGarage&&holes.length===0&&w>3.2&&d>3.2)&&
    (isHistoric||(little&&b.rs!=='flat')||['gabled','hipped','pyramidal','crosspitched','dome','cone'].includes(b.rs||''))
  const roofColor=roofed?[0x535765,0x434e5c,0x675854,0x536272][id%4]:isGarage?0x909598:
    (id%5===0||b.t==='industrial'?0x8a8c91:[0xc4c3b9,0xd0cec5,0xe2e0d4,0xbdbeb5][id%4])
  const wallTint=skyline(b)?.[1]??[0xffffff,0xfff6eb,0xf1f4f3,0xe7e8e6,0xeee4d9,0xfff0df][id%6]
  const trim=isOld?0xf7e1bc:style===Skin.Modern?0x748894:0xe3ded2
  const color=style===Skin.Brick?0xb95941:style===Skin.Concrete?0xd0cfc5:wallTint
  const floorY=thin||b.mh||b.lower?y:Math.min(top-2.03,Math.max(y+.26,base-.19))
  const storyH=(style===Skin.Garage?3.25:little?3.12:isOld?4.05:3.84)
  const n=Math.max(1,Math.round(b.lv&&b.lv<=(top-floorY)/2.5&&b.lv>(top-floorY)/6?b.lv:(top-floorY)/storyH))
  const pitch=isGarage?7:little?3.52:northAvenue.has(b.id)?3.95:isOld?2.75:4.22
  let longest=0,entry=-1
  const shaped=[loop,...holes]
  for(const path of shaped){
    for(let i=0;i<path.length;i++){
      const p=path[i],q=path[(i+1)%path.length]
      const dx=q[0]-p[0],dz=q[1]-p[1],len=Math.hypot(dx,dz)
      if(len<.04) continue
      const u=Math.max(1,Math.round(len/pitch)),cx=p[0]+dx*.5,cz=p[1]+dz*.5
      const yaw=Math.atan2(dz,-dx)
      if(path===loop&&len>longest&&Math.abs(m.land.at(cx,cz)-base)<2.2){
        longest=len;entry=i
      }
      m.at(cx,cz)
      // Physical walls have no seams at floor breaks.
      m.hit(xyz(q,y),xyz(p,y),xyz(p,top),xyz(q,top))
      if(floorY-y>.02)m.wall(p,q,y,floorY,isOld?0xd7baa3:0xb4afa4,isOld?Skin.Stone:Skin.Concrete,len/2.7,(floorY-y)/2)
      if(len<1.28&&!thin){
        const wall=isOld||style===Skin.Dorm?0xb75842:style===Skin.GoldBrick?0xe4b580:0xd3d1c5
        m.wall(p,q,floorY,top,wall,isOld?Skin.Brick:Skin.Stucco,len/3,(top-floorY)/3)
      }else m.wall(p,q,floorY,top,color,style,thin?len/3:u,n)
      if(!detailing||len<1.4)continue
      m.at(cx,cz,true)
      const f=m.frame(cx,cz,yaw)
      const fascia=highRise?.56:.24
      f.box(0,top-.21,.045,len+.24,fascia,.36,trim)
      f.box(0,top-.34,.047,len+.2,.125,.29,shade(trim,.57))
      if(isOld||style===Skin.Dorm||style===Skin.GoldBrick){
        f.box(0,floorY+.22,.052,len+.09,.23,.19,trim)
        if(isHistoric)for(let k=1;k<n;k++)f.box(0,floorY+(top-floorY)*k/n,.045,len+.11,.12,.21,trim)
        for(let s of [-1,1])f.box(s*(len*.5-.15),floorY,.03,.34,top-floorY-.2,.19,isOld?0xb95742:shade(trim,.75))
      }else if(isGarage||style===Skin.Curtain||style===Skin.Modern||style===Skin.Laboratory){
        const count=Math.ceil(len/(isGarage?9.2:6.8))
        for(let k=0;k<=count;k++){
          const t=(k/count-.5)*(len-.34)
          f.box(t,floorY,.11,isGarage?.44:.18,top-floorY,.32,trim)
        }
        if(n<15&&len>4.4)for(let j=1;j<n;j++)f.box(0,floorY+(top-floorY)*j/n,.18,len+.03,.20,.36,shade(trim,.87))
      }
    }
  }
  m.at(x,z)
  m.flat(loop,holes,top,roofColor,Skin.Roof,true)
  if(y>=base||thin||b.lower)m.flat(loop,holes,y,shade(roofColor,.72),Skin.Concrete,true,true)
  if(thin&&!b.mh){
    const step=Math.max(1,Math.ceil(loop.length/8))
    for(let i=0;i<loop.length;i+=step){
      const [cx,cz]=loop[i],bottom=m.land.at(cx,cz)-.28
      m.box(cx,bottom,cz,.22,y-bottom,.22,0x555e63,0,true)
    }
  }
  if(skyline(b))crown(m,b,loop)
  else if(b.roof)roofShell(m,b,northAvenue.has(b.id)?0x596471:roofColor)
  else if(roofed) {
    let yaw=0,rw=w,rd=d
    // Orient small houses by their longest edge, rather than the map grid.
    if(little||loop.length<=6){
      let edge=0
      for(let i=0;i<loop.length;i++){
        const p=loop[i],q=loop[(i+1)%loop.length],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz)
        if(l>edge){edge=l;yaw=Math.atan2(-dz,dx)}
      }
      const s=Math.sin(yaw),c=Math.cos(yaw)
      const box=bounds(loop.map(([px,pz])=>[(px-x)*c-(pz-z)*s,(pz-z)*c+(px-x)*s]))
      rw=box.w;rd=box.d
    }
    if(rw<rd){[rw,rd]=[rd,rw];yaw+=Math.PI*.5}
    if(b.rs==='dome'||b.rs==='cone'){
      m.frustum(x,top,z,w*.5,0,Math.min(15,w*.42),16,roofColor,true,d*.5,0,Skin.Slate)
    }else{
      const h=clamp(b.rh?b.rh*.1:rd*.265,1.48,isHistoric?5.8:4.2)
      const hip=b.rs==='gabled'||(little&&id%2===0)?0:Math.min(rw*.45,rd*.42)
      pitched(m,x,top+.015,z,rw+.56,rd+.63,h,hip,yaw,roofColor,isOld?0xb95641:0xd1b18c)
      if(isHistoric){
        const f=m.frame(x,z,yaw)
        for(let side of [-1,1]){
          const [a,b]=f.p(side*rw*.32,rd*.39)
          pitched(m,a,top+.074,b,rd*.34,Math.min(rw*.27,9),h*.87,0,yaw+Math.PI*.5,shade(roofColor,.93))
          f.box(side*rw*.37,top,-rd*.25,1.02,h+.55,1.32,0xb76451,false,Skin.Brick)
          f.box(side*rw*.37,top+h+.45,-rd*.25,1.22,.24,1.52,IVORY)
        }
      }
    }
  }else if(detailing&&!isGarage&&b.t!=='bridge'){
    m.at(x,z,true)
    roofEquipment(m,b,loop,holes,id,rng)
  }
  if(detailing&&entry!==-1&&longest>4&&!b.lower&&!b.mh&&!specialRoof.has(b.id)&&!isGarage&&!b.part&&!collegeHouse(b)){
    const p=loop[entry],q=loop[(entry+1)%loop.length],px=(p[0]+q[0])*.5,pz=(p[1]+q[1])*.5
    const yaw=Math.atan2(q[1]-p[1],p[0]-q[0]),f=m.frame(px,pz,yaw),g=m.land.at(px,pz)
    const span=Math.min(longest*.68,little?1.69:isOld?3.61:4.69),h=Math.min(little?2.45:3.6,top-g-.38)
    if(h<1.68)return
    m.at(px,pz,true)
    f.panel(0,g-.15,.161,span,h+.14,WHITE,isOld?Skin.BrickDoor:little?Skin.WhiteDoor:Skin.PaleDoor)
    for(const side of [-1,1])f.box(side*(span*.5+.11),g-.22,.14,.24,h+.4,.36,trim)
    f.box(0,g+h,.78,span+.56,.23,1.74,isOld?SLATE:trim,true)
    f.box(0,g+h-.07,.86,span+.44,.075,1.47,shade(trim,.54))
    const front=Math.min(...[-.38,0,.38].map(t=>m.land.at(...f.p(span*t,1.522))))
    const rise=g+.107-front
    const steps=clamp(Math.ceil(rise/.164),1,7)
    for(let i=0;i<steps;i++){
      const depth=i===0?1.34:.411
      const y=g+.107-i*rise/steps
      const v=i===0?.649:1.519+(i-1)*.408
      f.box(0,y-.427,v,span+.56,.427,depth,0xccc9bf,true)
    }
    if(b.cp&&b.n&&longest>6&&w*d>170){
      f.box(0,g+h+.2,1.57,span+.51,.46,.18,NAVY)
      f.sign(0,g+h+.2,1.68,span+.44,.46,b.n.slice(0,51))
    }
  }
}
const SLATE=0x4e525c

export function buildings(m:Mesh,world:Data) {
  for(const b of world.buildings)if(!custom.has(b.id))facade(m,b)
  porches(m)
  const tower=world.buildings.find(b=>b.id==='w42706709')!
  techTower(m,tower)
  occluders(m,tower.xy.map(toM),[],-120,33.5)
}

// The paths into these porticoes extend past the outside of the upper
// floors. Each door stands against the recessed wall in passages.py.
function porches(m:Mesh){
  const stone=0xe1d4bd
  const porch=(x:number,z:number,yaw:number,width:number,h:number,depth:number,
      floor:number,top:number,name:string,skin:Skin,steps=0,rise=0)=>{
    const f=m.frame(x,z,yaw)
    m.at(x,z)
    const w=Math.min(3.286,width-.352)
    f.panel(0,floor-.19,.047,w,h+.209,WHITE,skin)
    for(const s of [-1,1]){
      f.box(s*(w*.5+.063),floor-.24,.112,.141,h+.421,.21,stone)
      f.box(s*(width*.5-.014),floor-.62,depth,.19,top-floor+.61,.462,stone)
    }
    f.box(0,floor+h,.102,w+.312,.149,.217,stone)
    f.box(0,top-.168,depth*.484,width,.149,depth+.201,0xf1e6cf)
    f.box(0,top-.274,depth*.595,w*.55,.112,.32,0xffedc4,false,Skin.Light)
    f.box(0,top-.239,depth+.29,width+.494,.252,1.04,stone)
    f.sign(0,top-.211,depth+.832,width+.455,.517,name)
    if(!steps)return
    const start=.809,len=depth+.916-start,d=len/steps
    f.box(0,floor-.81,.364,width-.028,.81,.91,stone,true)
    for(let j=0;j<steps;j++){
      const y=floor-j*rise/steps
      f.box(0,y-.51,start+(j+.5)*d,width-.041,.51,d+.022,stone,true)
      f.box(0,y-.02,start+(j+1)*d-.061,width-.032,.021,.12,0xb9ab95)
    }
  }
  const west=-Math.PI/2
  porch(-669.4,-677.6,0,4.8,3.106,3.304,8.061,12.1,'Paper Science & Technology',Skin.PaleDoor,4,.671)
  porch(514.6,277.3,west,3.4,2.94,3.305,3.236,7.4,'Harris',Skin.BrickDoor,5,.822)
  porch(520.2,191.3,west,2,2.627,1.44,.968,4.6,'Cloudman',Skin.WhiteDoor,3,.413)
  for(const [z,d] of [[395.57,2.29],[405.57,2.1]]){
    const floor=m.land.at(527.5,z)
    porch(527.5,z,west,3.457,3.066,d,floor,13,'North Avenue Dining',Skin.PaleDoor)
    if(z<400)m.panel(527.411,floor+3.303,z,3.528,1.926,west,WHITE,Skin.Curtain,2,1)
  }
  // North Avenue's west arcade joins the lower and upper entrances.
  const ramp=(z0:number,z1:number,y0:number,y1:number,n:number)=>{
    const dz=(z1-z0)/n
    for(let j=0;j<n;j++){
      const y=y0+(j+1)*(y1-y0)/n
      m.box(525.091,y-.531,z0+(j+.5)*dz,3.315,.531,dz+.009,stone,0,true)
      m.box(525.091,y-.019,z0+j*dz+.041,3.31,.021,.086,0xb8a286)
    }
  }
  m.at(525,400)
  ramp(395.71,399.31,6.929,8.152,7)
  m.box(525.091,7.109,400.55,3.315,1.043,2.509,stone,0,true)
  ramp(401.79,405.48,8.152,8.853,5)
  m.panel(527.437,8.828,400.62,5.963,3.806,west,WHITE,Skin.Curtain,2,1)
  m.box(525.194,12.68,400.62,.573,.278,6.7,stone)
  m.at(526,27,true)
  for(const s of [-1,1])m.box(526,3.257,26.8+s*1.51,5.81,.139,.242,stone)
  for(const x of [524.71,527.55])
    m.box(x,3.225,26.81,.486,.175,.65,0xffedcb,0,false,Skin.Light)
}
