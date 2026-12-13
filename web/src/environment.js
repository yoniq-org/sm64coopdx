import * as T from 'three'
import {canvas,texture,Batch,random,TAU,solid} from './art.js'

export function daylight(scene){
  scene.fog=new T.FogExp2(0xbbdef1,.00305)
  const sun=new T.DirectionalLight(0xfff2d5,2.13)
  sun.position.set(-.45,1,.41)
  scene.add(new T.HemisphereLight(0xf2f9ff,0xffeee3,1.86),sun)
  const ctx=canvas(4096,1024)
  const g=ctx.createLinearGradient(0,0,0,1024)
  g.addColorStop(0,'#1674cd')
  g.addColorStop(.43,'#339cef')
  g.addColorStop(.78,'#72c4fa')
  g.addColorStop(1,'#c9e6ef')
  ctx.fillStyle=g;ctx.fillRect(0,0,4096,1024)
  const r=random(2705)
  for(let i=0;i<49;i++){
    const x=r()*4096,y=340+650*r()
    const s=(.2+r())*(1.55-y/800)
    const puffs=[]
    for(let j=0;j<21;j++){
      let u=r()*2-1
      puffs.push([u*232,r()*58-36*(1-u*u),34+r()*82*(1-u*u)])
    }
    for(let j=-1;j<2;j++){
      ctx.save()
      ctx.translate(x+j*4096,y)
      ctx.scale(s*1.8,s)
      for(let k=0;k<3;k++){
        ctx.beginPath()
        for(const [a,b,t] of puffs){
          ctx.moveTo(a+t,b)
          ctx.ellipse(a,b-k*15,t,t*.9,0,0,TAU)
        }
        ctx.fillStyle=['#cae6ffab','#f1faffed','#fffef8ed'][k]
        ctx.fill()
      }
      ctx.restore()
    }
  }
  const blue=texture(ctx)
  blue.wrapS=T.RepeatWrapping
  blue.generateMipmaps=false
  blue.minFilter=T.LinearFilter
  const sky=new T.Mesh(new T.SphereGeometry(1120,48,28),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false, uniforms:{blue:{value:blue}},
    vertexShader:`varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader:`uniform sampler2D blue; varying vec3 dir; void main(){
      vec3 d=normalize(dir);
      vec2 uv=vec2(atan(d.z,d.x)/6.283185+.5,clamp(asin(d.y)*.73,0.,1.));
      vec3 c=texture2D(blue,uv).rgb;
      float halo=pow(max(0.,dot(d,normalize(vec3(-.45,1.,.41)))),18.);
      gl_FragColor=vec4(c+vec3(.74,.64,.35)*halo,1.);
      #include <colorspace_fragment>
    }`
  }))
  sky.renderOrder=-10
  scene.add(sky)
  return sky
}

function textureNoise(){
  const c=canvas(512,512),r=random(581)
  const img=c.createImageData(512,512)
  for(let i=0;i<img.data.length;i+=4){
    const k=r()
    img.data[i]=img.data[i+1]=img.data[i+2]=Math.min(255,118+k*75)
    img.data[i+3]=255
  }
  c.putImageData(img,0,0)
  for(let i=0;i<7200;i++){
    c.fillStyle=r()>.45?'#ffffff40':'#00000035'
    c.fillRect(r()*512,r()*512,1+r()*1.5,r()*5)
  }
  let map=new T.CanvasTexture(c.canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=4
  return map
}

function terrainTile(t,x,z,n){
  const geometry=new T.BufferGeometry(),p=[],uv=[],idx=[],color=[]
  let step=192/n
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const u=x+step*i,v=z+step*j,y=t.h(u,v)
    p.push(u,y,v)
    uv.push((2+1152*i/n)/1156,1-(2+1152*j/n)/1156)
    const shade=T.MathUtils.clamp(.99+.14*(t.h(u+1,v)-t.h(u-1,v)+t.h(u,v-1)-t.h(u,v+1)),.6,1.18)
    color.push(shade,shade,shade)
    if(j<n&&i<n){
      const a=j*(n+1)+i
      idx.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)
    }
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setAttribute('color',new T.Float32BufferAttribute(color,3))
  geometry.setIndex(idx)
  return geometry
}

export class Ground {
  constructor(scene,terrain){
    this.scene=scene
    this.terrain=terrain
    this.active=new Map()
    this.loader=new T.TextureLoader()
    this.grain=textureNoise()
  }
  material(map){
    const m=new T.MeshBasicMaterial({map,vertexColors:true})
    m.onBeforeCompile=shader=>{
      shader.uniforms.grain={value:this.grain}
      shader.fragmentShader='uniform sampler2D grain;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        vec2 p=(vMapUv*1156.0-2.0)/6.0;
        float grass=smoothstep(0.01,0.16,diffuseColor.g-diffuseColor.r);
        float grit=texture2D(grain,p/8.).r-.6;
        float coarse=texture2D(grain,p/64.).r-.6;
        float strip=sin((p.x+p.y)*.785398);
        float seams=1.-smoothstep(.004,.018,min(abs(fract(p.x/2.)-.5),abs(fract(p.y/2.)-.5)));
        float slab=smoothstep(.38,.65,diffuseColor.r)*(1.-grass);
        diffuseColor.rgb*=1.+(.45+grass*.9)*grit+grass*(coarse*.34+strip*.033)-.22*slab*seams;
      `)
    }
    return m
  }
  update(x,z){
    const t=this.terrain,TILE=192
    let center=[]
    for(let j=0;j<t.d/TILE;j++)for(let i=0;i<t.w/TILE;i++){
      const a=t.x+TILE*i,b=t.z+TILE*j,k=j*t.w/TILE+i
      const dist=Math.hypot(Math.max(0,Math.abs(a+96-x)-96),Math.max(0,Math.abs(b+96-z)-96))
      let obj=this.active.get(k)
      if(dist>474) {
        if(obj&&dist>542){
          this.scene.remove(obj)
          obj.geometry.dispose()
          obj.material.map.dispose()
          obj.material.dispose()
          this.active.delete(k)
        }
        continue
      }
      const n=dist<48?96:dist<180?48:16
      if(!obj){
        let done
        const ready=new Promise(resolve=>done=resolve)
        const map=this.loader.load('tiles/'+(dist<155?k:k+1000)+'.webp',done,undefined,done)
        map.colorSpace=T.SRGBColorSpace
        map.anisotropy=4
        obj=new T.Mesh(terrainTile(t,a,b,n),this.material(map))
        obj.userData={n,ready,high:dist<155}
        this.scene.add(obj)
        this.active.set(k,obj)
      }else if(n!==obj.userData.n){
        obj.geometry.dispose()
        obj.geometry=terrainTile(t,a,b,n)
        obj.userData.n=n
      }
      if((dist<150 && !obj.userData.high)||(dist>220 && obj.userData.high)) {
        const high=dist<150
        obj.userData.high=high
        obj.userData.ready=new Promise(resolve=>{
          this.loader.load('tiles/'+(high?k:k+1000)+'.webp',map=>{
            if(this.active.get(k)===obj&&obj.userData.high===high){
              map.colorSpace=T.SRGBColorSpace
              map.anisotropy=4
              obj.material.map.dispose()
              obj.material.map=map
            }else map.dispose()
            resolve()
          },undefined,resolve)
        })
      }
      if(dist<135)center.push(obj.userData.ready)
    }
    return Promise.all(center)
  }
}

