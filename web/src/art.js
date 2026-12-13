import * as T from 'three'

export const TAU=Math.PI*2
export function random(seed){
  return ()=> ((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
}
export function canvas(w,h){
  const c=document.createElement('canvas')
  c.width=w
  c.height=h
  return c.getContext('2d')
}
export function texture(ctx){
  const map=new T.CanvasTexture(ctx.canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
const colors=new Map()
function color(hex){
  if(!colors.has(hex)) colors.set(hex,new T.Color(hex))
  return colors.get(hex)
}
export const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})

// Geometry is batched per neighbourhood. One draw submits all details using
// the same material in that neighbourhood, down to the window sills.
export class Batch {
  constructor(){
    this.p=[]
    this.c=[]
    this.uv=[]
    this.indices=[]
  }
  vertex(p,col,brightness=1,u=0,v=0){
    const c=color(col)
    this.p.push(...p)
    this.c.push(c.r*brightness,c.g*brightness,c.b*brightness)
    this.uv.push(u,v)
  }
  quad(a,b,c,d,col,dark=1,u=1,v=1,v0=0){
    const n=this.p.length/3
    this.vertex(a,col,dark,0,v0)
    this.vertex(b,col,dark,u,v0)
    this.vertex(c,col,1,u,v)
    this.vertex(d,col,1,0,v)
    this.indices.push(n,n+1,n+2,n,n+2,n+3)
  }
  tri(a,b,c,col){
    let n=this.p.length/3
    this.vertex(a,col);this.vertex(b,col);this.vertex(c,col)
    this.indices.push(n,n+1,n+2)
  }
  box(x,y,z,w,h,d,col,angle=0){
    const c=Math.cos(angle),s=Math.sin(angle)
    const t=y+h/2,b=y-h/2
    let X=w*.5*c,Z=-w*.5*s,U=d*.5*s,V=d*.5*c
    let a=[x-X-U,b,z-Z-V],e=[x-X-U,t,z-Z-V]
    let l=[x+X-U,b,z+Z-V],f=[x+X-U,t,z+Z-V]
    let m=[x+X+U,b,z+Z+V],g=[x+X+U,t,z+Z+V]
    let n=[x-X+U,b,z-Z+V],j=[x-X+U,t,z-Z+V]
    this.quad(a,e,f,l,col)
    this.quad(l,f,g,m,col)
    this.quad(m,g,j,n,col)
    this.quad(n,j,e,a,col)
    this.quad(e,j,g,f,col)
    this.quad(a,l,m,n,col)
  }
  tube(x,y,z,r,h,col,rt=r,N=8,phase=0){
    for(let i=0;i<N;i++){
      const a=i*TAU/N+phase,b=(i+1)*TAU/N+phase
      let p=[x+r*Math.cos(a),y,z+r*Math.sin(a)],q=[x+r*Math.cos(b),y,z+r*Math.sin(b)]
      let t=[x+rt*Math.cos(a),y+h,z+rt*Math.sin(a)],s=[x+rt*Math.cos(b),y+h,z+rt*Math.sin(b)]
      if(rt>0){
        this.quad(p,t,s,q,col)
        this.tri([x,y+h,z],s,t,col)
      }else this.tri(p,t,q,col)
    }
  }
  beam(a,b,r,col,r2=r,sides=5){
    const start=new T.Vector3(...a),end=new T.Vector3(...b)
    const n=end.clone().sub(start).normalize()
    const u=new T.Vector3(0,1,0)
    if(Math.abs(n.y)>.95)u.set(1,0,0)
    u.cross(n).normalize()
    const v=n.clone().cross(u)
    const point=(i,c,w)=>c.clone().addScaledVector(u,w*Math.cos(TAU*i/sides)).addScaledVector(v,w*Math.sin(TAU*i/sides)).toArray()
    for(let i=0;i<sides;i++)
      this.quad(point(i,start,r),point(i+1,start,r),point(i+1,end,r2),point(i,end,r2),col)
  }
  wall(x,z,X,Z,b,t,depth,col){
    this.box((X+x)/2,(b+t)/2,(Z+z)/2,Math.hypot(X-x,Z-z)+depth*.34,t-b,depth,col,Math.atan2(z-Z,X-x))
  }
  mesh(material=solid){
    if(!this.p.length)return null
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(this.c,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    geo.setIndex(this.indices)
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    return new T.Mesh(geo,material)
  }
  add(parent,material=solid){
    const m=this.mesh(material)
    if(m)parent.add(m)
    return m
  }
}

export function label(parent,text,x,y,z,w,h,yaw,fg='#ffe59a',bg='#102f49',font='900',border=true){
  const ctx=canvas(768,Math.max(55,Math.round(768*h/w)))
  const W=ctx.canvas.width,H=ctx.canvas.height
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,W,H)}
  if(border){ctx.strokeStyle=fg;ctx.lineWidth=4;ctx.strokeRect(8,8,W-16,H-16)}
  ctx.fillStyle=fg
  ctx.font=font+' '+Math.floor(H*(bg?.64:.98))+'px Arial,sans-serif'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  if(!bg){ctx.strokeStyle='#493225';ctx.lineWidth=Math.max(3,H*.042);ctx.strokeText(text,W/2,H*.55,W*.97)}
  ctx.fillText(text,W/2,H*.55,W*(bg?.91:.97))
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(ctx),alphaTest:.42,side:T.DoubleSide}))
  m.position.set(x,y,z)
  m.rotation.y=yaw
  parent.add(m)
  return m
}

