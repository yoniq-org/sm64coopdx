// Only the generated course can be served. There is no ROM endpoint.
import http from 'node:http'
import {basename} from 'node:path'
import {host,port,localURL} from './host.mjs'
import {campusFiles,fonts,playerFiles} from './files.mjs'
import {createReadStream} from 'node:fs'
import {stat} from 'node:fs/promises'
import {createGzip} from 'node:zlib'
import {pipeline} from 'node:stream'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../build/public/',import.meta.url))
const allowed=new Set(['index.html','style.css','game.js','coop.wasm',
  ...fonts.map(f=>basename(f)),...playerFiles,...campusFiles(root)])
const types={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',webp:'image/webp',json:'application/json',wasm:'application/wasm',woff2:'font/woff2',bin:'application/octet-stream'}
const server=http.createServer(async(req,res)=>{
  const file=req.url.split('?')[0].slice(1)||'index.html'
  if(!allowed.has(file)||!['GET','HEAD'].includes(req.method)) {
    res.writeHead(404).end()
    return
  }
  try {
    const path=root+file,info=await stat(path),ext=file.split('.').pop()
    const etag='"'+info.mtimeMs+'-'+info.size+'"'
    const headers={'Content-Type':types[ext],'Cache-Control':'private, no-cache','ETag':etag,'X-Content-Type-Options':'nosniff','Vary':'Accept-Encoding'}
    if(req.headers['if-none-match']===etag){res.writeHead(304,headers).end();return}
    const gzip=/\bgzip\b/.test(req.headers['accept-encoding'])&&['js','html','css','json','wasm','bin'].includes(ext)
    if(gzip)headers['Content-Encoding']='gzip'
    else headers['Content-Length']=info.size
    res.writeHead(200,headers)
    if(req.method==='HEAD'){res.end();return}
    const streams=[createReadStream(path)]
    if(gzip)streams.push(createGzip({level:4}))
    pipeline(...streams,res,()=>{})
  }catch{res.writeHead(404).end()}
})
server.listen(port,host,()=>console.log('Listening on '+host+':'+port+' — play at '+localURL))
