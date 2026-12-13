import * as T from 'three'

export const byId=id=>document.getElementById(id)
// Outdoor arrival points, with the camera looking towards each landmark.
export const destinations=[
  ['Tech Green',40.2,27,-.042],
  ['Tech Tower',240,281,0,-.17],
  ['Bobby Dodd Stadium',411.6,286,0],
  ['Clough Commons',21,-7,-1.54,-.058],
  ['Kessler Campanile',-55,52,1.28],
  ['Student Center',-49,93,1.33],
  ['Crosland Tower',176,86,-.55],
  ['Klaus',57,-238,-1.71,.038],
  ['College of Computing',-34,-251,-.735,.035],
  ['Kendeda Building',-168,-433,1.4,-.095],
  ['Campus Recreation Center',-515,-103,1.56,-.10],
  ['Stamps Field',-593,-214,0],
  ['West Village',-635,-498,1.64],
  ['McCamish Pavilion',490,-732,2.39,-.039],
  ['Russ Chandler Stadium',257,-345,2.7],
  ['Tech Square',717,-245,-1.54],
  ['CODA',815,-81,-1.6],
  ['Exhibition Hall',-389,62,.19,.036],
  ['North Avenue',503,410,.54],
  ['Ferst Center',-134,-19.8,1.56,-.22]
].map(([name,x,z,yaw,pitch])=>({name,x,z,yaw,pitch}))

function marker(ctx,x,y,yaw,scale){
  ctx.save()
  ctx.translate(x,y);ctx.rotate(-yaw);ctx.scale(scale,scale)
  ctx.beginPath()
  ctx.moveTo(0,-15);ctx.lineTo(-11,12);ctx.lineTo(0,7);ctx.lineTo(11,12);ctx.closePath()
  ctx.lineJoin='round'
  ctx.strokeStyle='#0d253d';ctx.lineWidth=6;ctx.stroke()
  ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke()
  ctx.fillStyle='#ed3232';ctx.fill();ctx.restore()
}

// Odd-even containment excludes a courtyard cut out of a building footprint.
function onRoof(building,x,z){
  let inside=false
  for(const ring of building.rings){
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [u,v]=ring[i],[a,b]=ring[j]
      if((v>z)!==(b>z)&&x<(a-u)*(z-v)/(b-v)+u)inside=!inside
    }
  }
  return inside
}

