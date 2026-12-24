// Fresh battlefield. Sample the actual movement grids and tower sight checks.
const assert = require('node:assert/strict')
const towers = units.filter(u => u.type === 'tower')
assert.equal(towers.length, 12)
for (const [kind, routes] of Object.entries(V.nav.results)) {
  const canWalk = kind === 'mech' ? legal : pass
  for (const [name, {path}] of Object.entries(routes)) {
    for (const [x,z] of path) assert(canWalk(x,z), [kind,name,x,z].join(' '))
  }
}
for (const tower of towers) {
  assert(!legal(tower.x,tower.z) && !pass(tower.x,tower.z))
  assert.equal(tower.hp,380)
  assert.equal(range21(tower),tower.t ? 115 : 86)
}
for (const [lane,name] of ['north','mid','south'].entries()) {
  const path = V.nav.results.mech[name].path
  const middle = path.findIndex(([x]) => x >= 400)
  const contacts = []
  for (const team of [0,1]) {
    const defenders = towers.filter(t => t.t === team)
    const pair = defenders.filter(t => t.guardLane === lane)
    const frontTower = pair.find(t => t.tier === 'front')
    const innerTower = pair.find(t => t.tier === 'inner')
    assert.equal(pair.length,2)
    assert(Math.abs(frontTower.x-400) < Math.abs(innerTower.x-400))
    const route = team ? path.slice(middle) : path.slice(0,middle+1).reverse()
    let metres = 0, previous, overlap = 0
    const first = new Map()
    for (const [x,z] of route) {
      Object.assign(player,{x,z,exposed:0})
      const step = previous ? dist(previous,player) : 0
      metres += step
      const inSight = defenders.filter(t => team
        ? dist(t,player) <= range21(t) && towerSight22(t,player)
        : dist(t,player)-player.r < range21(t) && canSee(t,player) && clear(t,player,8))
      for (const t of inSight) if (!first.has(t)) first.set(t,metres)
      if (inSight.length >= 2) overlap += step
      previous = {x,z}
    }
    assert.equal(first.keys().next().value?.site,frontTower.site)
    assert(first.get(frontTower) <= 65 && first.get(innerTower) > first.get(frontTower)+100)
    assert(overlap < 45, name+' crossfire: '+overlap)
    contacts.push(first.get(frontTower))
  }
  assert(Math.abs(contacts[0]-contacts[1]) < 6)
  console.log(name,'first contact from river (west/east, m)',contacts.map(Math.round))
}
console.log('Twelve towers, fourteen navigation paths and staged coverage OK')
