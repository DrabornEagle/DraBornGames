import test from 'node:test'
import assert from 'node:assert/strict'
import {player, gear, blocks, experience, craft, recipes, addItem, quest, progress, damage} from '../src/rpg.js'

test('Creative inventory covers every placeable block and item',()=>{
  const p=player(true)
  for(const item of [...Object.keys(gear),...Object.keys(blocks)])assert.ok(p.inv[item])
})
test('Recipes debit all ingredients once, never consume partial amounts and grant XP',()=>{
  for(const [index,[product,count,cost]] of recipes.entries()){
    const p=player(false)
    p.inv={}
    assert.equal(craft(p,index),false)
    assert.deepEqual(p.inv,{})
    for(const [k,n] of Object.entries(cost))addItem(p,k,n)
    assert.equal(craft(p,index),true)
    assert.equal(p.xp,8)
    assert.deepEqual(p.inv,{[product]:count})
    assert.equal(craft(p,index),false)
  }
})
test('Quest chains require delivery and do not pay twice',()=>{
  const p=player(false)
  assert.equal(quest(p,1),false)
  assert.equal(quest(p,0),'accepted')
  assert.equal(quest(p,0),false)
  addItem(p,'wood',3)
  assert.equal(quest(p,0),'done')
  assert.equal(p.inv.apple,9)
  assert.equal(p.inv.wood,undefined)
  assert.equal(quest(p,0),false)
  assert.equal(quest(p,1),'accepted')
  assert.equal(p.xp,75)
})
test('Only kills since acceptance count and levels carry overflow',()=>{
  const p=player(false)
  p.kills.zombie=6
  quest(p,4)
  assert.equal(progress(p,4),0)
  p.kills.zombie+=4
  assert.equal(progress(p,4),4)
  quest(p,4)
  assert.equal(p.level,2)
  assert.equal(p.xp,90)
  assert.equal(p.inv.staff,1)
  experience(p,400)
  assert.equal(p.level,4)
  assert.equal(p.xp,40)
  assert.ok(damage(p,0)>damage(p,1))
  p.belt[0]='staff'
  assert.ok(damage(p,2)>damage(p,0))
})
test('Spending the final block prevents placing more from the toolbar',()=>{
  const p=player(false)
  addItem(p,'plank',-10)
  assert.equal(p.belt[3],null)
  assert.equal(p.inv.plank,undefined)
})
