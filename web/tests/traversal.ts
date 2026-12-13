// A strict centreline sweep, in addition to the named gameplay routes.
// Walking directly along an OSM line cannot account for turns around fixed
// obstacles or paths ending inside buildings. Record those stops for review.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Data,inside,Point,toM} from '../src/geo'
import {Player,rest} from '../src/game'

const walkable=new Set(['footway','pedestrian','steps','cycleway','path'])
const distance=(a:Point,b:Point)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const bearing=(a:Point,b:Point)=>Math.atan2(b[0]-a[0],a[1]-b[1])
const round=(n:number)=>Math.round(n*100)/100

export function survey(player:Player){
  const world:Data=JSON.parse(readFileSync('build/dist/assets/campus.json','utf8'))
  const point=():Point=>[player.x,player.z]
  const blocked=[]
  let total=0,metres=0
  // These shared endpoints are above the road surface. Start on the
  // pedestrian deck at Fifth Street Park and the upper Callaway landing.
  const landings=new Map<string,number>([['6342,-2547',8.83],['6379,-2343',8.88],['-3288,-3074',9.51]])
  for(const way of world.roads){
    if(!walkable.has(way.k)||way.xy.length<2)continue
    if(!way.xy.some(([x,z])=>world.campus.some(a=>inside(x,z,a))))continue
    const path=way.xy.map(toM)
    let length=0
    for(let i=1;i<path.length;i++)length+=distance(path[i-1],path[i])
    if(length<2)continue
    metres+=length
    for(const reverse of [false,true]){
      total++
      if(reverse)path.reverse()
      const start=reverse?way.xy.length-1:0
      const [x,z]=path[0],heading=bearing(path[0],path[1])
      const y=way.deck?way.deck[start]*.01+.2:landings.get(way.xy[start].join())
      player.spawn({x,z,heading,y})
      for(let i=1;i<path.length;i++){
        const target=path[i]
        let gap=distance(point(),target),best=gap,stuck=0
        while(gap>.935&&stuck<20){
          const move=gap<2.6&&i<path.length-1?42:64
          assert(player.tick({...rest,y:move},bearing(point(),target)),way.id+' returned to spawn')
          assert(Number.isFinite(player.y+player.x+player.z),way.id+' lost player coordinates')
          gap=distance(point(),target)
          if(gap<best-.065){best=gap;stuck=0}
          else stuck++
        }
        if(gap>.935){
          blocked.push({id:way.id,reverse,kind:way.k,target,position:[player.x,player.y,player.z].map(round),distance:round(gap)})
          break
        }
      }
    }
  }
  const good=total-blocked.length
  writeFileSync('build/walks.json',JSON.stringify({total,metres:round(metres),good,blocked},null,2))
  console.log(good+' / '+total+' direct, no-jump path runs completed over '+(metres/1000).toFixed(2)+' km of campus walks. Review stops in build/walks.json.')
  assert(total>3000&&metres>55000,'Missing campus paths')
  assert.equal(good,total,'Blocked campus walk. See build/walks.json for the last position and target.')
}
