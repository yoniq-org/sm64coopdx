import * as T from 'three'
import {clamp, key, Land, random, TAU, V} from './geo'
import {asTexture,sheet} from './textures'
import {common,Daylight,projectWorld} from './light'
import {View} from './view'

// Branches are expressed in crown radii and fractions of measured height.
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const unitY=v(0,1,0)
function foliage(rng:()=>number) {
  const g=sheet(512)
  // Irregular translucent edges on leaf clusters break up the solid volumes.
  for(let j=0;j<170;j++){
    const angle=rng()*TAU,length=Math.sqrt(rng())*207
    const cx=256+Math.cos(angle)*length,cy=256+Math.sin(angle)*length
    for(let i=0;i<12;i++){
      const a=rng()*TAU,r=rng()*32,h=4+rng()*9
      g.fillStyle=['#b3c482','#dce397','#d0e59a','#fffaa9','#f1ffb0','#7f9c63','#92ae6c'][Math.floor(rng()*7)]
      g.beginPath()
      g.ellipse(cx+Math.cos(a)*r,cy+Math.sin(a)*r,h*.55,h,a,0,TAU);g.fill()
    }
  }
  return asTexture(g,1)
}
function treeCard(rng:()=>number) {
  const c=sheet(512)
  c.fillStyle='#624638';c.fillRect(248,175,15,337)
  for(let n=0;n<26;n++){
    const a=n*2.396,l=n===25?0:Math.sqrt(rng()),px=254+Math.cos(a)*l*143,py=182+Math.sin(a)*l*102
    c.strokeStyle='#503d2e';c.lineWidth=6
    c.beginPath();c.moveTo(255,281+rng()*126);c.lineTo(px,py);c.stroke()
    for(let j=0;j<108;j++){
      const theta=rng()*TAU,d=Math.sqrt(rng())*73
      const x=px+d*Math.cos(theta), y=py+d*Math.sin(theta)
      const bright=.62+(1-y/365)*.29+rng()*.12-.06*(x/256)
      c.fillStyle='rgb('+Math.floor(228*bright)+','+Math.floor(256*bright)+','+Math.floor(221*bright)+')'
      c.beginPath();c.arc(x,y,6+rng()*18,0,TAU);c.fill()
    }
  }
  return asTexture(c,1)
}

function treeShape(style:number,close:boolean) {
  const rng=random(21345+style*771)
  const pos:number[]=[],norm:number[]=[],attrs:number[]=[],uv:number[]=[]
  function face(a:T.Vector3,b:T.Vector3,c:T.Vector3,l:number,kind=0,tex?:number[]){
    const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize()
    for(const q of [a,b,c]){
      pos.push(q.x,q.y,q.z);norm.push(n.x,n.y,n.z);attrs.push(l,kind)
    }
    uv.push(...(tex??[0,0,0,0,0,0]))
  }
  function twig(a:T.Vector3,b:T.Vector3,r:number,t:number,sides:number){
    const dir=b.clone().sub(a).normalize()
    const u=dir.clone().cross(Math.abs(dir.y)>.96?v(1,0,0):unitY).normalize(),w=dir.clone().cross(u)
    function pt(c:T.Vector3,r:number,i:number){
      const angle=i*TAU/sides
      return c.clone().addScaledVector(u,Math.cos(angle)*r).addScaledVector(w,Math.sin(angle)*r)
    }
    for(let i=0;i<sides;i++){
      const a0=pt(a,r,i),a1=pt(a,r,i+1),b0=pt(b,t,i),b1=pt(b,t,i+1)
      const f=.76+rng()*.27
      face(a0,a1,b1,f,1);face(a0,b1,b0,f,1)
    }
  }
  const oak=style!==3
  const height=oak?.345:.45
  const base=v(0,-.027,0),stem=v(.026,height,-.035)
  if(close){
    twig(base,v(.001,.075,0),.151,.084,8)
    twig(v(.001,.072,0),stem,.085,.067,8)
    for(let j=0;j<5;j++){
      const a=j*TAU/5
      twig(v(.005,.092,0),v(Math.cos(a)*.23,-.012,Math.sin(a)*.23),.044,.022,5)
    }
  }else twig(base,stem,.091,.053,5)
  twig(stem,v(-.039,.78,.031),.071,.018,close?7:4)
  const icos=new T.IcosahedronGeometry(1,0).getAttribute('position')
  function cluster(center:T.Vector3,r:number,h:number,brightness:number){
    function corner(i:number){
      const x=icos.getX(i),z=icos.getZ(i),y=icos.getY(i)
      const s=1+.14*Math.sin(38*x+y*61+center.x*69+z*9)
      return v(center.x+x*r*s,center.y+y*h*s,center.z+z*r*s)
    }
    for(let j=0;j<icos.count;j+=3)
      face(corner(j),corner(j+1),corner(j+2),brightness*(.91+rng()*.16))
    if(!close)return
    for(let j=0;j<21;j++){
      const a=j*2.399+center.z,rise=rng()*1.84-.92
      const angle=Math.sqrt(1-rise*rise)
      const c=v(center.x+Math.cos(a)*angle*r*.967,center.y+rise*h*.924,center.z+Math.sin(a)*angle*r*.967)
      const tx=v(-Math.sin(a),0,Math.cos(a)).multiplyScalar((rng()*.28+.32)*r)
      const ty=v(-Math.cos(a)*rise*r,angle*h,-Math.sin(a)*rise*r).multiplyScalar(rng()*.35+.43)
      const a0=c.clone().sub(tx).sub(ty),a1=c.clone().add(tx).sub(ty)
      const b0=c.clone().sub(tx).add(ty),b1=c.clone().add(tx).add(ty)
      const f=brightness*(.86+rng()*.3)
      face(a0,b1,a1,f,2,[0,1,1,0,1,1]);face(a0,b0,b1,f,2,[0,1,0,0,1,0])
    }
  }
  const count=close?10:5
  for(let j=0;j<count;j++){
    const a=j*2.39+style
    const tier=j/count,del=.61-.22*tier
    const x=Math.cos(a)*del,z=Math.sin(a)*del
    const p=v(x,.477+tier*.32+rng()*.1,z)
    if(close||j%2===0){
      const base=v(.02,.307+tier*.21,0),elbow=v(x*.61,p.y-.133,z*.57)
      twig(base,elbow,close?.045:.034,.027,close?5:3)
      twig(elbow,p,.029,.011,3)
      if(close){
        twig(elbow,v(x*1.29,p.y-.018,z*1.12),.021,.006,3)
        twig(elbow,v(x*.8-.16,p.y-.04,z*.81-.14),.018,.005,3)
      }
    }
    const r=(.41+rng()*.21)*(close?.84:1.16)
    cluster(p,r,.135+rng()*.097,.77+tier*.24)
  }
  cluster(v(.06,.793,-.03),.623,.232,1.08)
  cluster(v(-.09,.609,.04),.79,.222,.89)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
  g.setAttribute('traits',new T.Float32BufferAttribute(attrs,2))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  return g
}

