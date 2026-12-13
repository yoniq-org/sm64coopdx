import {Data,DEG,Point,Road,Skin,TAU,V,clamp,toM} from '../src/geo'
import {Mesh,mix,shade,WHITE,IVORY,NAVY,GOLD,xyz} from './mesh'

const concrete=0xcac8bc, rail=0x435056, asphalt=0x676d79, silver=0xd5dedc
function strip(m:Mesh,a:V,b:V,u:number,v:number,left:number,right:number,thick:number,
               color:number,skin=Skin.Solid,solid=false,textureWidth=1,textureLength=1) {
  const pt=(p:V,t:number,height=0):V=>[p[0]+t*u,p[1]+height,p[2]+t*v]
  const A=pt(a,left),B=pt(a,right),C=pt(b,right),D=pt(b,left)
  m.face(D,C,B,A,color,skin,textureWidth,textureLength,solid)
  if(thick<=0)return
  const E=pt(a,left,-thick),F=pt(a,right,-thick),G=pt(b,right,-thick),H=pt(b,left,-thick)
  m.face(E,F,G,H,0x8a9091,Skin.Solid,1,1,solid)
  m.face(F,E,A,B,concrete,Skin.Solid)
  m.face(G,F,B,C,concrete,Skin.Solid,1,1,solid)
  m.face(H,G,C,D,concrete,Skin.Solid)
  m.face(E,H,D,A,concrete,Skin.Solid,1,1,solid)
}
const raise=(v:V,h:number):V=>[v[0],v[1]+h,v[2]]
export function railRun(m:Mesh,a:V,b:V,h=1.12,color=rail,solid=false,rods=true){
  const count=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[2]-a[2])/2.8))
  m.beam(raise(a,h),raise(b,h),.06,color,6)
  m.beam(raise(a,.21),raise(b,.21),.04,color,4)
  if(rods)m.face(raise(a,.15),raise(b,.15),raise(b,h),raise(a,h),color,Skin.Railing,count*.95,1)
  for(let i=0;i<=count;i++){
    const p=mix(a,b,i/count)
    m.beam(p,raise(p,h),.073,color,5)
  }
  if(solid){
    m.hit(a,b,raise(b,h),raise(a,h));m.hit(b,a,raise(a,h),raise(b,h))
  }
}

