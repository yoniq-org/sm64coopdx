import * as T from 'three'
import {bytes,engine,Terrain,Collision,angle,units} from './physics.js'
import {makePlayer,AudioBus} from './player.js'
import {daylight,Ground,trees,objects} from './environment.js'
import {buildings} from './architecture.js'
import {landmarks} from './landmarks.js'
import {byId,input,navigation,destinations} from './navigation.js'

function status(label,percent){
  byId('stage').textContent=label
  byId('track').firstChild.style.width=percent+'%'
}
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))

function coins(scene,physics,audio){
  const mesh=new T.Group()
  const core=new T.Mesh(new T.CylinderGeometry(.375,.375,.12,16),new T.MeshLambertMaterial({color:0xffbc08,emissive:0x743b00}))
  core.rotation.x=Math.PI/2
  const ring=new T.Mesh(new T.TorusGeometry(.34,.052,5,16),new T.MeshLambertMaterial({color:0xffeb45,emissive:0x7e5302}))
  const star=new T.Mesh(new T.OctahedronGeometry(.2),ring.material)
  star.scale.set(.65,1.31,.72)
  mesh.add(core,ring,star)
  const collection=[],group=new T.Group()
  scene.add(group)
  for(const dest of destinations) {
    const {x,z,yaw}=dest
    physics.load(x,z)
    for(let i=0;i<5;i++){
      // Short, gently curving rows. Check each against the playable floor,
      // including steps, so coins don't end up hidden under the pavement.
      let X,Z,Y
      const d=3.4+i*2.14
      for(const side of [1,-1,0,1.65,-1.65,2.3,-2.3]){
        const off=side*(1.32+.63*Math.sin(i*1.15))
        X=x-Math.sin(yaw)*d+Math.cos(yaw)*off
        Z=z-Math.cos(yaw)*d-Math.sin(yaw)*off
        const ground=physics.terrain.h(X,Z)
        const px=(X-physics.ox)*units,pz=(Z-physics.oz)*units
        Y=physics.g._floor_at(px,(ground+1.85)*units,pz)/units
        const above=physics.g._floor_at(px,260*units,pz)/units
        if(above<=Y+.2&&Math.abs(Y-ground)<1.9)break
      }
      const coin=mesh.clone()
      coin.position.set(X,Y+.77,Z)
      coin.userData.height=Y+.77
      group.add(coin)
      collection.push(coin)
    }
  }
  const glints=Array.from({length:18},()=>{
    const sparkle=new T.Mesh(new T.OctahedronGeometry(.11),new T.MeshBasicMaterial({color:0xffff94}))
    sparkle.visible=false
    scene.add(sparkle)
    return sparkle
  })
  let next=0
  let count=0
  function collect(t,pos){
    for(let i=0;i<6;i++){
      const m=glints[next++%glints.length]
      m.position.copy(pos)
      m.userData={t,base:pos.clone(),angle:i*Math.PI/3}
      m.visible=true
    }
    byId('count').textContent=++count
    byId('score').animate([{transform:'scale(1.28)'},{transform:'scale(1)'}],{duration:250})
    if(audio.muted||!audio.ctx)return
    const a=audio.ctx
    for(let k=0;k<2;k++){
      const o=a.createOscillator(),t=a.currentTime+k*.063,g=a.createGain()
      o.type='sine';o.frequency.value=k?1318.5:987.77
      o.connect(g).connect(a.destination)
      g.gain.setValueAtTime(.13,t)
      g.gain.exponentialRampToValueAtTime(.001,t+(k?.34:.09))
      o.start(t);o.stop(t+.38)
    }
  }
  return function(t,f){
    for(const m of glints)if(m.visible){
      const u=(t-m.userData.t)*2.4,a=m.userData.angle
      m.visible=u<1
      m.position.copy(m.userData.base).add(new T.Vector3(Math.sin(a)*u,3.1*u-2.35*u*u,Math.cos(a)*u))
      m.scale.set(1-u,(1-u)*2,1-u)
    }
    for(let n=0;n<collection.length;n++){
      const m=collection[n]
      if(m.userData.got)continue
      const dx=m.position.x-f[9],dz=m.position.z-f[11]
      m.visible=dx*dx+dz*dz<80*80
      if(!m.visible)continue
      m.rotation.y=t*3.14+n*.38
      m.position.y=m.userData.height+.09*Math.sin(t*3+n)
      if(dx*dx+dz*dz<1.98&&Math.abs(f[10]+.76-m.position.y)<1.35){
        m.visible=false;m.userData.got=true;collect(t,m.position)
      }
    }
  }
}

