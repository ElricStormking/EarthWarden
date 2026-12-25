// V40. Walk squads through both bends with the same collision, steering
// and formation logic used by the main battle. Keep combat out of this run.
const assert = require('node:assert/strict')
const buildings = V.objects.filter(o => /^M[1-4]$/.test(o.id))
assert.equal(buildings.length,4)
for (const o of buildings) {
  assert(!legal(o.x,o.z) && !pass(o.x,o.z))
  assert(o.x>147 && o.x<329 || o.x>505 && o.x<660)
}
for (const [x1,x2] of [[147,329],[505,660]]) {
  assert(!clear({x:x1,z:220},{x:x2,z:220},8))
  const path = V.nav.results.mech.mid.path.filter(([x]) => x>=x1 && x<=x2)
  const zValues = path.map(p=>p[1])
  assert(Math.max(...zValues)-Math.min(...zValues)>=30)
}
front.enabled = false
for (const team of [0,1]) {
  units = []
  seq = 0
  for (let frame=0;frame<150*30;frame++) {
    if ([0,35,70].includes(frame)) {
      wave()
      units = units.filter(b=>b.t===team && b.lane===1)
    }
    for (const b of units) {
      trooper(b,1/30)
      assert(pass(b.x,b.z))
      const [x,z]=b.route.at(-1)
      if (Math.hypot(b.x-x,b.z-z)<6) b.arrived=true
    }
    if (units.length===3 && units.every(b=>b.arrived)) break
  }
  assert.equal(units.filter(b=>b.arrived).length,3)
}
console.log('Mid-lane cover and two-way squad traversal OK')

// V40.3. R4 is south of the road. M4 protects low targets on its western approach.
const inner = towers22.find(t => t.site === 'R4')
assert.equal(buildings.find(o => o.id === 'M4').height,7)
const east = V.nav.results.mech.mid.path.filter(([x]) => x >= 480)
let covered = 0
for (let i=1;i<east.length;i++) {
  const [x,z] = east[i]
  Object.assign(player,{x,z,exposed:0})
  if (dist(inner,player)<=range21(inner) && towerSight22(inner,player))
    covered += Math.hypot(x-east[i-1][0],z-east[i-1][1])
}
assert.equal(Math.round(covered),202)
assert.deepEqual([inner.x,inner.z],[660,261])
assert(legal(632,189) && pass(632,189))
assert(!legal(inner.x,inner.z) && !pass(inner.x,inner.z))
Object.assign(player,{x:564,z:207})
assert(dist(inner,player)<=range21(inner) && towerSight22(inner,player))
for (const [x,z] of V.nav.results.mech.south.path) {
  if (x>=698 && z<=304) continue
  Object.assign(player,{x,z})
  assert(dist(inner,player)>range21(inner) || !towerSight22(inner,player))
}
const southInner = towers22.find(t => t.site === 'R6')
for (const [x,z] of V.nav.results.mech.south.path) {
  Object.assign(player,{x,z})
  const sees = t => dist(t,player)<=range21(t) && towerSight22(t,player)
  assert(!(sees(inner) && sees(southInner)))
}
units = [player,inner]
next = Infinity
// The south face of the workshop is now exposed even to a crouching mech.
Object.assign(player,{x:595,z:239})
duck = 2.2
assert(towerSight22(inner,player))
duck = 0
Object.assign(player,{x:568,z:217})
const hpBefore = player.hp
tick(.01)
assert(inner.focus22 === player)
assert.equal(player.hp,hpBefore)
assert.equal(shells.at(-1).u,inner)
for(let i=0;i<120;i++)fly(1/60)
assert(player.hp<hpBefore)
duck = 2.2
assert(!towerSight22(inner,player))
assert(!towerSight22(inner,{type:'bot',route:[],x:568,z:217}))
console.log('R4 coverage, live shot and low cover OK')
