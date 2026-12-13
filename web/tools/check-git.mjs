// Check both the index and what a normal "git add" would pick up.
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {existsSync,lstatSync,readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {campusFiles,playerFiles} from './files.mjs'

const cwd=fileURLToPath(new URL('../../',import.meta.url))
const git=(args,input)=>execFileSync('git',args,{cwd,input,encoding:'utf8',maxBuffer:32<<20})
  .split('\0').filter(Boolean)
const assets=Object.keys(JSON.parse(readFileSync(cwd+'assets.json','utf8'))).filter(p=>!p.startsWith('@'))
const campus=campusFiles(cwd+'web/assets/campus').map(f=>'web/assets/campus/'+f)
const privateFiles=[
  ...assets,'baserom.us.z64','game.rom','test.N64','test.n64','test.v64','web/engine.wasm',
  'rom/any-filename','rom/subdirectory/game','build/us_pc/sm64coopdx',
  'web/.venv/bin/python','web/node_modules/three/package.json','web/.cache/gt.osm.pbf',
  'web/build/coop.wasm','web/build/0.aiff','web/build/public/game.js',
  ...playerFiles.flatMap(f=>['web/build/public/'+f,'web/dist/'+f,'web/assets/'+f])
]
const publicFiles=[...campus,'rom/README.md','web/tools/serve.mjs','web/tools/build.sh','web/index.html']
// Probe common formats even if the current course does not use every one.
const probes=['png','glb','wav','webp','ogg','bin','data','woff2'].map(ext=>'web/assets/test.'+ext)
const paths=[...privateFiles,...publicFiles,...probes]
const ignored=new Set(git(['check-ignore','--no-index','-z','--stdin'],paths.join('\0')+'\0'))
const visible=new Set(git(['ls-files','-z','--cached','--others','--exclude-standard']))
const errors=new Set()
for(const file of privateFiles)if(!ignored.has(file)||visible.has(file))errors.add(file)
for(const file of publicFiles)if(!visible.has(file)||!existsSync(cwd+file))errors.add(file)
for(const file of [...publicFiles,...probes])if(ignored.has(file))errors.add(file)

// Also catch byte-for-byte copies under a different name. Git ignores alone
// only see paths. Use local conversions for this check when a build exists.
const hashes=new Map()
function remember(size,hash){
  if(!hashes.has(size))hashes.set(size,new Set())
  hashes.get(size).add(hash)
}
const sha1=file=>createHash('sha1').update(readFileSync(cwd+file)).digest('hex')
// This exact upstream clip (sm64coopdx 8cd6e5977) is also sample 99.
// A copy under any other name should still fail the check.
const upstream=new Map([
  ['sound/samples/sfx_custom_luigi/0F_luigi_snoring2.aiff','b127f009d452d8fc473455109564b362120876b6']
])
for(const file of readdirSync(cwd).filter(f=>/^sm64\.\w+\.sha1$/.test(f)))
  remember(8388608,readFileSync(cwd+file,'utf8').trim().split(/\s+/)[0])
const build='web/build/'
if(existsSync(cwd+build)){
  const audio=readdirSync(cwd+build).filter(f=>f.endsWith('.aiff'))
  for(const name of [...audio,...playerFiles.map(f=>'public/'+f)]){
    const file=build+name
    if(existsSync(cwd+file))remember(lstatSync(cwd+file).size,sha1(file))
  }
}
for(const file of visible){
  if(/\.(z64|n64|v64|rom|wasm)(\.|$)/i.test(file)||
     (file.startsWith('rom/')&&file!=='rom/README.md')||
     /^web\/(build|\.cache|\.venv|node_modules)\//.test(file)||
     (file.startsWith('web/')&&playerFiles.includes(file.split('/').pop())))errors.add(file)
  const info=lstatSync(cwd+file,{throwIfNoEntry:false})
  if(info?.isFile()&&hashes.has(info.size)){
    const hash=sha1(file)
    if(hashes.get(info.size).has(hash)&&upstream.get(file)!==hash)errors.add(file)
  }
}
if(errors.size)throw Error('Review Git paths before sharing\n'+[...errors].join('\n'))
console.log('Verified '+campus.length+' shareable campus files and exclusions for '+assets.length+' manifest paths, ROMs and local builds')
