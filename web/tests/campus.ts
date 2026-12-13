// Exercise the linked PC-port functions directly. No mock for movement,
// animation, collision surfaces or audio generation is used in these checks.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {Box3, PerspectiveCamera, Vector3} from 'three'
import {Visibility} from '../src/visibility'
import {ATTACK, Collision, Control, Core, CROUCH, JUMP, Player, rest, Warp} from '../src/game'
import {bounds, Data, DEG, Guide, Land, Point, random, X0, X1, Z0, Z1} from '../src/geo'
import {stops, start} from '../src/places'
import {Prizes} from '../src/prizes'
import {survey} from './traversal'

const module=await import(pathToFileURL(resolve('build/dist/coop.mjs')).href)
const core:Core=await module.default()
function bytes(name:string){
  const raw=readFileSync('build/dist/assets/'+name)
  return raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
}
const guide:Guide=JSON.parse(readFileSync('build/dist/assets/guide.json','utf8'))
const land=new Land(new Int16Array(bytes('land.bin')))
const mario=new Player(core,land,new Int32Array(bytes('walls.bin')),guide.slides)
const prizes=new Prizes(land)
const position=()=>[mario.x,mario.y,mario.z].map(v=>v.toFixed(2)).join(', ')
const step=(c:Partial<Control>,heading=0)=>{
  assert(mario.tick({...rest,...c},heading),'Unintended return to spawn at '+position())
  assert(mario.state.every(Number.isFinite),'Invalid native motion at '+position())
}
const run={y:64}
const action=()=>mario.state[16]
assert.equal(guide.counts.collisions,mario.collision.walls.length/9)

// Horizontal and glancing camera rays both need separation from the near
// wall. A ray ending a little in front of it still has a near plane.
const wall=new Collision(new Int32Array([
  -1400,0,0,1400,0,0,1400,10000,0,
  -1400,0,0,1400,10000,0,-1400,10000,0,
]),land)
for(const dx of [0,10,-10]){
  const t=wall.sweep(0,72,2,dx,0,-4,.42)
  assert(Math.abs(2-t*4-.42)<1e-4,'Camera graze at '+dx)
}
assert(wall.sweep(0,72,2,0,0,-1.75,.42)<1)
assert.equal(wall.sweep(0,72,2,2,0,0,.42),1)
assert.equal(wall.sweep(0,72,2,0,0,5,.42),1)
const vis=new Visibility([[-600,0,600,0,320,1500]])
const camera=new PerspectiveCamera(59,1.5,.08,2000)
camera.position.set(0,6,8)
camera.lookAt(0,6,0)
vis.update(camera)
const box=(x:number,y:number,z:number)=>new Box3(new Vector3(x-1,y-1,z-1),new Vector3(x+1,y+1,z+1))
assert(vis.hidden(box(0,6,-10)))
for(const visible of [box(0,6,1),box(0,1,-2),box(0,21,-6),box(16,6,-12)]){
  assert(!vis.hidden(visible),'Occlusion cannot hide areas around the wall or below the arcade')
}
console.log('Head-on and grazing camera clearance, occlusion and open arcades passed.')

for(const s of stops){
  mario.spawn(s)
  assert(Math.hypot(mario.x-s.x,mario.z-s.z)<.44,s.name+' spawn offset')
  assert(mario.pose.every(Number.isFinite),s.name+' has invalid bones')
  if(s.name==='Fifth Street Bridge')assert(Math.abs(mario.y-8.14)<.10,'Arrival missed Fifth Street deck')
  if(s.name==='Rooftop Hoops')assert(Math.abs(mario.y+2.59)<.015,'Court and collision surface disagree')
  if(s.name==='Klaus & Binary Bridge')assert(Math.abs(mario.y-5.9)<.35,'Arrival missed Binary Bridge deck')
  const initial=mario.pose.slice()
  for(let i=0;i<28;i++)step(run,s.heading)
  assert(Math.hypot(mario.x-s.x,mario.z-s.z)>2.5,s.name+' arrival is blocked at '+position())
  mario.interpolate(1)
  assert(mario.pose.some((v,i)=>Math.abs(v-initial[i])>.003),s.name+' animation did not advance')
}
console.log(stops.length+' travel stops passed spawn, motion and animation checks.')

