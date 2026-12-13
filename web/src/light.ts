import * as T from 'three'
import {random} from './geo'
import {lamps, Lighting} from './evening'

const sun=new T.Vector3(-.5,1,.52).normalize()

function noiseMap(){
  const rng=random(1885),data=new Uint8Array(256*256*4)
  for(let i=0;i<data.length;i++)data[i]=Math.floor(256*rng())
  const tex=new T.DataTexture(data,256,256,T.RGBAFormat)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter
  tex.generateMipmaps=true;tex.needsUpdate=true
  return tex
}

// Subtract the camera origin before projection. Combining the projection
// and view matrices first loses centimetres of depth near distant streets,
// enough for a wall to obscure lettering on its own sign.
export const projectWorld='projectionMatrix*vec4(mat3(viewMatrix)*(P-cameraPosition),1.)'

export const common=`
uniform vec3 sun;
uniform sampler2D grain;
uniform sampler2D depthMap;
uniform mat4 lightView;
uniform float clock;
uniform float shadowTexel;
uniform float mist;
uniform float sunset;
uniform float night;
uniform sampler2D radiance;
float sat(float p){return clamp(p,0.,1.);}
float n2(vec2 p){return texture2D(grain,p*(1./256.)).r;}
vec3 haze(vec3 col, vec3 pos, float d){
  float elevation=(pos.y-cameraPosition.y)/max(d,1.);
  float f=1.-exp(-max(0.,d-28.)*mist*(1.+.00103*d));
  vec3 fog=mix(vec3(.86,.905,.94),vec3(.63,.797,.951),sat(elevation*3.+.25));
  if(sunset>0.){
    float glow=pow(sat(dot(normalize(pos-cameraPosition),sun)),4.);
    fog=mix(vec3(.931,.711,.637),vec3(1.,.784,.561),glow);
    fog=mix(fog,vec3(.689,.565,.721),smoothstep(.08,.53,elevation));
  }
  if(night>0.){
    fog=mix(vec3(.158,.228,.377),vec3(.095,.167,.32),sat(elevation*3.+.145));
  }
  return mix(col,fog,sat(f));
}
float ztap(vec2 pos,float depth){return step(texture2D(depthMap,pos).x,depth);}
float sunlight(vec3 p, float baked){
  if(shadowTexel<=0.)return baked;
  vec3 uv=(lightView*vec4(p+sun*.12,1.)).xyz*.5+.5;
  float edge=max(abs(uv.x-.5),abs(uv.y-.5));
  if(edge>.495||uv.z>1.||uv.z<0.)return baked;
  vec2 coord=uv.xy/shadowTexel-.5;
  vec2 lower=(floor(coord)+.5)*shadowTexel;
  vec2 f=fract(coord);
  float s=mix(
    mix(ztap(lower,uv.z),ztap(lower+vec2(shadowTexel,0.),uv.z),f.x),
    mix(ztap(lower+vec2(0.,shadowTexel),uv.z),ztap(lower+vec2(shadowTexel),uv.z),f.x),f.y);
  return mix(1.-s,baked,smoothstep(.387,.495,edge));
}
vec3 localLight(vec3 p){
  vec2 uv=(p.xz+vec2(1280.,1376.))/vec2(3072.,2688.);
  vec4 field=texture2D(radiance,uv);
  vec2 delta=abs(p.y-(field.ga*127.5-48.));
  float warm=field.r*(1.-smoothstep(4.,13.,delta.x));
  float cool=field.b*(1.-smoothstep(10.,26.,delta.y));
  return warm*vec3(1.,.729,.34)+cool*vec3(.593,.726,.945);
}
vec3 illuminate(vec3 color,vec3 norm,float visibility,vec3 p){
  float direct=max(0.,dot(norm,sun));
  float sky=norm.y*.074+.627;
  vec3 ambient=sky*vec3(.88,.965,1.08);
  vec3 bounce=vec3(.094,.058,.038)*max(0.,-norm.y*.55+.45);
  vec3 light=vec3(1.06,1.,.87)*visibility*(.17*sat(direct*5.)+.315*direct);
  if(sunset>0.){
    ambient=sky*vec3(.79,.69,.898);
    light=vec3(1.22,.672,.309)*visibility*(.14*sat(direct*5.)+.49*direct);
    bounce+=.28*localLight(p);
  }else if(night>0.){
    ambient=sky*vec3(.257,.364,.653);
    bounce=localLight(p)*(.489+.265*norm.y);
    light=vec3(.172,.192,.221)*visibility*(.134+.497*direct);
  }
  return min(vec3(1.18),color*(ambient+bounce+light)+vec3(.01,.016,.024));
}
`