// The small sprays break up the silhouette of nearby crowns. The trunk
// and solid foliage use the white corner of this same texture.
function leavesTexture(){
  const ctx=canvas(256,256),rng=random(32)
  for(let i=0;i<160;i++){
    const a=rng()*TAU
    const d=94*Math.sqrt(rng())
    const x=128+Math.cos(a)*d,y=128+Math.sin(a)*d
    const tint=Math.floor(181+rng()*74)
    ctx.fillStyle='rgb('+tint+','+tint+','+tint+')'
    ctx.beginPath()
    ctx.ellipse(x,y,7+rng()*12,4+rng()*7,a+rng()*2,0,TAU)
    ctx.fill()
  }
  ctx.fillStyle='white'
  ctx.fillRect(0,245,11,11)
  return texture(ctx)
}

function treesGeometry(type,detail,seed){
  const r=random(seed)
  const b=new Batch()
  const pine=type===1,flower=type===2
  b.tube(0,-.07,0,.053,.8,0x6b472e,.021,detail?7:4)
  b.uv.fill(0)
  const greens=[0x4a913e,0x568d35,0x589b43,0x6ba444,0x447c3d,0x80ac3f]
  const tint=pine?0x2f714d:flower&&seed%4===2?0xffbab6:greens[seed%greens.length]
  if(pine){
    for(let j=0;j<(detail?5:2);j++){
      let k=j/(detail?5:3)
      b.tube(0,.26+.55*k,0,1-k*.65,.42-k*.09,tint,0,detail?9:6,j)
    }
    b.uv.fill(0)
  }else{
    const twigs=random(seed*339)
    const blob=new T.IcosahedronGeometry(1,0).attributes.position
    function clump(x,y,z,radius,height,light){
      for(let i=0;i<blob.count;i+=3){
        const pts=[]
        for(let j=i;j<i+3;j++){
          const a=blob.getX(j),v=blob.getY(j),u=blob.getZ(j)
          const k=1+.125*Math.sin(a*127.7+v*42+u*531.1+x*219)
          pts.push([x+a*radius*k,y+v*height*k,z+u*radius*k])
        }
        const shade=light*(.88+r()*.24)
        let n=b.p.length/3
        for(let p of pts)b.vertex(p,tint,shade*(.45+.72*p[1]))
        b.indices.push(n,n+1,n+2)
      }
      if(!detail)return
      for(let j=0;j<4;j++){
        const a=j*1.57+twigs(),u=Math.cos(a),v=Math.sin(a)
        const w=radius*(.52+.25*twigs()),h=height*.58
        const dx=x+u*radius*.78,dz=z+v*radius*.78,dy=y+(twigs()-.32)*height
        const n=b.p.length/3
        for(const [l,k] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
          const p=[dx+w*(v*l+u*.22*k),dy+h*k,dz+w*(-u*l+v*.22*k)]
          b.vertex(p,tint,light*(1.28+.26*k),l>0?1:0,k>0?1:.055)
        }
        b.indices.push(n,n+1,n+2,n,n+2,n+3)
      }
    }
    if(detail){
      clump(0,.81,0,.78,.26,1.04)
      for(let i=0;i<7;i++){
        const a=i*2.4,q=.45+r()*.32
        let x=Math.cos(a)*q,z=Math.sin(a)*q,y=.47+r()*.31
        const start=b.uv.length
        b.beam([0,.2+r()*.17,0],[x,y,z],.029,0x785035,.009,4)
        b.uv.fill(0,start)
        clump(x,y,z,.43+r()*.23,.14+r()*.12,.81+r()*.32)
        if(detail===2)clump(x*1.25,y+.085,z*.82,.38,.103,1.07)
      }
    }else clump(0,.7,0,1.18,.38,1)
  }
  return b.mesh().geometry
}

