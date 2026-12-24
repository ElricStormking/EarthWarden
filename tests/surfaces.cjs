const assert=require('node:assert/strict')
front.enabled=false;next=Infinity;view=2;fp=true;heavy=true;rival.stun=Infinity;units=[player,rival]
function approach43(o,dir,gap,fps=60,boost=o.height>9,delay=0,offset=0){
 deck43=flight43=null;resetMoves();reset17();velocity.set(0,0,0)
 yaw=dir*Math.PI/2;pitch=0
 player.x=o.x+Math.round(Math.sin(yaw))*(o.width/2+gap)
 player.z=o.z+Math.round(Math.cos(yaw))*(o.depth/2+gap)
 if(dir%2)player.z+=offset;else player.x+=offset
 if(!legal(player.x,player.z))return '-'
 keys={w:true,shift:boost&&!delay};action(' ')
 let high=0
 for(let i=0;i<fps*2.8;i++){
  if(delay&&i>=fps*delay)keys.shift=boost
  tick(1/fps);high=Math.max(high,player.group.position.y)
  if(!flight43){keys={};break}
 }
 for(let i=0;i<fps*.5;i++)tick(1/fps)
 return [deck43?.id,Math.round(high),Math.round(player.x),Math.round(player.z)]
}

const spots47={
 C6:[1],C7:[0,5,-7.2],W2:[1],W4:[3],W5:[2],W6:[1],
 P014:[1],P016:[1],P026:[2],P029:[1],P031:[1],P033:[1],P034:[1],P036:[1],
 P045:[1],P051:[1],P056:[1],P057:[1],P059:[3],P061:[2],P063:[2],
 S01:[3,30,-.8],S02:[0,5,-18.8],S04:[2],S06:[1],S07:[3],S09:[1],S10E:[0,9],S15:[3]
}
const extra47=surfaces47.filter(o=>!o.building)
assert.equal(extra47.length,79)
for(const fps of [10,30,60,120])for(const o of extra47){
 if(o.id==='S05')continue
 const [dir,gap=5,offset=0]=spots47[o.id]||[0]
 const result47=approach43(o,dir,gap,fps,o.height>9,0,offset)
 assert.equal(result47[0],o.id,'landing '+o.id+' at '+fps)
 assert.equal(player.group.position.y,o.height)
 assert(Math.abs(cam.position.y-o.height-8.5)<1e-6)
 assert(onRoof43(o,player.x,player.z))
 assert(walk42(player,player.x,player.z))
 if(o.round)assert(!onRoof43(o,o.x+5,o.z+5))
}
// The collapsed factory is enclosed by the outer walls. Climb the north
// wall from ground level, then make a second jump onto the higher slab.
const outer47=surfaces47.find(o=>o.id==='S04')
for(const fps of [10,30,60,120]){
 assert.equal(approach43(outer47,2,5,fps,true,0,18.5)[0],'S04')
 yaw=-Math.PI;keys={w:true};action(' ')
 for(let j=0;j<2*fps;j++){if(j>=fps)keys={};tick(1/fps)}
 assert.equal(deck43?.id,'S05')
 assert.equal(elevation42(player),14)
}
// The same flat object still blocks ground travel.
const wall47=extra47.find(o=>o.id==='C1')
assert(!legal(wall47.x,wall47.z)&&!pass(wall47.x,wall47.z))
assert(!approach43(wall47,0,5,60,false)[0])
assert.equal(approach43(wall47,0,5)[0],wall47.id)
yaw=0;keys={w:true};action(' ')
for(let k=0;k<160;k++)tick(1/60)
assert(!flight43&&!deck43&&legal(player.x,player.z))
console.log('79 additional landings at 10/30/60/120 fps, chained jumps, wall collision and exit OK')
