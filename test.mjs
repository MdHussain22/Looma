import worker from './worker/index.js'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const html=await(await worker.fetch(new Request('https://localhost/'))).text()
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const logic=js.slice(js.indexOf('function install'),js.indexOf('let profile='))
const msg={getFrom:()=>'a@example.com',getDate:()=>new Date(0),getSubject:()=>'urgent',getId:()=>'id',isUnread:()=>true,isInInbox:()=>true,isDraft:()=>false}
const thread={getMessages:()=>[msg],getFirstMessageSubject:()=>msg.getSubject()}
const event={isAllDayEvent:()=>false,getStartTime:()=>new Date(1),getEndTime:()=>new Date(2),getTitle:()=>'review'}
for(let i=0;i<6;i++){
 let key=null,sent=0,triggers=0,body='initial'
 const db={getProperty:()=>key,setProperty:(k,v)=>key=v}
 const ctx={intervalMinutes:30,LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},PropertiesService:{getScriptProperties:()=>db},Session:{getEffectiveUser:()=>({getEmail:()=>'a@example.com'}),getScriptTimeZone:()=> 'UTC'},MailApp:{sendEmail(){sent++}},ScriptApp:{getProjectTriggers:()=>[],newTrigger:()=>({timeBased:()=>({everyMinutes:()=>({create(){triggers++}})})})},GmailApp:{search:()=>[thread]},CalendarApp:{getDefaultCalendar:()=>({getEvents:()=>[event,event]})},Utilities:{formatDate:(d,t,f)=>f==='H'?'15':'2026-12-20',base64Encode:x=>x,computeDigest:(a,b)=>b,DigestAlgorithm:{}},UrlFetchApp:{fetch:()=>({getResponseCode:()=>200,getContentText:()=>body})},setting:i===0?2:0,value:'2026-12-21',title:'Looma'}
 const code=vm.runInNewContext(logic+';[install,stopLooma,checkLooma,scans['+i+']].join("\\n")')
 vm.runInNewContext(code+';install()',ctx)
 if(i===2){assert.equal(sent,0);body='new'}
 vm.runInNewContext('checkLooma();checkLooma()',ctx)
 assert.equal(sent,1);assert.equal(triggers,1)
}
console.log('Six agent simulations passed')

import {intervals} from './settings.mjs'
const rows=Array.from({length:6},(_,agent_id)=>({agent_id,interval_minutes:agent_id===1?15:30}))
assert.throws(()=>intervals([]))
const page=await(await worker.fetch(new Request('https://localhost/'),{periods:intervals(rows)})).text()
assert.ok(page.includes('const periods=[30,15,30,30,30,30]'))
console.log('Settings validation and injection passed')

import {reminder,scan} from './monitor.mjs'
import {seal,open,needed} from './accounts.mjs'
const encrypted=seal('test','one')
assert.equal(open(encrypted,'one'),'test')
assert.throws(()=>open(encrypted,'two'))
assert.equal(needed(5).length,1)
assert.equal(needed(0).length,2)
assert.equal(reminder('2026-12-24','2026-12-20',1),'')
const renewal={agent:5,choice:0,zone:'Asia/Kolkata'}
assert.equal(await scan(renewal,'2026-12-24','',new Date('2026-12-20')),undefined)
assert.ok((await scan(renewal,'2026-12-24','',new Date('2026-12-23')))[1])
console.log('Account and monitoring checks passed')
import {account} from './accounts.mjs'
const denied={setHeader(){},writeHead(status){this.status=status},end(){}}
await account({method:'POST',headers:{}},denied,new URL('https://localhost/api/tick'))
assert.equal(denied.status,403)
const original=globalThis.fetch
try{
 globalThis.fetch=async url=>Response.json(String(url).includes('threads?')?{threads:[{id:'1'}]}:{messages:[{id:'2',labelIds:['INBOX','UNREAD'],payload:{headers:[{name:'Subject',value:'URGENT change'}]}}]})
 const result=await scan({agent:0,choice:2,zone:'UTC'},'','test')
 assert.match(result[1],/URGENT/)
}finally{globalThis.fetch=original}

// Hosted flow: simulate Neon and Google without using deployment secrets or real mail.
import {readFile} from 'node:fs/promises'
const source=await readFile(new URL('./accounts.mjs',import.meta.url),'utf8')
const isolated=source.replace("import {neon} from '@neondatabase/serverless'","const neon=()=>(...a)=>globalThis.fakeDb(...a)")
 .replace("'./monitor.mjs'",JSON.stringify(new URL('./monitor.mjs',import.meta.url).href))
 .replace("const env=process.env","const env={ACCOUNT_DATABASE_URL:'mock',LOOMA_SECRET:'local-test',GOOGLE_CLIENT_ID:'test',GOOGLE_CLIENT_SECRET:'test'}")