function sightline(material,player){
  // Fade only the portion of a tree or prop in the line of sight to Mario. A
  // screen-space stipple avoids sorting overlapping transparent instances.
  material.onBeforeCompile=shader=>{
    shader.uniforms.player={value:player}
    shader.fragmentShader='uniform vec3 player;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',`
      #include <alphatest_fragment>
      if(vViewPosition.z<30.){
        vec3 target=-(viewMatrix*vec4(player,1.)).xyz;
        float f=dot(target,vViewPosition)/max(dot(target,target),.001);
        if(f>0. && f<1.06){
          float r=length(target*f-vViewPosition);
          float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
          if(noise>smoothstep(.76,1.68,r))discard;
        }
      }
    `)
  }
}

export function trees(map,physics,terrain,scene,sets,player){
  const source=new Map(),clusters=new Map()
  const sunLeaves=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map:leavesTexture(),alphaTest:.43})
  sightline(sunLeaves,player)
  for(const [x,z,h,r,d,type] of map.trees){
    const y=terrain.h(x,z)
    if(d>.19)physics.trunk(x,y,z,Math.max(d/2,.15),h*.44)
    const u=Math.floor(x/64)*64+32,v=Math.floor(z/64)*64+32
    const variant=type===0?Math.abs(Math.floor(x*13+z*11))%3:3+(type-1)
    const k=u*10000+v*10+type
    if(!clusters.has(k))clusters.set(k,{x:u,z:v,type,variant,list:[]})
    clusters.get(k).list.push({x,y,z,h,r})
  }
  const dummy=new T.Object3D(),tint=new T.Color()
  const rand=random(213)
  for(const {x,z,type,variant,list} of clusters.values()){
    const id=variant*2
    if(!source.has(id)){
      const s=[31,36,40,9,22][variant]
      source.set(id,treesGeometry(type,0,s))
      source.set(id+1,treesGeometry(type,2,s))
    }
    const mesh=new T.InstancedMesh(source.get(id),sunLeaves,list.length)
    list.forEach((t,i)=>{
      dummy.position.set(t.x,t.y,t.z)
      dummy.rotation.y=rand()*TAU
      dummy.scale.set(t.r,t.h,t.r)
      dummy.updateMatrix()
      mesh.setMatrixAt(i,dummy.matrix)
      const u=.68+rand()*.44
      mesh.setColorAt(i,tint.setRGB(u*(.79+rand()*.47),u,u*(.78+rand()*.45)))
    })
    mesh.computeBoundingSphere()
    mesh.boundingSphere.radius+=9
    scene.add(mesh)
    sets.push({x,z,object:mesh,dist:401,near:source.get(id+1),far:source.get(id)})
  }
}

