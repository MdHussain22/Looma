const agents=[
['Inbox Watcher','Flags urgent emails from people you care about and filters out routine noise.','mail','A client moved tomorrow’s deadline to 4 PM.','Important senders','Deadline changes','Urgent subject keywords'],
['Follow-up Tracker','Keeps track of unanswered threads and reminds you when it’s time to follow up.','clock','Your proposal to Mira has been waiting for a reply for 3 days.','After 24 hours','After 3 days','After a week'],
['Update Radar','Checks public pages for changes to job listings, prices and availability.','radar','A remote developer role just opened on your watchlist.','Any page text change'],
['Daily Brief','Combines unread subjects, recent alerts and upcoming application dates.','sun','Two client replies, one invoice due today and a meeting at noon.','8 AM','1 PM','6 PM'],
['Calendar Guard','Spots overlapping meetings on your primary Google Calendar.','calendar','Your 2 PM design review overlaps with the team check-in.','Next 24 hours','Next 3 days','Next week'],
['Renewal Reminder','Reminds you by email before a renewal date you choose.','bell','Your design subscription renews in three days.','One day ahead','Three days ahead','One week ahead']]
export default {async fetch(req,env){
const path=new URL(req.url).pathname
if(path!=='/')return new Response(null,{status:404})
return new Response(html.replace("/*intervals*/[30,30,30,30,30,30]",JSON.stringify(env?.periods??Array(6).fill(30))),{headers:{'Content-Type':'text/html;charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; connect-src 'self'; worker-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}})
}}
const html=String.raw`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Looma | 24/7 personal agents</title>
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:30px}body{margin:0;color:#191726;font:16px Arial,sans-serif;--v:#6744eb}a,button{color:inherit;text-decoration:none;cursor:pointer}button,input,select{font:inherit}button{border:none;background:none;padding:0}header,nav,.row,.btn,.brand,.line,footer{display:flex;align-items:center}header,footer,.line{justify-content:space-between}.wrap{width:min(1160px,88%);margin:auto}header{height:82px}.brand{font-size:27px;font-weight:bold;letter-spacing:-1.4px;gap:9px}.logo{display:flex;gap:3px;align-items:center;transform:rotate(27deg)}.logo i{width:8px;height:24px;background:var(--v);border-radius:10px}.logo i:nth-child(2){height:36px}.logo i:last-child{height:18px}nav{gap:38px;font-size:15px}nav a:hover,summary:hover{color:var(--v)}.btn{gap:10px;justify-content:center;background:var(--v);color:white;padding:17px 25px;border-radius:30px;font-size:15px;font-weight:600;transition:.2s}.btn:hover{transform:translateY(-2px);box-shadow:0 7px 18px #4939aa26}header .btn{padding:13px 22px;background:#1a1824}.outline{background:white;color:#211f30;border:1px solid #dcd9ea}.hero{background:radial-gradient(ellipse 52% 94% at 78% 55%,#d6c5ff 0%,#eee9ff 60%,transparent 100%),linear-gradient(105deg,#fcfbff,#f4f1ff);overflow:hidden;border-block:1px solid #efedf7}.hero .wrap{display:grid;grid-template-columns:49% 51%;align-items:center;min-height:570px;padding-block:44px}.tag{color:#6244cd;font-size:13px;letter-spacing:1.6px;font-weight:bold;display:flex;align-items:center;gap:9px}h1,h2,h3,p{margin:0}h1{font-size:clamp(52px,5.55vw,82px);letter-spacing:-.069em;line-height:1.02;margin:23px 0}h1 span{color:var(--v)}p{line-height:1.58;color:#615f70}.copy p{font-size:19px;max-width:468px}.row{gap:14px;margin-top:30px}.art{position:relative;aspect-ratio:1.22;width:100%;isolation:isolate}.art canvas{position:absolute;width:77%;left:11%;top:1%;filter:drop-shadow(0 23px 16px #40249b30)}.orbit{position:absolute;inset:16% 0;border:1.5px solid #ffffffcd;border-radius:50%;transform:rotate(-22deg)}.orbit.b{transform:rotate(33deg);inset:13% 4%;border-style:dashed}.note{position:absolute;background:#fff;box-shadow:0 12px 35px #412b8720;border-radius:17px;padding:14px 18px 14px 14px;display:flex;gap:12px;align-items:center;font-size:15px;letter-spacing:-.3px}.note small{display:block;font-size:13px;color:#6c687b;margin-top:4px;letter-spacing:0}.n0{top:12%;left:0;transform:rotate(-6deg)}.n1{top:33%;right:-5%;transform:rotate(6deg)}.n2{bottom:6%;left:9%;transform:rotate(4deg)}.icon{display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:#ede7ff;color:#7043ec}.note .icon{width:40px;height:40px;border-radius:12px}.c1,.c4{background:#ffeadc;color:#eb712c}.c2,.c5{background:#d8f7ef;color:#168970}.spark{position:absolute;color:#7c56ed;font-size:44px;top:4%;right:25%}.spark.s{top:61%;left:4%;font-size:32px}.spark.t{top:80%;right:11%;color:white}
section.wrap{padding-block:74px}h2{font-size:clamp(34px,3.4vw,50px);letter-spacing:-.055em;margin:0 0 12px}h3{font-size:23px;letter-spacing:-.8px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:32px}.card{border:1px solid #e6e3ee;padding:26px;border-radius:23px;display:flex;flex-direction:column;align-items:start;gap:17px}.card:hover{border-color:#bdb0fc}.card p{flex:1}.card button,.text{color:var(--v);font-weight:600}.band{background:#f6f4ff}.line{gap:20px}details{border-bottom:1px solid #e4e1ef;padding:22px 0}summary{cursor:pointer;font-weight:bold;font-size:18px}details p{margin-top:15px}footer{border-top:1px solid #eee;padding:30px 0}dialog{max-height:90vh;overflow:auto;border:none;border-radius:24px;padding:34px;width:min(440px,92%);color:inherit}dialog::backdrop{background:#18132b88;backdrop-filter:blur(5px)}dialog h3{margin:18px 0 10px}dialog p,label{font-size:15px}input,select{width:100%;background:white;border:1px solid #d6d2e4;border-radius:12px;padding:12px;color:inherit;margin-top:8px}label,dialog .btn{display:block;margin-top:18px;width:100%}.sample{background:#f4f2ff;padding:20px;border-radius:16px;margin:20px 0;line-height:1.5}#close{font-size:28px}#error{color:#a93338}
@media(max-width:900px){nav{gap:15px}.hero .wrap{grid-template-columns:1fr}.copy{text-align:center}.tag,.row{justify-content:center}.copy p{margin:auto}.art{max-width:540px;margin:auto}.grid{grid-template-columns:1fr 1fr}.n1{right:0}}
@media(max-width:660px){header{height:70px}nav{display:none}.grid{grid-template-columns:1fr}.btn{padding:15px;font-size:14px}.row{gap:8px}.copy p{font-size:17px}h1{font-size:clamp(41px,11.4vw,60px)}.art{margin-top:22px}.note{font-size:12px;padding:9px;gap:6px;border-radius:12px}.note small{font-size:11px}.note .icon{width:28px;height:28px}.note svg{width:18px}.n0{left:-5%}.n1{right:-6%;top:25%}.n2{left:0;bottom:2%}.hero .wrap{padding-bottom:22px}section.wrap{padding-block:46px}.line:not(dialog .line){align-items:start;flex-direction:column}.spark{font-size:28px}.brand{font-size:23px}}
#board{padding:26px 0 34px;overflow-wrap:anywhere}#board h2,#board h3{margin:0 auto 0 0}#board h2{font-size:34px}#board p,.hint{font-size:15px;margin:12px 0;line-height:1.5}.bar{display:flex;align-items:center;flex-wrap:wrap;gap:14px}.jobs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,410px),1fr));gap:16px;margin:20px 0}.job,.empty{padding:22px;border:1px solid #ded9ee;border-radius:20px;background:white;box-shadow:0 6px 20px #36257008}.empty{background:#f7f5ff;margin-top:16px}.job h3{font-size:20px}.pill,.notice{background:#dcf8ed;color:#146449;font-size:13px;font-weight:bold;padding:7px 12px;border-radius:18px}.notice{margin-top:16px;border-radius:12px;padding:14px}.warn{background:#fff1da;color:#854000}.job strong{display:block;margin:16px 0 8px}.job small,label small{display:block;color:#635e75;line-height:1.55;margin-top:5px}.actions{padding-top:14px;margin-top:14px;border-top:1px solid #eeeaf7;font-size:14px}.remove{color:#873a46;font-size:14px;margin-left:auto}#board>.remove{display:block;margin-top:20px}#board .btn{display:inline-flex;margin-right:16px;padding:13px 20px}.manual{display:block;margin:18px auto 0}.hint{background:#f5f3ff;border-radius:12px;padding:14px;margin-top:18px}.err{color:#982039;margin-top:10px}button:disabled{opacity:.55;cursor:wait}dialog{width:min(490px,94%);padding:24px}dialog .line{margin-bottom:10px}dialog form+p{font-size:13px;margin-top:8px;text-align:center}body:has(#board:not([hidden])) .hero{display:none}
@media(max-width:520px){.job,.empty{padding:16px}.bar{gap:12px}#board .btn{margin:4px 8px 12px 0}#board h2{font-size:25px}.job h3{font-size:18px}.job .icon{width:32px;height:32px}dialog{padding:18px}}
#board .metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}.metrics div{padding:18px 20px;background:#f5f3ff;border-radius:16px;color:#4935ad}.metrics b{display:block;font-size:30px;margin-top:7px}.quick button{border:1px solid #e3def6;border-radius:22px;padding:10px 15px;font-size:14px}.quick button:hover{background:#f6f4ff}.entry{border-bottom:1px solid #e7e5ee;padding:18px 0;overflow-wrap:anywhere}.entry h3{margin:6px 0;font-size:18px}.entry p{white-space:pre-wrap;margin-top:8px}.entry small,.prefs small{display:block;color:#625b75;line-height:1.5;margin-top:6px}.entry .bar{margin-top:12px}.prefs{margin-bottom:12px}.prefs .bar{font-size:13px}.prefs input{font-size:16px}
@media(max-width:520px){.metrics div{min-width:0;padding:12px 8px}.metrics small{font-size:11px}.quick{gap:7px}.quick button{font-size:13px;padding:8px 11px}}
.card.public{order:-1}.public .pill{background:#e3f9ef}#cards .pill{align-self:flex-start}.empty .btn{margin-bottom:10px}.empty .text{padding:10px 0}
@media(max-width:450px){.hero .row{flex-wrap:wrap}.hero .row .btn{font-size:13px;padding:13px}}
</style>
<header class=wrap><a class=brand href="#"><span class=logo><i></i><i></i><i></i></span>Looma</a><nav><a href="#agents">Agents</a><a href="#how">How it works</a><a href="#pricing">Free access</a><a href="#faq">FAQ</a></nav><button class=btn id=accountBtn>Get started</button></header>
<main><section class=wrap id=board hidden></section><div class=hero><div class=wrap><div class=copy><div class=tag>✦ &nbsp;FREE PERSONAL AGENTS</div><h1>Stay in the loop.<br><span>Go offline.</span></h1><p>Watch websites, track applications and get deadline reminders. Join with Google for free. No invitation or inbox access needed to get started.</p><div class=row><a href="/auth/google" class=btn>Join with Google</a><button class="btn outline" onclick="demo(2)"><svg width="16" height="16" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8L3 15Z"/></svg>See demo</button></div></div>
<div class=art aria-hidden=true><div class=orbit></div><div class="orbit b"></div><canvas width=900 height=900></canvas><span class=spark>✦</span><span class="spark s">✦</span><span class="spark t">✦</span></div></div></div>
<section class=wrap id=agents><h2>Meet your agents</h2><p>Start with Update Radar or Renewal Reminder. Choose in-app alerts to skip Gmail permissions.</p><div class=grid id=cards></div></section>
<div class=band><section class=wrap id=how><h2>How it works</h2><div class=grid><div><h3>Pick an agent</h3><p>Try a sample alert and choose what you’d like to track.</p></div><div><h3>Set up agent</h3><p>Select your rule. For Update Radar, paste a public page link and pick keywords.</p></div><div><h3>Start monitoring</h3><p>Start the agent and review Google permissions. My agents shows the result even when nothing matches.</p></div></div></section></div>
<section class="wrap line" id=pricing><div><h2>All six agents are free</h2><p>Website and deadline alerts are open to everyone. Gmail and Calendar features are in private testing.</p></div><button class=btn onclick="setup(2)">Watch a page</button></section>
<div class=band><section class=wrap id=faq><h2>Frequently asked questions</h2><details open><summary>Can I start monitoring today?</summary><p>Sign in with Google to track applications and get in-app or browser alerts for websites and deadlines. Only invited test accounts can connect Gmail or Calendar during testing. Manual scripts are installed separately. Demos use examples. Timing depends on Google quotas and availability.</p></details><details><summary>What information do you collect?</summary><p>Manual scripts run in your Google account. Hosted mode stores your Google ID, email, encrypted refresh token and monitoring preferences in Neon. It processes message metadata or calendar events. Alert previews and page samples are encrypted. Check history and alerts are cleared after 30 days by scheduled cleanup. Optional browser push stores an encrypted subscription. Update Radar requests your selected public page. Delete your account under My agents to clear hosted data.</p></details><details><summary>How do I manage multiple agents?</summary><p>Use My agents for hosted monitors. For manual scripts, create one project per agent. Run stopLooma in that project to disable its checks. Review permissions in your Google account.</p></details></section></div></main>
<footer class=wrap><strong>Looma</strong><a href="#">Back to top</a></footer>
<dialog><div class=line><strong id=mode></strong><button id=close aria-label="Close" onclick="dlg.close()">×</button></div><div id=panel></div></dialog>
<script>
const periods=/*intervals*/[30,30,30,30,30,30];const agents=${JSON.stringify(agents)},dlg=document.querySelector('dialog'),panel=document.querySelector('#panel')
const paths=['M2 5H22V19H2Z M2 6L12 13L22 6','M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14','M21 9A10 10 0 1 1 15 3 M17 12A5 5 0 1 1 12 7 M12 12L21 3','M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4','M3 5H21V21H3Z M3 10H21M8 3V7M16 3V7','M4 17Q6 14 6 9A6 6 0 0 1 18 9Q18 14 20 17ZM10 20Q12 23 14 20']
function icon(i){return '<span class="icon c'+i+'"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg></span>'}
agents.forEach(([name,desc],i)=>{
const available=[2,5].includes(i)
cards.innerHTML+='<article class="card'+(available?' public':'')+'">'+icon(i)+'<span class="pill '+(available?'':'warn')+'">'+(available?'Open to everyone':'Google testing · Invite only')+'</span>'+'<h3>'+name+'</h3><p>'+desc+'</p><button onclick="demo('+i+')">Try demo</button><button class="btn outline" onclick="setup('+i+')">Set up agent</button></article>'
if(i<3)document.querySelector('.art').insertAdjacentHTML('beforeend','<div class="note n'+i+'">'+icon(i)+'<div><b>'+['Urgent email','Follow-up due','Update found'][i]+'</b><small>'+['Client proposal','Today, 2 PM','New job listing'][i]+'</small></div></div>')
})
function picker(i,fn){return '<label>Agent<select onchange="'+fn+'(+this.value)">'+agents.map((a,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+a[0]+'</option>').join('')+'</select></label>'}
function openPanel(title,content){document.querySelector('#mode').textContent=title;panel.innerHTML=content;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function demo(i){openPanel('Demo · Sample data',picker(i,'demo')+'<div class=sample>'+icon(i)+'<h3>'+agents[i][0]+'</h3>'+agents[i][3]+'</div><button class=text onclick="demo('+((i+1)%6)+')">Next example</button><button class=btn onclick="setup('+i+')">Set up this agent</button>')}
function install(){
  stopLooma()
  checkLooma()
  ScriptApp.newTrigger('checkLooma').timeBased().everyMinutes(intervalMinutes).create()
}
function stopLooma(){
  ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='checkLooma').forEach(t=>ScriptApp.deleteTrigger(t))
}
function checkLooma(){
  const lock=LockService.getScriptLock()
  if(!lock.tryLock(1000))return
  try{
    const db=PropertiesService.getScriptProperties()
    const now=new Date()
    const me=Session.getEffectiveUser().getEmail()
    if(!me)throw Error('Run this project from your own Google account.')
    const result=scan(db,now,me)
    if(!result)return
    const [key,body]=result
    if(db.getProperty('last')===key)return
    if(body)MailApp.sendEmail(me,'[Looma] '+title,body.slice(0,6000))
    db.setProperty('last',key)
  }finally{lock.releaseLock()}
}
const scans=[
function scan(db,now,me){
 const items=GmailApp.search('in:inbox is:unread newer_than:1d -from:me',0,50).map(t=>t.getMessages().pop()).filter(m=>m.isUnread()&&m.isInInbox()&&!m.getSubject().startsWith('[Looma]')&&(setting===0?m.getFrom().toLowerCase().includes(value.toLowerCase()):setting===1?/deadline|reschedul|postpon|moved to/i.test(m.getSubject()):/urgent|asap|immediate|action required|time sensitive/i.test(m.getSubject())))
 return [items.map(m=>m.getId()).join(','),items.map(m=>m.getFrom()+' • '+m.getSubject()).join('\n')]
},
function scan(db,now,me){
 const days=[1,3,7][setting]
 const threads=GmailApp.search('in:sent newer_than:30d -subject:Looma',0,50)
 const items=threads.map(t=>t.getMessages().pop()).filter(m=>!m.isDraft()&&m.getFrom().toLowerCase().includes(me.toLowerCase())&&now-m.getDate()>=days*86400000)
 return [items.map(m=>m.getId()).join(','),items.map(m=>'Waiting '+Math.floor((now-m.getDate())/86400000)+' days • '+m.getSubject()).join('\n')]
},
function scan(db,now,me){
 const r=UrlFetchApp.fetch(value,{followRedirects:false,muteHttpExceptions:true})
 if(r.getResponseCode()!==200)throw Error('Use a public, direct HTTPS page that allows automated access.')
 const body=r.getContentText().replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
 if(!body)throw Error('No readable page content.')
 const key=Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,body))
 return [key,db.getProperty('last')?'Page text changed. Review the update at '+value:'']
},
function scan(db,now,me){
 const tz=Session.getScriptTimeZone()
 if(Number(Utilities.formatDate(now,tz,'H'))<[8,13,18][setting])return
 const day=Utilities.formatDate(now,tz,'yyyy-MM-dd')
 if(db.getProperty('last')===day)return
 const items=GmailApp.search('in:inbox is:unread newer_than:1d -from:me',0,20)
 return [day,'Unread threads from the last day (up to 20)\n'+(items.map(t=>t.getFirstMessageSubject()).join('\n')||'No unread threads.')]
},
function scan(db,now,me){
 const end=new Date(+now+[1,3,7][setting]*86400000)
 const events=CalendarApp.getDefaultCalendar().getEvents(now,end).filter(e=>!e.isAllDayEvent()).sort((a,b)=>a.getStartTime()-b.getStartTime())
 const clashes=[]
 for(let i=0;i<events.length;i++)for(let j=i+1;j<events.length&&events[j].getStartTime()<events[i].getEndTime();j++){
   clashes.push(events[i].getTitle()+' overlaps '+events[j].getTitle()+' at '+events[j].getStartTime())
 }
 const body=clashes.join('\n')
 return [Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,body)),body]
},
function scan(db,now,me){
 const left=Math.ceil((Date.parse(value+'T00:00:00Z')-Date.parse(Utilities.formatDate(now,Session.getScriptTimeZone(),'yyyy-MM-dd')+'T00:00:00Z'))/86400000)
 if(left<0||left>[1,3,7][setting])return
 return [value,'Your renewal is due on '+value+'. Check your subscription before it renews.']
}]
let profile={loading:true},poll,version=0,notice=''
const accountBtn=document.querySelector('#accountBtn'),board=document.querySelector('#board')
async function request(path,data){
 const r=await fetch('/api/'+path,{cache:'no-store',signal:AbortSignal.timeout(90000),...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})})
 if(!r.ok)throw Error(r.status===409?'Rule changed or limit reached. Refresh and try again.':r.status===429?'Already checking or recently checked. Try again in a minute.':r.status===403?'Session or access expired. Reload and reconnect Google.':r.status===400?'Check the address, URL or date and try again.':'Request failed. Refresh to see the latest status.')
 return r.json()
}
function el(parent,tag,value,cls){
 const node=document.createElement(tag);node.textContent=value;node.className=cls||'';parent.append(node);return node
}
function action(parent,label,fn,cls='text'){
 const b=el(parent,'button',label,cls)
 b.type='button'
 b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){alert(e.message)}finally{b.disabled=false}}
 return b
}
function dashboard(){
 if(profile.loading)return
 if(!profile.ready)return init()
 if(!profile.email){location.href='/auth/google';return}
 if(dlg.open)dlg.close()
 board.scrollIntoView({behavior:'instant'})
}
const stamp=v=>new Date(v).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
function enabled(j){return (j.mail===false?profile.basic:profile.allowed)?.[j.agent]}
async function feed(alerts){
 const {rows}=await request('history',{alerts})
 openPanel(alerts?'Notifications':'Activity history','')
 if(!rows.length)el(panel,'p',alerts?'No alerts yet. Try a test notification.':'Completed checks will appear here.')
 if(alerts&&rows.some(r=>r.unread))action(panel,'Mark all read',async()=>{
  await request('read',{before:rows[0].created});await refresh();await feed(true)
 })
 for(const r of rows){
  const box=el(panel,'div','','entry')
  el(box,'small',stamp(r.created)+(r.unread?' · Unread':''))
  el(box,'h3',r.agent===-1?'Test':agents[r.agent][0]+' · Rule '+(r.slot+1))
  el(box,'strong',r.status)
  if(r.body)el(box,'p',r.body)
 }
}
async function browserAlerts(){
 if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window))return alert('Browser push is unavailable here. Your in-app alerts still work.')
 const permission=await Notification.requestPermission()
 if(permission!=='granted')return alert('Notifications are off. You can allow them in your browser settings.')
 await navigator.serviceWorker.register('/sw.js')
 const reg=await navigator.serviceWorker.ready
 const {key}=await request('push-key',{})
 const current=await reg.pushManager.getSubscription()
 const sub=current||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})
 await request('device',sub.toJSON())
 alert('Push enabled for this browser. Use Test notification to check delivery.')
}
function deliveries(){
 openPanel('Delivery settings','')
 el(panel,'p','Every rule saves alerts here. Edit a rule to choose email delivery. Browser push shows a private notice without message details.')
 action(panel,'Enable browser push',browserAlerts,'btn')
 action(panel,'Disable on this browser',async()=>{
  const reg=await navigator.serviceWorker?.getRegistration()
  const sub=await reg?.pushManager?.getSubscription()
  if(sub){await request('device',{endpoint:sub.endpoint,remove:true});await sub.unsubscribe()}
  alert('Push is off on this browser.')
 },'btn outline')
 action(panel,'Test notification',async()=>{
  const email=profile.allowed[5]&&confirm('Also send one test email to '+profile.email+'? Cancel to test only in-app and push.')
  const result=await request('test',{email:!!email})
  await refresh()
  el(panel,'p',result.status+' · Push accepted by '+result.pushed+' service(s). Check Notifications and your device.','hint')
 },'btn')
 el(panel,'p','Only enable push on a personal device. Turn it off here before sharing this browser.','hint')
}
async function applications(data={}){
 const {rows}=await request('applications',data)
 openPanel('Applications','')
 el(panel,'p','Track up to 100 opportunities. Dates here are for planning. Choose Remind me to start a deadline alert.')
 function edit(item={}){
  openPanel('Track application','<form><label>Company & role<input name="roleName" required maxlength=120></label><label>Stage<select name="stage"><option>Saved</option><option>Applied</option><option>Assessment</option><option>Interview</option><option>Offer</option><option>Closed</option></select></label><label>Next action date<input type=date name="nextDate"></label><label>Official link (optional)<input name="source" type=url pattern="https://.*" maxlength=500></label><button class=btn>Save application</button></form>')
  const f=panel.querySelector('form')
  f.roleName.value=item.name||'';f.stage.value=item.stage||'Saved';f.nextDate.value=item.date||'';f.source.value=item.link||''
  f.onsubmit=async e=>{
   e.preventDefault()
   const b=f.querySelector('button');b.disabled=true
   try{await applications({id:item.id,item:{name:f.roleName.value,stage:f.stage.value,date:f.nextDate.value,link:f.source.value}})}catch(ex){alert(ex.message);b.disabled=false}
  }
 }
 action(panel,'Add application',()=>edit(),'btn')
 for(const r of rows.sort((a,b)=>(a.date||'z').localeCompare(b.date||'z'))){
  const entry=el(panel,'div','','entry')
  el(entry,'small',r.stage+(r.date?' · '+r.date:''))
  el(entry,'h3',r.name)
  const bar=el(entry,'div','','bar')
  action(bar,'Edit',()=>edit(r))
  if(r.link){const a=el(bar,'a','Open link','text');a.href=r.link;a.target='_blank';a.rel='noopener noreferrer'}
  if(r.date)action(bar,'Remind me',()=>setup(5,{agent:5,detail:r.date,label:r.name.slice(0,80),choice:1}))
  if(r.link)action(bar,'Watch page',()=>setup(2,{agent:2,detail:r.link,label:r.name.slice(0,80),choice:0}))
  action(bar,'Delete',()=>confirm('Delete application? Separate monitors will keep running.')&&applications({id:r.id,remove:true}),'remove')
 }
}
function toolsBar(jobs){
 const stats=profile.stats||{}
 const top=el(board,'div','','metrics')
 for(const [title,v] of [['Running',jobs.filter(j=>j.active).length],['Checks · 7 days',stats.checks],['Alerts · 7 days',stats.alerts]]){
  const block=el(top,'div','')
  el(block,'small',title);el(block,'b',v??0)
 }
 const links=el(board,'div','','bar quick')
 action(links,'Notifications'+(stats.unread?' ('+stats.unread+')':''),()=>feed(true))
 action(links,'Activity',()=>feed(false))
 action(links,'Delivery & test',deliveries)
 action(links,'Applications',()=>applications())
 action(links,'Watch a page',()=>setup(2))
 action(links,'Add deadline',()=>setup(5))
 action(links,'Copy invite link',async()=>{
  const link=location.origin+'/'
  try{await navigator.clipboard.writeText(link);notice='Link copied. Anyone with a Google account can join for website alerts, deadlines and applications.';renderBoard()}
  catch{prompt('Copy this public link',link)}
 })
 if(jobs.some(j=>j.active&&!enabled(j)||j.status.includes('reconnect Google')||j.status.includes('Reconnect Google')))el(board,'div','Google needs attention. Use Reconnect on the affected rule.','notice warn')
 else if(jobs.some(j=>j.mail||![2,5].includes(j.agent))&&(!profile.linked||Date.now()-Date.parse(profile.linked)>6*86400000))el(board,'div','Google test access can expire after a week. If checks fail, reconnect from the rule.','notice warn')
}

function renderBoard(){
 board.replaceChildren()
 board.hidden=!profile.email
 if(!profile.email)return
 const jobs=profile.jobs
 const bar=el(board,'div','','bar')
 el(bar,'h2','My agents')
 action(bar,'Refresh',()=>refresh())
 action(bar,'Sign out',()=>leave(false))
 el(board,'p',profile.email+' · Local time · Up to five rules per agent')
 toolsBar(jobs)
 if(notice)el(board,'div',notice,'notice')
 if(!jobs.length){
  const empty=el(board,'div','','empty')
  el(empty,'h3','Choose your first task')
  el(empty,'p','Your account is ready. Start with in-app alerts or track applications without connecting Gmail.')
  action(empty,'Watch a website',()=>setup(2),'btn')
  action(empty,'Set a reminder',()=>setup(5),'btn')
  action(empty,'Track applications',()=>applications(),'btn')
  action(empty,'Browse all agents',()=>location.hash='agents')
 }
 const list=el(board,'div','','jobs')
 for(const j of jobs){
  const i=j.agent, busy=j.status==='Checking now'&&Date.parse(j.due)>Date.now()
  const failed=j.status.startsWith('Check failed')||j.status.includes('Email failed')||!enabled(j)
  const late=j.active&&Date.now()-Date.parse(j.due)>600000
  const box=el(list,'article','','job')
  const title=el(box,'div','','bar')
  title.insertAdjacentHTML('afterbegin',icon(i))
  el(title,'h3',agents[i][0]+' · '+(j.slot+1))
  if(j.options.label)el(box,'strong',j.options.label)
  el(box,'small',(j.mail?'In-app + email':'In-app')+(j.options.keyword?' · '+j.options.keyword:''))
  el(title,'span',!j.active?'Paused':failed?'Needs attention':busy?'Checking':late?'Delayed':'Active','pill'+(!j.active||failed||late?' warn':''))
  el(box,'p',agents[i][j.choice+4]+(j.detail?' · '+j.detail:'')+([3,5].includes(i)?' · '+j.zone:''))
  el(box,'strong',enabled(j)?j.status:'Reconnect Google to check this agent')
  el(box,'small','Last check · '+(j.checked?stamp(j.checked):'No completed checks yet'))
  if(j.active)el(box,'small',busy?'Check in progress':late?'Overdue since '+stamp(j.due)+' · Try Check now':Date.parse(j.due)<=Date.now()?'Next check · Due now':'Next check expected · '+stamp(j.due))
  const controls=el(box,'div','','bar actions')
  async function change(path,extra={}){
   notice=''
   await request(path,{agent:i,slot:j.slot,...extra})
   await refresh()
  }
  if(j.active&&enabled(j))action(controls,'Check now',async()=>{box.querySelector('strong').textContent='Checking…';try{await change('check')}catch(e){await refresh();throw e}}).disabled=busy
  if(j.mail||![2,5].includes(i))action(controls,'Reconnect',()=>setup(i,null,true,j.slot))
  action(controls,'Edit',()=>setup(i,null,false,j.slot))
  action(controls,j.active?'Pause':'Resume',()=>change('toggle',{active:!j.active}))
  action(controls,'Remove',()=>confirm('Remove '+agents[i][0]+' and its saved rule?')&&change('remove'),'remove')
 }
 if(jobs.length)action(board,'Add another agent',()=>location.hash='agents','btn')
 action(board,'Delete account',()=>leave(true),'remove')
}
async function refresh(){
 const gen=++version
 clearTimeout(poll)
 let data
 try{data=await request('me')}catch{
  if(gen!==version)return
  board.hidden=false;board.textContent='Unable to load your agents. '
  action(board,'Retry',()=>init())
  accountBtn.textContent='Retry connection';profile={};return false
 }
 if(gen!==version)return
 profile=data
 accountBtn.textContent=profile.email?'My agents':'Sign in with Google'
 renderBoard()
 document.querySelectorAll('#cards .outline').forEach((b,i)=>b.textContent=profile.jobs?.some(j=>j.agent===i)?'Add rule':'Set up agent')
 if(profile.email){
  const waiting=profile.jobs.some(j=>j.active&&(!j.checked||j.status==='Checking now')&&Date.parse(j.due)>Date.now()-60000)
  poll=setTimeout(()=>{if(!document.hidden)refresh()},waiting?3000:60000)
 }
 return true
}
async function leave(remove){
 if(remove&&!confirm('Delete your Looma account, hosted monitors and saved Google connection?'))return
 await request(remove?'disconnect':'logout',{});location.replace('/')
}
accountBtn.onclick=dashboard
function remember(data){try{sessionStorage.setItem('setup',JSON.stringify({...data,time:Date.now()}))}catch{}}
function restore(){try{const d=JSON.parse(sessionStorage.getItem('setup'));sessionStorage.removeItem('setup');if(d&&Date.now()-d.time<600000)return d}catch{}}
async function init(){
 if(!await refresh())return
 const params=new URLSearchParams(location.search)
 if(location.search)history.replaceState(null,'','/')
 if(params.has('auth')){
  const d=restore()
  openPanel('Google connection incomplete','<p>Basic sign-in is open. Gmail and Calendar permissions need a tester invitation. You can still use website and deadline alerts without them.</p>')
  if(!profile.email)action(panel,'Sign in with Google',()=>location.href='/auth/google','btn')
  action(panel,'Watch a website',()=>setup(2),'btn outline')
  if(d)action(panel,'Retry setup',()=>setup(d.agent,d),'btn')
 }else if(profile.email){
  const v=params.get('resume')??params.get('setup')
  if(/^[0-5]$/.test(v))setup(+v,restore())
  else if(params.has('started')){
   restore()
   const job=profile.jobs.find(j=>String(j.agent)===params.get('started'))
   if(job&&job.active){notice=agents[job.agent][0]+' saved. Check the result below.';renderBoard()}
   dashboard()
  }else if(params.has('dashboard'))dashboard()
 }
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&profile.email)refresh()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
init()
function setup(i,draft=null,reconnect=false,editing=draft?.edit?draft.slot:null){
if(profile.loading){
 openPanel('Loading your settings','<p>Checking your Google connection…</p>')
 refresh().then(()=>{if(dlg.open&&!profile.loading)setup(i,draft,reconnect,editing)})
 return
}
const labels=['Sender to watch','','Public HTTPS page','','','Renewal date']
const notes=['Checks the latest message in up to 50 unread inbox threads from the last 24 hours. Matches a sender or subject keywords.','Checks up to 50 recent sent threads from the last 30 days for unanswered messages. Some messages may need no reply.','Alerts when the page text changes. The first run saves a baseline. Use a public, static page without private tokens.','Summarises up to 20 unread thread subjects once a day. Hosted briefs also include recent alert counts and upcoming application dates.','Checks for overlapping timed events on your primary calendar.','Sends one reminder for the date you enter, using your selected time zone.']
openPanel('Free setup',picker(i,'setup')+'<p>'+notes[i]+'</p><form><label>Watch for<select name=pref>'+agents[i].slice(4).map((s,j)=>'<option value="'+j+'">'+s+'</option>').join('')+'</select></label>'+(labels[i]?'<label id=extra>'+labels[i]+'<input required maxlength=500 type="'+(i===0?'email':i===2?'url':'date')+'" name=detail></label>':'')+'<button class=btn>Generate script</button></form><p>Manual scripts run in your Google account every '+periods[i]+' minutes after installation. Alerts go to your email.</p>')
const f=panel.querySelector('form')
if(i===0)f.pref.onchange=()=>{f.detail.disabled=f.pref.value!=='0';f.detail.parentNode.style.display=f.detail.disabled?'none':'block'}
if(i===5)f.detail.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
const existing=(profile.jobs||[]).filter(j=>j.agent===i)
const job=existing.find(j=>j.slot===editing)
const prior=draft?.agent===i?draft:job
const slot=job?.slot??[0,1,2,3,4].find(n=>!existing.some(j=>j.slot===n))
if(prior){f.pref.value=String(prior.choice??0);if(f.detail)f.detail.value=prior.detail||'';f.pref.onchange?.()}
if(i===0){
 f.detail.placeholder='sender@example.com'
 el(f.detail.parentNode,'small','Enter the sender you want to track. Messages you send yourself are excluded.')
}
const hosted=el(f,'div','','prefs')
const labelInput=el(el(hosted,'label','Rule name (optional)'),'input','')
labelInput.maxLength=80;labelInput.value=prior?.options?.label||prior?.label||''
let keywords
if(i===2){
 keywords=el(el(hosted,'label','Keywords (optional, comma-separated)'),'input','')
 keywords.maxLength=100;keywords.placeholder='internship, shortlisted, last date'
 keywords.value=prior?.options?.keyword||prior?.keyword||''
 el(hosted,'small','Track lines matching any keyword, including links to PDFs. The first check sets a baseline. PDF contents and sign-in pages are excluded.')
 const templates=el(hosted,'div','','bar actions')
 for(const [name,terms] of [['Internships','internship,interns,trainee'],['Exams','admit card,result,registration'],['Scholarships','scholarship,fellowship']]){
  action(templates,name,()=>{keywords.value=terms;if(!labelInput.value)labelInput.value=name})
 }
}
const delivery=el(el(hosted,'label','Hosted delivery'),'select','')
for(const [key,name] of [['app','In-app + enabled browser alerts'],['mail','Also send email to my Gmail']]){
 const o=el(delivery,'option',key==='mail'?'Also send email · Testers only':name);o.value=key
}
delivery.value=(prior?.mail??![2,5].includes(i))?'mail':'app'
const manual=f.querySelector('button')
manual.textContent='Generate manual script (no hosted options)';manual.type='submit'

const manualSubmit=manual
if(profile.ready){
 f.insertBefore(hosted,manual)
 const info=el(f,'p','','hint')
 const alternate=action(f,'No invite? Watch a website instead',()=>setup(2))
 f.insertBefore(alternate,manual)
 f.insertBefore(info,manual)
 const button=document.createElement('button')
 button.className='btn';button.type='submit'
 function explain(){
  const mail=delivery.value==='mail'
  const basic=[2,5].includes(i)&&!mail
  const connected=basic||((mail?profile.allowed:profile.basic)?.[i]&&!reconnect)
  alternate.hidden=basic||connected||[2,5].includes(i)
  info.textContent='Checks start now and repeat about every 30 minutes. '+(basic?'Basic sign-in only. No Gmail permission needed.':'Google testers only. Requires '+[([0,1,3].includes(i)?'Gmail read':i===4?'Calendar read':''),mail?'Gmail send':''].filter(Boolean).join(' and ')+'.')
  button.disabled=slot===undefined
  button.textContent=button.disabled?'Five rules saved · Edit an existing rule':!profile.email?(basic?'Sign in with Google':'Tester sign-in'):connected?(job?'Save and restart':'Start monitoring'):(reconnect?'Reconnect and restart':'Connect Google and start')
 }
 delivery.onchange=explain;explain()
 f.insertBefore(button,manual)
 manual.className='text manual'
 const error=el(f,'p','','err');error.role='alert'
 f.onsubmit=async e=>{
  e.preventDefault()
  if(e.submitter===manualSubmit)return script(e)
  if(button.disabled)return
  const data={agent:i,slot,edit:!!job,mail:delivery.value==='mail',keyword:keywords?.value||'',label:labelInput.value,choice:+f.pref.value,detail:f.detail&&!f.detail.disabled?f.detail.value.trim():'',zone:Intl.DateTimeFormat().resolvedOptions().timeZone,reconnect}
  if(i===0&&data.choice===0&&profile.email&&data.detail.toLowerCase()===profile.email.toLowerCase()){
   error.textContent='Enter the sender you want to track. You already receive alerts at this address. To watch any sender, choose Urgent subject keywords.'
   f.detail.focus()
   return
  }
  if(!profile.email){remember(data);location.href='/auth/google?resume='+i;return}
  const label=button.textContent
  button.disabled=true;button.textContent='Starting…';error.textContent=''
  try{
   const result=await request('start',data)
   if(result.authorize){remember(data);location.href=result.authorize;return}
   notice=agents[i][0]+' saved. Check the result below.'
   dlg.close()
   await refresh()
   board.scrollIntoView({behavior:'instant'})
  }catch(ex){button.disabled=false;button.textContent=label;error.textContent=ex.message}
 }
}else{
 f.onsubmit=script
 action(panel,'Reload hosted setup',()=>location.reload())
}
function script(e){
 e.preventDefault()
 const value=f.detail&&!f.detail.disabled?f.detail.value:''
 if(i===2&&!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:[/?#]|$)/i.test(value)){f.detail.setCustomValidity('Enter a public https:// address');f.detail.reportValidity();f.detail.oninput=()=>f.detail.setCustomValidity('');return}
 const code='const intervalMinutes='+periods[i]+', title='+JSON.stringify(agents[i][0])+', setting='+Number(f.pref.value)+', value='+JSON.stringify(value)+'\n'+[install,stopLooma,checkLooma,scans[i]].join('\n')
 openPanel('Install '+agents[i][0],'<p>Review the script. It needs '+(i===2?'external page access':i===4?'calendar access':i===5?'a scheduled trigger':'Gmail access, which can include permission to modify mail')+' and permission to send email to your own account.</p><textarea readonly aria-label="Google Apps Script" style="width:100%;height:110px;margin-top:12px"></textarea><button class=btn id=copyCode>Copy script</button><ol style="line-height:1.45"><li>Open a new Google Apps Script project.</li><li>Replace the starter code, save and run <b>install</b>. Review Google’s permission prompt.</li><li>Confirm a successful execution and check Triggers for <b>checkLooma</b>.</li></ol><a class="btn outline" href="https://script.google.com/home/projects/create" target="_blank" rel="noopener noreferrer">Open Google Apps Script</a><p>Run <b>stopLooma</b> to stop checks. Use a separate project for each agent.</p>')
 const t=panel.querySelector('textarea');t.value=code
 panel.querySelector('#copyCode').onclick=async function(){try{await navigator.clipboard.writeText(code);this.textContent='Copied'}catch{t.select();this.textContent='Select and copy manually'}}
}
}
const c=document.querySelector('canvas').getContext('2d')
function oval(x,y,w,h,color,angle=0){c.beginPath();c.ellipse(x,y,w,h,angle,0,7);c.fillStyle=color;c.fill()}
function grad(x,y,r,...colors){let g=c.createRadialGradient(x,y,0,x,y,r);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g}
function arc(r,width,color,y){c.beginPath();c.arc(450,y,r,Math.PI,2*Math.PI);c.lineWidth=width;c.strokeStyle=color;c.stroke()}
arc(311,63,'#392073',451);arc(314,49,'#8353ef',446);arc(322,23,'#ae89ff',442);arc(329,6,'#e6d9ff',441)
oval(450,494,302,287,grad(371,335,442,'#49455e','#171424','#090812'))
for(let k=0;k<80000;k++){
let a=Math.random()*6.283,r=Math.sqrt(Math.random()),x=Math.cos(a),y=Math.sin(a),u=450+x*299*r,v=494+y*283*r,l=Math.random()*33+3
let n=14+Math.random()*42-16*y-10*x
c.strokeStyle='rgba('+n+','+(n-2)+','+(n+18)+',.38)';c.lineWidth=Math.random()*2+.6;c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(u+l*x*.7,v+l*y*.7,u+l*x+Math.sin(v/20)*9,v+l*y+6);c.stroke()}
for(let s of [-1,1]){
const x=450+s*314
oval(x,493,68,123,'#341c72',s*-.14)
oval(x+s*13,490,64,117,grad(x-24,413,174,'#e2d0ff','#9d70ff','#5426ca','#271174'),s*-.14)
oval(x+s*39,488,33,86,grad(x+s*30,440,130,'#bd9cff','#8454ef','#5123ba'),s*-.14)
let eye=422+s*83
oval(eye,465,46,70,grad(eye-12,445,101,'white','white','#c2b9e2'))
oval(eye-9,467,24,39,'#110e22');oval(eye-16,449,8,11,'white')
}
c.beginPath();c.moveTo(399,543);c.quadraticCurveTo(423,573,447,543);c.lineWidth=9;c.lineCap='round';c.strokeStyle='white';c.stroke()
</script></html>`

