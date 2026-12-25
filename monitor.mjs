import {lookup} from 'node:dns/promises'
import https from 'node:https'
import {createHash} from 'node:crypto'
import ipaddr from 'ipaddr.js'

const digest=x=>createHash('sha256').update(x).digest('hex')
export async function page(value){
 const url=new URL(value)
 if(url.protocol!=='https:'||url.port||url.username||url.password||!/^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(url.hostname))throw Error()
 const {address}=await lookup(url.hostname,{family:4})
 if(ipaddr.parse(address).range()!=='unicast')throw Error()
 return new Promise((resolve,reject)=>{
  https.get({hostname:address,servername:url.hostname,path:url.pathname+url.search,headers:{Host:url.hostname,'User-Agent':'Looma page monitor'},signal:AbortSignal.timeout(7000)},r=>{
   if(r.statusCode!==200||!/^text\/(html|plain)/i.test(r.headers['content-type']||'')){r.destroy();return reject(Error())}
   let data=''
   r.on('error',reject).setEncoding('utf8').on('data',x=>{data+=x;if(data.length>1500000)r.destroy(Error())})
   r.on('end',()=>resolve(data.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()))
  }).on('error',reject)
 })
}
const gmail='https://gmail.googleapis.com/gmail/v1/users/me/'
async function api(token,url,body){
 const r=await fetch(url,{headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{method:'POST',body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(10000)})
 if(!r.ok){
  const reason=(await r.json().catch(()=>({}))).error?.errors?.[0]?.reason
  throw Error(reason==='accessNotConfigured'?'disabled':r.status===401||r.status===403?'permission':r.status===429?'quota':'google')
 }
 return r.json()
}
export function reminder(date,day,choice){
 const left=(Date.parse(date)-Date.parse(day))/86400000
 return left>=0&&left<=[1,3,7][choice]?'Renewal due on '+date:''
}
export async function scan(row,value,token,now=new Date()){
 const {agent:i,choice:j,zone:timeZone}=row
 const day=now.toLocaleDateString('sv-SE',{timeZone})
 if(i===5){const body=reminder(value,day,j);return body?[value,body]:undefined}
 if(i===2){
  const text=await page(value);if(!text)throw Error()
  return [text,row.fingerprint?'Page text changed. Review '+value:'']
 }
 if(i===4){
  const qs=new URLSearchParams({timeMin:now.toISOString(),timeMax:new Date(+now+[1,3,7][j]*86400000).toISOString(),singleEvents:'true',orderBy:'startTime',maxResults:'250'})
  const r=await api(token,'https://www.googleapis.com/calendar/v3/calendars/primary/events?'+qs)
  const list=(r.items||[]).filter(e=>e.start.dateTime&&e.transparency!=='transparent'&&e.status!=='cancelled')
  const lines=[]
  for(let a=0;a<list.length;a++)for(let b=a+1;b<list.length&&Date.parse(list[b].start.dateTime)<Date.parse(list[a].end.dateTime);b++)lines.push((list[a].summary||'Meeting')+' overlaps '+(list[b].summary||'meeting')+' at '+list[b].start.dateTime)
  return [lines.join('\n'),lines.join('\n')]
 }
 if(i===3&&(Number(now.toLocaleString('en-GB',{timeZone,hour:'2-digit',hourCycle:'h23'}))<[8,13,18][j]||row.fingerprint===digest(day)))return
 const q=i===1?'in:sent newer_than:30d -subject:Looma':'in:inbox is:unread newer_than:1d -from:me'
 const list=await api(token,gmail+'threads?'+new URLSearchParams({q,maxResults:i===3?'20':'50'}))
 const lines=[],ids=[]
 const threads=list.threads||[]
 for(let n=0;n<threads.length;n+=5){
  const group=await Promise.all(threads.slice(n,n+5).map(t=>api(token,gmail+'threads/'+encodeURIComponent(t.id)+'?format=metadata&metadataHeaders=From&metadataHeaders=Subject')))
  for(const thread of group){
   const m=thread.messages.at(-1),field=k=>m.payload.headers.find(x=>x.name.toLowerCase()===k)?.value||''
   const subject=field('subject'),from=field('from'),labels=m.labelIds||[]
   if(subject.startsWith('[Looma]')||labels.includes('DRAFT'))continue
   if(i===1&&(!labels.includes('SENT')||now-Number(m.internalDate)<[1,3,7][j]*86400000))continue
   if(i!==1&&(!labels.includes('UNREAD')||!labels.includes('INBOX')))continue
   if(i===0&&!(j===0?(from.match(/<([^<>]+)>$/)?.[1]||from).toLowerCase()===value.toLowerCase():j===1?/deadline|reschedul|postpon|moved to/i.test(subject):/urgent|asap|immediate|action required|time sensitive/i.test(subject)))continue
   ids.push(m.id);lines.push((subject||'(no subject)')+' — '+from)
  }
 }
 return [i===3?day:ids.sort().join(','),lines.join('\n')||(i===3?'No unread threads.':'')]
}
async function check(sql,row,open,getToken){
 let fingerprint=row.fingerprint,status='Checked · no new alerts'
 try{
  const token=await getToken(row).catch(()=>{throw Error('refresh')})
  const result=await scan(row,open(row.detail,row.uid),token)
  if(result){
   const [key,body]=result
   if(row.agent===2&&!fingerprint)status='First snapshot saved'
   if(row.agent===0&&!body)status='Checked · no matching unread messages'
   if(digest(key)!==fingerprint&&body){
    const [live]=await sql`SELECT 1 FROM looma.monitors WHERE revision=${row.revision} AND active`
    if(!live)return
    if(!/^[^\s<>]+@[^\s<>]+$/.test(row.email))throw Error()
    const title=['Inbox Watcher','Follow-up Tracker','Update Radar','Daily Brief','Calendar Guard','Renewal Reminder'][row.agent]
    const raw=Buffer.from('To: '+row.email+'\r\nSubject: [Looma] '+title+'\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n'+body.slice(0,6000)).toString('base64url')
    await api(token,gmail+'messages/send',{raw});status='Alert sent'
   }
   fingerprint=digest(key)
  }
 }catch(e){
  status='Check failed · '+({refresh:'Reconnect Google or retry',permission:'Review Google permissions and API access',disabled:'Google API disabled in Cloud Console',quota:'Google limit reached, retry later',google:'Google request failed, retry later'}[e.message]||(row.agent===2?'Check the public page URL':'Review settings or retry'))
 }
 await sql`UPDATE looma.monitors SET checked=now(),status=${status},fingerprint=${fingerprint},due=date_bin(interval '30 minutes',now(),timestamptz '2000-01-01 00:00:00+00') + interval '30 minutes' WHERE revision=${row.revision}`
}
export async function runOne(sql,open,getToken,uid,agent,manual){
 const [row]=await sql`UPDATE looma.monitors m SET due=now()+interval '15 minutes',status='Checking now'
 FROM looma.users u WHERE m.uid=u.uid AND m.uid=${uid} AND m.agent=${agent} AND m.active
 AND (m.due<=now() OR (${manual} AND m.status<>'Checking now' AND (m.checked IS NULL OR m.checked<now()-interval '1 minute')))
 RETURNING m.*,u.email,u.token`
 if(!row)return false
 await check(sql,row,open,getToken)
 return true
}
export async function runChecks(sql,open,getToken){
 const rows=await sql`WITH picked AS (SELECT revision FROM looma.monitors WHERE active AND due<=now() ORDER BY due LIMIT 24 FOR UPDATE SKIP LOCKED)
 UPDATE looma.monitors m SET due=now()+interval '15 minutes',status='Checking now' FROM picked p,looma.users u WHERE m.revision=p.revision AND m.uid=u.uid RETURNING m.*,u.email,u.token,now() AS started`
 if(rows.length){

  for(let n=0;n<rows.length;n+=4)await Promise.all(rows.slice(n,n+4).map(row=>check(sql,row,open,getToken)))
 }
 console.info('Scheduled monitors processed:',rows.length)
 return rows.length
}
