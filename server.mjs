import {readFileSync} from 'node:fs'
const sw=readFileSync(new URL('./sw.js',import.meta.url))
import {account,startCatchup} from './accounts.mjs'
import {createServer} from 'node:http'
import worker from './worker/index.js'
import {settings} from './settings.mjs'
createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://localhost')
  if(url.pathname==='/sw.js'){res.writeHead(200,{'Content-Type':'application/javascript','Cache-Control':'no-cache'});res.end(sw);return}
  if(url.pathname.startsWith('/api/')||url.pathname.startsWith('/auth/'))return await account(req,res,url)
  if(url.pathname==='/healthz'){res.end('ok');return}
  const periods=url.pathname==='/'?await settings():undefined
  const r=await worker.fetch(new Request(url),{periods})
  res.writeHead(r.status,Object.fromEntries(r.headers))
  res.end(await r.text())
 }catch{res.writeHead(500);res.end('Request failed')}
}).listen(Number(process.env.PORT)||3000,'0.0.0.0')
if(process.env.DATABASE_URL)void settings()


startCatchup()
