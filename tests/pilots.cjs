const assert=require('node:assert/strict')
assert.equal(pilots57.length,5)
assert.equal(mechs57.length,6)
assert.equal(new Set(pilots57.map(m=>m.frame)).size,5)
assert.equal(new Set(drawTeam57(()=>.65)).size,1,'duplicates allowed')
const slots=new Set(pilots57.map(u=>u.t+'-'+u.pilotLane))
assert.deepEqual(slots,new Set(['0-0','0-2','1-0','1-1','1-2']))
assert.deepEqual([player.x,player.z],[87,220])
for(const u of pilots57){
 assert(legal(u.x,u.z))
 assert.equal(new T.Box3().setFromObject(u.group).max.y,9)
 assert.equal(sensor28(u),u.frame.scan)
 assert.equal(u.hp,u.frame.hp)
 assert.equal(u.max,u.frame.hp)
 assert.equal(u.road,fieldRoad(u.pilotLane,u.t))
}
tick(.05);assert.equal(front.foes.length,30)
roster41.open=true;updateIntel14();drawRoster41()
for(const u of mechs57)assert($('rosterBody41').innerHTML.includes(u.frame.name))
const lineup=pilots57.map(u=>u.frame)
for(const u of pilots57)u.hp=0
tick(.05)
assert.deepEqual(pilots57.map(u=>u.frame),lineup)
assert(pilots57.every(u=>u.hp===u.frame.hp&&u.i===(u.t?8:0)&&u.cd===3))
// Isolate one chassis at a time so an opponent cannot stop its advance.
for(const when of [-1,0,25]){
 broken=false;bridge.visible=true
 for(const u of pilots57)station57(u)
 for(let i=0;i<1900;i++){
  if(i===when*10){units=mechs57;collapse()}
  for(const u of pilots57){
   units=[u];followRoad(u,.1)
   if(when>=0&&u.pilotLane===2&&i>=when*10)assert(u.detour)
   assert(legal(u.x,u.z))
  }
 }
 for(const u of pilots57)assert.equal(u.i,u.road.length-1,u.frame.name+' advance')
}
blocks=[];foliage=[];broken=false;front.enabled=false
const losses=[125,150,100,200,185]
for(const u of pilots57){
 station57(u);u.x=100;u.z=220
 const site=unit(240,220,1-u.t,'tower'),friend=unit(241,221,u.t,'bot')
 units=[u,site,friend]
 assert.equal(pilotTarget57(u),site)
 pilotFire57(u,site)
 const s=shells.at(-1)
 assert(s.h&&s.u===u&&s.range===u.frame.range)
 assert.equal(!!s.to,u.frame===frames51.mortar)
 assert.equal(u.cd,u.frame.reload||3)
 for(let i=0;i<300&&shells.length;i++)fly(1/60)
 assert.equal(site.max-site.hp,losses[Object.values(frames51).indexOf(u.frame)])
 assert.equal(friend.hp,friend.max)
 assert.equal(resist51(100,u),u.frame===frames51.tank?75:100)
 site.x=120;pilotFire57(u,site)
 assert.equal(shells.at(-1).h,false)
 assert.equal(shells.at(-1).range,u.frame.light)
 for(let i=0;i<60&&shells.length;i++)fly(1/60)
 scene.remove(site.group,friend.group)
}
units=[...mechs57]
$('lab23').click()
assert.equal(mechs57.length,2);assert.equal(pilots57.length,0)
assert.equal(rival.max,780);assert.equal(sensor28(rival),265)
startDrill(2)
assert.equal(rival.max,900)
assert.equal(units.filter(u=>u.type==='mech').length,2)
assert.equal(drill.wave,2)
console.log('Random pilots, six slots, 30 troops, respawn, 15 lane traversals, five loadouts and training OK')
