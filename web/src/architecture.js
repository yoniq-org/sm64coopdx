import * as T from 'three'
import {Batch,facades,label,random} from './art.js'

const styles={
  campus:[0,4,5,6,11,12],city:[3,5,6,13],old:[1,2],modern:[4,12],
  deck:[10],house:[5,6,7,13],industrial:[11,13],dorm:[0,5,7],glass:[8,9,14],canopy:[15]
}
const shades=[0xfff2df,0xf8fcff,0xffdec7,0xd2d6d3,0xe3e4d8,0xeae0ce]
const shingles=[0x565d69,0x4f5360,0x6c6660,0x755951,0x666365]
const tar=[0xdad8c5,0x9c9f9c,0x8b9295,0xd5d1c8,0xa6a198]
const point=(v,y)=>[v.x,y,v.y]
const mid=(p,q)=>new T.Vector2().lerpVectors(p,q,.5)
const key=(i,j)=>Math.min(i,j)*100000+Math.max(i,j)

function roof(b,batch,col,rnd){
  const loops=b.rings.map(r=>r.map(p=>new T.Vector2(...p)))
  const triangles=T.ShapeUtils.triangulateShape(loops[0],loops.slice(1))
  const v=loops.flat()
  const y=b.top
  const pitched=b.style==='old'||b.style==='house'
  const tint=pitched?shingles[b.id%shingles.length]:tar[b.id%tar.length]
  const paint=(a,b,c)=>{
    batch.tri(a,b,c,tint)
    col.floor(a,b,c)
  }
  if(!pitched){
    for(const [a,c,d] of triangles)paint(point(v[a],y),point(v[c],y),point(v[d],y))
    if(b.style!=='canopy' && b.style!=='deck' && b.style!=='glass'){
      for(const [a,c,d] of triangles.slice(0,3)){
        const p=v[a].clone().add(v[c]).add(v[d]).multiplyScalar(1/3)
        if(Math.min(v[a].distanceTo(p),v[c].distanceTo(p),v[d].distanceTo(p))<2)continue
        const w=1.1+rnd()*1.9
        col.box(p.x,y+.59,p.y,w,1.19,w*.78,false)
        batch.box(p.x,y+.51,p.y,w,1,w*.78,0xa0a4a3)
        batch.box(p.x,y+1.07,p.y,w*1.07,.16,w*.85,0xd2d3ce)
        batch.box(p.x,y+1.16,p.y,w*.56,.06,w*.5,0x5a6068)
      }
    }
    return
  }
  // Ridge points are shared across interior triangulation edges. Eaves
  // follow recesses and courtyards instead of relying on bounding boxes.
  const edges=new Map()
  for(const [a,c,d] of triangles){
    for(const [i,j] of [[a,c],[c,d],[d,a]]){
      const k=key(i,j)
      const inner=edges.has(k)
      const rise=inner?Math.min(b.style==='old'?4.75:3.3,v[i].distanceTo(v[j])*.255):0
      edges.set(k,point(mid(v[i],v[j]),y+rise))
    }
  }
  for(const t of triangles){
    const border=[]
    for(let i=0;i<3;i++) border.push(point(v[t[i]],y),edges.get(key(t[i],t[(i+1)%3])))
    const center=point(v[t[0]].clone().add(v[t[1]]).add(v[t[2]]).multiplyScalar(1/3),Math.max(...border.map(p=>p[1])))
    for(let i=0;i<6;i++) paint(border[i],center,border[(i+1)%6])
  }
}

function facade(batch,x,z,X,Z,bottom,top,n,style,col,bays){
  const row=style*128+1
  batch.quad([X,bottom,Z],[x,bottom,z],[x,top,z],[X,top,Z],col,.77,bays,row+n,row)
}