function addProp(b,kind,x,y,z,a){
  const dark=0x253744,brass=0xd9a943,wood=0xad6735
  const place=(u,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v]
  const block=(u,h,v,w,t,d,c)=>{
    const [X,Z]=place(u,v)
    b.box(X,y+h,Z,w,t,d,c,a)
  }
  if(kind==='car'){
    const colors=[0xc33225,0xf1ece6,0x324c76,0x80878f,0xe4dbd2,0x273341,0x434755,0xcbc5c0,0x10808c,0x1b2938]
    const tint=colors[Math.floor(Math.abs(x*764+z))%colors.length]
    const suv=Math.abs(x+z)%2>1.4
    const tall=suv?1.68:1.42
    block(0,.59,0,1.83,.76,4.25,tint)
    block(0,1.09,-.25,1.63,tall-.88,suv?3.16:2.54,0x2b4459)
    block(0,tall-.088,-.27,1.63,.16,suv?3.01:2.48,tint)
    block(0,1.11,-.36,1.68,.51,.105,tint)
    for(let side of [-1,1]){
      block(side*.61,.73,2.135,.49,.18,.055,0xfff6c2)
      block(side*.64,.73,-2.135,.42,.21,.055,0xcd3219)
      for(let u of [-1.35,1.34]){
        block(side*.872,.323,u,.21,.63,.72,0x21232c)
        block(side*.99,.329,u,.046,.38,.42,0xb3b9bc)
      }
    }
  }else if(kind==='bench'){
    for(let k=-1;k<=1;k++)block(0,.47,k*.185,2.14,.084,.159,wood)
    for(let k=0;k<3;k++)block(0,.615+k*.153,-.23,2.14,.118,.065,wood)
    for(const side of [-.83,.83]){
      block(side,.28,0,.096,.55,.43,dark)
      block(side,.77,-.23,.076,.55,.082,dark)
    }
  }else if(kind==='lamp'||kind==='street_lamp'||kind==='street'){
    const H=kind==='street'?6.5:3.95
    b.tube(x,y-.21,z,.19,.8,dark,.14)
    b.tube(x,y+.39,z,.094,H-.4,dark,.06)
    b.tube(x,y+H,z,.18,.53,0xffefba,.34,6)
    b.tube(x,y+H+.53,z,.44,.28,dark,.062,6)
    b.tube(x,y+H+.81,z,.054,.16,brass,0,6)
    if(kind==='street'){
      block(.48,4.72,0,.9,1.69,.047,0x123354)
      block(.48,4.02,0,.94,.18,.06,brass)
      block(.48,5.42,0,.94,.072,.06,brass)
      block(.48,4.84,0,.65,.17,.063,brass)
      block(.48,4.7,0,.15,.53,.066,brass)
    }
  }else if(kind==='stop'||kind==='traffic_signals'){
    const t=kind==='stop'?2.1:3.65
    b.tube(x,y-.16,z,.072,t+.2,dark)
    if(kind==='stop'){
      block(0,t,0,.67,.67,.075,0xc12b20)
      block(0,t,0,.45,.1,.082,0xffeedc)
    }else{
      block(0,t,0,.56,1.46,.42,dark)
      for(let i=0;i<3;i++)block(0,t+.46*(1-i),0,.32,.31,.46,[0xe54228,0xeeb53f,0x399d6c][i])
    }
  }else if(kind==='bus_stop'){
    block(0,2.8,0,4.32,.2,2,0x244662)
    block(0,1.55,-.76,4.06,2.42,.068,0x91bac4)
    block(0,.48,0,3,.14,.53,wood)
    block(0,2.56,1,4.33,.28,.06,brass)
    for(let s of [-1,1])block(s*1.98,1.35,0,.15,3,.16,dark)
  }else if(kind==='bicycle_parking'){
    for(let i=-1;i<=1;i++){
      block(i*.68,.77,0,.07,.07,.71,dark)
      for(let s of [-1,1])block(i*.68,.36,s*.32,.07,.81,.07,dark)
    }
  }else{
    const w=kind==='bollard'?.121:.29
    b.tube(x,y-.24,z,w,1.18,dark)
    b.tube(x,y+.78,z,w+.02,.1,brass)
  }
}