const mock=await import('data:text/javascript;base64,'+Buffer.from(isolated.replaceAll("'./monitor.mjs'",JSON.stringify(new URL('./monitor.mjs',import.meta.url).href)).replaceAll("'./vault.mjs'",JSON.stringify(new URL('./vault.mjs',import.meta.url).href)).replaceAll("'./extras.mjs'",JSON.stringify(new URL('./extras.mjs',import.meta.url).href))).toString('base64'))
let live,delivered=0,checked=0
const tester={uid:'test',email:'test@example.com',scopes:'',token:null}
globalThis.fakeDb=async (parts,...args)=>{
 const q=parts.join('?')
 if(q.includes('JOIN looma.sessions'))return [tester]
 if(q.startsWith('UPDATE looma.users')){tester.token=args[0];tester.scopes=args[1];return []}
 if(q.includes('count(*) FILTER'))return [{}]
 if(q.startsWith('INSERT INTO looma.monitors')){
  live={uid:args[0],agent:args[1],choice:args[2],detail:args[3],zone:args[4],active:true}
  return [{slot:0}]
 }
 if(q.includes('RETURNING m.*'))return [{...live,...tester}]
 if(q.includes('SELECT 1 FROM'))return [1]
 if(q.includes('SET checked=')){checked++;live.status=args[0];live.fingerprint=args[1];return []}
 if(q.includes('ORDER BY agent'))return [live]
 throw Error('unexpected SQL')
}
const base='https://looma-agents.onrender.com'
async function endpoint(path,data,cookie=''){
 const req={method:data?'POST':'GET',headers:{cookie:path==='/auth/google'?'':'__Host-session=mock; '+cookie,origin:base,'content-type':'application/json'},async *[Symbol.asyncIterator](){yield JSON.stringify(data)}}
 const res={setHeader(k,v){this[k]=v},writeHead(status,h){this.status=status;Object.assign(this,h)},end(v){if(v)this.data=JSON.parse(v)}}
 await mock.account(req,res,new URL(path,base))
 return res
}
try{
 globalThis.fetch=async url=>{
  if(url.includes('/token'))return Response.json({access_token:'mock',refresh_token:'fake',scope:needed(0).join(' ')})
  if(url.includes('/userinfo'))return Response.json({sub:'test',email:tester.email,email_verified:true})
  if(url.includes('threads?'))return Response.json({threads:[{id:'1'}]})
  if(url.includes('threads/'))return Response.json({messages:[{id:'m1',labelIds:['INBOX','UNREAD'],payload:{headers:[{name:'From',value:'Sam <sender@example.com>'}]}}]})
  if(url.includes('messages/send')){delivered++;return Response.json({})}
  throw Error('Unexpected request')
 }
 const rule={agent:0,choice:0,detail:'sender@example.com',zone:'Asia/Kolkata'}
 assert.equal((await endpoint('/api/start',{...rule,detail:''})).status,400)
 const first=await endpoint('/api/start',rule)
 const state=new URL(first.data.authorize).searchParams.get('state')
 const flow=first['Set-Cookie'].split(';')[0]
 assert.equal((await endpoint('/auth/callback?code=test&state=bad',null,flow)).Location,'/?auth=retry')
 assert.equal(live,undefined)
 assert.equal((await endpoint('/auth/callback?code=test&state='+state,null,flow)).Location,'/?started=0')
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(checked,1);assert.equal(delivered,1)
 assert.equal(live.status,'Alert saved · Gmail accepted')
 assert.equal((await endpoint('/api/me')).data.jobs[0].detail,rule.detail)
 await endpoint('/api/check',{agent:0})
 assert.equal(checked,2);assert.equal(delivered,1)
 console.log('Hosted consent, first check, dashboard and duplicate suppression passed')
}finally{globalThis.fetch=original;delete globalThis.fakeDb}
import {changes,htmlLines} from './monitor.mjs'
assert.deepEqual(needed(2,false),[])
assert.deepEqual(needed(5,false),[])
assert.deepEqual(needed(4,false),['https://www.googleapis.com/auth/calendar.events.readonly'])
const baseline=htmlLines('<p>Other news</p><a href="new.pdf">Winter internship</a><script>internship</script>')
const diff=changes(baseline,'scholarship,Internship',[])
assert.equal(diff.sample.length,1)
assert.match(diff.delta,/new.pdf/)
assert.equal(changes(baseline.replace('Other news','Unrelated update'),'internship',diff.sample).hash,diff.hash)
assert.match(changes(baseline.replace('new.pdf','results.pdf'),'internship',diff.sample).delta,/results.pdf/)
console.log('Permission minimisation and website filters passed')
import {runOne} from './monitor.mjs'
import {pack} from './extras.mjs'
const moment=new Date()
const zone=Intl.supportedValuesOf('timeZone').find(z=>Number(moment.toLocaleString('en-GB',{timeZone:z,hour:'2-digit',hourCycle:'h23'}))>=9)
const nextDay=new Date(+moment+86400000).toLocaleDateString('sv-SE',{timeZone:zone})
let preview
const fake=async(parts,...args)=>{
 const q=parts.join('?')
 if(q.includes('RETURNING m.*'))return [{uid:'a',agent:3,choice:0,zone,mail:false,detail:seal('','a')}]
 if(q.includes('FROM looma.applications'))return [{content:pack({name:'Test internship',date:nextDay,stage:'Interview'},'a')}]
 if(q.includes('SELECT count(*)'))return [{n:2}]
 if(q.includes('SELECT 1 FROM'))return [1]
 if(q.includes('WITH finished')){preview=open(args.at(-2),'a');return []}
 throw Error('Unexpected SQL')
}
try{
 globalThis.fetch=async()=>Response.json({threads:[]})
 await runOne(fake,open,async()=>'mock','a',3,false)
 assert.match(preview,/Test internship/)
 assert.match(preview,/24 hours: 2/)
}finally{globalThis.fetch=original}
console.log('Daily Brief with application deadlines passed')
const signIn=await endpoint('/auth/google')
assert.equal(new URL(signIn.Location).searchParams.get('scope'),'openid email')
assert.match(page,/Join with Google/)
assert.ok(!page.includes('Hosted monitoring is available to approved Google testers'))
console.log('Basic sign-in excludes Gmail and Calendar permissions')
