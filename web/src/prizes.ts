import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {readSave,save} from './audio'
import {Player} from './game'
import {clamp,Land,TAU} from './geo'
import {roofTrails,stops,trails} from './places'

function starShape(r:number){
  const path=new T.Shape()
  for(let j=0;j<10;j++){
    const a=TAU*j/10,size=j%2?r*.56:r
    if(!j)path.moveTo(0,r)
    else path.lineTo(Math.sin(a)*size,Math.cos(a)*size)
  }
  path.closePath()
  return path
}
function tinted(g:T.BufferGeometry,color:number){
  const geo=g.index?g.toNonIndexed():g
  const c=new T.Color(color).convertLinearToSRGB()
  const paint=new Float32Array(geo.getAttribute('position').count*3)
  for(let i=0;i<paint.length;i+=3){paint[i]=c.r;paint[i+1]=c.g;paint[i+2]=c.b}
  geo.setAttribute('color',new T.BufferAttribute(paint,3))
  return geo
}
function star(){
  const shell=new T.ExtrudeGeometry(starShape(.78),{steps:1,depth:.14,bevelThickness:.14,bevelSize:.10,bevelSegments:4}).translate(0,0,-.07)
  const parts=[tinted(shell,0xffcf08)]
  for(const side of [-1,1]){
    parts.push(tinted(new T.SphereGeometry(.1,10,10).scale(.71,1.9,.33).translate(side*.145,.044,.21),0x15101c))
    parts.push(tinted(new T.SphereGeometry(.032,6,5).translate(side*.145,.14,.236),0xfffdee))
  }
  return mergeGeometries(parts)!
}
function coin(far=false){
  const profile=[
    [0,-.058],[.214,-.058],[.235,-.078],[.281,-.078],[.314,-.047],
    [.314,.047],[.281,.078],[.235,.078],[.214,.058],[0,.058]
  ]
  const outline=far?[profile[0],profile[3],profile[4],profile[5],profile[6],profile[9]]:profile
  const disc=new T.LatheGeometry(outline.map(([x,y])=>new T.Vector2(x,y)),far?12:28).rotateX(Math.PI/2)
  const parts=[tinted(disc,0xffc405)]
  for(const side of [-1,1]){
    const flat=far?new T.ShapeGeometry(starShape(.193)):
      new T.ExtrudeGeometry(starShape(.177),{depth:.012,bevelThickness:.009,bevelSize:.016,bevelSegments:1})
    flat.translate(0,0,far?.079:.060)
    if(side<0)flat.rotateY(Math.PI)
    parts.push(tinted(flat,0xffec54))
  }
  return mergeGeometries(parts)!
}
function gold(){
  return new T.ShaderMaterial({
    vertexColors:true,side:T.DoubleSide,
    vertexShader:`
      varying vec3 tint,N;
      void main(){
        N=normalize(normalMatrix*mat3(instanceMatrix)*normal);
        tint=color;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 tint,N;
      void main(){
        vec3 n=normalize(N);
        float a=dot(n,normalize(vec3(-.55,.9,.64)));
        float rim=1.-abs(n.z);
        float glint=pow(max(0.,dot(n,normalize(vec3(-.33,.53,1.)))),11.);
        vec3 color=tint*(.92+.32*a);
        if(tint.r>.7){
          color.r*=1.1;
          color.g*=.94+.125*abs(n.z);
          color+=vec3(.26,.4,.48)*glint;
          color=mix(color,vec3(.98,.43,.03),rim*rim*.35);
        }
        gl_FragColor=vec4(color,1.);
      }`
  })
}

