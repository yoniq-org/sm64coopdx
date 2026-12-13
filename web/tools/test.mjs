// Browser regression test against the same HTTP endpoint used to play.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {localURL} from './host.mjs'
import {destinations} from '../src/navigation.js'

const url=new URL(process.env.GAME_URL||localURL)
url.searchParams.set('debug','')
for(const path of ['/sm64.z64','/baserom.us.z64','/rom/sm64.z64','/rom/README.md',
  '/tools/player.py','/.git/config','/.cache/trees.geojson','/build/coop.mjs','/0.aiff','/sound.py']){
  const resp=await fetch(new URL(path,url),{method:'HEAD'})
  assert.equal(resp.status,404,path)
}
const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM,
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']
})
const problems=[]
async function visit(options){
  const page=await browser.newPage(options)
  page.on('pageerror',e=>problems.push(e.message))
  page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url())})
  page.on('console',c=>{if(c.type()==='error')problems.push(c.text())})
  await page.goto(url.href,{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>window.campus&&document.querySelector('#boot').hidden,null,{timeout:90000})
  await page.waitForFunction(()=>campus.renderer.info.render.frame>=2)
  assert.equal(await page.innerText('#place'),'Tech Green')
  return page
}

try {
  const page=await visit({viewport:{width:960,height:600}})
  const key=k=>page.keyboard.press(k)
  await page.keyboard.down('w')
  await page.waitForFunction(()=>campus.state[11]<22&&Number(document.querySelector('#count').textContent)>0)
  await page.keyboard.up('w')
  await Promise.all([
    page.waitForFunction(()=>campus.state[10]-campus.state[15]>.4),
    key('Space')
  ])
  await key('r')
  await key('f')
  await page.waitForFunction(()=>campus.state[90]&&campus.state[10]-campus.state[15]>1)
  await key('z')
  await page.waitForFunction(()=>!campus.state[90])
  await key('h')
  await page.waitForSelector('#menu')
  const paused=await page.evaluate(()=>campus.state)
  await page.click('#sound')
  assert.equal(await page.innerText('#sound'),'Sound off')
  assert.deepEqual(await page.evaluate(()=>campus.state),paused)
  await page.click('#bigMap')
  assert.equal(await page.locator('#destinations button').count(),destinations.length)
  await page.fill('#search','Bobby Dodd')
  await page.locator('#destinations button').first().click()
  assert.equal(await page.innerText('#place'),'Bobby Dodd Stadium')
  await key('v')
  await page.waitForFunction(()=>campus.view.aerial&&campus.camera.position.y>38)
  assert(await page.isVisible('#playerPin'))
  await page.click('#back')
  await page.waitForFunction(()=>!campus.view.aerial&&campus.camera.position.y<5)
  await key('m')
  await page.click('#closer')
  const rect=await page.locator('#atlas').boundingBox()
  const px=rect.x+rect.width*.44,py=rect.y+rect.height*.25
  await page.mouse.move(px,py)
  await page.mouse.down()
  await page.mouse.move(px+48,py+42,{steps:3})
  await page.mouse.up()
  assert(await page.isVisible('#map'),'Dragging the map must not trigger travel')
  await page.mouse.click(px,py)
  await page.waitForSelector('#hud')
  assert(await page.evaluate(()=>campus.state[11]<-300))
  console.log('Passed movement, coin, jump, Wing Cap, aerial view, pause, sound, search, map drag and travel')

  const report=await page.evaluate(places=>{
    const {physics:p,terrain:t}=campus
    const ensure=(ok,msg)=>{if(!ok)throw new Error(msg)}
    const valid=f=>f&&[...f].every(Number.isFinite)&&f[15]>-65
    let visits=0,ticks=0,maxTriangles=0
    const coins=[]
    campus.scene.traverse(o=>{if(o.userData.height!==undefined)coins.push(o)})
    ensure(coins.length===100,'Missing coins')
    for(const [i,coin] of coins.entries()){
      const {x,z}=coin.position,y=coin.userData.height
      const roof=p.start(x,z,0,true),ground=p.start(x,z,0)
      ensure(valid(roof)&&valid(ground)&&roof[10]-y<1.35,'Covered coin '+i)
      ensure(Math.abs(ground[10]+.77-y)<1.1&&Math.hypot(ground[9]-x,ground[11]-z)<1.35,'Unreachable coin '+i)
    }
    for(const [i,{x,z,name,yaw}] of places.entries()){
      const highest=p.start(x,z,0,true)
      campus.go(i)
      let f=campus.state
      ensure(valid(highest)&&Math.abs(highest[10]-f[10])<.55,'Obstructed start at '+name)
      ensure(valid(f)&&Math.hypot(f[9]-x,f[11]-z)<2,'Spawn at '+name)
      ensure(document.querySelector('#place').textContent===name,'Location label at '+name)
      for(let j=0;j<860;j++){
        const k=j-430
        const mask=k<0?0:(k%24===0?32768:0)|(k%57===0?8192:0)|(k%100===30?16384:0)
        const next=p.tick(0,1,mask,yaw,t.stone(f[9],f[15],f[11]))
        ensure(valid(next),'Lost player from '+name+' tick '+j)
        ensure(Math.hypot(f[9]-next[9],f[11]-next[11])<2,'Discontinuity at '+name)
        f=next
        if(j===90)ensure(Math.hypot(f[9]-x,f[11]-z)>5,'Blocked start at '+name)
        ticks++
      }
    }
    for(const [x,z,y] of [[419,-665,12.5],[-613,-99,33.1],[81,-3,22.66],[-205,-452,3.43],[241,258.45,t.h(241,265)+43.3]]){
      const f=p.start(x,z,0,true)
      ensure(valid(f)&&Math.abs(f[10]-y)<.12,'Wrong roof height at '+x+','+z+' was '+f?.[10])
    }
    campus.teleport(81,-3,0,true)
    ensure(document.querySelector('#place').textContent==='Clough Commons','Roof location at Clough')
    for(let x=t.x+80;x<=t.x+t.w-36;x+=64)for(let z=t.z+34;z<t.z+t.d-9;z+=64){
      let f=p.start(x,z,0,true)
      visits++
      ensure(valid(f),'Missing terrain at '+x+','+z)
      maxTriangles=Math.max(maxTriangles,p.count)
      for(let j=0;j<15;j++){
        f=p.tick(.707,.707,j===2?32768:0,0)
        ensure(valid(f),'Lost player near '+x+','+z)
        ticks++
      }
    }
    campus.go(0)
    return {landmarks:places.length,coins:coins.length,roofs:5,visits,ticks,maxTriangles}
  },destinations)
  console.log('Passed campus sweep',report)
  await page.close()

  const mobile=await visit({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  // The browser can finish an entire jump before Playwright acknowledges
  // a touch gesture. Start observing the animation before dispatching it.
  await Promise.all([
    mobile.waitForFunction(()=>campus.state[10]-campus.state[15]>.38),
    mobile.tap('#jump')
  ])
  await mobile.tap('#minimap')
  await mobile.locator('#destinations button').nth(1).tap()
  assert.equal(await mobile.innerText('#place'),'Tech Tower')
  await Promise.all([mobile.waitForFunction(()=>campus.state[90]),mobile.tap('#fly')])
  console.log('Passed mobile touch jump, fast travel and flight')
  assert.deepEqual(problems,[])
} finally {
  await browser.close()
}
