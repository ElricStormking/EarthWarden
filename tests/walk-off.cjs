const assert=require('node:assert/strict')
front.enabled=false;next=Infinity;view=2;fp=true;rival.stun=Infinity;units=[player]
function walkOff(o,dir,fps,key='w'){
 deck43=flight43=null;resetMoves();reset17();velocity.set(0,0,0)
 const a=dir*Math.PI/2,dx=-Math.round(Math.sin(a)),dz=-Math.round(Math.cos(a))
 yaw=a+(key==='s'?Math.PI:key==='d'?Math.PI/2:0);pitch=0
 if(o.roofAccess==='jump'){
  player.x=o.x+dx*(o.width/2-rim47(o))
  player.z=o.z+dz*(o.depth/2-rim47(o))
  deck43=o
 }else{
  player.x=o.south?o.x:o.entry+o.dir*4
  player.z=o.south?o.entry+o.run+9:o.edge+o.span+5
 }
 keys={[key]:true}
 const label=[o.id,dir,fps,key].join('/')
 let fell=false
 for(let i=0;i<fps*5;i++){
  const h=elevation42(player)+jump
  tick(1/fps)
  assert(elevation42(player)+jump<=h+.001,'unwanted lift '+label)
  if(flight43){assert(flight43.fall);fell=true}
  else if(fell||deck43!==o&&o.roofAccess==='jump')break
  else if(deck43===o&&velocity.lengthSq()<.001&&i>fps)break
 }
 assert(!flight43&&!jump&&!vy,'finished '+label)
 assert.equal(player.hp,900)
 if(deck43===o){
  // Another wall can physically close the exit. No invisible rim on open ground.
  const x=o.x+dx*o.width/2,z=o.z+dz*o.depth/2
  let solid=false
  for(let i=0;i<=6.5;i+=.25)if(!open48(x+dx*i,z+dz*i,o.height))solid=true
  assert(solid,'clear exit blocked '+label)
  return 'wall'
 }
 // East ends of the two riverfront walls now drop directly into the gorge.
 if(dir===3&&['S04','S05'].includes(o.id)){
  assert(replay19?.gorge&&gap49(replay19.p.x,replay19.p.z),'exposed drop '+label)
  stop19();return 'gorge'
 }
 assert(!replay19,'unexpected fall '+label)
 assert(deck43||legal(player.x,player.z)||bank50(player.x,player.z)&&!gap49(player.x,player.z),'unsafe landing '+label)
 return deck43?'step':'ground'
}
for(const fps of [10,30,60,120]){
 const counts={ground:0,step:0,wall:0,gorge:0}
 for(const o of surfaces47){
  let left=false
  for(let i=0;i<4;i++){
   const result=walkOff(o,i,fps)
   counts[result]++
   if(result==='ground'||result==='step')left=true
  }
  assert(left,'no exit '+o.id)
 }
 for(const o of posts42)assert.equal(walkOff(o,2,fps),'ground')
 const bridge=surfaces47.find(o=>o.id==='C1')
 for(const key of ['d','s'])assert.equal(walkOff(bridge,2,fps,key),'ground')
 console.log('Walk-off at',fps,'fps',counts)
}