export type Pickup={i:number,star:boolean,x:number,y:number,z:number,name:string,got:boolean}
type Particle={x:number,y:number,z:number,u:number,v:number,w:number,life:number,age:number,kind:number}
export class Prizes {
  readonly group=new T.Group()
  all:Pickup[]=[]
  coins=0
  stars=0
  private coinMesh:T.InstancedMesh
  private starMesh:T.InstancedMesh
  private distantCoins:T.InstancedMesh
  private distantStars:T.InstancedMesh
  private bits:Particle[]=[]
  private dust:T.InstancedMesh
  private matrix=new T.Matrix4()
  private tint=new T.Color()
  private scale=new T.Vector3()
  private position=new T.Vector3()
  private spin=new T.Quaternion()
  private axis=new T.Vector3(0,1,0)
  private right=new T.Vector3(1,0,0)
  private lean=new T.Quaternion()
  private previousAir=false
  private lastDust=0
  private tick=0
  private trail=0
  onGrab?:(prize:Pickup)=>void
  constructor(land:Land){
    const owned=new Set((readSave('pickups')??'').split(',').filter(Boolean).map(Number))
    const add=(x:number,z:number,star:boolean,y?:number,name='')=>{
      const i=this.all.length,got=owned.has(i)
      this.all.push({i,x,z,y:y??land.at(x,z)+(star?1.38:.9),star,name,got})
      if(got)star?this.stars++:this.coins++
    }
    for(const s of stops)if(s.star)add(s.star[0],s.star[1],true,s.star[2],s.name)
    for(const trail of trails)for(const [x,z] of trail)add(x,z,false)
    for(const [x,z,y,dx,dz] of roofTrails)for(let i=0;i<5;i++)add(x+i*dx,z+i*dz,false,y)
    const shine=gold()
    this.coinMesh=new T.InstancedMesh(coin(),shine,this.all.length)
    this.starMesh=new T.InstancedMesh(star(),shine,stops.length)
    this.distantCoins=new T.InstancedMesh(coin(true),shine,this.all.length)
    this.distantStars=new T.InstancedMesh(tinted(new T.ShapeGeometry(starShape(.875)),0xffd01b),shine,stops.length)
    this.dust=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:`varying vec3 tone; void main(){tone=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec3 tone; void main(){gl_FragColor=vec4(tone,.78);}`
    }),260)
    this.dust.setColorAt(0,this.tint.setRGB(1,1,1))
    for(const mesh of [this.coinMesh,this.starMesh,this.dust,this.distantCoins,this.distantStars]){
      mesh.frustumCulled=false;mesh.count=0;this.group.add(mesh)
    }
  }
  reset(){
    this.coins=0;this.stars=0;this.bits=[]
    for(const a of this.all)a.got=false
    save('pickups','')
  }
  private burst(x:number,y:number,z:number,kind:number,n:number){
    for(let i=0;i<n;i++){
      const a=Math.random()*TAU,f=.3+Math.random()*(kind?3.4:1.85)
      this.bits.push({x,y,z,u:Math.cos(a)*f,v:(kind?1.35:.38)+Math.random()*(kind?3:1.08),
        w:Math.sin(a)*f,life:(kind?.61:.23)+Math.random()*.19,age:0,kind})
    }
  }
  step(m:Player) {
    this.tick++
    for(const a of this.all){
      if(a.got||Math.abs(a.y-m.y-.85)>(a.star?1.49:1.08))continue
      if((a.x-m.x)**2+(a.z-m.z)**2>(a.star?1.44:1.06))continue
      a.got=true
      if(a.star)this.stars++
      else this.coins++
      this.burst(a.x,a.y,a.z,1,a.star?47:17)
      m.c._chime(+a.star)
      save('pickups',this.all.filter(v=>v.got).map(v=>v.i).join(','))
      this.onGrab?.(a)
    }
    if(!m.airborne){
      if(this.previousAir)this.burst(m.x,m.y+.18,m.z,0,m.state[16]===60?23:8)
      else if(Math.abs(m.speed)>5&&this.tick-this.lastDust>2){
        this.burst(m.x,m.y+.09,m.z,0,2);this.lastDust=this.tick
      }
    }else if(m.flying&&++this.trail%3===0)this.burst(m.x,m.y+.89,m.z,1,2)
    this.previousAir=m.airborne
  }
  draw(m:Player,t:number,elapsed:number,eye:T.Vector3){
    this.coinMesh.count=this.starMesh.count=this.distantStars.count=this.distantCoins.count=0
    for(const a of this.all){
      if(a.got)continue
      const d=(a.x-m.x)**2+(a.z-m.z)**2
      if(d>(a.star?235**2:98**2))continue
      // Keep their faces readable from both sides of an approach, including
      // the high viewpoints used in flight.
      const dx=eye.x-a.x,dz=eye.z-a.z,dy=eye.y-a.y
      const length=Math.hypot(dx,dz)
      const sq=length*length+dy*dy
      if(sq<1.75)continue
      const target=a.star?(sq>52**2?this.distantStars:this.starMesh):(sq>15**2?this.distantCoins:this.coinMesh)
      const u=eye.x-m.x,v=eye.z-m.z,w=eye.y-m.y-1
      const k=(dx*u+dz*v+dy*w)/Math.max(.01,u*u+v*v+w*w)
      if(k<.92&&k>0&&(dx-k*u)**2+(dz-k*v)**2+(dy-k*w)**2<(a.star?1.59:.695))continue
      const rotate=Math.atan2(dx,dz)+(a.star?.45*Math.sin(t*1.73+a.i):.79*Math.sin(t*3.43+a.i*.47))
      const lift=Math.sin(t*3.15+a.i*.74)*(a.star?.163:.069)
      this.spin.setFromAxisAngle(this.axis,rotate)
      this.spin.multiply(this.lean.setFromAxisAngle(this.right,-Math.atan2(dy,length)*.72))
      this.matrix.makeRotationFromQuaternion(this.spin).setPosition(a.x,a.y+lift,a.z)
      target.setMatrixAt(target.count++,this.matrix)
      if(a.star&&d<4900&&elapsed>0&&Math.random()<elapsed*5)this.burst(a.x,a.y,a.z,1,1)
    }
    for(const mesh of [this.coinMesh,this.starMesh,this.distantCoins,this.distantStars]){
      if(mesh.count)mesh.instanceMatrix.needsUpdate=true
    }
    const dust=this.dust
    dust.count=0
    for(const p of this.bits){
      p.age+=elapsed
      if(p.age>=p.life||dust.count>=260)continue
      p.x+=p.u*elapsed;p.z+=p.w*elapsed;p.y+=p.v*elapsed
      p.v-=elapsed*(p.kind?7.7:1.38)
      const f=1-p.age/p.life
      const s=p.kind?(.026+.066*Math.sin(f*16)**2)*f:.19*Math.sin(f*Math.PI)
      this.scale.set(s,s*(p.kind?2.83:1.1),s)
      this.matrix.compose(this.position.set(p.x,p.y,p.z),this.spin.setFromAxisAngle(this.axis,p.age*7),this.scale)
      dust.setMatrixAt(dust.count,this.matrix)
      this.tint.setRGB(1,p.kind?.78+.2*f:.952,p.kind?.12+.27*f:.816)
      dust.setColorAt(dust.count++,this.tint)
    }
    if(dust.instanceColor)dust.instanceColor.needsUpdate=true
    dust.instanceMatrix.needsUpdate=true
    if(this.bits.length)this.bits=this.bits.filter(p=>p.age<p.life)
  }
}