// Each named route is walked from both ends. Explicit heights distinguish
// the Binary Bridge deck from its roof and the sidewalk below the bridge.
const routes:[string,Point,Point,number?,number?][]=[
  ['Exhibition Hall lower flight',[-389.13,-20.29],[-398,-20.29],undefined,19.61],
  ['Exhibition Hall landing',[-398,-20.2],[-398,-17.16],19.61,19.61],
  ['Exhibition Hall upper flight',[-398.01,-17.16],[-385,-17.16],19.61,21.82],
  ['Exhibition Hall balcony',[-391,-18.3],[-383.64,-18.3],21.82,21.82],
  ['Exhibition Hall below balcony',[-389,-26],[-389,-15]],
  ['Exhibition Hall covered walk',[-429,-15.14],[-400.12,-15.14]],
  ['West pavilion',[-354,-23.18],[-320,-24.32]],
  ['East pavilion',[-316,-23.68],[-281,-17.903]],
  ['Freshman Hill',[490,83.01],[171.5,81.82]],
  ['Ferst Center',[-173.32,9.03],[-173.32,-10]],
  ['Library steps',[105.11,74.12],[168.6,74.72]],
  ['Price Gilbert entrance',[164.72,75],[164.72,50.4]],
  ['Student Center terrace',[-114.12,72],[-114.12,21]],
  ['Student Center balcony',[-113.3,79.5],[-67.9,79.5],11.46,11.46],
  ['Student Center doors',[-88.67,69.5],[-88.67,80.51]],
  ['Student Center plaza',[-49.7,72.2],[-115.5,72.02]],
  ['Skiles arcade',[94,78.1],[93.38,157.1]],
  ['Skiles courtyard',[109.4,116.85],[75.5,116.5]],
  ['Van Leer',[1.98,-119.5],[48.46,-119.55]],
  ['Architecture East',[148.1,-158],[148.2,-168]],
  ['Mason',[-79,-193],[-78.7,-227]],
  ['Price Gilbert link',[173.9,58],[173.92,25.9]],
  ['Klaus north steps',[117,-256.24],[157,-256.24]],
  ['Klaus south steps',[116,-250.4],[157,-250.4]],
  ['Klaus west steps',[61.04,-267.85],[61.04,-247.38],5.89],
  ['Binary Bridge',[-6.5,-268.8],[61.28,-267.91],undefined,5.9],
  ['Fifth Street Bridge',[535,-246.7],[665,-243.98]],
  ['Reck Garage',[-60,117],[-60,131.27]],
  ['CRC south side',[-527,-47],[-557.9,-56.9]],
  ['CRC canopy',[-502.2,-87.04],[-533.47,-89.03]],
  ['CRC high roof',[-656.3,-113.1],[-594,-107],48.75,48.71],
  ['CODA plaza',[798,-95.71],[872.1,-96.8]],
  ['Crum steps',[797.21,-116.12],[806.67,-115.82],11.12,12.81],
  ['Bio lecture hall',[70.38,-460.87],[41.69,-466.6]],
  ['Learning Deck',[-293.09,-513.6],[-264.2,-513.6]],
  ['Unity Plaza gallery',[-407.97,-480.5],[-376.9,-505.8]],
  ['Grant Field',[414,285],[414,194]],
  ['Stamps Field',[-521,-230],[-636,-239.5]],
  ['Tech Green',[-21,15],[3,-1]],
  ['North Avenue steps',[516.48,509.01],[563.64,509.01]],
  ['North Avenue plaza',[520.6,449.4],[562.81,448.67]],
  ['Tech Square',[788.55,-240.3],[734,-238]],
  ['Byers gate',[328,-660.6],[299.7,-661.4]],
  ['Glenn and Towers',[557,115.12],[557,158]],
  ['Mewborn home plate',[383.31,-498.84],[409.18,-457.57]],
  ['North Ave below Burge',[293,369.16],[332,369.57]],
  ['Burge stairs',[316.41,351.45],[316.13,423.2],13.13],
  ['Burge access',[303.17,333.64],[319.65,347.19],10.34,12.92],
  ['West Village',[-677.3,-475.3],[-678.89,-494.53],8.25,9.43],
  ['West Village below',[-684.45,-489.65],[-665,-489.77]],
  ['Mason span',[-136.7,-192.37],[-136.7,-180.32],14.86,14.86],
  ['Mason ground',[-143,-187.1],[-126,-187.1]],
  ['Sixth Street',[671,-350.2],[735.5,-350.49]],
  ['Sixth terrace',[695.22,-340.95],[695.3,-357.8],12.24,12.84],
  ['Bio ground',[50,-543.06],[116,-543.06]],
  ['Bio walk',[74.94,-545.42],[88.536,-518.458],3.4,3.68],
  ['Caddell ground',[32.13,-246.6],[50.19,-246.6]],
  ['Caddell overpass',[34.4,-251.3],[32.42,-205.73],3.29,3.86],
  ['Pettit stairs',[32.4,-205.74],[31.69,-190.17],3.86],
  ['Fifth north entrance',[634.21,-254.72],[629.04,-295.05],8.75],
  ['Fifth northeast',[647.3,-251.7],[641.96,-286.86],8.98],
  ['Fifth crosswalk',[634.2,-254.7],[637.9,-234.3],8.86,8.86],
  ['North connector',[610,371.49],[712.4,374.55]],
  ['Tenth',[535,-760.3],[621.8,-759.75]],
  ['Tenth north walk',[541,-775],[626,-774]],
  ['Tenth south walk',[541,-746],[626,-745]],
  ['Stamps west gate',[-710,-202.44],[-682.2,-200.1]],
  ['Stamps east gate',[-488.8,-245.2],[-481.3,-244.5]],
  ['Architecture interior',[169.6,-156.7],[169.3,-131.1]],
  ['Centergy arcade',[708.7,-308.7],[709,-305.7]]
]
for(const [name,a,b,ay,by] of routes)for(const direction of [0,1]){
  const from=direction?b:a,to=direction?a:b
  const heading=Math.atan2(to[0]-from[0],from[1]-to[1])
  const gap=()=>Math.hypot(mario.x-to[0],mario.z-to[1])
  mario.spawn({x:from[0],z:from[1],heading,y:direction?by:ay})
  const count=gap()*7+48
  let maxStep=0
  for(let i=0;i<count&&gap()>.65;i++){
    const h=mario.y
    step(run,heading)
    maxStep=Math.max(maxStep,Math.abs(mario.y-h))
  }
  assert(gap()<=.65,name+' direction '+direction+' obstructed at '+position())
  assert(maxStep<.32,name+' has an abrupt change in elevation')
  const targetY=direction?ay:by
  if(targetY!==undefined)assert(Math.abs(mario.y-targetY)<.32,name+' left the deck')
}
console.log(routes.length+' routes walked in both directions.')

