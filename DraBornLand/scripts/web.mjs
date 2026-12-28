// Run from the game checkout. Copy the built package without touching sibling apps.
import {cpSync,existsSync,readFileSync,mkdirSync,writeFileSync,statSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {resolve,join} from 'node:path'
const source=fileURLToPath(new URL('..',import.meta.url))
const repo=resolve(process.argv[2]||join(source,'../../DrabornEagle_Web'))
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim()
if(!/DrabornEagle[\/]DrabornEagle_Web(\.git)?$/i.test(git(repo,'remote','get-url','origin'))) throw Error('Web deposunun origin adresini kontrol et.')
const site=join(repo,'DraBornGames','DraBornLand')
const dist=join(source,'dist')
if(!existsSync(join(dist,'index.html'))||!statSync(join(dist,'assets')).isDirectory()) throw Error('Önce npm run build çalıştır.')
if(!readFileSync(join(dist,'index.html'),'utf8').includes('Ay Kırığı'))throw Error('Oyun çıktısı doğrulanamadı.')
mkdirSync(site,{recursive:true})
for(const file of ['assets','icon.png','manifest.webmanifest','music','THIRD-PARTY.txt','valley.webp','index.html']){
  cpSync(join(dist,file),join(site,file),{recursive:true})
}
writeFileSync(join(site,'source.json'),JSON.stringify({repository:'DrabornEagle/DraBornGames',path:'DraBornLand',commit:git(source,'log','-1','--format=%H','--','.')},null,2)+'\n')
console.log('Güncellenen dizin',site)
