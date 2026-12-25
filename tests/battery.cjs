const assert=require('node:assert/strict')
const towers=units.filter(u=>u.type==='tower')
assert.equal(towers.length,12)
assert(towers.every(u=>u.hp===760&&u.max===760))
assert(units.filter(u=>u.type==='hq').every(u=>u.max===1600&&range21(u)===55))
blocks=[];foliage=[];units=towers
for(const u of towers){
 defend59(u)
 assert(!u.focus22&&!u.close59&&!u.far59)
}
assert.equal(shells.length,0,'no automatic siege across the river')
const run=n=>{for(let i=0;i<n;i++)fly(.01)}
for(const t of [0,1]){
 const tower=towers.find(u=>u.t===t)
 Object.assign(tower,{x:200,z:220,cd:0,gunAt59:0})
 time=0;units=[tower]
 const victim=(d,z,team=1-t)=>Object.assign(unit(200+d,z,team,'bot'),{route:[],hp:500})
 const near=victim(60,220),far=victim(160,220),other=victim(160,225),friend=victim(160,222,t)
 defend59(tower)
 assert.equal(tower.close59,near)
 assert.equal(tower.far59,far)
 assert.equal(tower.cd,5);assert.equal(tower.gunAt59,.15)
 assert.equal(near.hp,494);assert.equal(far.hp,500)
 assert.equal(shells.length,1)
 const shell=shells[0]
 assert(shell.ring&&scene.children.includes(shell.ring))
 run(60)
 assert(shell.o.y>shell.from.y,'shell rises above tower')
 run(150)
 assert.equal(far.hp,410);assert.equal(other.hp,455);assert.equal(friend.hp,500)
 assert(!scene.children.includes(shell.ring))
 // Actual tower ticking, without autonomous troop movement.
 units=[tower,near,far];near.field=far.field=true
 front.enabled=false;next=Infinity
 for(let i=1;i<=499;i++)tick(.01)
 assert(near.hp<470);assert.equal(shells.length,0)
 const pending=tower.gunAt59
 tick(.01);assert.equal(shells.length,1)
 assert.equal(tower.cd,5);assert.equal(tower.gunAt59,pending)
 const pos=shells[0].to.clone()
 far.z+=20;run(220)
 assert.equal(far.hp,410,'evade fixed impact point')
 assert.equal(pos.z,220)
 far.z=220;far.x+=.01;near.hp=0;tower.cd=0
 defend59(tower);assert.equal(shells.length,0)
 far.x=320;far.air=true;defend59(tower)
 assert(!tower.far59)
 far.air=false
 blocks=[{x:280,z:220,height:50,width:10,depth:10}]
 defend59(tower);assert.equal(shells.length,0,'solid cover blocks detection')
 blocks=[];defend59(tower);assert.equal(shells.length,1)
 blocks=[{x:280,z:220,height:70,width:10,depth:10}]
 run(220);assert.equal(far.hp,410,'obstruction intercepts shell')
 blocks=[]
}
console.log('Tower HP, independent gun and howitzer clocks, burst, impact, evasion, cover and friendly safety OK')
