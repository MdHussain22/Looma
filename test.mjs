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
