import fs from 'node:fs'
import {area, bounds, Data, Guide, Land, Place} from '../src/geo'
import {Batches, Mesh, Part} from './mesh'
import {buildings} from './buildings'
import {roads} from './roads'
import {walkways} from './walkways'
import {landmarks} from './landmarks'
import {streets} from './streets'
import {stadiums} from './sports'
import {academic} from './academic'
import {coda} from './coda'
import {techSquare} from './square'
import {housing} from './housing'
import {bioengineering} from './bioengineering'
import {pathway} from './pathway'
import {ecoCommons} from './commons'

const base='build/dist/assets/'
const read=(name:string)=>JSON.parse(fs.readFileSync(base+name,'utf8'))
const world:Data=read('campus.json')
const ground=fs.readFileSync(base+'land.bin')
const land=new Land(new Int16Array(ground.buffer,ground.byteOffset,ground.byteLength/2))
const scene=new Batches()
const m=new Mesh(scene,land)
const output=(name:string,data:Buffer|string|Uint8Array)=>fs.writeFileSync(base+name,data)
fs.mkdirSync(base+'detail',{recursive:true})
buildings(m,world)
roads(m,world)
walkways(m,world)
streets(m,world,read('cars.json'))
landmarks(m,world)
pathway(m)
academic(m,world)
bioengineering(m,world)
techSquare(m)
coda(m,world)
housing(m,world)
stadiums(m,world)
ecoCommons(m,world)

let triangles=0,details=0
function pack(key:string,part:Part){
  const [x,z]=key.split('_').map(Number)
  triangles+=part.indices.length/3
  return part.pack(x,z)
}
const blocks=Array.from(scene.distant.entries()).map(([key,part])=>pack(key,part))
output('city.bin',Buffer.concat(blocks))
for(const [k,p] of scene.nearby){
  const data=pack(k,p)
  details+=data.byteLength
  output('detail/'+k+'.bin',data)
}
output('walls.bin',Buffer.from(new Int32Array(scene.triangles).buffer))
output('props.bin',Buffer.concat(scene.templates.map(({part,radius},i)=>part.pack(0,radius,i))))
output('items.bin',Buffer.from(new Float32Array(scene.objects).buffer))
output('signs.json',JSON.stringify(scene.signs))
output('trees.bin',Buffer.from(new Int16Array(world.canopy.flat()).buffer))

const places:Place[]=[]
for(const [set,arr] of [['Building',world.buildings],['Grounds',world.areas]] as const){
  for(const b of arr){
    if(!b.n||b.n.length<2)continue
    const {x,z}=bounds(b.xy)
    const n=b.n.replace('Whithead','Whitehead')
    places.push({n,x:x/10,z:z/10,tag:set})
  }
}
for(const p of world.pois)if(!places.some(k=>k.n===p.n))places.push({n:p.n,x:p.x/10,z:p.z/10,tag:p.k.split(':').pop()?.replaceAll('_',' ')})
const counts={
  buildings:world.buildings.length,ways:world.roads.length,areas:world.areas.length,trees:world.canopy.length,
  instances:scene.objects.length/9,signs:scene.signs.length,triangles,collisions:scene.triangles.length/9
}
// Compact positions for the light field and the halo sprites. Derive
// them from the fixture instances so a moved lantern keeps its light.
const lamps:number[][]=scene.lights
for(let i=0;i<scene.objects.length;i+=9){
  const [id,x,y,z,,,scale]=scene.objects.slice(i,i+7)
  const name=scene.templates[id].name
  if(name!=='lamp'&&name!=='banner')continue
  const height=(name==='lamp'?4.576:5.526)*scale
  lamps.push([Math.round(x*10),Math.round((y+height)*10),Math.round(z*10)])
}
const guide:Guide={places,near:[...scene.nearby.keys()],counts,occluders:scene.occluders,lamps,slides:scene.slides}
output('guide.json',JSON.stringify(guide))
console.log(counts,'detail meshes',Math.round(details/10485.76)/100+' MiB')
