import test from 'node:test'
import assert from 'node:assert/strict'
import { makeWorld, mapTile, B, npcs, caves, worldRadius, high } from '../src/engine/world.js'
import { mover, voxelRay, overlaps } from '../src/engine/physics.js'

const world = makeWorld([])
const makePlayer = () => ({ x:.5,y:15,z:4.5,yaw:0,pitch:0,stepOffset:0,bob:0 })
const idle = {forward:0,right:0,down:false,jump:false,pitch:0,yaw:0}

function walk(body, seconds, input = {}) {
  for(let i=0; i<Math.round(seconds*60); i++) body.tick(1/60,{...idle,...input})
}

test('The same terrain and edits appear for every player', () => {
  const edits = [[0,14,4,'air'],[2,15,4,'plank'],[5,16,-2,'crystal']]
  const a = makeWorld(edits)
  const b = makeWorld(edits)
  for(const [x,y,z,id] of edits) assert.equal(a.get(x,y,z),B[id])
  for(let x=-worldRadius; x<worldRadius; x+=7) {
    for(let z=-worldRadius; z<worldRadius; z+=9) {
      for(let y=0; y<high; y++) assert.equal(a.get(x,y,z),b.get(x,y,z))
      assert.equal(a.get(x,0,z),B.bedrock)
    }
  }
})

test('The map contains four biomes and the spawn route passes two quest givers', () => {
  const zones = new Set([[0,0],[50,50],[-50,-50],[50,-50]].map(([x,z])=>mapTile(x,z).biome))
  assert.equal(zones.size,4)
  const p = makePlayer()
  const body = mover(p,world,false,assert.fail)
  assert.equal(world.surface(p.x,p.z),p.y)
  assert.ok(Math.hypot(p.x-npcs[0].x,p.z-npcs[0].z)<4.75)
  walk(body,5,{forward:1})
  assert.ok(Math.hypot(p.x-npcs[2].x,p.z-npcs[2].z)<4.75)
})

test('All five caves can be entered on foot and exited by retracing the stairs', () => {
  for(const {x,z} of caves) {
    const p = makePlayer()
    const body = mover(p,world,false,assert.fail)
    body.teleport(x+.5,z+2.5)
    walk(body,3.4,{forward:1})
    assert.ok(p.y<6)
    walk(body,3.5,{forward:-1})
    assert.ok(p.y>=14.99)
  }
})

test('A ray selects the near face and cannot reach a block behind another one', () => {
  const o={x:.5,y:16.5,z:4.5}
  const wall=makeWorld([[0,16,2,'stone'],[0,16,1,'gold']])
  const dir={x:0,y:0,z:-1}
  assert.equal(voxelRay(wall,o,dir,1),null)
  const hit=voxelRay(wall,o,dir,5)
  assert.equal(hit.b,B.stone)
  assert.equal(hit.pz,3)
  assert.equal(hit.t,1.5)
  assert.equal(overlaps(makePlayer(),0,15,4),true)
  assert.equal(overlaps(makePlayer(),0,14,4),false)
})

test('A two-block wall stops movement and the flight controls respect the map border', () => {
  const p=makePlayer()
  const wall=makeWorld([[0,15,1,'stone'],[0,16,1,'stone']])
  const body=mover(p,wall,true,assert.fail)
  walk(body,1,{forward:1})
  assert.ok(p.z>=2)
  p.flying=true
  walk(body,1,{jump:true})
  assert.ok(p.y>19)
  body.teleport(78,0)
  walk(body,2,{right:1})
  assert.ok(p.x<worldRadius)
})