function treeMaterial(day:Daylight,leaves:T.Texture,card:boolean){
  return new T.ShaderMaterial({
    uniforms:{...day.uniforms,leaves:{value:leaves}},
    side:T.DoubleSide,
    defines:card?{DISTANT_TREE:1}:{},
    vertexShader:`
      attribute vec2 traits;
      uniform float clock;
      varying vec3 P,N,base;
      varying vec2 tc,flags;
      varying float tint;
      void main(){
        tc=uv;
        #ifdef DISTANT_TREE
          tc.y=1.-tc.y;
          vec3 center=instanceMatrix[3].xyz;
          vec3 cameraRight=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
          vec3 cameraUp=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
          float h=length(instanceMatrix[1].xyz);
          P=center+vec3(0.,h*.51,0.)+cameraRight*position.x*length(instanceMatrix[0].xyz)*2.53+cameraUp*position.y*h*1.08;
          N=vec3(-.25,.7,.44);
          flags=vec2(1.,3.);
          tint=1.;
        #else
          P=(instanceMatrix*vec4(position,1.)).xyz;
          N=normalize(mat3(instanceMatrix)*normal);
          tint=position.y;
          flags=traits;
          if(flags.y>1.5)P.x+=sin(clock*2.1+P.z*4.+P.x)*uv.y*.047;
        #endif
        base=instanceColor;
        gl_Position=${projectWorld};
      }`,
    fragmentShader:common+`
      uniform sampler2D leaves;
      uniform vec3 avatar;
      varying vec3 P,N,base;
      varying vec2 tc,flags;
      varying float tint;
      void main(){
        vec3 color=base;
        float dist=distance(P,cameraPosition);
        #ifndef DISTANT_TREE
        // Branches and leaves are non-solid. Open a narrow line of sight to
        // Mario when the camera boom passes through a crown.
        if(dist<14.){
          vec3 ray=avatar-cameraPosition;
          float t=clamp(dot(P-cameraPosition,ray)/max(.04,dot(ray,ray)),0.,1.);
          float r=distance(P,cameraPosition+t*ray);
          float cover=smoothstep(.84,1.87,r)*smoothstep(.35,1.28,dist);
          float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
          if(cover<dither)discard;
        }
        #endif
        if(flags.y>1.5){
          vec4 leaf=texture2D(leaves,tc);
          if(leaf.a<.42)discard;
          if(flags.y>2.5){
            if(tc.y>.7&&leaf.r>leaf.g)color=vec3(.45,.34,.24);
            color*=leaf.rgb*.965;
          }else color*=mix(vec3(.78,.83,.83),leaf.rgb*1.15,.63);
        }
        vec3 n=normalize(N);
        if(flags.y>.5&&flags.y<1.5){
          color=vec3(.384,.26,.184)*(.88+n2(P.xy*6.+P.z*.013)*.22);
        }else{
          color*=mix(.79,1.085,sat(tint));
          color*=.92+sat(n.y)*.105;
          n=normalize(n+vec3(0.,.245,0.));
        }
        color*=flags.x;
        float visibility=sunlight(P+vec3(0.,.56,0.),1.);
        color=illuminate(color,n,.5+.5*visibility,P);
        gl_FragColor=vec4(haze(color,P,dist),1.);
      }`
  })
}

