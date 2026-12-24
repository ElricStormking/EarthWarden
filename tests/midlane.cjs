// V40. Walk squads through both bends with the same collision, steering
// and formation logic used by the main battle. Keep combat out of this run.
const assert = require('node:assert/strict')
const buildings = V.objects.filter(o => /^M[1-4]$/.test(o.id))
assert.equal(buildings.length,4)
for (const o of buildings) {
  assert(!legal(o.x,o.z) && !pass(o.x,o.z))
  assert(o.x>147 && o.x<329 || o.x>505 && o.x<608)
}
for (const [x1,x2] of [[147,329],[505,608]]) {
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