export function facades(){
  const ctx=canvas(512,4096)
  const rnd=random(319)
  const rect=(c,...r)=>{ctx.fillStyle=c;ctx.fillRect(...r)}
  function glass(x,y,w,h,bright=false){
    const grad=ctx.createLinearGradient(0,y,0,y+h)
    grad.addColorStop(0,bright?'#96c9de':'#48637a')
    grad.addColorStop(.43,bright?'#75a9bf':'#37536c')
    grad.addColorStop(.46,bright?'#6599ac':'#32485c')
    grad.addColorStop(1,bright?'#325778':'#223546')
    rect(grad,x,y,w,h)
    for(let i=0;i<8;i++){
      const d=rnd()*h*.3
      rect('#08244224',x+i*w/8,y+h-d,w/8,d)
    }
    ctx.beginPath()
    ctx.moveTo(x,y+h*.65);ctx.lineTo(x+w*.75,y)
    ctx.lineTo(x+w,y);ctx.lineTo(x,y+h*.95)
    ctx.fillStyle='#f8ffff10';ctx.fill()
  }
  for(let row=0;row<16;row++){
    ctx.save()
    ctx.translate(0,256*(15-row))
    const base=['#b36445','#ae5236','#bc775c','#b7a58f','#b56344','#ab654e','#9b6253','#99624a',
                '#a9a39a','#bbb7aa','#c9c4b4','#976341','#b46244','#c2b39c','#d3cdbf','#9b928b'][row]
    rect(base,0,0,512,256)
    if(![3,8,9,10,14,15].includes(row)){
      for(let j=0;j<52;j++)for(let i=-1;i<32;i++){
        const x=(j%2)*8+i*16
        rect(rnd()>.45?'#51281820':'#ffe9ce1d',x,j*5,15,4)
        rect('#ffdfb92e',x,j*5+4,16,1)
      }
    }
    if(row===8||row===9||row===14){
      for(let k=0;k<4;k++){
        glass(k*128+3,4,122,243,row!==9)
        rect('#cfdfdf',k*128+2,2,3,252)
        rect('#2c404e',k*128+7,3,4,250)
      }
      rect('#273d4e',0,68,512,6)
      rect('#cfe6ea',0,67,512,2)
      rect('#294656',0,244,512,12)
      if(row===14){rect('#eae6d4',0,218,512,32);rect('#acafa6',0,250,512,6)}
    }else if(row===10){
      rect('#414552',0,44,512,131)
      for(let i=0;i<4;i++)rect('#252e31',i*128,70,42,80)
      rect('#ded9c7',10,0,30,210)
      rect('#8d9190',0,180,512,11);rect('#eee9d8',0,177,512,6)
      rect('#8a887f',0,245,512,11)
    }else if(row===15){
      for(let j=0;j<13;j++){
        for(let i=-1;i<6;i++){
          rect(rnd()>.45?'#ada698':'#b8b1a2',(j%2)*46+i*92,j*20,90,19)
        }
      }
    }else{
      const classic=row===1||row===2
      const count=[4,3,3,3,4,2,3,4,0,0,0,3,2,3][row]||3
      for(let i=0;i<count;i++){
        const w=512/count*(row===4||row===12||row===3?.84:row===5?.62:.57),h=classic?152:row===11?88:127
        const x=(i+.5)*512/count-w/2,y=134-h/2
        const trim=classic?'#ffe7c2':'#dfd7bf'
        rect('#663d2c60',x-7,y+4,w+19,h+17)
        rect(trim,x-6,y-7,w+12,h+14)
        rect('#413e40',x-2,y-1,w+4,h+4)
        glass(x+2,y+3,w-4,h-5,row===3||row===4||row===12)
        rect('#e8dfcb',x+w*.5-2,y,4,h)
        rect('#ddd5c8',x,y+h*.36,w,4)
        if(classic){
          ctx.beginPath();ctx.arc(x+w/2,y+6,w/2,Math.PI,TAU)
          ctx.strokeStyle=trim;ctx.lineWidth=12;ctx.stroke();ctx.fillStyle='#3e5971';ctx.fill()
          rect('#dacbb5',x,y+5,w,3)
          rect('#e7e0d4',x+w*.5-1.6,y-w/2+4,3.2,h)
        }
        rect(trim,x-10,y+h+2,w+20,8)
        rect('#54372f',x-7,y+h+10,w+15,3)
      }
      if([1,2,4,6,12,13].includes(row)){
        rect('#f6dfb9',0,242,512,10)
        rect('#714539',0,252,512,4)
      }
      if([3,4,12].includes(row))rect('#e0ddd0',0,0,13,256)
    }
    ctx.restore()
  }
  const atlas=texture(ctx)
  atlas.wrapS=T.RepeatWrapping
  const mat=new T.MeshLambertMaterial({map:atlas,vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      float row=floor(vMapUv.y / 128.0);
      vec2 coords=vec2(vMapUv.x,(row+0.008+0.984*fract(vMapUv.y))/16.0);
      vec2 full=vec2(vMapUv.x,vMapUv.y/16.0);
      diffuseColor *= textureGrad(map,coords,dFdx(full),dFdy(full));`)
  }
  return mat
}