async function init(){
  const game=byId('game')
  const renderer=new T.WebGLRenderer({canvas:game,antialias:true,alpha:false,powerPreference:'high-performance'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.055,1300)
  const sky=daylight(scene)
  let quality=1,resizePending=false
  function resize(){
    camera.aspect=innerWidth/innerHeight
    camera.fov=camera.aspect<1?72:61
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2400000/(innerWidth*innerHeight)))*quality)
    renderer.setSize(innerWidth,innerHeight,false)
  }
  resize()
  addEventListener('resize',()=>{resizePending=true})
  const atlas=new Image()
  atlas.src='atlas.webp'
  status('Loading campus',18)
  const [data,height,core,player,surfaces]=await Promise.all([
    fetch('campus.json').then(r=>r.json()),bytes('height.bin'),engine(),makePlayer(scene),bytes('surface.bin'),atlas.decode()])
  const terrain=new Terrain(data,height,surfaces)
  const ground=new Ground(scene,terrain)
  const physics=new Collision(core,terrain)
  const groups=[]
  const audio=new AudioBus(core)
  const params=new URLSearchParams(location.search)
  const view={yaw:0,pitch:.185,zoom:6.5,aerial:false}
  let spawn=destinations[Number(params.get('start'))]||destinations[0]
  const ready=ground.update(spawn.x,spawn.z)
  status('Building landmarks',43)
  await nextFrame()
  buildings(data,physics,terrain,scene,groups)
  landmarks(scene,data,physics,terrain,groups)
  status('Planting trees',68)
  await nextFrame()
  const target=new T.Vector3()
  trees(data,physics,terrain,scene,groups,target)
  objects(data,physics,terrain,scene,groups,target)
  const updateCoins=coins(scene,physics,audio)
  status('Joining paths',91)
  await ready
  let focus=new T.Vector3(),dir=new T.Vector3()
  let prev,f,groundX=-1e5,groundZ=-1e5,camDist=view.zoom
  const controls=input(game,view,audio)
  const nav=controls.nav=navigation(data,atlas,arrive,audio,controls.clear)
  const pin=byId('playerPin'),screen=new T.Vector3()
  function setAerial(value){
    view.aerial=value
    groundX=-1e5
    view.pitch=value?.61:.185
    view.zoom=value?96:6.3
    scene.fog.density=value?.00255:.00305
    byId('vista').textContent=value?'Ground view':'Aerial view'
    byId('back').hidden=!value
    pin.toggleAttribute('hidden',!value)
    camDist=view.zoom
  }
  controls.aerial=()=>setAerial(!view.aerial)
  byId('vista').onclick=()=>{controls.aerial();nav.change(null)}
  byId('back').onclick=controls.aerial
  controls.launch=()=>{
    if(view.aerial)setAerial(false)
    core._launch(Math.round(view.yaw/angle))
  }
  controls.reset=()=>arrive()
  controls.center=()=>{setAerial(false);view.yaw=f[4]*angle-Math.PI}
  function updateGround(x,z){
    if(Math.hypot(groundX-x,groundZ-z)<9)return
    groundX=x;groundZ=z
    ground.update(x,z)
    for(const group of groups){
      const dist=Math.hypot(group.x-x,group.z-z)
      const show=dist<group.dist && (view.aerial || group.dist!==710 || dist<550)
      group.object.visible=show
      if(show&&group.make){group.make();group.make=null}
      if(show&&group.near)group.object.geometry=dist<74?group.near:group.far
    }
  }
  function arrive(point){
    if(point)spawn=point
    if(view.aerial)setAerial(false)
    view.yaw=spawn.yaw
    view.pitch=spawn.pitch??.163
    view.zoom=6.3
    camDist=view.zoom
    f=physics.start(spawn.x,spawn.z,view.yaw+Math.PI,spawn.roof)
    if(!f && spawn!==destinations[0])return arrive(destinations[0])
    if(!f)throw Error('Missing floor at starting point')
    prev=f
    focus.set(f[0],f[1]+1.03,f[2])
    updateGround(f[0],f[2])
    nav.refresh(f,view.yaw)
  }
  arrive(spawn)
  let t=0,last=performance.now(),acc=0,frames=0,measured=0,lastHud=0
  const dt=1/30
  const sim={
    go:i=>arrive(destinations[i]),
    get state(){return [...f]},view,physics,terrain,scene,camera,groups,nav,renderer,
    teleport:(x,z,yaw=0,roof=false)=>arrive({x,z,yaw,roof})
  }
  if(params.has('debug'))window.campus=sim
  function render(now){
    const elapsed=Math.min(.16,(now-last)/1000)
    last=now
    const cmd=controls.sample(elapsed)
    if(cmd){
      acc+=elapsed
      t+=elapsed
      while(acc>=dt){
        const x=f[9],z=f[11]
        prev=f
        f=physics.tick(...cmd,view.yaw,terrain.stone(x,f[15],z))
        controls.consume()
        cmd[2]=controls.sample(0)?.[2]||0
        if(!f||!Number.isFinite(f[9])||Math.abs(f[9]-x)>6||Math.abs(f[11]-z)>6||f[10]<-60)arrive()
        updateCoins(t,f)
        acc-=dt
      }
      if (f[90]&&!view.aerial){
        const diff=f[4]*angle-Math.PI-view.yaw
        view.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-elapsed*5.5))
        view.pitch+=(.31-view.pitch)*(1-Math.exp(-elapsed*3))
      }
      updateGround(f[0],f[2])
      const a=acc/dt
      player.update(prev,f,a)
      const p=player.group.position
      target.set(p.x,p.y+.89,p.z)
      focus.x=p.x
      focus.z=p.z
      // Raise the look target when aiming up. This keeps the camera out
      // of the ground while looking at taller buildings from the walkways.
      const height=p.y+(view.aerial?11:1.06+Math.max(-view.pitch*view.zoom*.88,view.pitch*1.35))
      focus.y+= (height-focus.y)*(1-Math.exp(-elapsed*17))
      dir.set(Math.sin(view.yaw)*Math.cos(view.pitch),Math.sin(view.pitch),Math.cos(view.yaw)*Math.cos(view.pitch))
      const dist=view.aerial?view.zoom:physics.camera(focus,dir,f[90]?Math.max(10,view.zoom):view.zoom)
      camDist=Math.min(dist,camDist+(dist-camDist)*(1-Math.exp(-elapsed*9)))
      camera.position.copy(focus).addScaledVector(dir,camDist)
      camera.position.y=Math.max(camera.position.y,terrain.h(camera.position.x,camera.position.z)+.31)
      if(view.aerial){
        const {x,z}=camera.position
        camera.position.y=Math.max(camera.position.y,terrain.h(x,z)+27,nav.rooftop(x,z)+6)
      }
      camera.lookAt(focus)
      if(view.aerial){
        camera.updateMatrixWorld()
        screen.copy(target).project(camera)
        pin.style.left=((screen.x+1)*50)+'%'
        pin.style.top=((1-screen.y)*50)+'%'
      }
      sky.position.copy(camera.position)
      if(now-lastHud>58){nav.refresh(f,view.yaw);lastHud=now}
      frames++
      if(frames>8)measured+=elapsed
      if(frames===55){
        let rate=47/measured
        if(rate<27&&quality>.78){quality=Math.max(.78,quality*.85);resizePending=true}
        frames=8;measured=0
      }
    }
    // Canvas resizing clears the back buffer. Always draw the replacement
    // in this same frame, including when rotating a paused phone.
    if(cmd||resizePending){
      if(resizePending){resize();resizePending=false}
      renderer.render(scene,camera)
    }
    requestAnimationFrame(render)
  }
  render(performance.now())
  status('Ready',100)
  byId('hud').hidden=false
  byId('boot').hidden=true
  game.focus()
}
init().catch(err=>{console.error(err);status(err.message,100)})
