// Pass GAME_URL to exercise an existing service, or run an ephemeral loopback
// server for this suite. Chromium uses its own isolated browser profile.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdirSync} from 'node:fs'
import {chromium} from 'playwright'

process.chdir(import.meta.dirname+'/..')

let browser,server,base=process.env.GAME_URL
const errors=[]
const url=p=>new URL(p,base).href
const check=(page)=>{
  page.on('pageerror',e=>errors.push(e.stack))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' HTTP '+r.status())})
  page.on('console',m=>{
    if(m.type()==='error'||m.type()==='warning'&&/unavailable|lost detail|context lost|shader error|INVALID_OPERATION|INVALID_VALUE/i.test(m.text()))errors.push(m.text())
  })
}
const shot=async(page,name)=>{
  if(!process.env.SCREENSHOTS)return
  mkdirSync('build/screens',{recursive:true})
  await page.waitForTimeout(230)
  await page.screenshot({path:'build/screens/'+name+'.png'})
}
async function ready(page){
  await page.goto(url('?test'),{waitUntil:'domcontentloaded'})
  await page.waitForSelector('#game[data-ready="true"]',{timeout:60000})
  assert.equal(await page.locator('#loading').isVisible(),false)
  await page.waitForFunction(()=>debug.frames()>1)
  await page.evaluate(()=>debug.pause())
}
async function state(page){
  return page.evaluate(()=>{
    const {player:m,rig,hud,sound,prizes}=debug
    return {x:m.x,y:m.y,z:m.z,heading:rig.heading,screen:hud.screen,fly:m.flying,
      air:m.airborne,stars:prizes.stars,coins:prizes.coins,muted:sound.muted,music:sound.music}
  })
}
// While the test is paused, input still flows from the real DOM through the
// game's fixed 30 Hz update. This keeps action tests independent of GPU speed.
async function step(page,n){
  await page.evaluate(n=>{
    for(let i=0;i<n;i++){
      debug.tick()
      debug.rig.update(debug.player,debug.player,1/30)
    }
    debug.draw(1,.033)
  },n)
  return state(page)
}
// Exercise the ordinary URL and live animation clock as a new player.
// This test can only observe what the UI and saved game expose.
async function publicGame(){
  const p=await browser.newPage({viewport:{width:872,height:546}})
  check(p)
  await p.addInitScript(()=>{
    Object.defineProperty(navigator,'getGamepads',{value:()=>{throw new DOMException('Disabled in this browser','SecurityError')}})
  })
  await p.goto(base,{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#game[data-ready="true"]',{timeout:60000})
  assert.equal(await p.evaluate(()=>'debug' in window),false)
  await p.keyboard.down('w')
  await p.waitForFunction(()=>!!localStorage.getItem('gt-campus/v1/pickups'))
  await p.keyboard.up('w')
  await p.keyboard.press('f')
  await p.locator('#flight').waitFor({state:'visible'})
  await p.keyboard.press('m')
  await p.locator('#map').waitFor({state:'visible'})
  await p.keyboard.press('Escape')
  await p.locator('#hud').waitFor({state:'visible'})
  await p.keyboard.press('r')
  await p.locator('#flight').waitFor({state:'hidden'})
  await p.keyboard.press('Escape')
  await p.locator('#resume').waitFor({state:'visible'})
  assert(parseInt(await p.locator('#found-coins').textContent())>=1)
  await p.locator('#resume').click()
  await p.locator('#hud').waitFor({state:'visible'})
  await shot(p,'play')
  const image=await p.screenshot()
  assert(image.byteLength>60000,'The ordinary game page appears empty.')
  await p.close()
  console.log('Live game clock, regular URL, keyboard, save and restricted Gamepad API passed.')
}
async function lighting(page){
  const sample=async mode=>{
    await page.keyboard.press('Escape')
    await page.locator('[data-light='+mode+']').click()
    await page.locator('#resume').click()
    const data=await page.evaluate(()=>{
      debug.draw(1,.033)
      const gl=debug.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
      const pixels=new Uint8Array(w*h*4)
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
      const totals=[0,0,0]
      for(let i=0;i<pixels.length;i+=64){
        for(let j=0;j<3;j++)totals[j]+=pixels[i+j]
      }
      return {color:totals.map(v=>v*64/pixels.length),time:debug.day.lighting}
    })
    assert.equal(data.time,mode)
    await shot(page,'tech-tower-'+mode)
    return data.color
  }
  const evening=await sample('sunset'),night=await sample('night'),day=await sample('day')
  assert(night.every(n=>n>16)&&day[1]>night[1]+31,'Time of day brightness')
  assert(evening[0]>night[0]+32&&day[2]>evening[2]+5,'Time of day color')
}
// WEBGL_lose_context exercises the same restoration path as a reclaimed
// GPU context. Require a fresh frame and check that menus survive recovery.
async function restoreGraphics(page){
  const available=await page.evaluate(()=>!!debug.renderer.getContext().getExtension('WEBGL_lose_context'))
  if(!available){
    console.log('This browser lacks WEBGL_lose_context. Skipped forced restore.')
    return
  }
  for(const screen of ['game','map']){
    if(screen==='map')await page.keyboard.press('m')
    const old=await state(page)
    assert.equal(old.screen,screen)
    await page.evaluate(()=>{
      window.recoveryTest=debug.renderer.getContext().getExtension('WEBGL_lose_context')
      window.recoveryTest.loseContext()
    })
    await page.locator('#graphics-status').waitFor({state:'visible'})
    const count=await page.evaluate(()=>debug.frames())
    await page.keyboard.press('Escape')
    await page.keyboard.press('f')
    await page.waitForTimeout(270)
    assert.deepEqual(await state(page),old)
    assert.equal(await page.evaluate(()=>debug.frames()),count)
    await page.evaluate(()=>{window.recoveryTest.restoreContext()})
    await page.locator('#graphics-status').waitFor({state:'hidden'})
    await page.waitForFunction(n=>debug.frames()>n,count)
    const after=await state(page)
    assert.deepEqual([after.screen,after.x,after.y,after.z],[screen,old.x,old.y,old.z])
    assert(await page.evaluate(()=>{
      const gl=debug.renderer.getContext()
      const rgba=new Uint8Array(4)
      gl.readPixels(10,9,1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgba)
      return rgba[0]+rgba[1]+rgba[2]>14&&gl.getError()===gl.NO_ERROR
    }),'Failed to recover WebGL')
  }
  await page.keyboard.press('Escape')
  await page.evaluate(()=>{delete window.recoveryTest})
  console.log('Rebuilt graphics after context loss in play and on the map.')
}
async function controller(page){
  const controls=async (axes,buttons=[])=>page.evaluate(({axes,buttons})=>{
    const pad={connected:true,axes,buttons:Array.from({length:16},(_,i)=>({pressed:buttons.includes(i)}))}
    Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[pad]})
    debug.hud.input.padInput()
  },{axes,buttons})
  const start=await state(page)
  await controls([0,-1,0,0])
  assert((await step(page,36)).z<start.z-3)
  await controls([0,0,.86,0],[0])
  assert((await step(page,5)).air)
  await controls([0,0,0,0],[3])
  assert((await step(page,12)).fly)
  await controls([0,0,0,0],[8])
  assert.equal((await state(page)).screen,'map')
  await controls([0,0,0,0],[9])
  assert.equal((await state(page)).screen,'game')
  await controls([0,0,0,0])
  await page.evaluate(()=>{delete navigator.getGamepads})
}
// Compare rendered terrain against the complete elevation raster. In
// particular its southern edge ends half-way through a 160 m tile row.
async function boundaries(page){
  const edges=await page.evaluate(async()=>{
    const {terrain:{x0,z0,dx,nx,nz}}=await fetch('assets/campus.json').then(r=>r.json())
    const x1=x0+(nx-1)*dx,z1=z0+(nz-1)*dx
    const result=[]
    for(const a of [x0,x1])for(const b of [z0,z1]){
      const x=a===x0?x0+16:x1-16,z=b===z0?z0+16:z1-16
      await debug.spawn({x,z,heading:Math.atan2(-x,z),roof:true})
      debug.draw(1,.1)
      const tile=debug.terrain.group.children.find(mesh=>{
        const {min,max}=mesh.geometry.boundingBox
        return min.x<x&&min.z<z&&max.x>x&&max.z>z
      })
      if(!tile){result.push(false);continue}
      const {min,max}=tile.geometry.boundingBox
      const intact=(a===x0?min.x===a:max.x===a)&&(b===z0?min.z===b:max.z===b)
      result.push(intact&&tile.material.uniforms.gutter.value>0&&Number.isFinite(debug.player.y))
    }
    return result
  })
  assert.deepEqual(edges,[true,true,true,true],'Rendered bounds diverged from the elevation grid')
  console.log('All four corners have geometry, ground textures and a playable surface.')
}
async function waypoints(p){
  const before=await state(p)
  await p.keyboard.press('m')
  await p.locator('#query').fill('CRC')
  assert.match(await p.locator('#place-list button').first().textContent(),/Campus Recreation Center/)
  await p.locator('#query').fill('Exhibition Hall')
  await p.locator('#place-list button').first().click()
  await p.locator('#mark').click()
  const after=await state(p)
  assert.equal(after.screen,'game')
  assert.equal(after.x,before.x)
  assert.equal(after.z,before.z)
  assert.equal(await p.locator('#distance').textContent(),'699 m')
  await shot(p,'waypoint')
  await p.locator('#radar').click()
  assert.equal(await p.locator('#mark-label').textContent(),'Clear')
  await shot(p,'waypoint-map')
  await p.locator('#mark').click()
  assert(!await p.locator('#bearing').isVisible())
  // Mark a point 15 metres up the opening walk. Reaching it on foot
  // should remove the bearing and restore the nearby landmark label.
  await p.keyboard.press('m')
  await p.locator('#center-map').click()
  await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(ok)))
  const {width,height}=await p.locator('#atlas').boundingBox()
  await p.locator('#atlas').click({position:{x:width/2,y:height/2-20.25}})
  await p.locator('#mark').click()
  assert.equal(await p.locator('#distance').textContent(),'15 m')
}

