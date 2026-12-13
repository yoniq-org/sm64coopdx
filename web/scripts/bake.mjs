import {build} from 'esbuild'
process.chdir(import.meta.dirname+'/..')
await build({entryPoints:['model/bake.ts'],format:'esm',outfile:'build/bake.mjs',bundle:true,platform:'node',target:'node20',sourcemap:'inline'})
await import('../build/bake.mjs')
