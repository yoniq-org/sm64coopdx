import * as T from 'three'
import Core from './coop.mjs'
import {binary,photo,Terrain} from './ground'
import {Guide,Land} from './geo'
import {Player,Warp} from './game'
import {Hero} from './actor'
import {Daylight,sky} from './light'
import {City} from './city'
import {Grove} from './trees'
import {Rig} from './camera'
import {readSave,save,Sound} from './audio'
import type {Lighting} from './evening'
import {HUD,Quality} from './hud'
import {el} from './interface'
import {mapImage} from './map'
import {start} from './places'
import {Prizes} from './prizes'

const canvas=el<HTMLCanvasElement>('game')
const test=new URLSearchParams(location.search).has('test')
const loading=(n:number,text?:string)=>{
  document.querySelector<HTMLElement>('#bar div')!.style.width=n+'%'
  if(text)el('load-status').textContent=text
}

// Dispose while the old context is still lost. Otherwise streamed tiles
// retain deletion callbacks for old GL objects when they leave the new
// view. Three can upload all of these from the retained CPU-side data.
function releaseView(scene:T.Scene,present:T.Mesh){
  const geometry=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),textures=new Set<T.Texture>()
  const release=(o:T.Object3D)=>{
    if(o instanceof T.InstancedMesh)o.dispose()
    if(!(o instanceof T.Mesh||o instanceof T.Points))return
    geometry.add(o.geometry)
    if(Array.isArray(o.material))o.material.forEach(m=>materials.add(m))
    else materials.add(o.material)
  }
  scene.traverse(release)
  release(present)
  for(const g of geometry)g.dispose()
  for(const m of materials){
    if(m instanceof T.ShaderMaterial)for(const {value} of Object.values(m.uniforms)){
      if(value instanceof T.Texture&&!value.isRenderTargetTexture)textures.add(value)
    }
    m.dispose()
  }
  for(const t of textures)t.dispose()
}

