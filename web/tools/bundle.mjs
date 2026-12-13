import {build} from 'esbuild'
import {access,copyFile,mkdir} from 'node:fs/promises'
import {basename,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {campusFiles,fonts,playerFiles} from './files.mjs'

const web=fileURLToPath(new URL('../',import.meta.url))
const assets=join(web,'assets/campus')
const output=join(web,'build/public')
const campus=campusFiles(assets)
await mkdir(join(output,'tiles'),{recursive:true})
for(const file of playerFiles){
  await access(join(output,file)).catch(()=>{throw Error('Missing '+file+'. Run ./tools/build.sh first.')})
}
for(const file of campus)await copyFile(join(assets,file),join(output,file))
for(const file of ['index.html','src/style.css','build/coop.wasm',...fonts.map(f=>'node_modules/'+f)])
  await copyFile(join(web,file),join(output,basename(file)))
await build({
  absWorkingDir:web,entryPoints:['src/main.js'],format:'esm',bundle:true,
  minify:true,outfile:join(output,'game.js'),target:'es2022'
})
console.log('Built web/build/public from '+campus.length+' local campus files')
