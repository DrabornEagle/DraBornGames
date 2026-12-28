import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setTimeout as pause} from 'node:timers/promises'
import {runtime} from './local.js'
import {makeClient} from '../src/online.js'
import {player} from '../src/rpg.js'

const pw = crypto.randomUUID()
const deadline = 5000

async function waitFor(predicate) {
  const until = Date.now()+deadline
  while (Date.now()<until) {
    const value = predicate()
    if (value) return value
    await pause(10)
  }
  assert.fail('Timed out waiting for server event')
}

test('sessions, friendship, worlds and five-player handoff', {timeout:45000}, async t => {
  const mf = runtime()
  const url = (await mf.ready).origin
  const users = Array.from({length:6},(_,i) => {
    const messages = []
    const storage = new Map()
    const client = makeClient(url,{
      setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)
    })
    return {
      ...client, name:'Üye_'+i, storage, messages,
      joinRoom:code=>client.join(code,(type,data,from)=>messages.push({type,data,from})),
      event:type=>waitFor(()=>messages.find(m=>m.type===type))
    }
  })
  t.after(async () => {
    for (const user of users) user.leave()
    await mf.dispose()
  })
  const [host,guest,third,fourth,fifth,extra] = users
  const origin = 'https://appassets.androidplatform.net'
  const options = await fetch(url+'/v1/restore',{method:'OPTIONS',headers:{origin}})
  assert.equal(options.headers.get('access-control-allow-origin'),origin)
  assert.equal((await fetch(url+'/health',{headers:{origin:'https://other.invalid'}})).status,403)
  assert.equal(await host.restore(),null)
  for (const user of users) {
    assert.deepEqual(await user.register(user.name,pw),{name:user.name})
    assert.deepEqual(await user.restore(),{name:user.name})
  }
  await assert.rejects(guest.register(host.name,pw),/alınmış/)
  await assert.rejects(guest.login(host.name,pw+'x'),/hatalı/)
  await host.logout()
  assert.equal(await host.restore(),null)
  assert.deepEqual(await host.login(host.name.toLowerCase(),pw),{name:host.name})
  await guest.add(host.name)
  await assert.rejects(guest.accept(host.name),/bulunamadı/)
  assert.deepEqual(await host.friends(),[{name:guest.name,status:'received',room:null}])
  assert.deepEqual(await guest.friends(),[{name:host.name,status:'sent',room:null}])
  await host.accept(guest.name)
  const code = await host.create('creative')
  assert.match(code,/^[A-Z2-9]{8}$/)
  const first = await host.joinRoom(code)
  assert.equal(first.host,true)
  assert.equal(first.mode,'creative')
  assert.deepEqual(await guest.friends(),[{name:host.name,status:'accepted',room:code}])
  for (const p of [guest,third,fourth,fifth]) assert.equal((await p.joinRoom(code)).host,false)
  await assert.rejects(extra.joinRoom(code),/dolu/)
  assert.deepEqual(await host.rooms(),[{code,mode:'creative',count:5}])
  const state = {x:4.5,y:12,z:14,yaw:1,pitch:0,level:3,avatar:0}
  host.send('state',{...state,name:'Fake'})
  for (const p of [guest,third,fourth,fifth]) {
    assert.deepEqual(await p.event('state'),{type:'state',data:state,from:host.name})
  }
  const snapshot = {t:0.31,m:[['1','spider',4.5,12,10,0,13,0]]}
  guest.send('snapshot',snapshot)
  host.send('snapshot',snapshot)
  assert.deepEqual((await guest.event('snapshot')).data,snapshot)
  assert.equal(host.messages.length,0)
  guest.send('strike',{id:'1',damage:33,from:'Fake'})
  assert.deepEqual(await host.event('strike'),{type:'strike',data:{id:'1',damage:33},from:guest.name})
  guest.send('summon','rift')
  guest.send('time',0.9)
  for (const [type,data] of [['summon','rift'],['time',0.9]]) {
    assert.equal((await host.event(type)).data,data)
    assert.equal(third.messages.some(m=>m.type===type),false)
  }
  const kill = {kind:'rift',name:'Boss',boss:true,killer:guest.name}
  host.send('kill',kill)
  assert.deepEqual((await guest.event('kill')).data,kill)
  guest.send('chat','Selam!')
  assert.equal((await host.event('chat')).data,'Selam!')
  const block = [5,19,-21,'brick']
  guest.send('block',block)
  assert.deepEqual((await host.event('block')).data,block)
  host.leave()
  assert.equal((await guest.event('leave')).data,host.name)
  assert.equal((await guest.event('host')).data,true)
  assert.equal((await guest.friends())[0].room,null)
  const rejoin = await extra.joinRoom(code)
  assert.deepEqual(rejoin.blocks,[block])
  assert.deepEqual(rejoin.snapshot,snapshot)
  await guest.remove(host.name)
  assert.deepEqual(await host.friends(),[])
  const other = await host.create('survival')
  assert.equal((await host.joinRoom(other)).blocks.length,0)
  await guest.joinRoom(other)
  host.messages.length = 0
  guest.send('summon','rift')
  guest.send('time',0.91)
  guest.send('chat','güvenlik')
  await host.event('chat')
  assert.equal(host.messages.length,1)
  await guest.logout()
  await host.event('leave')
  assert.equal(await guest.restore(),null)
  await host.joinRoom(code)
  assert.deepEqual((await host.rooms()).find(x=>x.code===code).count,5)
  await assert.rejects(host.closeAccount(host.name,pw),/oturumlarını/)
  for (const user of users) user.leave()
  await assert.rejects(host.closeAccount(host.name,pw+'x'),/hatalı/)
  await host.closeAccount(host.name,pw)
  assert.equal(await host.restore(),null)
  await assert.rejects(extra.joinRoom(code),/bulunamadı/)
})