async function init(){
  let graphics:Quality=readSave('quality') as Quality||'auto'
  const mobile=matchMedia('(pointer: coarse)').matches
  let detail=graphics==='low'?0:graphics==='medium'||mobile&&graphics==='auto'?1:2
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:test})
  renderer.autoClear=false
  renderer.info.autoReset=false
  // The driver can reclaim a context while the tab is backgrounded.
  // Three restores its GL objects first. Keep gameplay and sound stopped
  // until the shadow and color buffers can be rendered again.
  let lost=false
  let recover:(()=>void)|undefined
  el('recover').onclick=()=>location.reload()
  const availability=(unavailable:boolean)=>{
    lost=unavailable
    el('graphics-status').hidden=!lost
    recover?.()
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();availability(true)})
  canvas.addEventListener('webglcontextrestored',()=>availability(false))
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(58,1,.08,2600)
  const rig=new Rig(camera)
  // WebGL chooses multisampling at context creation. Drawing the low setting
  // to a single-sample surface lets auto quality switch off that cost live.
  const colorBuffer=new T.WebGLRenderTarget(1,1,{samples:0})
  const present=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{frame:{value:colorBuffer.texture}},
    vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 st;uniform sampler2D frame;void main(){gl_FragColor=texture2D(frame,st);}',
    depthTest:false,depthWrite:false
  }))
  present.frustumCulled=false
  let radius=[436,946,1480][detail]
  let needsFrame=true
  function resize(){
    camera.aspect=innerWidth/innerHeight
    camera.updateProjectionMatrix()
    const max=[814,1380,2200][detail]
    renderer.setPixelRatio(Math.min(devicePixelRatio,[.756,1.25,1.62][detail],max/Math.max(innerWidth,innerHeight)))
    needsFrame=true
    renderer.setSize(innerWidth,innerHeight,false)
    if(detail===0)colorBuffer.setSize(canvas.width,canvas.height)
    else colorBuffer.setSize(1,1)
  }
  window.addEventListener('resize',resize)
  resize()
  const data=async(n:string)=>{
    const r=await fetch('assets/'+n+'.json')
    if(!r.ok)throw Error('Missing '+n)
    return r.json()
  }
  let done=0
  const part=async<T>(p:Promise<T>)=>{const v=await p;loading(++done*4+8);return v}
  const [core,ground,shade,world,geometry,character,walls,signs,guide,models,items,trees,glyphs,sheets]=await Promise.all([
    part(Core()),part(binary('land.bin')),part(binary('shade.bin')),part(photo('overview.png')),part(binary('city.bin')),
    part(binary('actor.bin')),part(binary('walls.bin')),part(data('signs')),part(data('guide') as Promise<Guide>),
    part(binary('props.bin')),part(binary('items.bin')),part(binary('trees.bin')),part(binary('hud.bin')),
    part(Promise.all([mapImage('atlas'),mapImage('central')])),
    part(document.fonts.load('800 18px "Barlow Condensed"')),part(document.fonts.load('700 12px "Inter Variable"'))
  ])
  loading(76,'Preparing the level…')
  const land=new Land(new Int16Array(ground))
  const player=new Player(core,land,new Int32Array(walls),guide.slides)
  const sound=new Sound(core)
  const day=new Daylight(mobile?1536:2048,guide.lamps??[])
  const lighting=document.querySelectorAll<HTMLButtonElement>('[data-light]')
  function setLighting(value:string|null){
    const mode:Lighting=value==='night'||value==='sunset'?value:'day'
    day.setLighting(mode)
    for(const b of lighting)b.setAttribute('aria-pressed',String(b.dataset.light===mode))
    needsFrame=true
  }
  setLighting(readSave('lighting'))
  for(const b of lighting)b.onclick=()=>{
    setLighting(b.dataset.light!)
    save('lighting',day.lighting)
  }
  const terrain=new Terrain(land,day,world,shade)
  const city=new City(day,guide,signs,geometry,models,new Float32Array(items))
  const grove=new Grove(new Int16Array(trees),land,day,city.casters)
  const hero=new Hero(character,day,player)
  const prizes=new Prizes(land)
  scene.add(sky(day),day.halo,grove.group,terrain.group,city.casters,hero.shadow,hero.mesh,prizes.group)

  function updateQuality(){
    resize()
    radius=[436,946,1480][detail]
    day.uniforms.mist.value=[.00485,.00161,.00078][detail]
    day.enabled=detail>0;day.dirty=true
    terrain.setFilter(detail>0?4:1)
    city.setFilter(detail>0?4:1)
    grove.quality=[.393,.74,1][detail]
    grove.update(player.x,player.z,true)
    terrain.update(player.x,player.z,radius,true)
    city.update(player.x,player.z,radius,true)
  }
  async function spawn(w:Warp,intro=false){
    player.spawn(w)
    rig.reset(w.heading,intro)
    if(w.pitch!==undefined)rig.pitch=w.pitch
    day.dirty=true
    grove.update(player.x,player.z,true)
    await Promise.all([terrain.update(player.x,player.z,radius,true),city.update(player.x,player.z,radius,true)])
  }
  loading(85,'Finding Tech Tower…')
  await spawn(start,true)
  updateQuality()
  const hud=new HUD(canvas,player,rig,sound,prizes,glyphs,guide,sheets,spawn,(q)=>{
    graphics=q;detail=q==='low'?0:q==='medium'||mobile&&q==='auto'?1:2
    updateQuality()
  })
  let surface=terrain.type(player.x,player.z),sx=player.x,sz=player.z
  function tick(){
    if((player.x-sx)**2+(player.z-sz)**2>.64){
      sx=player.x;sz=player.z
      surface=terrain.type(sx,sz)
    }
    const ok=player.tick(hud.input.read(player),rig.heading,surface)
    if(!ok)hud.message('Returned to your last stop')
    prizes.step(player)
  }
  let last=performance.now(),lag=0,seconds=0,locked=false,frames=0
  let slow=0
  const resetClock=()=>{
    hud.input.clear()
    last=performance.now()
    lag=0
  }
  document.addEventListener('visibilitychange',resetClock)
  recover=()=>{
    hud.interrupt(lost)
    resetClock()
    if(lost){
      releaseView(scene,present)
      colorBuffer.dispose()
      day.release()
    }else{
      day.dirty=true
      resize()
    }
  }
  if(lost)recover()
  function draw(t:number,dt:number,free=false){
    if(lost)return
    needsFrame=false
    const p=hero.update(player,t)
    if(!free){
      rig.update(player,p,dt)
      grove.update(p.x,p.z)
      terrain.update(p.x,p.z,radius)
      city.update(p.x,p.z,radius)
    }
    city.cull(camera)
    grove.cull(city.view);terrain.cull(city.view)
    day.uniforms.avatar.value.set(p.x,p.y+.815,p.z)
    prizes.draw(player,seconds,Math.min(dt,.12),camera.position)
    renderer.info.reset()
    day.update(renderer,city.casters,free?camera.position.x:p.x,free?camera.position.y:p.y,free?camera.position.z:p.z,seconds)
    if(detail===0)renderer.setRenderTarget(colorBuffer)
    renderer.clear()
    renderer.render(scene,camera)
    if(detail===0){
      renderer.setRenderTarget(null)
      renderer.render(present,camera)
    }
    hud.update(seconds)
    frames++
  }
  function frame(now:number){
    if(lost||document.hidden){
      last=now;requestAnimationFrame(frame);return
    }
    hud.input.padInput()
    if(locked||hud.screen!=='game'){
      if(needsFrame)draw(1,.016)
      last=now;requestAnimationFrame(frame);return
    }
    const dt=Math.max(0,Math.min(.24,(now-last)*.001))
    if(graphics==='auto'&&detail>0&&frames>12){
      slow=dt>.05?slow+1:Math.max(0,slow-2)
      if(slow>35||dt>.12&&slow>11){detail--;updateQuality();slow=0}
    }
    last=now;lag+=dt;seconds+=dt
    while(lag>=1/30){tick();lag-=1/30}
    draw(lag*30,dt)
    requestAnimationFrame(frame)
  }
  loading(100)
  draw(1,1)
  el('loading').hidden=true
  canvas.focus()
  // Explicit opt-in allows browser tests to inspect play without shipping
  // any remote control or file-writing endpoints.
  if(test){
    Object.assign(window,{debug:{
      player,rig,camera,grove,renderer,city,day,terrain,hero,scene,guide,prizes,hud,sound,spawn,draw,tick,
      pause:(v=true)=>{locked=v},frames:()=>frames,
      async view(x:number,y:number,z:number,a:number,b:number,c:number,h=58){
        locked=true
        camera.position.set(x,y,z);camera.lookAt(a,b,c);camera.fov=h;camera.updateProjectionMatrix()
        camera.updateMatrixWorld(true)
        grove.update(x,z,true);day.dirty=true
        await Promise.all([city.update(x,z,radius,true),terrain.update(x,z,radius,true)])
        draw(1,.033,true)
      }
    }})
  }
  canvas.dataset.ready='true'
  requestAnimationFrame(frame)
}
init().catch(e=>{
  console.error(e)
  el('loading').hidden=false
  el('load-status').textContent='Could not start. '+e.message
})
