// Keep the checked-in map, ROM conversions and runtime bundle separate.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

export const playerFiles=['motion.bin','player.bin','effects.bin','face.png','wing.png']
export const fonts=[
  '@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2',
  '@fontsource/nunito/files/nunito-latin-800-normal.woff2'
]

export function campusFiles(dir){
  const {width,depth,tile}=JSON.parse(readFileSync(join(dir,'campus.json'),'utf8'))
  const count=(width/tile)*(depth/tile)
  if(!Number.isInteger(count)||count<=0||count>1000)throw Error('Invalid campus tile count')
  const files=['campus.json','height.bin','surface.bin','atlas.webp']
  for(let i=0;i<count;i++)files.push('tiles/'+i+'.webp','tiles/'+(i+1000)+'.webp')
  return files
}