function span(m:Mesh,r:Road,p:Point,q:Point,h1:number,h2:number) {
  const length=Math.hypot(q[0]-p[0],q[1]-p[1])
  if(length<.09)return
  const u=(q[1]-p[1])/length,v=(p[0]-q[0])/length
  const yaw=Math.atan2(-v,u)
  const x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5
  const walk=['footway','steps','path','pedestrian','cycleway'].includes(r.k)
  const binary=r.id==='w42105298',fifth=r.id==='fifth-park'
  const hasSidewalk=['w924968756','w924968760','w636142454','w636142461','w38976991','w42106698'].includes(r.id)
  const width=r.w*.1,half=width*.5
  const grade=walk?.087:.14
  const start=xyz(p,h1+grade),end=xyz(q,h2+grade)
  const pos=(f:number,t:number,h=0):V=>[p[0]+f*(q[0]-p[0])+u*t,h1+grade+f*(h2-h1)+h,p[1]+f*(q[1]-p[1])+v*t]
  const nearby=x>-1500&&x<1500&&z>-1450&&z<1100
  m.at(x,z)
  strip(m,start,end,u,v,-half,half,walk?.285:1.1,walk?0xe9e4d7:fifth?0xb9b4a8:asphalt,
        walk?Skin.Concrete:Skin.Solid,true,Math.round(width/2),length/2)
  if(fifth||hasSidewalk||binary){
    // Short transition aprons meet the local slope on both abutments.
    const cells=Math.ceil(width/2.4)
    for(const tip of [0,1]){
      if(binary&&tip===0)continue  // Klaus landing and stairs
      const far=tip+(tip?1:-1)*(binary?.8:4.7)/length
      const edge=(d:number):V=>{
        const p=pos(far,d)
        p[1]=m.land.at(p[0],p[2])+.025
        return p
      }
      for(let i=0;i<cells;i++){
        const a=i*width/cells-half,b=(i+1)*width/cells-half
        const l=pos(tip,a),r=pos(tip,b),f=edge(a),g=edge(b)
        const col=walk||fifth&&Math.abs(a)>7.2?concrete:asphalt
        if(!tip)m.face(l,r,g,f,col,Skin.Solid,1,1,true)
        else m.face(f,g,r,l,col,Skin.Solid,1,1,true)
      }
    }
  }
  if(binary){
    // Shaded walkway between the west bank of the quad and Klaus.
    const top=3.85
    strip(m,raise(start,top),raise(end,top),u,v,-2.09,2.28,.19,0xf5f0e0,Skin.Metal,true,1,1)
    const exit=1/19,entry=.969
    m.face(pos(exit,1.72),pos(entry,1.72),pos(entry,1.72,3.72),pos(exit,1.72,3.72),WHITE,Skin.Binary,18,1,true)
    m.hit(pos(entry,1.72),pos(exit,1.72),pos(exit,1.72,3.72),pos(entry,1.72,3.72))
    m.face(pos(1,-1.76,.12),pos(0,-1.76,.12),pos(0,-1.76,1.17),pos(1,-1.76,1.17),0xb5cbd2,Skin.Metal,19,1,true)
    m.at(x,z,true)
    railRun(m,pos(0,-1.76),pos(1,-1.76),1.25,silver,true,false)
    for(let k=0;k<=19;k++){
      const t=k/19
      for(const side of [-1,1]){
        const a=pos(t,1.71*side)
        m.box(a[0],a[1],a[2],.157,3.75,.155,silver,yaw)
      }
      m.beam(pos(t,-2.07,3.5),pos(t,2.16,3.5),.129,IVORY,4)
      if(k%2) {
        const a=pos(t,0,3.34)
        m.box(a[0],a[1],a[2],1.16,.095,.28,0xfff8c9,yaw,false,Skin.Light)
      }
    }
    for(let k=1;k<=4;k++){
      const a=pos(k/5,0,-.24),h=m.land.at(a[0],a[2])
      if(a[1]-h<.45)continue
      m.box(a[0],h-.22,a[2],2.56,a[1]-h+.22,.56,concrete,yaw,true)
    }
    return
  }
  if(fifth){
    strip(m,raise(start,.036),raise(end,.036),u,v,-7.25,7.25,0,WHITE,Skin.Road,false)
    for(const f of [-1,1]){
      for(const [side,w,c] of [[10.8,6.7,0xd9d4c3],[17.36,6.35,0x649c48],[23.21,5.38,0xdacba8],[29.65,7.4,0x6d9a45]]){
        strip(m,raise(start,.042),raise(end,.042),u,v,side*f-w*.5,side*f+w*.5,0,c)
      }
      const a=pos(0,33.43*f),b=pos(1,33.43*f)
      if(f<0)railRun(m,a,b,1.55,rail,true)
      else for(const [start,end] of [[0,.807],[.851,.922],[.967,1]]){
        railRun(m,mix(a,b,start),mix(a,b,end),1.55,rail,true)
      }
      const A=pos(0,7.47*f,.036),B=pos(1,7.47*f,.036)
      m.beam(A,B,.15,0xd6d2ca,5)
      for(let k=0;k<9;k++){
        const p=pos((k+.4)/9,17.25*f,.06)
        m.pole(p[0],p[1],p[2],.158,4.45,0x6e4934,7,true)
        m.ball(p[0],p[1]+4.99,p[2],2.36,2.9,2.7,k%2?0x497f43:0x74a748,8,5)
        m.ball(p[0]+.6,p[1]+5.5,p[2]+.92,1.91,1.69,1.7,0x6b9c42)
        const plant=pos((k+.28)/9,30.56*f,.09)
        m.ball(plant[0],plant[1]+.5,plant[2],1.17,.81,2.2,0x467c39)
      }
      for(let k=0;k<7;k++){
        const a=pos((k+.5)/7,8.65*f)
        m.scene.lights.push([Math.round(a[0]*10),Math.round((a[1]+5.535)*10),Math.round(a[2]*10)])
        m.pole(a[0],a[1],a[2],.105,5.4,rail)
        m.frustum(a[0],a[1]+5.3,a[2],.17,.36,.5,7,0xfff3c7,false,.17,0,Skin.Light)
        m.frustum(a[0],a[1]+5.8,a[2],.43,.07,.31,7,rail)
      }
    }
    const p1=pos(.51,-33.21,-1.1),p2=pos(.51,33.21,-1.1)
    m.beam(p1,p2,1.51,concrete,4)
    for(let i=0;i<5;i++){
      const p=pos(.51,-29+14.5*i,-1.1),h=m.land.at(p[0],p[2])
      m.box(p[0],h-.46,p[2],1.6,p[1]-h+.46,1.92,concrete,yaw,true)
    }
    return
  }
  if(!walk&&r.k!=='rail'){
    const lanes=r.ln||Math.max(1,Math.round(width/3.4))
    for(let i=0;i<=lanes;i++){
      const side=(i/lanes-.5)*(width-.72)
      if(i===0||i===lanes||(!r.ow&&i*2===lanes)){
        strip(m,raise(start,.038),raise(end,.038),u,v,side-.086,side+.086,0,(!r.ow&&i*2===lanes)||(!i&&r.ow)?GOLD:IVORY)
      }else{
        const times=Math.max(1,Math.round(length/8.4))
        for(let k=0;k<times;k++)strip(m,pos(k/times,0,.04),pos((k+.45)/times,0,.04),u,v,side-.083,side+.083,0,WHITE)
      }
    }
  }
  if(walk&&length>5&&!hasSidewalk&&r.br){
    m.at(x,z,nearby)
    for(const side of [-1,1])railRun(m,pos(0,side*half),pos(1,side*half),1.04,rail,true,nearby)
  }else if(!walk&&r.br&&!hasSidewalk){
    for(const s of [-1,1]){
      const a=pos(0,half*s),b=pos(1,half*s)
      m.face(a,b,raise(b,.79),raise(a,.79),0xb8b7ac,Skin.Concrete,length/6,1,true)
      m.hit(b,a,raise(a,.79),raise(b,.79))
      m.beam(raise(a,.79),raise(b,.79),.126,0xe4ddc6,4)
    }
  }
  if(r.br&&length>19){
    const n=Math.max(2,Math.round(length/25))
    for(let k=1;k<n;k++){
      const a=pos(k/n,0,walk?-.27:-1.06)
      const ground=m.land.at(a[0],a[2])
      if(a[1]<ground+.31)continue
      m.box(a[0],a[1]-.6,a[2],width*.96,.57,1.25,concrete,yaw)
      m.box(a[0],ground-.62,a[2],Math.min(width*.46,3.8),a[1]-ground+.58,1.14,concrete,yaw,true)
    }
  }
}