async function desktop(){
  const p=await browser.newPage({viewport:{width:1120,height:700}})
  check(p)
  await ready(p)
  const start=await state(p)
  assert(Math.abs(start.x-242)<.25&&Math.abs(start.z-286.85)<.25)
  await shot(p,'tech-tower')
  await lighting(p)
  await restoreGraphics(p)
  await waypoints(p)
  await p.keyboard.down('w')
  const walked=await step(p,48)
  assert(walked.z<start.z-5&&walked.coins>=1)
  assert(await p.locator('#bearing').isVisible())
  const atPin=await step(p,25)
  assert(Math.hypot(atPin.x-start.x,atPin.z-(start.z-15))<5,'Failed to reach the pin')
  assert(!await p.locator('#bearing').isVisible(),'Waypoint did not clear on arrival')
  await p.keyboard.press('Space')
  assert((await step(p,5)).air)
  await p.keyboard.up('w')
  await p.keyboard.press('Shift')
  assert(!(await step(p,65)).air)
  await p.waitForFunction(()=>debug.sound.context?.state==='running'&&debug.sound.context.currentTime>0)
  await p.mouse.move(544,387)
  await p.mouse.down()
  await p.mouse.move(737,432,{steps:6})
  await p.mouse.up()
  assert(Math.abs((await step(p,1)).heading-start.heading)>.4)
  await p.keyboard.press('r')
  await p.waitForFunction(()=>debug.hud.screen==='game')
  await p.keyboard.press('f')
  const flight=await step(p,82)
  assert(flight.fly&&flight.y>50&&flight.stars===1)
  await shot(p,'flight')
  await p.keyboard.press('z')
  assert(!(await step(p,5)).fly)
  await p.keyboard.press('m')
  assert.equal((await state(p)).screen,'map')
  await p.locator('#place-list button').first().waitFor()
  assert((await p.locator('#place-list button').count())>=30)
  await shot(p,'map')
  await p.locator('#query').fill('Klaus')
  await p.locator('#place-list button').first().click()
  assert((await p.locator('#pin-name').textContent()).includes('Binary'))
  await p.locator('#travel').click()
  await p.waitForFunction(()=>debug.hud.screen==='game')
  const bridge=await step(p,1)
  assert(Math.abs(bridge.z+268.67)<.2&&Math.abs(bridge.y-5.9)<.2)
  await shot(p,'binary-bridge')
  await p.keyboard.down('w')
  const crossed=await step(p,120)
  await p.keyboard.up('w')
  assert(crossed.stars===2&&crossed.coins>=6&&crossed.x>31)
  await p.keyboard.press('Escape')
  assert.equal((await state(p)).screen,'pause')
  await p.waitForFunction(()=>debug.sound.context?.state==='suspended')
  await shot(p,'pause')
  await p.locator('#music-pref').click()
  assert(!(await state(p)).music)
  await p.locator('#audio-pref').click()
  assert((await state(p)).muted)
  await p.locator('#quality').selectOption('low')
  await p.locator('[data-light=sunset]').click()
  await p.locator('#show-credits').click()
  assert((await p.locator('#credits').textContent()).includes('OpenStreetMap'))
  await p.locator('#credit-back').click()
  await p.locator('#resume').click()
  assert.equal((await state(p)).screen,'game')
  await p.locator('#radar').click()
  await p.locator('#zoom-in').click()
  await p.locator('#zoom-out').click()
  await p.locator('#center-map').click()
  await p.locator('#atlas').click({position:{x:164,y:223}})
  await p.locator('#travel').click()
  await p.waitForFunction(()=>debug.hud.screen==='game')
  const dropped=await step(p,1)
  assert(Math.hypot(dropped.x-crossed.x,dropped.z-crossed.z)>12)
  // This building has a steep pitched roof at its geometric centre.
  await p.keyboard.press('m')
  await p.locator('#query').fill('Beta Theta Pi')
  await p.locator('#place-list button').first().click()
  await p.locator('#travel').click()
  await p.waitForFunction(()=>debug.hud.screen==='game')
  const roof=await step(p,30)
  assert(Math.hypot(roof.x-264.2,roof.z+94.85)<9&&!roof.air)
  await p.keyboard.press('Space')
  assert((await step(p,6)).y>roof.y+.3)
  await p.keyboard.press('v')
  assert(!(await state(p)).muted)
  if(await p.locator('#fullscreen').isVisible()){
    await p.locator('#fullscreen').click()
    await p.waitForFunction(()=>!!document.fullscreenElement)
    await p.locator('#fullscreen').click()
    await p.waitForFunction(()=>!document.fullscreenElement)
  }
  await ready(p)
  const reloaded=await state(p)
  assert.equal(await p.evaluate(()=>debug.day.lighting),'sunset')
  assert(reloaded.stars>=2&&reloaded.coins>=6&&!reloaded.music)
  await p.locator('#pause').click()
  await p.locator('#show-credits').click()
  await p.locator('#reset').click()
  await p.locator('#reset').click()
  assert.equal((await state(p)).stars,0)
  await controller(p)
  await boundaries(p)
  await p.close()
  console.log('Keyboard, mouse, simulated pad, lighting, flight, pickups, audio, map, settings, fullscreen and saves passed.')
}
async function mobile(){
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1.25})
  check(p)
  await ready(p)
  for(const name of ['#stick','[data-action=jump]','[data-action=fly]','#radar','#pause']){
    const box=await p.locator(name).boundingBox()
    assert(box&&box.x>=0&&box.y>=0&&box.x+box.width<=390&&box.y+box.height<=844,name)
  }
  await shot(p,'portrait')
  const start=await state(p)
  const pad=await p.locator('#stick').boundingBox()
  const cdp=await p.context().newCDPSession(p)
  const finger={x:pad.x+pad.width*.5,y:pad.y+pad.height*.11,id:1}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]})
  const after=await step(p,38)
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  assert(after.z<start.z-3)
  await p.locator('[data-action=jump]').tap()
  assert((await step(p,4)).air)
  await p.locator('[data-action=fly]').tap()
  assert((await step(p,18)).fly)
  await p.locator('#radar').tap()
  await shot(p,'portrait-map')
  await p.locator('#query').fill('Bobby')
  await p.locator('#place-list button').first().tap()
  await p.locator('#mark').tap()
  assert(await p.locator('#bearing').isVisible())
  await p.locator('#radar').tap()
  assert.equal(await p.locator('#mark-label').textContent(),'Clear')
  await p.locator('#travel').tap()
  assert(!await p.locator('#bearing').isVisible())
  await p.waitForFunction(()=>debug.hud.screen==='game')
  await p.setViewportSize({width:844,height:390})
  await p.waitForFunction(()=>innerWidth>innerHeight&&debug.camera.aspect>2)
  await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))))
  const field=await step(p,1)
  assert(Math.abs(field.x-414)<.22&&!field.fly)
  await shot(p,'landscape')
  const framePixel=await p.evaluate(()=>{
    const gl=debug.renderer.getContext()
    const px=new Uint8Array(4)
    gl.readPixels(12,9,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
    return Array.from(px)
  })
  assert(framePixel[0]+framePixel[1]+framePixel[2]>20,'Empty frame after rotation')
  await p.locator('#pause').tap()
  await shot(p,'landscape-pause')
  await p.locator('#resume').tap()
  assert.equal((await state(p)).screen,'game')
  for(const [width,height] of [[320,568],[666,345]]){
    await p.setViewportSize({width,height})
    await p.locator('#pause').tap()
    await p.locator('#quality').waitFor()
    assert(await p.evaluate(()=>{
      const panel=document.getElementById('panel')
      const label=panel.querySelector('label[for=quality]').getBoundingClientRect()
      const choice=panel.querySelector('select').getBoundingClientRect()
      return panel.scrollWidth<=panel.clientWidth&&panel.scrollHeight<=panel.clientHeight&&
        label.bottom>choice.top&&label.top<choice.bottom
    }),'Compact pause layout '+width)
    await p.locator('#resume').tap()
  }
  await p.close()
  console.log('Touch movement, jump, flight, travel and rotation passed in portrait and landscape.')
}

