
// Real key events, including both Ctrl keys and pointer lock changes.
const leftCtrl={...ctrl34,code:'ControlLeft'}
$('ramTest').click()
onkeydown(leftCtrl);tick(.01);assert(raised35&&!cursor34&&!burst)
onkeydown(ctrl34);tick(.01);assert(raised35&&cursor34)
onkeyup(leftCtrl);tick(.01);assert(!raised35&&cursor34)
onkeydown(leftCtrl);onkeyup(ctrl34);tick(.01);assert(raised35&&!cursor34)
let prevented=false
onkeydown({key:'f',ctrlKey:true,preventDefault(){prevented=true}})
assert(prevented&&burst.ram)
onblur();assert(!raised35&&!keys.shield&&!cursor34&&!relock34)
$('ramTest').click()
onkeydown({key:'g'});tick(.01);assert(!raised35&&!burst)
onkeydown({key:'f'});tick(.01);assert(burst.ram&&!raised35)
console.log('V37 controls OK')

function simulate(seconds){
 for(let i=0;i<Math.round(seconds*60);i++)tick(1/60)
}
function isolated(role,x,z){
 startDrill(0)
 for(const b of drill.foes)b.hp=0
 tick(.01)
 return spawnEnemy(role,x,z)
}
startDrill(0);tick(.016)
const bounds=new T.Box3().setFromObject(player.group)
assert.equal(V.mech.height,9)
assert(Math.abs(bounds.max.y-bounds.min.y-9)<1e-6)
assert.equal(drill.foes.length,7)
assert(!rival.group.visible)
assert(!legal(386,53)&&!pass(408,69))
assert.equal(cast(new Vec(355,1,53),new Vec(1,0,0),100,false).target,null)
const squad=drill.foes.slice(0,3)
simulate(3)
assert(squad.some(b=>b.leave))
assert.equal(drill.foes.length,8)
simulate(5)
assert(squad.every(b=>b.x<386))
assert(player.hp<900)
console.log('Cover, reinforcements and scale OK')

let bot37=isolated('assault',355,61)
stomp(-1);assert.equal(bot37.hp,0)
bot37=isolated('assault',359,61)
stomp(-1);assert.equal(bot37.hp,36)
onkeydown({key:'f'});simulate(.2);assert.equal(bot37.hp,0)
let spg=isolated('howitzer',364,61)
onkeydown({key:'f'});simulate(.38)
assert(spg.toss&&spg.y>0&&spg.hp===115)
simulate(.7);assert(spg.x>370&&!spg.toss)
let mbt=isolated('tank',370,61)
onkeydown(leftCtrl);onkeydown({key:'f'});simulate(.6)
assert(!mbt.toss&&mbt.hp===265&&dur35===540&&player.hp===900)
console.log('Stomp and ram OK')

let launcher=isolated('rocket',385,61)
simulate(.6);assert(launcher.x>385)
simulate(.6);assert(launcher.lock)
const fixed=launcher.lock.target.clone()
player.z=70;simulate(1.6)
assert(drill.rounds[0].to.equals(fixed))
simulate(1);assert.equal(player.hp,900)
mbt=isolated('tank',410,61)
simulate(1.1);assert(mbt.light.visible&&mbt.lock&&mbt.x<410)
onkeydown(leftCtrl);simulate(2.5)
assert.equal(player.hp,900);assert.equal(dur35,435)
console.log('Rocket evasion and tank timing OK')

startDrill(2);simulate(4.5)
let drone=drill.foes[0]
assert(drone.x<player.x&&drone.y>9&&player.hp<900)
assert(!cast(new Vec(355,1,61),new Vec(drone.x-355,0,drone.z-61).normalize(),40,false).target)
simulate(4.5);assert(drill.foes.some(b=>b.dive))
simulate(3.3);assert(!drill.foes.some(b=>b.dive))
let shell=drill.rounds.find(s=>s.arc)
assert(shell&&shell.ring.parent===scene&&shell.body.position.y>10)
player.z=71
simulate(2.6)
assert(shell.ring.parent===null&&impact16?.kind!=='自走榴彈砲')
simulate(.3)
assert.equal(new Set(drill.foes.map(b=>b.role)).size,6)
onkeydown({key:'r'});assert.equal(drill.wave,2);assert.equal(player.hp,900)
assert.equal(drill.foes.length,1)
simulate(23);assert(replay19&&end)
stop19();onkeydown({key:'r'});assert(!end&&drill.wave===2)
$('open26').click();assert(!drill&&!units.some(u=>u.role))
assert(legal(386,53)&&pass(408,69)&&rival.group.visible)
console.log('Air, artillery, mixed battle, death and reset OK')

// Measure actual damage events at the default spawn. Extra HP keeps the
// observer alive through the second volley without blocking any shots.
for(const fps of [10,30,60,120]){
 startDrill(2)
 assert.equal(drill.nextThreat,0)
 const hits=[],originalDamage=damagePlayer
 player.hp=5000
 damagePlayer=(b,...args)=>{
  const hp=player.hp
  originalDamage(b,...args)
  if(player.hp<hp&&time-drill.start>=15&&['rocket','diver','tank','howitzer'].includes(b.role)){
   hits.push({role:b.role,t:time-drill.start})
  }
 }
 try{
  for(let i=0;i<fps*26;i++)tick(1/fps)
 }finally{damagePlayer=originalDamage}
 assert.deepEqual(hits.map(h=>h.role),['rocket','diver','tank','howitzer','rocket'])
 for(let i=1;i<hits.length;i++){
  const gap=hits[i].t-hits[i-1].t
  assert(gap>=1-1e-6&&gap<=2, 'Unexpected impact interval at '+fps+' fps: '+gap)
 }
 console.log('Mixed impacts at',fps,'fps:',hits.map(h=>h.t.toFixed(2)).join(' / '))
}
console.log('Wave 3 cadence OK')