test('private cloud progress follows the account, stays in its world, and rejects malformed saves', {timeout:45000}, async t => {
  const mf=runtime()
  const url=(await mf.ready).origin
  const [first,friend,second]=Array.from({length:3},()=>makeClient(url,null))
  t.after(async()=>{
    first.leave();friend.leave();second.leave()
    await mf.dispose()
  })
  const events=[], peers=[]
  const receive=(type,data)=>events.push({type,data})
  const last=type=>events.filter(e=>e.type===type).length
  await first.register('Kuzey',pw)
  await friend.register('Güney',pw)
  const code=await first.create('survival')
  const other=await first.create('creative')
  const state={p:player(false),position:{x:3.125,z:-10.875}}
  Object.assign(state.p,{level:4,xp:211,hunger:77.5,hp:11.25,slot:2,quests:{0:'done',2:0},kills:{spider:4},
    waypoint:{x:.5,z:11.5,name:'Güney',ref:'player:Güney',track:'Güney'}})
  assert.equal(first.saveProgress(code,state),false)
  assert.equal((await first.join(code,receive)).progress,null)
  assert.equal(first.saveProgress(other,state),false)
  assert.equal(first.saveProgress(code,state),true)
  await waitFor(()=>last('progressSaved')===1)
  assert.equal((await friend.join(code,type=>peers.push(type))).progress,null)
  const changed=structuredClone(state)
  changed.p.waypoint={x:1,z:2,name:'Kırağı Dağları',ref:'biome:zone1'}
  changed.p.belt[4]=null
  changed.p.slot=4
  assert.equal(first.saveProgress(code,changed),true)
  first.leave() // closing immediately should still deliver the queued final save
  await waitFor(()=>peers.includes('leave'))
  assert.ok(!peers.some(type=>type.startsWith('progress')))
  await second.login('Kuzey',pw)
  assert.deepEqual((await second.join(code,receive)).progress,changed)
  for (const patch of [
    {inv:{'<script>':2}},
    {level:'5'},
    {waypoint:{name:'<img src=x>',x:0,z:0}},
    {quests:{6:'done'}}
  ]) second.saveProgress(code,{p:{...changed.p,...patch},position:changed.position})
  await waitFor(()=>last('progressFailed')===4)
  assert.equal((await second.join(other,receive)).progress,null)
  const creative={p:player(true),position:{x:-79,z:79}}
  assert.equal(second.saveProgress(other,creative),true)
  await waitFor(()=>last('progressSaved')===2)
  assert.deepEqual((await second.join(code,receive)).progress,changed)
  assert.deepEqual((await second.join(other,receive)).progress,creative)
  await first.login('Kuzey',pw)
  // Server revocation is immediate even if the old client's close event is still in flight.
  assert.equal((await first.rooms()).find(r=>r.code===other).count,0)
  second.saveProgress(other,changed)
  assert.deepEqual((await first.join(other,receive)).progress,creative)
  assert.deepEqual((await first.join(code,receive)).progress,changed)
  first.leave();friend.leave()
  await pause(100)
  await first.closeAccount('Kuzey',pw)
  await friend.closeAccount('Güney',pw)
})