try{
  if(!base){
    server=spawn(process.env.PYTHON||'python3',['-u','scripts/serve.py','--host','127.0.0.1','--port','0','--quiet'],{stdio:['ignore','pipe','inherit']})
    base=await new Promise((ok,failed)=>{
      server.once('error',failed)
      server.once('exit',()=>failed(Error('Local test server exited')))
      server.stdout.once('data',data=>ok(String(data).trim().split(' ').at(-1)))
    })
  }
  for(const [path,code] of [
    ['/',200],['coop.wasm',200],['assets/geography.zip',200],
    ['.git/config',404],['build/rom.c',404],['rom.c',404],['gSoundDataRaw.bin',404],
    ['sm64.z64',404],['rom/sm64.z64',404],['scripts/serve.py',404],['compressed/coop.wasm.gz',404]
  ]){
    const r=await fetch(url(path),{method:'HEAD'})
    assert.equal(r.status,code,path)
    if(path==='coop.wasm')assert.equal(r.headers.get('content-type'),'application/wasm')
  }
  const variant=(encoding,tag)=>fetch(url('coop.wasm'),{method:'HEAD',headers:{
    'Accept-Encoding':encoding,...(tag?{'If-None-Match':tag}:{})
  }})
  const packed=await variant('GZip')
  assert.equal(packed.headers.get('content-encoding'),'gzip')
  assert.equal(packed.headers.get('vary'),'Accept-Encoding')
  const tag=packed.headers.get('etag')
  assert(tag)
  assert.equal((await variant('gzip','W/'+tag)).status,304)
  const raw=await variant('gzip;q=0.000',tag)
  assert.equal(raw.status,200)
  assert.equal(raw.headers.get('content-encoding'),null)
  assert(Number(raw.headers.get('content-length'))>Number(packed.headers.get('content-length')))
  assert.equal((await variant('gzip;q=0.1, identity;q=0.9')).headers.get('content-encoding'),null)
  assert.equal((await variant('identity;q=0, *;q=0')).status,406)
  console.log('Checked the server root, WebAssembly MIME, compressed variants and conditional requests.')
  browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,
    args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--no-proxy-server']})
  await publicGame()
  await desktop()
  await mobile()
  assert.deepEqual(errors,[])
}finally{
  if(errors.length)console.error(errors.slice(0,4))
  await browser?.close()
  server?.kill()
}