// Complete a run using the player's normal light gun and controls. Fix the
// scatter sample so this integration test is independent of the random seed.
const random37=Math.random
Math.random=()=>0
startDrill(0);onkeydown({key:'1'})
const visited=new Set()
for(let i=0;i<1800&&!end;i++){
 visited.add(drill.wave);fp=true
 const from=new Vec(player.x,6,player.z)
 const targets=drill.foes.map(b=>{
  const p=new Vec(b.x,b.y+b.height*.55,b.z),axis=p.clone().sub(from).normalize()
  return {b,p,axis,ok:cast(from,axis,320,false).target===b}
 }).filter(t=>t.ok).sort((a,b)=>dist(a.b,player)-dist(b.b,player))
 fire=!!targets.length
 keys.w=keys.shift=false
 if(fire&&!(targets[0].b.role==='howitzer'&&player.x<414)){
  const {b,p,axis}=targets[0]
  yaw=Math.atan2(-axis.x,-axis.z);pitch=Math.atan2(p.y-8.5,dist(b,player))
 }else if(drill.foes.length&&player.x<418){
  yaw=-Math.PI/2;keys.w=keys.shift=true
 }
 tick(.05)
}
Math.random=random37
assert.equal(visited.size,3)
assert.equal(end,'三波測試完成')
console.log('Three-wave live-fire run OK')

// Standing aim leads the legs. Cross the limit in both directions and
// verify world-space foot orientation, recentering, and uninterrupted aim.
const moveMouse=(dx,dy=0,clientX=640)=>onmousemove({
 target:renderer.domElement,movementX:dx,movementY:dy,clientX
})
const nearAngle=(a,b)=>assert(Math.abs(a-b)<1e-6)
for(const sign of [-1,1]){
 startDrill(2)
 document.pointerLockElement=null
 const facing=yaw
 moveMouse(-sign*119*Math.PI/180/.002);tick(1/60)
 nearAngle(feetYaw,facing)
 nearAngle(player.group.rotation.y+legFrame.rotation.y,facing+Math.PI)
 nearAngle(player.hips.rotation.y,legFrame.rotation.y)
 moveMouse(-sign*2*Math.PI/180/.002);tick(1/60)
 assert(followingAim&&sign*(feetYaw-facing)>0)
 nearAngle(yaw,facing+sign*121*Math.PI/180)
 moveMouse(-sign*59*Math.PI/180/.002);tick(1/60)
 assert(Math.abs(legFrame.rotation.y)<=waistLimit)
 simulate(.55)
 nearAngle(feetYaw,facing+sign*Math.PI)
 nearAngle(legFrame.rotation.y,0)
 assert(!followingAim)
 const edge=sign>0?0:innerWidth-1
 moveMouse(-sign,0,edge)
 const start=yaw
 for(let i=0;i<120;i++){panAtEdge(1/60);tick(1/60)}
 nearAngle(yaw,start+sign*2*Math.PI)
 assert(followingAim)
 for(let i=0;i<75;i++){panAtEdge(1/60);tick(1/60)}
 nearAngle(feetYaw,yaw)
 moveMouse(sign,0,edge+sign)
 assert.equal(edgePan,0)
 moveMouse(-sign,0,edge);onkeydown(ctrl34);assert.equal(edgePan,0);onkeyup(ctrl34)
 moveMouse(-sign,0,edge);onblur();assert.equal(edgePan,0)
 moveMouse(-sign,0,edge);$('pause').click();assert.equal(edgePan,0);$('pause').click()
 document.pointerLockElement=renderer.domElement
 moveMouse(-sign,0,edge);assert.equal(edgePan,0)
 document.pointerLockElement=null
}
console.log('Waist follow and continuous free-mouse turn OK')

// Reproduce a rear gunship intercept without pointer lock or moving the mech.
startDrill(2);onkeydown({key:'1'});fp=true
simulate(4.6)
const rear=drill.foes.find(b=>b.role==='gunship')
const rearAngle=angle16(rear.x-player.x,rear.z-player.z)
assert(Math.abs(rearAngle)>waistLimit)
const side37=Math.sign(rearAngle)
moveMouse(side37*35,0,side37>0?innerWidth-1:0)
for(let i=0;i<60&&Math.abs(angle16(rear.x-player.x,rear.z-player.z))>.06;i++){
 panAtEdge(1/60);tick(1/60)
}
moveMouse(-side37)
assert(Math.abs(angle16(rear.x-player.x,rear.z-player.z))<.07)
const aimPitch=Math.atan2(rear.y+rear.height/2-8.5,dist(player,rear))
moveMouse(angle16(rear.x-player.x,rear.z-player.z)/.002,(pitch-aimPitch)/.002)
simulate(.55);nearAngle(feetYaw,yaw)
const randBefore=Math.random
try{
 Math.random=()=>0
 hold17();simulate(.55);onmouseup({button:0})
}finally{Math.random=randBefore}
assert.equal(rear.hp,0)
assert.equal(player.x,355);assert.equal(player.z,61)
console.log('Rear gunship intercept OK')
