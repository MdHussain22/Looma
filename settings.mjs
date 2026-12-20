export function intervals(rows) {
 if (rows.length !== 6 || rows.some((row,i)=>Number(row.agent_id)!==i || ![15,30].includes(Number(row.interval_minutes)))) throw Error('Invalid agent settings')
 return rows.map(row=>Number(row.interval_minutes))
}
let cached, pending, next=0
async function refresh(){
 try{
  const {neon}=await import('@neondatabase/serverless')
  const sql=neon(process.env.DATABASE_URL,{fetchOptions:{signal:AbortSignal.timeout(8000)}})
  const rows=await sql`SELECT agent_id, interval_minutes FROM public.agent_settings ORDER BY agent_id`
  cached=intervals(rows)
  next=Date.now()+300000
  console.info('Neon settings loaded for '+cached.length+' agents')
 }catch(err){
  console.warn('Agent settings unavailable',err.name)
  next=Date.now()+30000
 }finally{pending=null}
}
export async function settings(){
 if(!process.env.DATABASE_URL)return
 if(Date.now()>=next)await (pending ||= refresh())
 return cached
}

