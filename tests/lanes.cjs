const assert=require('node:assert/strict')
const allies=pilots57.filter(u=>!u.t),reds=pilots57.filter(u=>u.t)
const lanes=()=>allies.map(u=>u.pilotLane)
const frames=pilots57.map(u=>u.frame)
const expected=[[1,2],[0,2],[0,1]][choice]
assert.deepEqual([player.x,player.z],[87,220])
assert.deepEqual(reds.map(u=>u.pilotLane),[0,1,2])
view=2;yaw=-Math.PI/2;next=Infinity;front.enabled=false;units=mechs57.slice()
const step=1/30
keys=Object.fromEntries([...(movement==='tap'?'a':movement)].map(k=>[k,true]))
roster41.open=true;drawRoster41();laneHud58()
assert.match($('rosterBody41').innerHTML,/待命/)
assert.match($('lane58').textContent,/5 秒/)
for(let i=0;i<150&&opening58.lane===null;i++){
 const before=allies.map(u=>({x:u.x,z:u.z}))
 tick(step)
 for(const [j,u] of allies.entries()){
  assert(dist(before[j],u)<=u.frame.walk*step+1e-6,'no teleport')
  if(opening58.lane===null)assert.equal(dist(before[j],u),0)
 }
 if(movement==='tap'&&i===7)keys={}
}
assert.equal(opening58.lane,choice,model51+' '+movement)
assert.deepEqual(lanes(),expected)
if(choice===1)assert(Math.abs(time-5)<1e-6)
else assert(time<5)
keys={};laneHud58();drawRoster41()
assert($('rosterBody41').innerHTML.split('<tr>')[choice+1].includes('你 · '))
assert(!$('rosterBody41').innerHTML.includes('待命'))
assert($('lane58').textContent.includes('你走'+['北','中','南'][choice]+'路'))
units=[player,...allies]
if(movement.length===2)returnToBase46()
for(let i=0;i<240;i++){
 tick(step)
 for(const u of allies)assert(legal(u.x,u.z))
}
assert(allies.every(u=>dist(u,home46)>25),'both depart with player standing at exit or back at HQ')
// Regroup in another lane, then return and respawn. No second assignment.
player.x=87;player.z=choice===0?243:197
tick(step);assert.deepEqual(lanes(),expected)
returnToBase46();tick(step);assert.equal(player.z,220)
assert.deepEqual(lanes(),expected)
for(const u of units)u.hp=0
tick(step)
assert.deepEqual(lanes(),expected)
assert.deepEqual(pilots57.map(u=>u.frame),frames)
for(const u of allies)assert(dist(u,player)>6)
for(const u of allies)assert.equal(u.road,fieldRoad(u.pilotLane,0))
collapse();tick(step)
assert.deepEqual(lanes(),expected)
assert.equal(opening58.lane,choice)
for(const u of allies)assert.equal(u.detour,u.pilotLane===2)