export function roads(m:Mesh,world:Data){
  for(const r of world.roads){
    if(!r.deck||r.span)continue
    for(let i=0;i<r.xy.length-1;i++){
      const p=toM(r.xy[i]),q=toM(r.xy[i+1])
      span(m,r,p,q,r.deck[i]*.01,r.deck[i+1]*.01)
    }
  }
  // Fences, brick walls and hedges follow the measured terrain in short runs.
  for(const row of world.barriers)for(const run of row.runs??[row.xy]){
    const pts=run.map(toM)
    for(let i=0;i<pts.length-1;i++){
      const [x,z]=pts[i],[xx,zz]=pts[i+1],length=Math.hypot(xx-x,zz-z)
      const n=Math.max(1,Math.ceil(length/4))
      if(length<.1)continue
      const fence=row.k==='fence',hedge=row.k==='hedge'
      const h=row.h?row.h*.1:fence?1.7:hedge?1.28:row.k==='wall'?1.49:.88
      const yaw=Math.atan2(z-zz,xx-x)
      const at=(i:number):V=>{
        const px=x+(xx-x)*i/n,pz=z+(zz-z)*i/n
        return [px,m.land.at(px,pz)-.09,pz]
      }
      for(let j=0;j<n;j++){
        const a=at(j),b=at(j+1)
        m.at(a[0],a[2],true)
        if(hedge){
          m.box((a[0]+b[0])*.5,Math.min(a[1],b[1]),(a[2]+b[2])*.5,length/n+.03,h,.77,0x497e39,yaw,true)
          continue
        }
        const col=fence?0x647371:0xbb8163
        m.face(a,b,raise(b,h),raise(a,h),col,fence?Skin.Fence:Skin.Brick,length/n/2.5,1,true)
        m.hit(b,a,raise(a,h),raise(b,h))
        m.beam(raise(a,h),raise(b,h),fence?.045:.16,fence?rail:concrete,4)
        if(fence)m.pole(a[0],a[1],a[2],.052,h+.09,0x37474c,5)
      }
    }
  }
}
