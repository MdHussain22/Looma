import {randomBytes,createHash,createCipheriv,createDecipheriv} from 'node:crypto'
import {neon} from '@neondatabase/serverless'
import {runChecks} from './monitor.mjs'
const env=process.env
const base='https://looma-agents.onrender.com',redirect_uri=base+'/auth/callback'
const client_id=env.GOOGLE_CLIENT_ID,client_secret=env.GOOGLE_CLIENT_SECRET
const sql=env.ACCOUNT_DATABASE_URL&&neon(env.ACCOUNT_DATABASE_URL)
const ready=!!(sql&&env.LOOMA_SECRET&&client_id&&client_secret)
const hash=x=>createHash('sha256').update(x).digest('base64url')
const random=()=>randomBytes(32).toString('base64url')
const key=createHash('sha256').update(env.LOOMA_SECRET||'').digest()
export function seal(msg,id){
 const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv)
 cipher.setAAD(Buffer.from(id))
 return Buffer.concat([iv,cipher.update(msg,'utf8'),cipher.final(),cipher.getAuthTag()]).toString('base64url')
}
export function open(data,id){
 const b=Buffer.from(data,'base64url'),cipher=createDecipheriv('aes-256-gcm',key,b.subarray(0,12))
 cipher.setAAD(Buffer.from(id));cipher.setAuthTag(b.subarray(-16))
 return Buffer.concat([cipher.update(b.subarray(12,-16)),cipher.final()]).toString()
}
async function exchange(params){
 const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({client_id,client_secret,...params}),signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error('Google authorization failed')
 return r.json()
}
const scope='https://www.googleapis.com/auth/'
export function needed(i){return [scope+'gmail.send',...([0,1,3].includes(i)?[scope+'gmail.readonly']:i===4?[scope+'calendar.events.readonly']:[])]}
const cookie=(k,v,t)=>'__Host-'+k+'='+v+'; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age='+t
export async function account(req,res,url){
 const path=url.pathname
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer')
 const send=(status,obj)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
 const go=(location,cookies=[])=>{res.writeHead(303,{Location:location,'Set-Cookie':cookies});res.end()}
 const fail=()=>go('/?auth=retry',[cookie('flow','',0)])
 if(path==='/api/tick'){
  if(req.method!=='POST'||!env.SCHEDULE_SECRET||req.headers.authorization!=='Bearer '+env.SCHEDULE_SECRET)return send(403,{})
  if(!ready)return send(200,{ready:false})
  const count=await runChecks(sql,open,async row=>(await exchange({grant_type:'refresh_token',refresh_token:open(row.token,row.uid)})).access_token)
  return send(200,{count})
 }
 if(!ready)return send(503,{ready:false})
 const cookies=Object.fromEntries((req.headers.cookie||'').split('; ').map(x=>x.split('=')))
 const sid=hash(cookies['__Host-session']||'')
 const [user]=cookies['__Host-session']?await sql`SELECT u.uid,u.email,u.scopes,u.token FROM looma.users u JOIN looma.sessions s USING(uid) WHERE s.id=${sid} AND s.expires>now()`:[]
 if(path==='/auth/google'){
  const raw=url.searchParams.get('agent'),agent=raw===null?-1:Number(raw)
  if(agent!==-1&&(!user||!Number.isInteger(agent)||agent<0||agent>5))return fail()
  const state=random(),verifier=random()
  const scopes=agent<0?[]:[...new Set([...needed(agent),...user.scopes.split(' ').filter(x=>x.startsWith(scope))])]
  const params=new URLSearchParams({client_id,redirect_uri,response_type:'code',state,scope:['openid','email',...scopes].join(' '),code_challenge:hash(verifier),code_challenge_method:'S256',...(agent>=0?{access_type:'offline',prompt:'consent',login_hint:user.email}:{prompt:'select_account'})})
  return go('https://accounts.google.com/o/oauth2/v2/auth?'+params,[cookie('flow',seal(JSON.stringify({state,verifier,agent,uid:user?.uid,time:Date.now()}),'flow'),600)])
 }
 if(path==='/auth/callback'){
  try{
   const f=JSON.parse(open(cookies['__Host-flow'],'flow')),code=url.searchParams.get('code')
   if(!code||f.state!==url.searchParams.get('state')||Date.now()-f.time>600000||f.uid!==user?.uid)return fail()
   const t=await exchange({code,code_verifier:f.verifier,redirect_uri,grant_type:'authorization_code'})
   const r=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+t.access_token},signal:AbortSignal.timeout(10000)})
   const {sub,email,email_verified}=await r.json()
   if(!r.ok||!sub||!email||email_verified!==true)return fail()
   if(f.agent>=0){
    if(sub!==user.uid||!t.refresh_token||!needed(f.agent).every(x=>t.scope.split(' ').includes(x)))return fail()
    await sql`UPDATE looma.users SET token=${seal(t.refresh_token,sub)},scopes=${t.scope} WHERE uid=${sub}`
    return go('/?setup='+f.agent,[cookie('flow','',0)])
   }
   const session=random()
   await sql.transaction([
    sql`INSERT INTO looma.users(uid,email) VALUES(${sub},${email}) ON CONFLICT(uid) DO UPDATE SET email=excluded.email`,
    sql`DELETE FROM looma.sessions WHERE expires<=now() OR id=${sid}`,
    sql`INSERT INTO looma.sessions(id,uid,expires) VALUES(${hash(session)},${sub},now()+interval '7 days')`])
   return go('/?dashboard=1',[cookie('flow','',0),cookie('session',session,604800)])
  }catch{return fail()}
 }
 if(path==='/api/me')return send(200,user?{ready:true,email:user.email,allowed:Array.from({length:6},(_,i)=>!!user.token&&needed(i).every(x=>user.scopes.split(' ').includes(x))),jobs:await sql`SELECT agent,choice,active,checked,status FROM looma.monitors WHERE uid=${user.uid} ORDER BY agent`}:{ready:true})
 if(!user||req.method!=='POST'||req.headers.origin!==base||req.headers['content-type']!=='application/json')return send(403,{})
 if(path==='/api/logout'||path==='/api/disconnect'){
  if(path==='/api/disconnect'){
   if(user.token)await fetch('https://oauth2.googleapis.com/revoke',{method:'POST',body:new URLSearchParams({token:open(user.token,user.uid)}),signal:AbortSignal.timeout(6000)}).catch(()=>{})
   await sql`DELETE FROM looma.users WHERE uid=${user.uid}`
  }else await sql`DELETE FROM looma.sessions WHERE id=${sid}`
  res.setHeader('Set-Cookie',cookie('session','',0));return send(200,{ok:true})
 }
 let body='';for await(const chunk of req){body+=chunk;if(body.length>3000)return send(413,{})}
 const {agent,choice,detail='',zone}=JSON.parse(body)
 if(!Number.isInteger(agent)||agent<0||agent>5)return send(400,{})
 if(path==='/api/remove'){await sql`DELETE FROM looma.monitors WHERE uid=${user.uid} AND agent=${agent}`;return send(200,{ok:true})}
 if(path!=='/api/save'||!user.token||!needed(agent).every(x=>user.scopes.split(' ').includes(x)))return send(403,{})
 if(!Number.isInteger(choice)||choice<0||choice>2||typeof detail!=='string'||detail.length>500||typeof zone!=='string'||zone.length>80)return send(400,{})
 try{
  new Intl.DateTimeFormat('en',{timeZone:zone})
  if(agent===0&&choice===0&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(detail))throw Error()
  if(agent===2){const u=new URL(detail);if(u.protocol!=='https:'||u.port||u.username||u.password||choice!==0)throw Error()}
  if(agent===5&&new Date(detail).toISOString().slice(0,10)!==detail)throw Error()
 }catch{return send(400,{})}
 await sql`INSERT INTO looma.monitors(uid,agent,choice,detail,zone) VALUES(${user.uid},${agent},${choice},${seal(detail,user.uid)},${zone}) ON CONFLICT(uid,agent) DO UPDATE SET choice=excluded.choice,detail=excluded.detail,zone=excluded.zone,active=true,due=now(),checked=null,status='Waiting for first check',fingerprint=null,revision=gen_random_uuid()`
 return send(200,{ok:true})
}