export function buildDistrict(buildings,physics,terrain,group){
  const wall=new Batch(), stone=new Batch(), fine=new Batch()
  for(const b of buildings){
    const rnd=random(b.id),s=b.style
    const pal=styles[s]||styles.campus
    const style=pal[b.id%pal.length]
    const tint=s==='old'?0xfff5e9:shades[Math.floor(rnd()*shades.length)]
    const trim=s==='old'?0xffe2ba:0xe1dbca
    const h=(b.top-b.base)/Math.max(1,b.floors)
    const home=s==='house', can=s==='canopy'
    roof(b,stone,physics,rnd)
    let entrance
    for(const ring of b.rings){
      for(let i=0;i<ring.length;i++){
        const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
        const len=Math.hypot(X-x,Z-z)
        if(len<.015)continue
        const a=Math.atan2(z-Z,X-x)
        const nx=(Z-z)/len,nz=(x-X)/len,cx=(x+X)/2,cz=(z+Z)/2
        if(!entrance||entrance.len<len) entrance={x:cx,z:cz,nx,nz,a,len}
        let bays=Math.max(1,Math.round(len/(s==='old'?8.4:s==='glass'?6.6:10.8)))
        let type=style
        if(s==='modern' && len>10 && i%3===0)type=14
        if(s==='glass' && b.id===3178622 && X>68 && x>68)type=12
        if(len<2&&s!=='glass')type=15
        const floor=can?b.low:b.base+(s==='old'?1.2:.32)
        facade(wall,x,z,X,Z,floor,b.top,can?1:b.floors,type,tint,bays)
        if(!can && b.low<floor)facade(wall,x,z,X,Z,b.low,floor,(floor-b.low)/2,15,0xc8bdac,Math.max(1,len/6))
        physics.wall(x,z,X,Z,b.low,b.top)
        if(home||can)continue
        const ledge=(h,depth,height,col)=>stone.wall(x,z,X,Z,h-height/2,h+height/2,depth,col)
        ledge(b.top,.48,.39,trim)
        if(s==='old'){
          ledge(b.top-.52,.28,.28,0x783f30)
          ledge(b.top-.8,.35,.16,trim)
          ledge(floor,.32,.3,trim)
          if(len>2)fine.box(x,b.base+(b.top-b.base)/2,z,.28,b.top-b.base,.28,0xc48259,a)
        }else if(len>6&&s!=='industrial'){
          if(s==='modern'||s==='glass'||s==='campus'){
            for(let j=0;j<Math.min(b.floors,12);j+=s==='glass'?2:1)
              fine.wall(x,z,X,Z,b.base+j*h,b.base+j*h+.22,.36,trim)
          }
          if(s==='modern'||s==='glass'||s==='deck'||s==='campus'&&i%3===1){
            const columns=Math.ceil(len/(s==='glass'?4.7:6))
            for(let k=0;k<columns;k++){
              const t=k/columns
              fine.box(x+t*(X-x),(b.top+b.low)/2,z+t*(Z-z),.37,b.top-b.low,.52,trim,a)
            }
          }
        }
      }
    }
    if(!entrance||can||s==='deck'||entrance.len<4)continue
    if([42706709,43332730,42706123,977377065,179224195,42726641,837935643].includes(b.id))continue
    const {x,z,nx,nz,a}=entrance
    const y=terrain.h(x+nx,z+nz)
    const wide=home?1.4:3.6
    const panel=(dh,l,w,t,d,c)=>fine.box(x+nx*l,y+dh,z+nz*l,w,t,d,c,a)
    panel(1.45,.13,wide+.32,3.25,.15,trim)
    panel(1.44,.235,wide,3.0,.12,0x234356)
    panel(1.68,.31,.11,2.53,.07,0xe7d5af)
    panel(2.45,.31,wide,.09,.07,0xc1b69e)
    panel(3.17,.78,wide+1.3,.24,1.84,s==='old'?0x53463e:0x667373)
    if(b.name&&s!=='house'&&b.name.length<65&&entrance.len>6){
      const length=Math.min(8.4,Math.max(4,b.name.length*.29))
      label(group,b.name.toUpperCase(),x+.25*nx,y+3.69,z+.25*nz,length,.78,a+Math.PI,'#ffecbe','#153451')
    }
  }
  return {solid:stone,wall,detail:fine}
}

export function buildings(map,physics,terrain,scene,sets){
  const mat=facades()
  const districts=new Map()
  for(let b of map.buildings){
    const x=Math.floor(b.x/128)*128+64,z=Math.floor(b.z/128)*128+64,k=x+z*4096
    if(!districts.has(k))districts.set(k,{x,z,items:[]})
    districts.get(k).items.push(b)
  }
  for(let {x,z,items} of districts.values()){
    const district=new T.Group(),details=new T.Group()
    const meshes=buildDistrict(items,physics,terrain,details)
    meshes.wall.add(district,mat)
    meshes.solid.add(district)
    meshes.detail.add(details)
    scene.add(district,details)
    sets.push({x,z,object:district,dist:710},{x,z,object:details,dist:205})
  }
}