// Native ACT_ID_MASK values from include/sm64.h.
const field:Warp={x:409.1,z:293.95,heading:0}
function movement(input:(frame:number)=>Partial<Control>,expected:number[],name:string){
  mario.spawn(field)
  const seen=new Set<number>()
  let apex=0
  for(let i=0;i<118;i++){
    step(input(i))
    seen.add(action())
    apex=Math.max(apex,mario.y-mario.ground)
  }
  for(const id of expected)assert(seen.has(id),name+' missing native action '+id+' saw '+Array.from(seen))
  return apex
}
const jump=movement(t=>({...run,mask:t>=30&&t<44?JUMP:0}),[0x40,0x80],'run and jump')
assert(jump>2.6&&jump<4.1)
movement(t=>({...run,mask:t>=30&&t<44?CROUCH|(t>30?JUMP:0):0}),[0x59,0x88],'long jump')
movement(t=>({mask:t===6?ATTACK:0}),[0x180],'punch')
movement(t=>({...run,mask:t===49?JUMP:t===54?ATTACK:0}),[0x80,0x8a],'dive')
movement(t=>({mask:t<18?JUMP:t===19?CROUCH:0}),[0x80,0xa9],'ground pound')
// On landing, time the next press using the same contact information seen by
// the renderer, rather than relying on a ROM-specific hardcoded frame count.
mario.spawn(field)
let combo=0,air=false
const jumps=new Set<number>()
for(let t=0;t<126;t++){
  const up=t===18||air&&!mario.airborne&&combo<3
  if(up)combo++
  air=mario.airborne
  step({...run,mask:up?JUMP:0})
  jumps.add(action())
}
assert([0x80,0x81,0x82].every(id=>jumps.has(id)),'Missing triple jump '+[...jumps])
console.log('Native movement, jumping, dive, punch, long jump and ground pound passed.')

const launch=stops.find(s=>s.name==='EcoCommons Slides')!
for(const offset of [-4.57,0,4.57])for(const hold of [35,86]){
  const {heading:h}=launch
  mario.spawn({...launch,x:launch.x+Math.cos(h)*offset,z:launch.z+Math.sin(h)*offset})
  const from=[mario.x,mario.y,mario.z]
  let frames=0,speed=0
  for(let i=0;i<92;i++){
    step(i<hold?run:{},h)
    if(action()===0x52)frames++ // ACT_BUTT_SLIDE
    speed=Math.max(speed,mario.speed)
  }
  const distance=Math.hypot(mario.x-from[0],mario.z-from[2])
  assert(frames>20&&speed>18&&distance>24&&mario.y<from[1]-4.9,'Slide '+offset+' stopped at '+position())
}
console.log('All three EcoCommons slides passed held and released input checks.')

