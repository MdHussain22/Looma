import {seal,open} from './vault.mjs'
export {seal,open}
import {extra,pack,unpack,notify} from './extras.mjs'
import {sendMail} from './monitor.mjs'
import {randomBytes,createHash} from 'node:crypto'
import {neon} from '@neondatabase/serverless'
import {runChecks,runOne} from './monitor.mjs'
const env=process.env
const base='https://looma-agents.onrender.com',redirect_uri=base+'/auth/callback'
const client_id=env.GOOGLE_CLIENT_ID,client_secret=env.GOOGLE_CLIENT_SECRET
const sql=env.ACCOUNT_DATABASE_URL&&neon(env.ACCOUNT_DATABASE_URL)
const ready=!!(sql&&env.LOOMA_SECRET&&client_id&&client_secret)
const hash=x=>createHash('sha256').update(x).digest('base64url')
const random=()=>randomBytes(32).toString('base64url')
async function exchange(params){
 const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({client_id,client_secret,...params}),signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error('Google authorization failed')
 return r.json()
}
const scope='https://www.googleapis.com/auth/'
export function needed(i,mail=true){return [...(mail?[scope+'gmail.send']:[]),...([0,1,3].includes(i)?[scope+'gmail.readonly']:i===4?[scope+'calendar.events.readonly']:[])]}
const cookie=(k,v,t)=>'__Host-'+k+'='+v+'; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age='+t
const access=async row=>(await exchange({grant_type:'refresh_token',refresh_token:open(row.token,row.uid)})).access_token
function launch(uid,agent,slot){
 // The monitor stays due if the instance exits before the first check.
 void runOne(sql,open,access,uid,agent,false,slot).catch(()=>console.warn('First check deferred'))
}
async function save(uid,{agent,choice,detail,zone,slot=0,mail=true,options={},edit=false}){
 const value=seal(detail,uid),prefs=pack(options,uid)
 if(edit){
  const [old]=await sql`SELECT revision,detail,choice,options FROM looma.monitors WHERE uid=${uid} AND agent=${agent} AND slot=${slot}`
  if(!old)return false
  const same=old.choice===choice&&open(old.detail,uid)===detail&&(unpack(old.options,uid).keyword||'')===(options.keyword||'')
  const [updated]=await sql`UPDATE looma.monitors SET choice=${choice},detail=${value},zone=${zone},options=${prefs},mail=${mail},active=true,due=now(),checked=null,status='Waiting for first check',revision=gen_random_uuid(),fingerprint=CASE WHEN ${same} THEN fingerprint END,snapshot=CASE WHEN ${same} THEN snapshot END,seen=CASE WHEN ${same} THEN seen ELSE '{}' END WHERE uid=${uid} AND revision=${old.revision} RETURNING slot`
  if(!updated)return false
 }else{
  // PostgreSQL reads and updates include children. Inserts target the appropriate key.
  const [inserted]=slot>0?await sql`INSERT INTO looma.additional_rules(uid,agent,choice,detail,zone,slot,mail,options) VALUES(${uid},${agent},${choice},${value},${zone},${slot},${mail},${prefs}) ON CONFLICT DO NOTHING RETURNING slot`:
   await sql`INSERT INTO looma.monitors(uid,agent,choice,detail,zone,slot,mail,options) VALUES(${uid},${agent},${choice},${value},${zone},${slot},${mail},${prefs}) ON CONFLICT DO NOTHING RETURNING slot`
  if(!inserted)return false
 }
 launch(uid,agent,slot)
 return true
}
export async function account(req,res,url){
 const path=url.pathname
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer')
 const send=(status,obj)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
 const go=(location,cookies=[])=>{res.writeHead(303,{Location:location,'Set-Cookie':cookies});res.end()}
 const fail=()=>go('/?auth=retry',[cookie('flow','',0)])
 if(path==='/api/tick'){
  if(req.method!=='POST'||!env.SCHEDULE_SECRET||req.headers.authorization!=='Bearer '+env.SCHEDULE_SECRET)return send(403,{})
  if(!ready)return send(200,{ready:false})
  await sql`DELETE FROM looma.activity WHERE created<now()-interval '30 days'`
  const count=await runChecks(sql,open,access)
  return send(200,{count})
 }
 if(!ready)return send(503,{ready:false})
 const cookies=Object.fromEntries((req.headers.cookie||'').split('; ').map(x=>x.split('=')))
 const sid=hash(cookies['__Host-session']||'')
 const [user]=cookies['__Host-session']?await sql`SELECT u.uid,u.email,u.scopes,u.token,u.linked_at FROM looma.users u JOIN looma.sessions s USING(uid) WHERE s.id=${sid} AND s.expires>now()`:[]
 function authorize(agent,draft){
  const resume=url.searchParams.get('resume')

  if(agent!==-1&&(!user||!Number.isInteger(agent)||agent<0||agent>5))return fail()
  const state=random(),verifier=random()
  const scopes=agent<0?[]:[...new Set([...needed(agent,draft?.mail),...user.scopes.split(' ').filter(x=>x.startsWith(scope))])]
  const params=new URLSearchParams({client_id,redirect_uri,response_type:'code',state,scope:['openid','email',...scopes].join(' '),code_challenge:hash(verifier),code_challenge_method:'S256',...(agent>=0?{access_type:'offline',prompt:'consent',login_hint:user.email}:{prompt:'select_account'})})
  const dest='https://accounts.google.com/o/oauth2/v2/auth?'+params
  const flow=cookie('flow',seal(JSON.stringify({state,verifier,agent,uid:user?.uid,time:Date.now(),draft,resume}),'flow'),600)
  if(!draft)return go(dest,[flow])
  res.setHeader('Set-Cookie',flow)
  return send(200,{authorize:dest})
 }
 if(path==='/auth/google')return authorize(url.searchParams.has('agent')?Number(url.searchParams.get('agent')):-1)
 if(path==='/auth/callback'){
  try{
   const f=JSON.parse(open(cookies['__Host-flow'],'flow')),code=url.searchParams.get('code')
   if(!code||f.state!==url.searchParams.get('state')||Date.now()-f.time>600000||f.uid!==user?.uid)return fail()
   const t=await exchange({code,code_verifier:f.verifier,redirect_uri,grant_type:'authorization_code'})
   const r=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+t.access_token},signal:AbortSignal.timeout(10000)})
   const {sub,email,email_verified}=await r.json()
   if(!r.ok||!sub||!email||email_verified!==true)return fail()
   if(f.agent>=0){
    if(sub!==user.uid||!t.refresh_token||!needed(f.agent,f.draft?.mail).every(x=>t.scope.split(' ').includes(x)))return fail()
    await sql`UPDATE looma.users SET linked_at=now(),token=${seal(t.refresh_token,sub)},scopes=${t.scope} WHERE uid=${sub}`
    if(f.draft){
     if(!await save(sub,f.draft))return fail()
     return go('/?started='+f.agent,[cookie('flow','',0)])
    }
    return go('/?setup='+f.agent,[cookie('flow','',0)])
   }
   const session=random()
   await sql.transaction([
    sql`INSERT INTO looma.users(uid,email) VALUES(${sub},${email}) ON CONFLICT(uid) DO UPDATE SET email=excluded.email`,
    sql`DELETE FROM looma.sessions WHERE expires<=now() OR id=${sid}`,
    sql`INSERT INTO looma.sessions(id,uid,expires) VALUES(${hash(session)},${sub},now()+interval '7 days')`])
   return go(/^[0-5]$/.test(f.resume)?'/?resume='+f.resume:'/?dashboard=1',[cookie('flow','',0),cookie('session',session,604800)])
  }catch{return fail()}
 }
 if(path==='/api/me'){
  if(!user)return send(200,{ready:true})
  const allowed=mail=>Array.from({length:6},(_,i)=>needed(i,mail).every(x=>!!user.token&&user.scopes.split(' ').includes(x)))
  const jobs=await sql`SELECT agent,choice,active,checked,status,due,detail,zone,slot,mail,options FROM looma.monitors WHERE uid=${user.uid} ORDER BY agent,slot`
  const [stats]=await sql`SELECT count(*) FILTER(WHERE unread)::int unread,count(*) FILTER(WHERE created>now()-interval '7 days' AND agent>=0)::int checks,count(body) FILTER(WHERE created>now()-interval '7 days' AND agent>=0)::int alerts FROM looma.activity WHERE uid=${user.uid}`
  return send(200,{ready:true,email:user.email,allowed:allowed(true),basic:allowed(false),linked:user.linked_at,stats,jobs:jobs.map(j=>({...j,options:unpack(j.options,user.uid),detail:open(j.detail,user.uid)}))})
 }
 if(!user||req.method!=='POST'||req.headers.origin!==base||req.headers['content-type']!=='application/json')return send(403,{})
 if(path==='/api/logout'||path==='/api/disconnect'){
  if(path==='/api/disconnect'){
   if(user.token)await fetch('https://oauth2.googleapis.com/revoke',{method:'POST',body:new URLSearchParams({token:open(user.token,user.uid)}),signal:AbortSignal.timeout(6000)}).catch(()=>{})
   await sql`DELETE FROM looma.users WHERE uid=${user.uid}`
  }else await sql`DELETE FROM looma.sessions WHERE id=${sid}`
  res.setHeader('Set-Cookie',cookie('session','',0));return send(200,{ok:true})
 }
 let body='';for await(const chunk of req){body+=chunk;if(body.length>3000)return send(413,{})}
 let data;try{data=JSON.parse(body)}catch{return send(400,{})}
 if(!data||typeof data!=='object')return send(400,{})
 if(path==='/api/test'){
  const [ok]=await sql`UPDATE looma.users SET last_test=now() WHERE uid=${user.uid} AND (last_test IS NULL OR last_test<now()-interval '1 minute') RETURNING uid`
  if(!ok)return send(429,{})
  let status='Test created'
  if(data.email===true&&user.token&&user.scopes.includes(scope+'gmail.send')){
   try{await sendMail(await access(user),user.email,'Test','Your Looma email alerts are working.');status='Gmail accepted test'}
   catch{status='Test email failed · reconnect Google'}
  }
  await sql`INSERT INTO looma.activity(uid,agent,slot,status,body,unread) VALUES(${user.uid},-1,0,${status},${seal('Your Looma notification centre is working.',user.uid)},true)`
  const pushed=await notify(sql,user.uid).catch(()=>0)
  return send(200,{status,pushed})
 }
 if(!['/api/start','/api/save','/api/check','/api/remove','/api/toggle'].includes(path))return extra(sql,user,path,data,send)
 const {agent,choice,detail='',zone,slot=0,mail=true,label='',keyword=''}=data
 if(!Number.isInteger(slot)||slot<0||slot>4||typeof mail!=='boolean'||typeof label!=='string'||label.length>80||typeof keyword!=='string'||keyword.length>100)return send(400,{})
 if(!Number.isInteger(agent)||agent<0||agent>5)return send(400,{})
 if(path==='/api/remove'){await sql`DELETE FROM looma.monitors WHERE uid=${user.uid} AND agent=${agent} AND slot=${slot}`;return send(200,{ok:true})}
 const allowed=needed(agent,mail).every(x=>user.token&&user.scopes.split(' ').includes(x))
 if(path==='/api/toggle'&&typeof data.active==='boolean'){
  await sql`UPDATE looma.monitors SET active=${data.active},revision=gen_random_uuid(),due=now(),status=CASE WHEN ${data.active} THEN 'Waiting for next check' ELSE 'Paused' END WHERE uid=${user.uid} AND agent=${agent} AND slot=${slot}`
  if(data.active)launch(user.uid,agent,slot)
  return send(200,{ok:true})
 }
 if(path==='/api/check'){
  const ran=await runOne(sql,open,access,user.uid,agent,true,slot)
  return send(ran?200:429,{ok:ran})
 }
 if(path!=='/api/start'&&!(path==='/api/save'&&allowed))return send(403,{})
 if(!Number.isInteger(choice)||choice<0||choice>2||typeof detail!=='string'||detail.length>500||typeof zone!=='string'||zone.length>80)return send(400,{})
 try{
  new Intl.DateTimeFormat('en',{timeZone:zone})
  if(agent===0&&choice===0&&detail.toLowerCase()===user.email.toLowerCase())throw Error()
  if(agent===0&&choice===0&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(detail))throw Error()
  if(agent===2){const u=new URL(detail);if(!/^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname)||u.protocol!=='https:'||u.port||u.username||u.password||choice!==0)throw Error()}
  if(agent===5&&(new Date(detail).toISOString().slice(0,10)!==detail||detail<new Date().toLocaleDateString('sv-SE',{timeZone:zone})))throw Error()
 }catch{return send(400,{})}
 const draft={agent,choice,slot,mail,edit:data.edit===true,options:{label:label.trim(),keyword:agent===2?keyword.trim():''},detail:agent===2||agent===5||(agent===0&&choice===0)?detail:'',zone}
 if(!allowed||(data.reconnect===true&&needed(agent,mail).length))return authorize(agent,draft)
 if(!await save(user.uid,draft))return send(409,{})
 return send(200,{ok:true})
}

// Catch up only while this instance is running. The external timer wakes sleeping instances.
export function startCatchup(){
 if(!ready)return
 let running=false
 const check=async()=>{
  if(running)return
  running=true
  try{
   const [late]=await sql`SELECT 1 FROM looma.monitors WHERE active AND due<now()-interval '3 minutes' LIMIT 1`
   if(late)await runChecks(sql,open,access)
  }catch{console.warn('Catch-up deferred')}finally{running=false}
 }
 setTimeout(check,12000).unref()
 setInterval(check,300000).unref()
}
