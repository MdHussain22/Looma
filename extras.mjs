import webpush from 'web-push'
import {createHash} from 'node:crypto'
import {seal,open} from './vault.mjs'
export const pack=(v,uid)=>seal(JSON.stringify(v),uid)
export const unpack=(v,uid)=>v?JSON.parse(open(v,uid)):{}
let pair
async function keys(sql){
 if(pair)return pair
 let [row]=await sql`SELECT pair FROM looma.push_key WHERE id=1`
 if(!row){
  await sql`INSERT INTO looma.push_key VALUES(1,${pack(webpush.generateVAPIDKeys(),'push-key')}) ON CONFLICT DO NOTHING`
  ;[row]=await sql`SELECT pair FROM looma.push_key WHERE id=1`
 }
 return pair=unpack(row.pair,'push-key')
}
export async function notify(sql,uid){
 const devices=await sql`SELECT id,subscription FROM looma.devices WHERE uid=${uid} LIMIT 5`
 if(!devices.length)return 0
 const vapidDetails={subject:'https://looma-agents.onrender.com/',...await keys(sql)}
 const results=await Promise.allSettled(devices.map(async d=>{
  try{
   await webpush.sendNotification(unpack(d.subscription,uid),'New Looma alert',{vapidDetails,timeout:6000,TTL:1800})
   return true
  }catch(e){
   if([404,410].includes(e.statusCode))await sql`DELETE FROM looma.devices WHERE uid=${uid} AND id=${d.id}`
   return false
  }
 }))
 return results.filter(x=>x.value).length
}
const uuid=s=>typeof s==='string'&&/^[a-f0-9-]{36}$/i.test(s)
export async function extra(sql,user,path,data,send){
 const uid=user.uid
 if(path==='/api/push-key')return send(200,{key:(await keys(sql)).publicKey})
 if(path==='/api/device'){
  const {endpoint,keys:k}=data
  if(typeof endpoint!=='string'||endpoint.length>1200)return send(400,{})
  const id=createHash('sha256').update(endpoint).digest('hex')
  if(data.remove){await sql`DELETE FROM looma.devices WHERE uid=${uid} AND id=${id}`;return send(200,{})}
  if(!/^https:\/\/(?:fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com|(?:[a-z0-9-]+\.)?push\.apple\.com)\/[a-zA-Z0-9_:.~%/?=&-]+$/.test(endpoint)||!/^[-\w]{87}$/.test(k?.p256dh)||!/^[-\w]{22}$/.test(k?.auth))return send(400,{})
  await sql`INSERT INTO looma.devices(id,uid,subscription) SELECT ${id},${uid},${pack({endpoint,keys:k},uid)} WHERE (SELECT count(*) FROM looma.devices WHERE uid=${uid})<5 ON CONFLICT(id) DO UPDATE SET subscription=excluded.subscription,uid=excluded.uid`
  const [ok]=await sql`SELECT 1 FROM looma.devices WHERE uid=${uid} AND id=${id}`
  return send(ok?200:409,{})
 }
 if(path==='/api/history'){
  const rows=data.alerts?await sql`SELECT * FROM looma.activity WHERE uid=${uid} AND body IS NOT NULL ORDER BY created DESC LIMIT 50`:await sql`SELECT * FROM looma.activity WHERE uid=${uid} ORDER BY created DESC LIMIT 100`
  return send(200,{rows:rows.map(({agent,slot,status,created,body,unread,id})=>({agent,slot,status,created,unread,id,body:body?open(body,uid):''}))})
 }
 if(path==='/api/read'){
  await sql`UPDATE looma.activity SET unread=false WHERE uid=${uid} AND unread AND created<=${new Date(data.before).toISOString()}::timestamptz + interval '1 millisecond'`
  return send(200,{})
 }
 if(path==='/api/applications'){
  if(data.id&&!uuid(data.id))return send(400,{})
  if(data.remove&&data.id)await sql`DELETE FROM looma.applications WHERE uid=${uid} AND id=${data.id}`
  else if(data.item){
   const {name,stage,date,link}=data.item
   if(typeof name!=='string'||!name.trim()||name.length>120||!['Saved','Applied','Assessment','Interview','Offer','Closed'].includes(stage)||typeof date!=='string'||(date&&!/^\d{4}-\d\d-\d\d$/.test(date))||typeof link!=='string'||link.length>500||(link&&!/^https:\/\/[^\s]+$/i.test(link)))return send(400,{})
   const content=pack({name,stage,date,link},uid)
   if(data.id)await sql`UPDATE looma.applications SET content=${content},updated=now() WHERE uid=${uid} AND id=${data.id}`
   else{
    const [saved]=await sql`INSERT INTO looma.applications(uid,content) SELECT ${uid},${content} WHERE (SELECT count(*) FROM looma.applications WHERE uid=${uid})<100 RETURNING id`
    if(!saved)return send(409,{})
   }
  }
  const rows=await sql`SELECT id,content FROM looma.applications WHERE uid=${uid} ORDER BY updated DESC LIMIT 100`
  return send(200,{rows:rows.map(r=>({id:r.id,...unpack(r.content,uid)}))})
 }
 return send(404,{})
}
