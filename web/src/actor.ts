import * as T from 'three'
import {clamp} from './geo'
import {common,Daylight,projectWorld} from './light'
import {Player} from './game'

const vert=`
  attribute vec4 part;
  uniform mat4 bones[22];
  uniform float eye,hand,wings;
  varying vec3 worldNormal,P;
  varying vec2 texel;
  flat varying float decal,pigment;
  void main(){
    mat4 bone=bones[int(part.x+.5)];
    pigment=part.y;
    decal=part.z+(part.z==5.?eye:0.);
    vec4 pos=bone*vec4(position,1.);
    vec4 p=modelMatrix*vec4(pos.xyz*.01,1.);
    P=p.xyz;
    worldNormal=normalize(mat3(bone)*normal);
    texel=uv;
    if((part.w==1.&&hand>.5)||(part.w==2.&&hand<.5)||(part.w==3.&&wings<.5))
      gl_Position=vec4(2.,2.,2.,1.);
    else gl_Position=${projectWorld};
  }
`
const frag=common+`
  uniform sampler2D decals;
  uniform float opacity;
  varying vec3 worldNormal,P;
  varying vec2 texel;
  flat varying float decal,pigment;
  vec3 paint(float id){
    if(id<.5)return vec3(.092,.254,.994);
    if(id<1.5)return vec3(1.,.073,.064);
    if(id<2.5)return vec3(1.,.748,.516);
    if(id<3.5)return vec3(.407,.148,.056);
    if(id<4.5)return vec3(1.,.986,.96);
    return vec3(.644,.302,.123);
  }
  void main(){
    vec3 base=paint(pigment);
    vec3 n=normalize(worldNormal);
    if(decal>.5){
      vec2 st=clamp(texel/32.+.5,vec2(.5),vec2(31.5,decal>12.?63.5:31.5));
      st.y+=(decal-1.)*64.;
      vec4 mark=texture2D(decals,st/vec2(32.,896.));
      if(decal>12.&&mark.a<.47)discard;
      base=mix(base,mark.rgb,mark.a);
    }
    vec3 eye=normalize(cameraPosition-P);
    vec3 key=normalize(vec3(-.51,.84,.53)+eye*.41);
    float light=sunlight(P,1.);
    float v=sat(dot(n,key));
    vec3 tint=mix(vec3(.82,.9,1.04),vec3(1.07,1.,.939),v);
    float rim=pow(1.-sat(dot(n,eye)),3.5);
    vec3 col=base*tint*(.69+.46*v+.07*n.y)*(.81+.19*light);
    col+=vec3(.14,.146,.153)*rim+.026;
    if(sunset>0.)col=col*vec3(1.02,.925,.895)+rim*vec3(.16,.075,.03);
    if(night>0.)col=col*(vec3(.706,.777,.924)+.26*localLight(P))+rim*vec3(.102,.157,.19);
    if(decal>12.)col=base*.97+.07;
    gl_FragColor=vec4(col,opacity);
  }
`
// The actor is a single rigid skin. Keeping the original per-vertex attributes
// lets the native animation table drive the entire articulated hierarchy.
export class Hero {
  mesh:T.Mesh<T.BufferGeometry,T.ShaderMaterial>
  shadow:T.Mesh<T.PlaneGeometry,T.ShaderMaterial>
  private up=new T.Vector3(0,0,1)
  private normal=new T.Vector3()
  constructor(data:ArrayBuffer,day:Daylight,player:Player){
    const reader=new DataView(data),count=reader.getUint32(0,true),tiles=reader.getUint32(4,true)
    const pos=new Float32Array(count*3),uv=new Float32Array(count*2),nrm=new Float32Array(count*3)
    const part=new Uint8Array(count*4)
    for(let i=0;i<count;i++){
      const b=8+i*20
      for(let j=0;j<3;j++){
        pos[i*3+j]=reader.getInt16(b+j*2,true)
        nrm[i*3+j]=reader.getInt8(b+10+j)/127
      }
      uv[i*2]=reader.getInt16(b+6,true);uv[i*2+1]=reader.getInt16(b+8,true)
      for(let j=0;j<4;j++)part[i*4+j]=reader.getUint8(b+13+j)
    }
    const decals=new T.DataTexture(new Uint8Array(data,8+count*20),32,64*tiles,T.RGBAFormat)
    decals.magFilter=decals.minFilter=T.LinearFilter
    decals.needsUpdate=true
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(pos,3))
    g.setAttribute('normal',new T.BufferAttribute(nrm,3))
    g.setAttribute('uv',new T.BufferAttribute(uv,2))
    g.setAttribute('part',new T.BufferAttribute(part,4))
    const uniforms={...day.uniforms,bones:{value:player.pose},hand:{value:0},eye:{value:0},wings:{value:0},decals:{value:decals},opacity:{value:1}}
    this.mesh=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms,vertexShader:vert,fragmentShader:frag}))
    this.mesh.frustumCulled=false
    this.shadow=new T.Mesh(new T.PlaneGeometry(1.75,1.75),new T.ShaderMaterial({
      uniforms:{dim:{value:.45}},
      vertexShader:`varying vec2 tc;void main(){tc=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 tc;uniform float dim;void main(){
        vec2 p=(tc-.5)*2.;float d=length(p);
        float a=(1.-smoothstep(.56,1.,d))*.55+(1.-smoothstep(.23,.94,d))*.45;
        gl_FragColor=vec4(.072,.074,.145,a*dim);
      }`,
      transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
    }))
  }
  update(m:Player,t:number){
    const p=m.interpolate(t),u=this.mesh.material.uniforms
    this.mesh.position.set(p.x,p.y,p.z)
    u.eye.value=m.state[14];u.hand.value=m.state[13];u.wings.value=m.state[12]
    const distance=Math.max(0,p.y-m.ground)
    this.shadow.visible=distance<60
    this.shadow.position.set(p.x,m.ground+.036,p.z)
    this.normal.set(m.state[19],m.state[20],m.state[21]).normalize()
    this.shadow.quaternion.setFromUnitVectors(this.up,this.normal)
    this.shadow.scale.setScalar(clamp(1-distance*.045,.56,1))
    this.shadow.material.uniforms.dim.value=clamp(.5-distance*.015,.17,.5)
    return p
  }
}