export function navigation(data,atlas,go,sound,release){
  const radar=byId('radar').getContext('2d'),map=byId('atlas'),m=map.getContext('2d')
  const panel=byId('map'),menu=byId('menu'),hud=byId('hud'),search=byId('search')
  const buildings=data.buildings.filter(b=>b.name)
  const globalList=[...destinations,...buildings.filter(b=>!destinations.some(d=>d.name===b.name))]
  let x=0,z=0,yaw=0,last='',paused=false,scale,cx,cz
  const points=[]
  function refresh(f,heading) {
    x=f[9];z=f[11];yaw=heading
    const a=-data.x+x,b=-data.z+z
    radar.fillStyle='#8cbf80';radar.fillRect(0,0,320,320)
    radar.drawImage(atlas,a-102,b-102,204,204,0,0,320,320)
    radar.fillStyle='#17375355'
    radar.beginPath()
    radar.moveTo(160,160)
    radar.arc(160,160,76,-Math.PI/2-yaw-.56,-Math.PI/2-yaw+.56)
    radar.fill()
    marker(radar,160,160,yaw,2.28)
    let best=Infinity,nearest
    for(const d of destinations){
      const d2=(d.x-x)**2+(d.z-z)**2
      if(d2<best){best=d2;nearest=d}
    }
    if(best>65*65)for(const d of buildings){
      const d2=(d.x-x)**2+(d.z-z)**2
      if(d.name&&d.name.length<32&&d2<best){best=d2;nearest=d}
    }
    if(x>-41&&x<37&&z>-53&&z<60&&best>13**2)nearest=destinations[0]
    let name=best<185**2?nearest.name:(x>625?'Midtown':z<-735?'Home Park':x<-807?'West Midtown':z>394?'North Avenue':'Georgia Tech')
    if(best>10**2){
      const roof=buildings.find(b=>f[15]>=b.top-.25&&Math.abs(b.x-x)<185&&Math.abs(b.z-z)<185&&onRoof(b,x,z))
      if(roof)name=roof.name
    }
    if(last!==name){byId('place').textContent=name;last=name}
  }
  let centerX,centerZ,zoom,pan
  function redraw(){
    if(panel.hidden)return
    const w=map.clientWidth,h=map.clientHeight,dpr=Math.min(2,window.devicePixelRatio)
    map.width=w*dpr;map.height=h*dpr
    m.scale(dpr,dpr)
    scale=Math.min(w/1900,h/1570)*zoom
    centerX=T.MathUtils.clamp(centerX,data.x,data.x+data.width)
    centerZ=T.MathUtils.clamp(centerZ,data.z,data.z+data.depth)
    cx=w/2-centerX*scale;cz=h/2-centerZ*scale
    m.drawImage(atlas,cx+data.x*scale,cz+data.z*scale,data.width*scale,data.depth*scale)
    points.length=0
    const radius=w<530?8:10,px=cx+x*scale,py=cz+z*scale
    const boxes=[[px,py,25,26],[w-37,38,49,50],[30,57,48,98]]
    // Keep adjacent destinations individually clickable at small scales.
    for(const [i,p] of destinations.entries()){
      const u0=cx+p.x*scale,v0=cz+p.z*scale
      if(u0<-18||u0>w+18||v0<-18||v0>h+18)continue
      let u=u0,v=v0
      for(let k=0;k<64;k++){
        if(Math.hypot(px-u,py-v)>radius+12 &&
           points.every(q=>Math.hypot(q.u-u,q.v-v)>2*radius+2))break
        const a=k*2.4,r=6*Math.sqrt(k+1)
        u=u0+r*Math.cos(a);v=v0+r*Math.sin(a)
      }
      m.strokeStyle='#122f4c'
      m.lineWidth=2
      if(u!==u0){
        m.beginPath();m.moveTo(u0,v0);m.lineTo(u,v);m.stroke()
      }
      boxes.push([u,v,2*radius,2*radius])
      points.push({u,v,p,i})
    }
    m.textAlign='center';m.textBaseline='middle';m.lineJoin='round'
    for(const {u,v,p,i} of points){
      m.lineWidth=2
      m.beginPath();m.arc(u,v,radius,0,Math.PI*2)
      m.fillStyle='#ffcd38';m.fill()
      m.strokeStyle='#122f4c';m.stroke()
      m.font=(radius+2)+'px Lilita'
      m.fillStyle='#122f4c';m.fillText(i+1,u,v+.6)
      if(w<500&&zoom<1.5)continue
      const text=p.name.replace('Campus Recreation Center','CRC')
      m.font='14px Lilita'
      const tw=m.measureText(text).width,r=tw/2+radius+5
      for(const [tx,ty] of [[u,v-22],[u,v+22],[u+r,v],[u-r,v]]){
        if(tx<tw/2+5||tx>w-tw/2-5||ty<12||ty>h-32)continue
        if(boxes.some(([x,y,b,d])=>Math.abs(x-tx)<(b+tw)/2+4&&Math.abs(y-ty)<(d+16)/2+3))continue
        boxes.push([tx,ty,tw,16])
        m.lineWidth=3.5;m.strokeText(text,tx,ty)
        m.fillStyle='white';m.fillText(text,tx,ty);break
      }
    }
    marker(m,px,py,yaw,.83)
  }
  function magnify(factor,u=map.clientWidth/2,v=map.clientHeight/2){
    const next=T.MathUtils.clamp(zoom*factor,.6,7)
    centerX+=(u-map.clientWidth/2)*(1-zoom/next)/scale
    centerZ+=(v-map.clientHeight/2)*(1-zoom/next)/scale
    zoom=next
    redraw()
  }
  byId('closer').onclick=()=>magnify(1.5)
  byId('farther').onclick=()=>magnify(1/1.5)
  map.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY)}
  map.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    map.setPointerCapture(e.pointerId)
    pan={id:e.pointerId,x:e.clientX,y:e.clientY,cx:centerX,cz:centerZ,moved:false}
  }
  map.onpointermove=e=>{
    if(pan?.id!==e.pointerId)return
    const dx=e.clientX-pan.x,dy=e.clientY-pan.y
    if(!pan.moved&&Math.hypot(dx,dy)<5)return
    pan.moved=true
    centerX=pan.cx-dx/scale;centerZ=pan.cz-dy/scale
    redraw()
  }
  map.onpointercancel=()=>{pan=null}
  function change(to){
    release()
    paused=!!to
    hud.hidden=paused
    panel.hidden=to!=='map'
    menu.hidden=to!=='menu'
    if(!panel.hidden){
      zoom=1;pan=null
      centerX=Math.abs(x-50)>820?x:50
      centerZ=Math.abs(z+130)>660?z:-130
      redraw();search.value='';list()
    }
    if(!menu.hidden)byId('full').textContent=document.fullscreenElement?'Exit full':'Fullscreen'
    if(!paused)byId('game').focus()
  }
  function travel(point){
    change(null)
    go(point)
  }
  function list(){
    const q=search.value.toLowerCase().trim()
    const shown=q?globalList.filter(b=>b.name.toLowerCase().includes(q)):destinations
    const container=byId('destinations')
    container.replaceChildren()
    for(const b of shown){
      const btn=document.createElement('button')
      btn.textContent=(destinations.includes(b)?(destinations.indexOf(b)+1)+'.  ':'')+b.name
      btn.onclick=()=>travel(b.rings?{x:b.x,z:b.z,roof:true,yaw:0,name:b.name}:b)
      container.append(btn)
    }
    if(!shown.length)container.textContent='No matching buildings'
  }
  map.onpointerup=e=>{
    if(pan?.id!==e.pointerId)return
    const {moved}=pan
    pan=null
    if(moved)return
    let snap,nearest=14
    for(const point of points){
      const d=Math.hypot(point.u-e.offsetX,point.v-e.offsetY)
      if(d<nearest){snap=point.p;nearest=d}
    }
    if(snap)return travel(snap)
    const X=(e.offsetX-cx)/scale,Z=(e.offsetY-cz)/scale
    if(X>data.x+2&&X<data.x+data.width-2&&Z>data.z+2&&Z<data.z+data.depth-2)
      travel({x:X,z:Z,yaw:0,roof:true})
  }
  search.oninput=list
  byId('minimap').onclick=byId('bigMap').onclick=()=>change('map')
  byId('pauseButton').onclick=byId('controls').onclick=()=>change('menu')
  byId('sound').onclick=()=>{
    sound.muted=!sound.muted
    byId('sound').textContent=sound.muted?'Sound off':'Sound on'
    if(!sound.muted)sound.play(84)
  }
  byId('full').onclick=async()=>{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()
    byId('full').textContent=document.fullscreenElement?'Exit full':'Fullscreen'
  }
  if(!document.fullscreenEnabled)byId('full').hidden=true
  byId('reset').onclick=()=>travel()
  document.querySelectorAll('.close').forEach(btn=>btn.onclick=()=>change(null))
  addEventListener('resize',redraw)
  function rooftop(x,z){
    let high=-Infinity
    for(const b of data.buildings){
      if(b.top>high&&Math.abs(b.x-x)<200&&Math.abs(b.z-z)<200&&onRoof(b,x,z))high=b.top
    }
    return high
  }
  return {refresh,change,rooftop,get paused(){return paused}}
}