export class Daylight {
  readonly target:T.WebGLRenderTarget
  readonly camera=new T.OrthographicCamera(-65,65,65,-65,.5,425)
  private matrix=new T.Matrix4()
  private center=new T.Vector3(Infinity,Infinity,Infinity)
  private depth=new T.MeshDepthMaterial({side:T.DoubleSide})
  readonly uniforms
  readonly halo:T.Points<T.BufferGeometry,T.ShaderMaterial>
  lighting:Lighting='day'
  enabled=true
  dirty=true
  constructor(size:number,fixtures:number[][]){
    const field=lamps(fixtures)
    this.halo=field.halo
    this.target=new T.WebGLRenderTarget(size,size,{minFilter:T.NearestFilter,magFilter:T.NearestFilter})
    const depth=this.target.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType)
    depth.magFilter=depth.minFilter=T.NearestFilter
    this.uniforms={
      sunset:{value:0},night:{value:0},radiance:{value:field.texture},
      avatar:{value:new T.Vector3()},sun:{value:sun.clone()},grain:{value:noiseMap()},depthMap:{value:depth},
      lightView:{value:this.matrix},shadowTexel:{value:0},clock:{value:0},mist:{value:.00068}
    }
  }
  release(){
    this.depth.dispose()
    this.target.dispose()
    this.dirty=true
  }
  setLighting(mode:Lighting){
    this.lighting=mode
    const dusk=mode==='sunset',dark=mode==='night'
    this.uniforms.sunset.value=+dusk
    this.uniforms.night.value=+dark
    const s=this.uniforms.sun.value
    if(dusk)s.set(-.935,.217,-.351).normalize()
    else if(dark)s.set(.349,.487,-.843).normalize()
    else s.copy(sun)
    this.halo.visible=mode!=='day'
    this.halo.material.uniforms.strength.value=dark?.97:.44
    this.dirty=true
  }
  update(renderer:T.WebGLRenderer,scene:T.Scene,x:number,y:number,z:number,t:number){
    this.uniforms.clock.value=t
    if(this.halo.visible){
      this.halo.material.uniforms.height.value=renderer.domElement.height
      this.halo.material.uniforms.distanceLimit.value=this.enabled?166:93
    }
    if(!this.enabled){this.uniforms.shadowTexel.value=0;return}
    if(!this.dirty&&Math.abs(this.center.x-x)<17&&Math.abs(this.center.z-z)<17&&Math.abs(this.center.y-y)<21)return
    this.center.set(Math.round(x),Math.round(y),Math.round(z))
    this.camera.position.copy(this.center).addScaledVector(this.uniforms.sun.value,205)
    this.camera.lookAt(this.center)
    this.camera.updateMatrixWorld(true)
    this.matrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse)
    this.uniforms.shadowTexel.value=1/this.target.width
    const previous=scene.overrideMaterial
    const autoClear=renderer.autoClear
    renderer.autoClear=true
    scene.overrideMaterial=this.depth
    renderer.setRenderTarget(this.target)
    renderer.render(scene,this.camera)
    renderer.setRenderTarget(null)
    scene.overrideMaterial=previous
    renderer.autoClear=autoClear
    this.dirty=false
  }
}

