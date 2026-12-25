// Real deployment scheduler. Record every batch before weapons can remove members.
const assert=require('node:assert/strict')
const oldRandom38=Math.random
let seed38=51
Math.random=()=>((seed38=seed38*16807%2147483647)/2147483647)
assert(front.enabled&&!lab&&!drill)
const originalDeploy=deploySquad
const log=[]
deploySquad=(t,lane,batch)=>{
 const n=units.length,spawned=originalDeploy(t,lane,batch),added=units.slice(n)
 assert.equal(added.length,spawned?5:0)
 if(!spawned)return false
 assert(added.some(b=>b.role))
 assert(added.every(b=>b.t===t&&b.lane===lane&&b.squad===added[0].squad))
 for(const b of added)for(const q of added)if(q!==b)assert(dist(q,b)>=8)
 log.push({t,lane,batch,added})
 return true
}
const seen=[new Set(),new Set()],aimed=[new Set(),new Set()]
function checkField(){
 assert(units.length<=240)
 for(const t of [0,1])for(let lane=0;lane<3;lane++){
  const group=front.foes.filter(b=>b.t===t&&b.lane===lane)
  assert(group.length<=5)
  assert.equal(new Set(group.map(b=>b.role)).size,group.length)
  for(const b of group){
   seen[t].add(b.role)
   if(b.focus)assert.notEqual(b.focus.t,b.t)
   if(b.lock)aimed[t].add(b.role)
   assert(units.includes(b)&&b.spec.damage<roles[b.role].damage)
   if(!b.air)assert(legal(b.x,b.z))
  }
 }
}
for(let frame=0;frame<260;frame++){
 tick(.1)
 checkField()
 if(frame===0){
  assert.equal(log.length,6)
  for(const t of [0,1]){
   assert.equal(front.foes.filter(b=>b.t===t).length,15)
   assert.deepEqual([...seen[t]].sort(),Object.keys(roles).sort())
  }
  assert.equal(front.foes.filter(b=>b.t&&b.air&&b.lane===2).length,2)
  assert(!front.rounds.some(s=>s.arc))
  assert(!front.foes.some(b=>b.role==='howitzer'&&b.focus===player))
  assert(!deploySquad(0,0,1)&&!deploySquad(1,0,1))
  roster41.open=true;drawEnemies(front)
  assert($('rosterCount41').textContent.includes('友軍 5 / 5 / 5'))
  assert($('rosterCount41').textContent.includes('敵軍 5 / 5 / 5'))
  assert($('rosterBody41').innerHTML.includes('坦克'))
 }
}
assert.equal(player.hp,900)
assert(log.some(r=>r.batch>0&&r.added.some(b=>b.mixed)))
console.log('Five per lane for both teams, all six roles, HUD and reinforcements OK')
$('pilot').click()
// V59 towers intercept the push before the west bank. Exercise squad fire on the east bridge approach.
Object.assign(player,{x:451,z:222})
let prior=front.nextThreat,arrivals=[]
for(let i=0;i<120;i++){
 tick(.1);checkField()
 if(front.nextThreat!==prior){
  assert(front.nextThreat-prior>=2-1e-6)
  prior=front.nextThreat
  arrivals.push(prior-2)
 }
 drawEnemies(front)
}
assert(arrivals.length>=2)
assert(player.hp>0&&player.hp<900)
assert(front.foes.some(b=>b.t&&b.role==='howitzer'&&b.nextFire>time))
console.log('Player pressure and heavy shot spacing OK',player.hp,arrivals.map(n=>n.toFixed(2)))
for(let i=0;i<520&&!end;i++){tick(.1);checkField()}
for(const team of aimed)assert.deepEqual([...team].sort(),Object.keys(roles).sort())
deploySquad=originalDeploy
clearFront()
assert(!units.some(b=>b.field||b.mixed))
assert.equal(front.rounds.length,0)
assert(roster41.hidden)
front.enabled=false
seq=0
const before38=units.length
for(let i=0;i<3;i++)wave()
assert.equal(units.length,before38+18)
assert(units.slice(-18).every(b=>b.type==='bot'))
front.enabled=true
console.log('Both teams attack with all six roles. Classic three-person squads OK')

// Simultaneous bridge loss with one squad on each bank.
units=[player,rival]
const detours=[0,1].map(t=>{
 const road=fieldRoad(2,t),i=road.findIndex(([x])=>x===(t?475:325))
 const b=spawnEnemy('rocket',...road[i],front,t)
 return Object.assign(b,{lane:2,road,i,detour:false})
})
const drone38=spawnEnemy('gunship',400,360,front)
collapse()
assert(drone38.hp>0)
for(const b of detours){
 let crossed=false
 for(let i=0;i<1000;i++){
  followRoad(b,.1)
  if((b.t?b.x<400:b.x>400)&&b.z<245)crossed=true
  assert(pass(b.x,b.z))
 }
 assert(b.detour&&crossed)
}
console.log('Both banks reroute through mid OK')
// Blue direct fire and artillery damage only opponents, even beside the player.
clearFront()
units=[player,rival]
Object.assign(player,{x:200,z:61,hp:900})
Object.assign(rival,{x:712,z:220})
const escort=spawnEnemy('tank',375,61,front,0)
const victim=spawnEnemy('tank',405,61,front,1)
const support=spawnEnemy('howitzer',345,61,front,0)
assert.equal(chooseFocus(escort),victim)
assert.equal(chooseFocus(support),null)
escort.focus=victim
assert.equal(chooseFocus(support),victim)
player.x=404
fireRound(escort,fieldAim(victim))
time+=1
assert(!advanceRound(front.rounds.pop()))
assert.equal(victim.hp,victim.max-escort.spec.damage)
const escortHp=escort.hp
blast(support,new Vec(405,1,61),muzzle(support))
assert.equal(victim.hp,victim.max-escort.spec.damage-support.spec.damage)
assert.equal(player.hp,900)
assert.equal(escort.hp,escortHp)
support.lock={target:fieldAim(victim),due:time+1}
drawEnemies(front)
assert($('wavePanel').hidden)
console.log('Friendly tank and artillery, no friendly damage or hostile alert OK')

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
