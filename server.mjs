import {createServer} from 'node:http'
import worker from './worker/index.js'
createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost')
 if(url.pathname==='/healthz'){res.end('ok');return}
 const r=await worker.fetch(new Request(url))
 res.writeHead(r.status,Object.fromEntries(r.headers))
 res.end(await r.text())
}).listen(Number(process.env.PORT)||3000,'0.0.0.0')