type Plant={x:number,y:number,z:number,h:number,r:number,style:number,yaw:number,color:T.Color}
type Growth={geo:T.BufferGeometry,material:T.Material,mesh?:T.InstancedMesh,plants:Plant[]}
export class Grove {
  readonly group=new T.Group()
  private cells=new Map<number,Plant[]>()
  private groups:Growth[]=[]
  private revision=-1
  private dirty=true
  private matrix=new T.Matrix4()
  private size=new T.Vector3()
  private px=Infinity
  private pz=Infinity
  quality=1
  constructor(data:Int16Array,land:Land,day:Daylight,readonly casters:T.Scene){
    const rng=random(76079)
    const leaves=treeMaterial(day,foliage(rng),false)
    const card=treeMaterial(day,treeCard(rng),true)
    const tints=[0x5f9b43,0x528b39,0x78a740,0x589043,0x44834b,0x3d703e,0x638d3b,0x7ead4c,0x60974e,0x609234]
    for(let i=0;i<data.length;i+=4){
      const x=data[i]*.1,z=data[i+1]*.1,r=data[i+3]*.1,h=data[i+2]*.1
      const a=Math.floor(x/100),b=Math.floor(z/100),code=key(a,b)
      let plants=this.cells.get(code)
      if(!plants)this.cells.set(code,plants=[])
      const color=new T.Color(tints[Math.floor(rng()*tints.length)]).convertLinearToSRGB()
      if(x>210&&x<270&&z>258&&z<301){
        color.set(0x659740).convertLinearToSRGB().multiplyScalar(.82+.29*rng())
      }
      plants.push({x,z,y:land.at(x,z),h,r,style:Math.floor(rng()*4),yaw:rng()*TAU,color})
    }
    for(let i=0;i<4;i++)this.groups.push({geo:treeShape(i,true),material:leaves,plants:[]})
    this.groups.push({geo:treeShape(2,false),material:leaves,plants:[]})
    this.groups.push({geo:new T.PlaneGeometry(1,1),material:card,plants:[]})
    this.groups.push({geo:treeShape(1,false),material:leaves,plants:[]})
    day.camera.layers.enable(1)
  }
  update(x:number,z:number,force=false){
    if(!force&&Math.hypot(x-this.px,z-this.pz)<10)return
    this.px=x;this.pz=z
    const far=980*this.quality
    for(const g of this.groups)g.plants.length=0
    for(let i=Math.floor((x-far)/100);i<=Math.floor((x+far)/100);i++){
      for(let j=Math.floor((z-far)/100);j<=Math.floor((z+far)/100);j++){
        const group=this.cells.get(key(i,j))
        if(!group)continue
        for(const plant of group){
          const d=Math.hypot(plant.x-x,plant.z-z)
          if(d>far)continue
          this.groups[d<71*this.quality?plant.style:d<191*this.quality?4:5].plants.push(plant)
          if(d<103)this.groups[6].plants.push(plant)
        }
      }
    }
    this.dirty=true
  }
  cull(view:View){
    if(!this.dirty&&view.revision===this.revision)return
    this.revision=view.revision
    const {matrix,size}=this
    this.groups.forEach((g,i)=>{
      if(i===6&&!this.dirty)return
      const target=i===6?this.casters:this.group
      if(!g.plants.length){if(g.mesh)g.mesh.visible=false;return}
      if(!g.mesh||g.mesh.instanceMatrix.count<g.plants.length){
        if(g.mesh){target.remove(g.mesh);g.mesh.dispose()}
        g.mesh=new T.InstancedMesh(g.geo,g.material,Math.ceil(g.plants.length*1.32)+8)
        g.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        g.mesh.frustumCulled=false
        if(i===6)g.mesh.layers.set(1)
        target.add(g.mesh)
      }
      const mesh=g.mesh
      mesh.count=0;mesh.visible=true
      for(const t of g.plants){
        if(i!==6){
          const r=Math.max(t.h*.54,t.r*1.61)+.143,y=t.y+t.h*.514
          if(!view.sees(t.x,y,t.z,r*1.37))continue
          if(view.blocked(t.x,y,t.z,r,t.h*.749))continue
        }
        matrix.makeRotationY(t.yaw).scale(size.set(t.r,t.h,t.r))
        matrix.setPosition(t.x,t.y,t.z)
        mesh.setMatrixAt(mesh.count,matrix)
        mesh.setColorAt(mesh.count++,t.color)
      }
      mesh.visible=mesh.count>0
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
    })
    this.dirty=false
  }
}
