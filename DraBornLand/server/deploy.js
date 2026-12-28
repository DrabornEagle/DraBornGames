// No build or native dependencies. Run with Node 22+ in Termux or on a workstation.
import {readFile} from 'node:fs/promises'
import metadata from './metadata.json' with {type:'json'}

const {CLOUDFLARE_API_TOKEN:token,CLOUDFLARE_ACCOUNT_ID:account}=process.env
if (!token || !/^[0-9a-f]{32}$/.test(account)) {
  throw Error('CLOUDFLARE_ACCOUNT_ID ve CLOUDFLARE_API_TOKEN ortam değişkenlerini ayarla.')
}
const api='https://api.cloudflare.com/client/v4/accounts/'+account+'/workers/'
async function call(path,method='GET',body) {
  const res=await fetch(api+path,{method,body,headers:{
    Authorization:'Bearer '+token,
    ...(typeof body==='string'?{'Content-Type':'application/json'}:{})
  }})
  const data=await res.json()
  if (!res.ok || !data.success) throw Error(data.errors?.map(e=>e.message).join(' · ')||'HTTP '+res.status)
  return data.result
}
const name='drabornland'
const path='scripts/'+name
const first=process.argv.includes('--first')
const existing=(await call('scripts')).find(script=>script.id===name)
if (first&&existing) throw Error('Bu Worker zaten var. İlk kurulum parametresini kaldır.')
if (!first&&!existing) throw Error('Worker bulunamadı. Hesabı doğrula. İlk kurulum için --first kullan.')
if (!first&&existing.migration_tag!==metadata.migrations.new_tag) throw Error('Şema sürümü uyuşmuyor.')
if (!first) delete metadata.migrations
const form=new FormData()
form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}))
const code=await readFile(new URL('worker.js',import.meta.url))
form.append('worker.js',new Blob([code],{type:'application/javascript+module'}),'worker.js')
const result=await call(path,'PUT',form)
if(first)await call(path+'/subdomain','POST',JSON.stringify({enabled:true,previews_enabled:false}))
console.log(result.id,result.migration_tag,result.modified_on)