mario.spawn(start)
const before=mario.partitions
let trim=0
for(let t=0;t<465;t++){
  step({launch:t===0},start.heading)
  if(t===114)trim=mario.y
  if(t>120)assert(Math.abs(mario.y-trim)<.12,'Neutral flight lost altitude')
  assert(mario.flying,'Flight interrupted near '+position())
  prizes.step(mario)
}
assert.equal(prizes.all[0].got,true,'First flight missed Tech Tower star')
assert(mario.z<-40&&mario.partitions-before>=8,'Flight did not cross enough area boundaries')
const bearing=mario.facing
for(let t=0;t<50;t++)step({x:64,launch:t===0},start.heading)
assert(mario.y>trim+12&&Math.abs(mario.facing-bearing)>1)
step({mask:CROUCH})
assert(!mario.flying)
for(let t=0;t<200&&mario.airborne;t++)step({})
assert(Math.abs(mario.y-mario.ground)<.12,'Failed to land after a boost')
console.log('Wing Cap launch, continuous flight, rebasing, banking, boost and descent passed.')

// Verify extremes of the vertical transform with the real local partition.
for(const [x,z,elevation] of [[1035.65,419.98,340.2],[997.18,1322.6,295.6],[2090,-2695,-37.72]]){
  mario.spawn({x,z,heading:0,roof:true})
  assert(Math.abs(mario.y-elevation)<.08,'Height transform at '+position())
  assert(Math.abs(mario.floor(x,z)-elevation)<.08,'Bad floor query at '+position())
  step({mask:JUMP})
  assert(mario.airborne&&mario.y>elevation)
  for(let i=0;i<80&&mario.airborne;i++)step({})
  assert(Math.abs(mario.y-elevation)<.08,'Jump at '+position())
}
console.log('Native collision and jumps at the road low point and tallest spires passed.')

prizes.reset()
for(const a of prizes.all){
  mario.spawn({x:a.x,z:a.z,y:a.y-.46,heading:0})
  prizes.step(mario)
  assert(a.got,'Unreachable collectible '+a.i+' near '+position())
}
assert.equal(prizes.coins,125)
assert.equal(prizes.stars,16)
assert.equal(prizes.all.length,prizes.stars+prizes.coins)
console.log(prizes.coins+' coins and '+prizes.stars+' stars passed native contact checks.')

// Searchable place and building centres can be inside spires or on a
// roof that would immediately send Mario sliding. Settle for a second,
// then jump in place, using the same landing selection as the map.
const world:Data=JSON.parse(readFileSync('build/dist/assets/campus.json','utf8'))
const buildings=world.buildings.map(b=>{
  const {x,z}=bounds(b.xy)
  return {n:b.id,x:x*.1,z:z*.1}
})
for(const [label,rows] of [['place',guide.places],['building',buildings]] as const){
  let checked=0
  for(const {x,z,n} of rows){
    if(x<X0+5||x>X1-5||z<Z0+5||z>Z1-5)continue
    mario.spawn({x,z,heading:0,pin:true})
    const h=mario.y
    assert(h>=land.at(mario.x,mario.z)-.18,n+' spawned below terrain at '+position())
    for(let i=0;i<30;i++)step({})
    assert(Math.abs(h-mario.y)<.21,n+' fell from the map pin at '+position())
    assert(Math.hypot(x-mario.x,z-mario.z)<9,n+' away from its pin at '+position())
    let apex=h
    for(let i=0;i<16;i++){
      step({mask:i===0?JUMP:0})
      apex=Math.max(apex,mario.y)
    }
    assert(apex>h+.3,n+' could not jump from the map pin at '+position())
    checked++
  }
  console.log(checked+' in-bounds '+label+' pins passed settling and jump checks.')
}

// Including points beyond the campus exercises signed 16-bit coordinate
// rebasing, the map edge and high-rise roofs. The seed keeps failures stable.
const rng=random(61885)
for(let i=0;i<460;i++){
  const coreArea=i%2===0
  const x=coreArea?rng()*1900-950:X0+12+(X1-X0-24)*rng()
  const z=coreArea?rng()*1610-960:Z0+12+(Z1-Z0-24)*rng()
  const heading=rng()*360*DEG
  mario.spawn({x,z,heading,pin:true})
  assert(mario.y>=land.at(mario.x,mario.z)-.18,'Below terrain at '+position())
  for(let t=0;t<12;t++)step({...run,mask:t===4?JUMP:0},heading)
  mario.interpolate(.5)
  assert(mario.pose.every(Number.isFinite),'Invalid animation at '+position())
}
console.log('460 seeded pin drops and jumps across the map passed.')

mario.spawn(start)
let peak=0,energy=0
for(let i=0;i<260;i++){
  if(i%2===0)step({mask:i%74===0?JUMP:0})
  if(i%90===0)core._chime(i%180?1:0)
  const p=core._audio_buffer(.25,.88)>>1
  const samples=core.HEAP16.subarray(p,p+1088)
  for(const value of samples){
    peak=Math.max(peak,Math.abs(value))
    energy+=value*value
  }
}
assert(peak>600&&energy>1e8,'No sound from native mixer')
console.log('Stereo music and sound-effects mixer produced non-silent PCM.')
survey(mario)
