export default {async fetch(request){
 const id=request.headers.get('x-neon-trigger-invocation-id')
 if(request.method!=='POST'||!id||id!==(await request.json()).invocation_id)return new Response('Unauthorized',{status:401})
 for(let attempt=0;attempt<3;attempt++){
  try{
   const r=await fetch('https://looma-agents.onrender.com/api/tick',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+process.env.SCHEDULE_SECRET},signal:AbortSignal.timeout(180000)})
   if(r.ok&&r.headers.get('content-type')?.includes('application/json'))return Response.json(await r.json())
  }catch{}
  await new Promise(resolve=>setTimeout(resolve,15000))
 }
 return new Response('Check unavailable',{status:503})
}}