export function sky(light:Daylight){
  const mat=new T.ShaderMaterial({
    uniforms:light.uniforms, depthWrite:false, depthTest:true,
    vertexShader:`
      varying vec3 viewRay;
      void main(){
        vec4 dir=inverse(projectionMatrix)*vec4(position.xy,1.,1.);
        viewRay=(vec4(dir.xyz,0.)*viewMatrix).xyz;
        gl_Position=vec4(position.xy,1.,1.);
      }`,
    fragmentShader:common+`
      varying vec3 viewRay;
      float soft(vec2 p){
        vec2 f=fract(p);
        return n2(floor(p)+.5+f*f*(3.-2.*f));
      }
      float cloud(vec2 p){
        mat2 turn=mat2(1.64,1.24,-1.24,1.64);
        float value=soft(p)*.47;
        p=turn*p+9.;value+=soft(p)*.253;
        p=turn*p-7.;value+=soft(p)*.131;
        p=turn*p+4.;value+=soft(p)*.082;
        p=turn*p-3.;value+=soft(p)*.043;
        p=turn*p+18.;value+=soft(p)*.021;
        return value;
      }
      void main(){
        vec3 r=normalize(viewRay);
        float h=sat(r.y);
        vec3 col=mix(vec3(.824,.907,.964),vec3(.228,.622,.968),smoothstep(-.09,.50,h));
        col=mix(col,vec3(.092,.41,.84),smoothstep(.33,1.,h)*.84);
        float glare=sat(dot(sun,r));
        if(sunset>0.){
          vec3 horizon=mix(vec3(.951,.692,.591),vec3(1.,.742,.372),pow(glare,3.));
          col=mix(horizon,vec3(.753,.463,.526),smoothstep(-.01,.27,h));
          col=mix(col,vec3(.385,.36,.609),smoothstep(.15,.58,h));
          col=mix(col,vec3(.126,.192,.437),smoothstep(.46,.99,h));
        }else if(night>0.){
          col=mix(vec3(.169,.24,.383),vec3(.045,.083,.217),smoothstep(.0,.421,h));
          col=mix(col,vec3(.013,.021,.083),smoothstep(.33,1.,h));
          // Two sparse layers on a polar disk avoid a longitude seam.
          vec2 disk=r.xz/(1.+h);
          for(int i=0;i<2;i++){
            vec2 q=disk*(i==0?201.:391.);
            vec2 uv=floor(q)+.5;
            float weight=n2(uv);
            if(weight>.961){
              vec2 scatter=vec2(n2(uv+107.),n2(uv-35.))*.373;
              float delta=length(fract(q)-.34-scatter);
              float brightness=.63+.15*sin(clock*.939+uv.x+uv.y*31.);
              col+=vec3(.89,.921,1.)*(1.-smoothstep(.005,.215,delta))*brightness*smoothstep(.15,.55,h);
            }
          }
        }
        if(h>.012){
          vec2 p=(r.xz/(h+.075))*2.48+vec2(25.+clock*.009,21.);
          float f=cloud(p);
          float lower=cloud(p+vec2(.13,-.17));
          float coverage=smoothstep(.515,.632,f)*smoothstep(.015,.18,h);
          vec3 clouds=mix(vec3(.78,.845,.93),vec3(1.0,.998,.969),sat(.55+2.2*(f-lower)+.4*h));
          if(sunset>0.){
            float lit=sat(.267+4.*(f-lower)+glare*.59);
            clouds=mix(vec3(.419,.296,.429),vec3(1.,.612,.365),lit);
            clouds+=vec3(.103,.119,.079)*smoothstep(.41,.72,coverage)*glare;
          }
          if(night>0.){
            clouds=mix(vec3(.081,.111,.211),vec3(.335,.396,.547),sat(.126+1.58*(f-lower)+glare*.35));
            coverage*=.497;
          }
          col=mix(col,clouds,coverage*.94);
        }
        if(night>0.){
          col+=vec3(.576,.722,1.)*(.099*pow(glare,14.)+.25*pow(glare,115.)+.32*pow(glare,371.));
          float disc=smoothstep(.99873,.99894,glare);
          vec3 moon=vec3(.907,.945,1.)*(1.-.13*soft(r.xz*136.));
          col=mix(col,moon,disc);
        }else if(sunset>0.){
          col+=vec3(1.,.573,.256)*(.501*pow(glare,7.)+.567*pow(glare,64.)+.36*pow(glare,223.));
          col=mix(col,vec3(1.,.969,.804),smoothstep(.99727,.99763,glare));
        }else{
          col+=vec3(1.,.82,.53)*(.15*pow(glare,7.)+.42*pow(glare,160.)+.6*smoothstep(.9987,.99925,glare));
        }
        gl_FragColor=vec4(col,1.);
      }`
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(2,2),mat)
  mesh.frustumCulled=false
  mesh.renderOrder=10000
  return mesh
}

export function cityMaterial(day:Daylight,atlas:T.Texture,labels:T.Texture){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{...day.uniforms,atlas:{value:atlas},labels:{value:labels}},
    vertexShader:`
      attribute vec4 paint;
      varying vec3 P,N,tint;
      varying vec2 texCoord;
      flat varying int materialIndex;
      uniform float clock;
      void main(){
        vec4 p=vec4(position,1.);
        vec3 n=normal;
        tint=paint.rgb;
        materialIndex=int(paint.a*255.+.5);
        #ifdef USE_INSTANCING
        p=instanceMatrix*p;
        n=mat3(instanceMatrix)*n;
        #endif
        #ifdef USE_INSTANCING_COLOR
        tint*=instanceColor;
        #endif
        P=(modelMatrix*p).xyz;
        N=normalize(mat3(modelMatrix)*n+vec3(.000001));
        texCoord=uv;
        if(materialIndex==57){
          float lift=max(0.,P.y-4.44);
          P.y+=.127*lift*sin(clock*2.31+floor(P.x*.25)*1.2);
          P.x+=.021*lift*sin(P.x*12.+P.z*13.+clock*4.);
        }
        if(materialIndex==50){
          P.y+=uv.x*.084*sin(clock*4.+uv.x*9.);
          P.z+=uv.x*.19*sin(clock*3.5+uv.x*7.);
        }
        gl_Position=${projectWorld};
      }`,
    fragmentShader:common+`
      uniform sampler2D atlas,labels;
      varying vec3 P,N,tint;
      varying vec2 texCoord;
      flat varying int materialIndex;
      void main(){
        float dist=distance(cameraPosition,P);
        vec3 normal=normalize(N);
        if(!gl_FrontFacing)normal=-normal;
        vec3 albedo=tint;
        int mat=materialIndex;
        vec2 ddx=dFdx(texCoord),ddy=dFdy(texCoord);
        if(mat>0&&mat<64){
          vec2 cell=vec2(float(mat%8),float(mat/8));
          vec2 uv=(cell+fract(texCoord)*.989+.0055)*.125;
          vec4 texel=textureGrad(atlas,uv,ddx*.125,ddy*.125);
          if(texel.a<.43)discard;
          albedo*=texel.rgb;
        }else if(mat>=64){
          vec4 texel=texture2D(labels,texCoord);
          if(texel.a<.48)discard;
          albedo*=texel.rgb;
        }
        float visibility=sunlight(P+normal*.06,1.);
        vec3 col=illuminate(albedo,normal,visibility,P);
        if((shadowTexel>0.||night+sunset>0.)&&mat>=7&&mat<=31 && albedo.b>albedo.r*1.09 && albedo.b>albedo.g*1.014){
          // Stylized glazing with a horizon reflection and dark mullions.
          vec3 reflected=reflect(normalize(P-cameraPosition),normal);
          float gradient=smoothstep(-.32,.52,reflected.y);
          vec3 reflection=mix(vec3(.115,.21,.244),vec3(.62,.787,.912),gradient);
          float f=pow(1.-abs(dot(reflected,normal)),3.);
          if(night+sunset>0.){
            vec3 skyColor=mix(vec3(.997,.684,.446),vec3(.423,.317,.543),gradient);
            if(night>0.)skyColor=mix(vec3(.148,.228,.38),vec3(.074,.13,.297),gradient);
            col=mix(col,skyColor,.21+.48*f);
            // A stable seed per bay uses the facade plane and storey, so
            // lights keep their positions as the camera orbits the wall.
            float phase=floor(.373*dot(P,normalize(N)));
            vec2 cell=floor(texCoord)*vec2(7.,13.)+phase*vec2(1.,3.);
            float lit=n2(cell+.5);
            vec3 windowColor=mix(vec3(1.,.667,.294),vec3(.713,.891,1.),smoothstep(.79,.933,lit));
            float activeWindow=smoothstep(.536,.554,lit)*(.48*sunset+.966*night);
            col=mix(col,windowColor*(.31+.86*albedo.b),activeWindow);
          }else{
            col=mix(col,reflection,.225+.26*f)+vec3(.06,.095,.13)*gradient;
          }
        }
        if(night+sunset>0.){
          float glow=night+.47*sunset;
          // Floodlighting at the two landmarks on the eastern skyline.
          if(P.y>265.&&length(P.xz-vec2(1035.65,419.98))<28.){
            col+=vec3(.95,.489,.074)*glow;
          }else if(P.y>21.&&P.y<46.&&length(P.xz-vec2(243.43,253.3))<7.1){
            col+=vec3(.79,.477,.221)*glow*albedo*smoothstep(21.,37.,P.y);
          }
          if(mat==45||mat==50||mat==44)col=mix(col,albedo,.255*glow);
        }
        if(mat==51){
          vec2 q=P.xz*.045;
          float wave=n2(q*7.+clock*.29)+n2(q*17.-clock*.53);
          col+=vec3(.10,.23,.29)*wave+vec3(smoothstep(1.51,1.76,wave)*.39);
        }
        if(mat==53)col=albedo*1.09;
        if(mat==57){
          float foam=n2(P.xz*17.+P.y*12.-clock*8.);
          if(foam<.14)discard;
          col=mix(vec3(.56,.834,.89),vec3(1.),foam);
        }
        if(mat>=64)col=mix(albedo,col,.62);
        gl_FragColor=vec4(haze(col,P,dist),1.);
      }`
  })
}
