const agents=[
['Inbox Watcher','Flags urgent emails from people you care about and filters out routine noise.','mail','A client moved tomorrow’s deadline to 4 PM.','Important senders','Deadline changes','Urgent subject keywords'],
['Follow-up Tracker','Keeps track of unanswered threads and reminds you when it’s time to follow up.','clock','Your proposal to Mira has been waiting for a reply for 3 days.','After 24 hours','After 3 days','After a week'],
['Update Radar','Checks public pages for changes to job listings, prices and availability.','radar','A remote developer role just opened on your watchlist.','Any page text change'],
['Daily Brief','Collects unread Gmail subject lines in one daily email.','sun','Two client replies, one invoice due today and a meeting at noon.','8 AM','1 PM','6 PM'],
['Calendar Guard','Spots overlapping meetings on your primary Google Calendar.','calendar','Your 2 PM design review overlaps with the team check-in.','Next 24 hours','Next 3 days','Next week'],
['Renewal Reminder','Reminds you by email before a renewal date you choose.','bell','Your design subscription renews in three days.','One day ahead','Three days ahead','One week ahead']]
export default {async fetch(req,env){
const path=new URL(req.url).pathname
if(path!=='/')return new Response(null,{status:404})
return new Response(html.replace("/*intervals*/[30,30,30,30,30,30]",JSON.stringify(env?.periods??Array(6).fill(30))),{headers:{'Content-Type':'text/html;charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; connect-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}})
}}
const html=String.raw`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Looma | 24/7 personal agents</title>
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:30px}body{margin:0;color:#191726;font:16px Arial,sans-serif;--v:#6744eb}a,button{color:inherit;text-decoration:none;cursor:pointer}button,input,select{font:inherit}button{border:none;background:none;padding:0}header,nav,.row,.btn,.brand,.line,footer{display:flex;align-items:center}header,footer,.line{justify-content:space-between}.wrap{width:min(1160px,88%);margin:auto}header{height:82px}.brand{font-size:27px;font-weight:bold;letter-spacing:-1.4px;gap:9px}.logo{display:flex;gap:3px;align-items:center;transform:rotate(27deg)}.logo i{width:8px;height:24px;background:var(--v);border-radius:10px}.logo i:nth-child(2){height:36px}.logo i:last-child{height:18px}nav{gap:38px;font-size:15px}nav a:hover,summary:hover{color:var(--v)}.btn{gap:10px;justify-content:center;background:var(--v);color:white;padding:17px 25px;border-radius:30px;font-size:15px;font-weight:600;transition:.2s}.btn:hover{transform:translateY(-2px);box-shadow:0 7px 18px #4939aa26}header .btn{padding:13px 22px;background:#1a1824}.outline{background:white;color:#211f30;border:1px solid #dcd9ea}.hero{background:radial-gradient(ellipse 52% 94% at 78% 55%,#d6c5ff 0%,#eee9ff 60%,transparent 100%),linear-gradient(105deg,#fcfbff,#f4f1ff);overflow:hidden;border-block:1px solid #efedf7}.hero .wrap{display:grid;grid-template-columns:49% 51%;align-items:center;min-height:570px;padding-block:44px}.tag{color:#6244cd;font-size:13px;letter-spacing:1.6px;font-weight:bold;display:flex;align-items:center;gap:9px}h1,h2,h3,p{margin:0}h1{font-size:clamp(52px,5.55vw,82px);letter-spacing:-.069em;line-height:1.02;margin:23px 0}h1 span{color:var(--v)}p{line-height:1.58;color:#615f70}.copy p{font-size:19px;max-width:468px}.row{gap:14px;margin-top:30px}.art{position:relative;aspect-ratio:1.22;width:100%;isolation:isolate}.art canvas{position:absolute;width:77%;left:11%;top:1%;filter:drop-shadow(0 23px 16px #40249b30)}.orbit{position:absolute;inset:16% 0;border:1.5px solid #ffffffcd;border-radius:50%;transform:rotate(-22deg)}.orbit.b{transform:rotate(33deg);inset:13% 4%;border-style:dashed}.note{position:absolute;background:#fff;box-shadow:0 12px 35px #412b8720;border-radius:17px;padding:14px 18px 14px 14px;display:flex;gap:12px;align-items:center;font-size:15px;letter-spacing:-.3px}.note small{display:block;font-size:13px;color:#6c687b;margin-top:4px;letter-spacing:0}.n0{top:12%;left:0;transform:rotate(-6deg)}.n1{top:33%;right:-5%;transform:rotate(6deg)}.n2{bottom:6%;left:9%;transform:rotate(4deg)}.icon{display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:#ede7ff;color:#7043ec}.note .icon{width:40px;height:40px;border-radius:12px}.c1,.c4{background:#ffeadc;color:#eb712c}.c2,.c5{background:#d8f7ef;color:#168970}.spark{position:absolute;color:#7c56ed;font-size:44px;top:4%;right:25%}.spark.s{top:61%;left:4%;font-size:32px}.spark.t{top:80%;right:11%;color:white}
section.wrap{padding-block:74px}h2{font-size:clamp(34px,3.4vw,50px);letter-spacing:-.055em;margin:0 0 12px}h3{font-size:23px;letter-spacing:-.8px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:32px}.card{border:1px solid #e6e3ee;padding:26px;border-radius:23px;display:flex;flex-direction:column;align-items:start;gap:17px}.card:hover{border-color:#bdb0fc}.card p{flex:1}.card button,.text{color:var(--v);font-weight:600}.band{background:#f6f4ff}.line{gap:20px}details{border-bottom:1px solid #e4e1ef;padding:22px 0}summary{cursor:pointer;font-weight:bold;font-size:18px}details p{margin-top:15px}footer{border-top:1px solid #eee;padding:30px 0}dialog{max-height:90vh;overflow:auto;border:none;border-radius:24px;padding:34px;width:min(440px,92%);color:inherit}dialog::backdrop{background:#18132b88;backdrop-filter:blur(5px)}dialog h3{margin:18px 0 10px}dialog p,label{font-size:15px}input,select{width:100%;background:white;border:1px solid #d6d2e4;border-radius:12px;padding:12px;color:inherit;margin-top:8px}label,dialog .btn{display:block;margin-top:18px;width:100%}.sample{background:#f4f2ff;padding:20px;border-radius:16px;margin:20px 0;line-height:1.5}#close{font-size:28px}#error{color:#a93338}
@media(max-width:900px){nav{gap:15px}.hero .wrap{grid-template-columns:1fr}.copy{text-align:center}.tag,.row{justify-content:center}.copy p{margin:auto}.art{max-width:540px;margin:auto}.grid{grid-template-columns:1fr 1fr}.n1{right:0}}
@media(max-width:660px){header{height:70px}nav{display:none}.grid{grid-template-columns:1fr}.btn{padding:15px;font-size:14px}.row{gap:8px}.copy p{font-size:17px}h1{font-size:clamp(41px,11.4vw,60px)}.art{margin-top:22px}.note{font-size:12px;padding:9px;gap:6px;border-radius:12px}.note small{font-size:11px}.note .icon{width:28px;height:28px}.note svg{width:18px}.n0{left:-5%}.n1{right:-6%;top:25%}.n2{left:0;bottom:2%}.hero .wrap{padding-bottom:22px}section.wrap{padding-block:46px}.line:not(dialog .line){align-items:start;flex-direction:column}.spark{font-size:28px}.brand{font-size:23px}}
</style>
<header class=wrap><a class=brand href="#"><span class=logo><i></i><i></i><i></i></span>Looma</a><nav><a href="#agents">Agents</a><a href="#how">How it works</a><a href="#pricing">Free access</a><a href="#faq">FAQ</a></nav><button class=btn id=accountBtn>Get started</button></header>
<main><div class=hero><div class=wrap><div class=copy><div class=tag>✦ &nbsp;FREE PERSONAL AGENTS</div><h1>Stay in the loop.<br><span>Go offline.</span></h1><p>Personal agents watch your inbox, track follow-ups and flag important updates while you’re away from your screen.</p><div class=row><a href="#agents" class=btn>Explore agents</a><button class="btn outline" onclick="demo(0)"><svg width="16" height="16" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8L3 15Z"/></svg>See demo</button></div></div>
<div class=art aria-hidden=true><div class=orbit></div><div class="orbit b"></div><canvas width=900 height=900></canvas><span class=spark>✦</span><span class="spark s">✦</span><span class="spark t">✦</span></div></div></div>
<section class=wrap id=agents><h2>Meet your agents</h2><p>Choose the tasks you’d like to hand off.</p><div class=grid id=cards></div></section>
<div class=band><section class=wrap id=how><h2>How it works</h2><div class=grid><div><h3>Pick an agent</h3><p>Try a sample alert and choose what you’d like to track.</p></div><div><h3>Set up agent</h3><p>Choose your settings. When Google sign-in is available, connect your account or use a manual script.</p></div><div><h3>Approve access</h3><p>Review Google permissions and save your hosted monitor, or run install in your own Google Apps Script project.</p></div></div></section></div>
<section class="wrap line" id=pricing><div><h2>All six agents are free</h2><p>Choose as many agents as you like. No subscription or payment details required.</p></div><button class=btn onclick="setup(0)">Set up an agent</button></section>
<div class=band><section class=wrap id=faq><h2>Frequently asked questions</h2><details open><summary>Can I start monitoring today?</summary><p>Yes. Install a script in your Google account to start checks. Demos use examples. Timing depends on Google quotas and availability.</p></details><details><summary>What information do you collect?</summary><p>Manual scripts run in your Google account. Hosted mode stores your Google ID, email, encrypted refresh token and monitoring preferences in Neon. It processes message metadata or calendar events for alerts and stores a change fingerprint and check status. Update Radar requests your selected public page. Delete your account under My agents to clear hosted data.</p></details><details><summary>How do I manage multiple agents?</summary><p>Use My agents for hosted monitors. For manual scripts, create one project per agent. Run stopLooma in that project to disable its checks. Review permissions in your Google account.</p></details></section></div></main>
<footer class=wrap><strong>Looma</strong><a href="#">Back to top</a></footer>
<dialog><div class=line><strong id=mode></strong><button id=close aria-label="Close" onclick="dlg.close()">×</button></div><div id=panel></div></dialog>
<script>
const periods=/*intervals*/[30,30,30,30,30,30];const agents=${JSON.stringify(agents)},dlg=document.querySelector('dialog'),panel=document.querySelector('#panel')
const paths=['M2 5H22V19H2Z M2 6L12 13L22 6','M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14','M21 9A10 10 0 1 1 15 3 M17 12A5 5 0 1 1 12 7 M12 12L21 3','M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4','M3 5H21V21H3Z M3 10H21M8 3V7M16 3V7','M4 17Q6 14 6 9A6 6 0 0 1 18 9Q18 14 20 17ZM10 20Q12 23 14 20']
function icon(i){return '<span class="icon c'+i+'"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg></span>'}
agents.forEach(([name,desc],i)=>{
cards.innerHTML+='<article class=card>'+icon(i)+'<h3>'+name+'</h3><p>'+desc+'</p><button onclick="demo('+i+')">Try demo</button><button class="btn outline" onclick="setup('+i+')">Set up agent</button></article>'
if(i<3)document.querySelector('.art').insertAdjacentHTML('beforeend','<div class="note n'+i+'">'+icon(i)+'<div><b>'+['Urgent email','Follow-up due','Update found'][i]+'</b><small>'+['Client proposal','Today, 2 PM','New job listing'][i]+'</small></div></div>')
})
function picker(i,fn){return '<label>Agent<select onchange="'+fn+'(+this.value)">'+agents.map((a,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+a[0]+'</option>').join('')+'</select></label>'}
function openPanel(title,content){document.querySelector('#mode').textContent=title;panel.innerHTML=content;if(!dlg.open)dlg.showModal()}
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
let profile={}
const accountBtn=document.querySelector('#accountBtn')
async function request(path,data){
 const r=await fetch('/api/'+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})
 if(!r.ok)throw Error()
 return r.json()
}
async function refresh(){
 profile=await request('me').catch(()=>({}))
 accountBtn.textContent=profile.email?'My agents':profile.ready?'Sign in with Google':'Get started'
}
function dashboard(){
 if(!profile.ready)return setup(0)
 if(!profile.email){location.href='/auth/google';return}
 openPanel('My agents','<p id=address></p><div id=jobs></div><button class=btn onclick="setup(0)">Add or update agent</button><div class=row><button class=text onclick="leave(false)">Sign out</button><button onclick="leave(true)">Delete account</button></div>')
 panel.querySelector('#address').textContent=profile.email
 const list=panel.querySelector('#jobs')
 if(!profile.jobs.length)list.innerHTML='<div class=sample>No hosted monitors yet. Choose an agent to start.</div>'
 for(const job of profile.jobs){
  const block=document.createElement('div')
  block.className='sample'
  block.innerHTML='<strong>'+agents[job.agent][0]+'</strong><p></p><button class=text>Edit</button> · <button>Stop and remove</button>'
  block.querySelector('p').textContent=agents[job.agent][4+job.choice]+' • '+job.status+(job.checked?' • '+new Date(job.checked).toLocaleString():'')
  block.querySelector('button').onclick=()=>setup(job.agent)
  block.lastChild.onclick=async()=>{if(confirm('Remove this monitor?'))try{await request('remove',{agent:job.agent});await refresh();dashboard()}catch{alert('Could not remove monitor.')}}
  list.append(block)
 }
}
async function leave(remove){
 if(remove&&!confirm('Delete your Looma account, hosted monitors and saved Google connection?'))return
 try{await request(remove?'disconnect':'logout',{});location.replace('/')}catch{alert('Please retry.')}
}
accountBtn.onclick=dashboard
refresh().then(()=>{
 const params=new URLSearchParams(location.search)
 if(params.has('auth'))openPanel('Google connection incomplete','<p>Check your Google permissions and try again with the same account.</p>')
 else if(profile.email&&/^[0-5]$/.test(params.get('setup')))setup(Number(params.get('setup')))
 else if(profile.email&&params.has('dashboard'))dashboard()
 if(location.search)history.replaceState(null,'','/')
})

function setup(i){
const labels=['Sender email address','','Public HTTPS page','','','Renewal date']
const notes=['Checks the latest message in up to 50 unread threads from the last day. Matches a sender or subject keywords.','Checks up to 50 recent sent threads from the last 30 days for unanswered messages. Some messages may need no reply.','Alerts when the page text changes. The first run saves a baseline. Use a public, static page without private tokens.','Emails up to 20 unread thread subjects once a day after the selected hour in your script time zone.','Checks for overlapping timed events on your primary calendar.','Sends one reminder for the date you enter, using the script time zone.']
openPanel('Free setup',picker(i,'setup')+'<p>'+notes[i]+'</p><form><label>Watch for<select name=pref>'+agents[i].slice(4).map((s,j)=>'<option value="'+j+'">'+s+'</option>').join('')+'</select></label>'+(labels[i]?'<label id=extra>'+labels[i]+'<input required maxlength=500 type="'+(i===0?'email':i===2?'url':'date')+'" name=detail></label>':'')+'<button class=btn>Generate script</button></form><p>Runs in your Google account every '+periods[i]+' minutes after installation. Alerts go to your email.</p>')
const f=panel.querySelector('form')
if(i===0)f.pref.onchange=()=>{f.detail.disabled=f.pref.value!=='0';f.detail.parentNode.style.display=f.detail.disabled?'none':'block'}
if(i===5)f.detail.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
if(profile.ready){
 const connected=profile.allowed?.[i]
 const info=document.createElement('p')
 info.textContent='Hosted checks run about every '+periods[i]+' minutes. Google access is used to '+([0,1,3].includes(i)?'read Gmail threads and ':i===4?'read calendar events and ':'')+'send alerts to your own email. One hosted monitor per agent.'
 panel.insertBefore(info,f)
 const button=document.createElement('button')
 button.className='btn'
 button.type='button'
 button.textContent=connected?'Save hosted monitor':profile.email?'Connect Google permissions':'Sign in with Google'
 button.onclick=async()=>{
  if(!profile.email){location.href='/auth/google';return}
  if(!connected){location.href='/auth/google?agent='+i;return}
  if(!f.reportValidity())return
  button.disabled=true
  try{
   await request('save',{agent:i,choice:Number(f.pref.value),detail:f.detail&&!f.detail.disabled?f.detail.value:'',zone:Intl.DateTimeFormat().resolvedOptions().timeZone})
   await refresh();dashboard()
  }catch{button.disabled=false;alert('Unable to save. Check the settings and sign in again.')}
 }
 f.querySelector('button').classList.add('outline')
 f.querySelector('button').textContent='Generate manual script'
 f.insertBefore(button,f.querySelector('button'))
}

f.onsubmit=e=>{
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