export function input(game,camera,audio){
  const keys=new Set()
  const move={x:0,y:0}
  let drag=null,bits=0,taps=0,padMenu=false
  const api={nav:null}
  byId('fly').onpointerdown=()=>api.launch()
  const buttons={Space:32768,KeyX:16384,KeyZ:8192,ShiftLeft:8192,ShiftRight:8192,KeyJ:16384,KeyK:32768}
  const clear=()=>{keys.clear();bits=taps=move.x=move.y=0;drag=null}
  addEventListener('blur',clear)
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    if(e.target===byId('search')&&e.code!=='Escape')return
    if(e.code==='Tab')return
    if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
    if(e.repeat)return
    audio.enable()
    if(e.code==='Escape'||e.code==='KeyH'||e.code==='KeyM'||e.code==='KeyP'){
      api.nav.change(api.nav.paused?null:e.code==='KeyM'?'map':'menu')
      return
    }
    if(api.nav.paused)return
    if(e.code==='KeyR')api.reset()
    if(e.code==='KeyF')api.launch()
    if(e.code==='KeyC')api.center()
    if(e.code==='KeyV')api.aerial()
    keys.add(e.code)
    taps|=buttons[e.code]||0
  })
  addEventListener('keyup',e=>keys.delete(e.code))
  addEventListener('pointerdown',()=>audio.enable())
  game.onpointerdown=e=>{
    if(drag!==null)return
    drag=e.pointerId
    game.setPointerCapture(drag)
  }
  game.onpointermove=e=>{
    if(e.pointerId!==drag)return
    camera.yaw-=e.movementX*.005
    tilt(e.movementY*.004)
  }
  game.onpointerup=game.onpointercancel=e=>{if(drag===e.pointerId)drag=null}
  game.oncontextmenu=e=>e.preventDefault()
  function tilt(dy){
    camera.pitch=T.MathUtils.clamp(camera.pitch+dy,camera.aerial?.19:-.52,camera.aerial?1.49:1.31)
  }
  game.onwheel=e=>{
    e.preventDefault()
    camera.zoom=T.MathUtils.clamp(camera.zoom*Math.exp(e.deltaY*.001),camera.aerial?40:2.4,camera.aerial?220:26)
  }
  for(const b of document.querySelectorAll('[data-bit]')){
    b.onpointerdown=e=>{bits|=+b.dataset.bit;taps|=+b.dataset.bit;b.setPointerCapture(e.pointerId)}
    b.onpointercancel=b.onpointerup=()=>bits&=~(+b.dataset.bit)
  }
  const stick=byId('stick')
  let stickId=-1
  function aim(e){
    if(stickId!==e.pointerId)return
    const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
    const k=Math.max(40,Math.hypot(x,y))
    move.x=x/k;move.y=-y/k
    stick.firstChild.style.transform='translate('+40*move.x+'px,'+-40*move.y+'px)'
  }
  stick.onpointerdown=e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);aim(e)}
  stick.onpointermove=aim
  stick.onpointerup=stick.onpointercancel=()=>{move.x=move.y=0;stickId=-1;stick.firstChild.style.transform='none'}
  const key=(...names)=>+names.some(n=>keys.has(n))
  function sample(dt){
    const pad=navigator.getGamepads?.()[0]
    const down=n=>!!pad?.buttons[n]?.pressed
    const axis=n=>Math.abs(pad?.axes[n])>.16?pad.axes[n]:0
    if(down(3)&&!api.wasFlying&&!api.nav.paused)api.launch()
    api.wasFlying=down(3)
    if(down(9)&&!padMenu)api.nav.change(api.nav.paused?null:'menu')
    padMenu=down(9)
    if(api.nav.paused)return
    camera.yaw+=dt*2.32*(key('KeyQ','ArrowLeft')-key('KeyE','ArrowRight')-axis(2))
    tilt(dt*1.48*(key('ArrowDown')-key('ArrowUp')+axis(3)))
    let x=key('KeyD')-key('KeyA')+move.x+axis(0),y=key('KeyW')-key('KeyS')+move.y-axis(1)
    let mag=Math.max(1,Math.hypot(x,y))
    let mask=bits|taps|(down(0)?32768:0)|(down(1)||down(2)?16384:0)|(down(4)||down(6)?8192:0)
    for(const k of keys)mask|=buttons[k]||0
    return [x/mag,y/mag,mask]
  }
  return Object.assign(api,{sample,clear,consume:()=>taps=0})
}
