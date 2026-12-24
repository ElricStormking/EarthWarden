const assert=require('node:assert/strict')
front.enabled=false;next=Infinity;view=2;fp=true;heavy=true;units=[player,rival]
function start49(x,z,dir=1){
 if(replay19)stop19()
 deck43=flight43=null;resetMoves();reset17();velocity.set(0,0,0)
 yaw=-dir*Math.PI/2;pitch=0;keys={};readyRam=0
 Object.assign(player,{x,z,hp:900})
 Object.assign(rival,{x:713,z:220,hp:900,stun:Infinity})
}
function run49(n,fps=60){
 for(let k=0;k<n*fps&&!replay19;k++)tick(1/fps)
}

for(const fps of [10,30,60,120]){
 for(const [x,z,d] of [[382,330,1],[437,330,-1],[376,160,1],[403,110,-1]]){
  start49(x,z,d);keys={w:true};run49(2,fps)
  assert(!replay19&&legal(player.x,player.z),'bank stops walking')
  warningHUD();assert($('warn').textContent.includes('河谷'))
  action(' ');run49(3,fps)
  assert(replay19?.gorge&&$('cause19').textContent.includes('摔毀'),'jump into gorge')
  assert.equal(player.x,home46.x)
  assert.equal(player.hp,900)
  render19(.5);render19(1.3);render19(1.1)
  assert(!replay19)
 }
 for(const z of [61,220,360]){
  start49(399,z);keys={w:true};action(' ');run49(2,fps)
  assert(!replay19&&legal(player.x,player.z),'safe crossing '+z)
 }
 // Crossing fully in the air is safe if the feet reach the other bank.
 start49(382,330);keys={w:true,shift:true};action(' ');run49(3,fps)
 assert(!replay19&&player.x>433&&legal(player.x,player.z),'complete aerial crossing')
 for(const ram of [true,false]){
  start49(368,330);Object.assign(rival,{x:ram?382:379,z:330})
  keys={w:true};if(ram)action('f');run49(2.5,fps)
  assert(rival.x>690&&result.includes('墜谷'),'enemy respawn '+[ram,fps,result,rival.x])
 }
 start49(382,330);Object.assign(rival,{x:373,z:330,stun:0})
 brain={path:[{x:382,z:330}],next:Infinity,theta:0,scan:Infinity}
 keys={shield:true};run49(2,fps)
 assert(replay19?.gorge&&$('cause19').textContent.includes('推擠'),'shielded push')
 start49(376,330);Object.assign(rival,{x:382,z:330});run49(1,fps)
 assert.equal(rival.x,382,'stationary contact')
 start49(370,360);Object.assign(rival,{x:382,z:360});keys={w:true};action('f');run49(2,fps)
 assert(rival.x<400&&rival.hp===765,'normal bridge ram')
}
start49(400,360);collapse();run49(1)
assert(!bridge.visible&&replay19?.gorge&&$('cause19').textContent.includes('石橋'))
start49(339,360);keys={w:true};action(' ');run49(2)
assert(replay19?.gorge,'jump into destroyed span')
start49(400,220);assert(!gap49(400,220)&&!gap49(400,61))
console.log('River gorge: banks, drops, crossings, shoves, ram, shield, replay, respawn and destroyed bridge OK')