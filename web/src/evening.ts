import * as T from 'three'

export type Lighting='day'|'sunset'|'night'

// One light field covers the campus. Each texel stores the strength and
// elevation of the closest pool of light, plus a cooler floodlight channel.
// This keeps the shader cost independent of the number of lamps in view.
export function lamps(fixtures:number[][]) {
  const w=1536,h=1344
  const field=new Uint8Array(w*h*4)
  const points:number[]=[],sizes:number[]=[]
  function glow(x:number,y:number,z:number,factor:number,cool:boolean){
    points.push(x,y,z)
    sizes.push(factor,Number(cool))
  }
  function pool(x:number,y:number,z:number,r:number,amount:number,cool=false){
    x=(x+1280)*.5-.5;z=(z+1376)*.5-.5;r*=.5
    const channel=cool?2:0
    for(let j=Math.max(0,Math.floor(z-r));j<Math.min(h,z+r+1);j++)for(let i=Math.max(0,Math.floor(x-r));i<Math.min(w,x+r+1);i++){
      const q=((x-i)**2+(z-j)**2)/(r*r)
      if(q>=1)continue
      const value=Math.round(255*amount*(1-q)**2/(1+1.9*q))
      const k=(j*w+i)*4+channel
      if(field[k]>=value)continue
      field[k]=value;field[k+1]=Math.round((y+48)*2)
    }
  }
  for(const [a,b,c,flood] of fixtures){
    const x=a*.1,y=b*.1,z=c*.1
    glow(x,y,z,flood?14.6:3.43,!!flood)
    if(!flood)pool(x,y,z,11.458,.914)
  }
  // Reflected light below floodlights at athletic venues.
  for(const [x,y,z,r,power] of [
    [414,1,240,126,.82],[242,-5,-556,98,.71],[234,-4,-334,78,.77],
    [180,-4,-359,75,.58],[402,0,-470,64,.72],[306,-3,-646,64,.61],
    [-78.9,4,39.3,20,.88],[-97.5,6,89,23,.37]]){
    pool(x,y,z,r,power,true)
  }
  for(let j=0;j<4;j++)pool(-671+j*51,13,-244+j*3.12,61,.67,true)
  for(const side of [-1,1]){
    pool(243+side*8,17,259,19,.94)
    glow(243+side*2.18,20.56,259.34,3.1,false)
    pool(-60+side*5,3,127,12,.87)
  }
  for(const [x,y,z] of [[243.43,43,257.82],[238.85,43,253.32],[248.21,43,253.34],[243.5,43,248.61]]){
    glow(x,y,z,10.1,false)
  }
  const texture=new T.DataTexture(field,w,h,T.RGBAFormat)
  texture.magFilter=texture.minFilter=T.LinearFilter
  texture.needsUpdate=true
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.setAttribute('glow',new T.Float32BufferAttribute(sizes,2))
  const halo=new T.Points(geometry,new T.ShaderMaterial({
    uniforms:{height:{value:720},strength:{value:0},distanceLimit:{value:178}},
    transparent:true,depthTest:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec2 glow;
      uniform float height,strength,distanceLimit;
      varying vec3 tint;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float d=length(p.xyz);
        float falloff=1.-smoothstep(distanceLimit*.57,distanceLimit,d);
        vec3 col=mix(vec3(1.,.661,.245),vec3(.681,.851,1.),glow.y);
        tint=col*strength*falloff;
        p.xyz*=1.-min(.24,clamp(glow.x*.118,.37,.71)/max(d,.01));
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(glow.x*height/max(1.,-p.z),2.,164.);
        if(falloff<=.001||p.z>-.41)gl_Position=vec4(2.,2.,2.,1.);
      }`,
    fragmentShader:`
      varying vec3 tint;
      void main(){
        float d=length(2.*gl_PointCoord-1.);
        float glow=exp(-4.75*d)*.48+exp(-19.*d)*.538;
        gl_FragColor=vec4(tint*glow*(1.-smoothstep(.69,1.,d)),1.);
      }`
  }))
  halo.frustumCulled=false;halo.visible=false;halo.renderOrder=5
  return {texture,halo}
}
