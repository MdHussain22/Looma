import {randomBytes,createHash,createCipheriv,createDecipheriv} from 'node:crypto'
const env=process.env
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