export function objects(map,c,t,scene,sets,player){
  const props=solid.clone()
  sightline(props,player)
  const parts=new Map()
  function area(x,z){
    const u=Math.floor(x/80)*80+40,v=Math.floor(z/80)*80+40
    const id=u*10000+v
    if(!parts.has(id))parts.set(id,{x:u,z:v,features:[]})
    return parts.get(id).features
  }
  for(const [kind,x,z,a] of map.objects){
    let y=t.h(x,z)
    area(x,z).push([kind,x,y,z,a])
    if(kind==='car'){
      const hull=(w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)])
      c.prism(hull(.93,2.13),y-.18,y+.95)
      c.prism(hull(.82,1.39),y+.92,y+1.44)
    }else if(kind==='bench') {
      const ring=[[-1,-.24],[1,-.24],[1,.24],[-1,.24]].map(([u,v])=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)])
      c.prism(ring,y-.3,y+.54,false)
    }else if(['lamp','street','street_lamp','bollard','waste_basket'].includes(kind))c.trunk(x,y,z,.127,kind==='lamp'||kind==='street'?3.6:.9)
  }
  for(const {x,z,features} of parts.values()){
    const group=new T.Group()
    scene.add(group)
    sets.push({x,z,object:group,dist:154,make:()=>{
      const batch=new Batch()
      for(let item of features)addProp(batch,...item)
      batch.add(group,props)
    }})
  }
  const fences=new Map()
  for(const [kind,height,path] of map.barriers)for(let i=0;i+1<path.length;i++){
    const [x,z]=path[i],[X,Z]=path[i+1]
    if(kind==='wall' && Math.abs(x-46.17)<.01)continue
    const u=Math.floor(x/96)*96+48,v=Math.floor(z/96)*96+48,kid=u*10000+v
    if(!fences.has(kid))fences.set(kid,{u,v,b:new Batch()})
    const {b}=fences.get(kid)
    const k=Math.ceil(Math.hypot(X-x,Z-z)/3.5)
    for(let j=0;j<k;j++){
      let x1=x+(X-x)*j/k,x2=x+(X-x)*(j+1)/k,z1=z+(Z-z)*j/k,z2=z+(Z-z)*(j+1)/k
      let y=t.h((x1+x2)/2,(z1+z2)/2)
      if(kind==='hedge'||kind.includes('wall'))b.wall(x1,z1,x2,z2,y-.35,y+height,kind==='hedge'?.71:.31,kind==='hedge'?0x548641:0xb0937d)
      else{
        b.tube(x1,y-.26,z1,.065,height+.31,0x596265,.061,5)
        for(let n=1;n<=3;n++)b.wall(x1,z1,x2,z2,y+height*n/3-.067,y+height*n/3,.061,0x465563)
      }
      if(kind!=='handrail'){
        c.wall(x1,z1,x2,z2,y-.59,y+height,false)
        c.wall(x2,z2,x1,z1,y-.59,y+height,false)
      }
    }
  }
  for(const {u,v,b} of fences.values()){
    const object=b.add(scene,props)
    if(object)sets.push({x:u,z:v,object,dist:191})
  }
}
