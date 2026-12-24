// Fresh main battlefield, independent of the drill and legacy test fixtures.
const assert=require('node:assert/strict')
let seed38=51
const oldRandom38=Math.random
Math.random=()=>((seed38=seed38*16807%2147483647)/2147483647)
assert(front.enabled&&!lab&&!drill)
const seen38=new Set()
for(let frame=0;frame<260;frame++){
 tick(.1)
 if(frame===0){
  assert.equal(units.filter(b=>b.t&&b.lane>=0).length,3)
  assert.equal(units.filter(b=>!b.t&&b.lane>=0).length,3)
 }
 assert(front.foes.length<=15)
 for(let lane=0;lane<3;lane++){
  const group=front.foes.filter(b=>b.lane===lane)
  assert(group.length<=5)
  assert.equal(new Set(group.map(b=>b.role)).size,group.length)
 }
 for(const b of front.foes){
  seen38.add(b.role)
  assert(units.includes(b)&&b.t===1)
  assert(b.spec.damage<roles[b.role].damage)
  if(!b.air)assert(legal(b.x,b.z))
 }
}
assert.equal(player.hp,900)
assert.deepEqual([...seen38].sort(),Object.keys(roles).sort())
assert.equal(front.foes.filter(b=>b.air&&b.lane===2).length,2)
assert(!front.rounds.some(s=>s.arc))
assert(!front.foes.find(b=>b.role==='howitzer').focus)
console.log('Main deployment, six roles and population limits OK')

$('pilot').click()
Object.assign(player,{x:355,z:235})
let incoming38=[],prior38=front.nextThreat
for(let i=0;i<120;i++){
 tick(.1)
 if(front.nextThreat!==prior38){
  assert(front.nextThreat-prior38>=2-1e-6)
  prior38=front.nextThreat
  incoming38.push(prior38-2)
 }
 drawEnemies(front)
}
assert(incoming38.length>=2)
assert(player.hp>0&&player.hp<900)
assert($('stats').textContent.includes('敵援'))
assert(front.foes.some(b=>b.role==='howitzer'&&b.nextFire>time))
console.log('Main mid lane, spotting and spacing OK',Math.round(player.hp),incoming38.map(n=>n.toFixed(2)))
// Bridgehead towers can kill early reinforcements. Verify capacity
// after replacements have arrived, not at a fixed pre-combat instant.
assert.deepEqual([0,1,2].map(l=>front.foes.filter(b=>b.lane===l).length),[5,5,5])
assert.equal(front.foes.length,15)
for(let lane=0;lane<3;lane++)assert.equal(reinforce(lane,54+3+lane),false)
clearFront()
assert(!units.some(b=>b.field))
assert.equal(front.rounds.length,0)
front.enabled=false
const before38=units.length
wave()
assert.equal(units.length,before38+6)
assert(units.slice(-6).every(b=>b.type==='bot'))
front.enabled=true
console.log('Classic reinforcements OK')

// Break the south bridge while a unit is approaching it from the east.
const road38=fieldRoad(2),idx38=road38.findIndex(([x])=>x===475)
const rocket38=spawnEnemy('rocket',...road38[idx38],front)
Object.assign(rocket38,{lane:2,road:road38,i:idx38,detour:false,stopX:310})
const drone38=spawnEnemy('gunship',400,360,front)
collapse()
assert(drone38.hp>0)
let crossed38=false
for(let i=0;i<850;i++){
 followRoad(rocket38,.1)
 if(rocket38.x<400&&rocket38.z<245)crossed38=true
 assert(pass(rocket38.x,rocket38.z))
}
assert(rocket38.detour&&crossed38)
console.log('Broken bridge reroute OK')

// Friendly fire support can engage the new units. Losing the last spotter
// denies a new artillery lock. Drill entry clears all main battle effects.
clearFront()
units=[player,rival]
Object.assign(player,{x:355,z:61,hp:900})
player.group.position.set(355,0,61)
Object.assign(rival,{x:712,z:220})
const arty38=spawnEnemy('howitzer',449,61,front)
assert(!chooseFocus(arty38,94))
const scout38=spawnEnemy('assault',385,61,front)
scout38.focus=player
assert.equal(chooseFocus(arty38,94),player)
const ally38=unit(375,61,0,'bot',0,[[375,61],[376,61]])
Object.assign(ally38,{tag:50,squad:17,slot:1})
trooper(ally38,.01)
assert.equal(scout38.hp,fieldRoles.assault.hp-9)
assert.equal(chooseFocus(scout38,30),ally38)
assert.equal(chooseFocus(arty38,94),null)
fireRound(arty38,new Vec(355,.55,61))
const pending38=front.rounds[0]
startDrill(0)
assert(!front.foes.length&&!front.rounds.length)
assert(!pending38.body.parent&&!pending38.ring.parent&&!scout38.group.parent)
assert(drill.foes.every(b=>!b.field&&b.spec===roles[b.role]))
Math.random=oldRandom38
console.log('Friendly combat, shot obstruction and drill isolation OK')
