import {build} from 'esbuild'
process.chdir(import.meta.dirname+'/..')
await build({
  entryPoints:['tests/campus.ts'],outfile:'build/tests.mjs',platform:'node',
  bundle:true,format:'esm',target:'node22',packages:'external',sourcemap:'inline'
})
await import('../build/tests.mjs')
