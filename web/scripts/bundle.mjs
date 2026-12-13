import {build} from 'esbuild'
import {copyFileSync,mkdirSync} from 'node:fs'
process.chdir(import.meta.dirname+'/..')
const dist='build/dist'
mkdirSync(dist,{recursive:true})
await build({
  entryPoints:['src/main.ts','src/style.css'],
  outdir:dist,bundle:true,format:'esm',target:'es2022',minify:true,
  external:['./coop.mjs'],legalComments:'external',loader:{'.woff2':'file','.woff':'file'}
})
copyFileSync('src/index.html',dist+'/index.html')
copyFileSync("src/icon.svg",dist+'/icon.svg')
