const assert=require('node:assert/strict')
front.enabled=false;next=Infinity;view=2;fp=true;heavy=true;rival.stun=Infinity
const structures=units.filter(u=>u.site)
function run45(n,keys45={}){
 keys=keys45
 for(let k=0;k<n;k++)tick(1/60)
}
function reset45(x=87,z=220){
 resetMoves();reset17();velocity.set(0,0,0);deck43=null
 keys={};yaw=-Math.PI/2;pitch=0;player.x=x;player.z=z;player.hp=900
 touching45.clear();units=[player]
}
for(const site of structures.filter(o=>o.t)){
 const shape=sites45.get(site.site)
 reset45(site.x,site.z-shape.depth/2-10)
 yaw=-Math.PI
 units.push(site);site.cd=Infinity
 const hp=site.hp
 run45(180,{w:true})
 assert.equal(site.hp,hp-24,site.site+' impact')
 run45(90,{w:true});run45(40)
 assert.equal(site.hp,hp-24)
 run45(125,{s:true});run45(160,{w:true})
 assert.equal(site.hp,hp-48,site.site+' re-entry')
}
reset45()
Object.assign(rival,{x:99,z:220,hp:900})
units.push(rival)
run45(107,{w:true})
assert.equal(rival.hp,876)
run45(60)
assert.equal(rival.hp,876)
for(const [type,hp,left]of [['bot',36,0],['assault',36,0],['rocket',60,24],['tank',375,351],['howitzer',250,226]]){
 reset45()
 const b=unit(97,220,1,type)
 b.hp=hp;b.field=true;b.y=0;b.r=type==='bot'?1:roles[type].r
 if(type!=='bot')b.role=type
 run45(130,{w:true})
 assert.equal(b.hp,left,type)
}
reset45()
const ally=unit(97,220,0,'bot')
ally.field=true
run45(130,{w:true})
assert.equal(ally.hp,36)
console.log('Walking contact: all enemy towers, HQ, rival, troops, vehicles, friendly and re-entry OK')
function drop45(o,i,edge=false,boost=false,fps=60){
 reset45()
 yaw=-Math.PI+i*Math.PI/4;pitch=0
 player.x=o.south?o.x:o.entry+o.dir*4
 player.z=o.south?o.entry+o.run+9:o.edge+o.span+5
 keys={w:true}
 if(edge)for(let k=0;k<fps*2;k++){
  const dx=-Math.sin(yaw)*Math.max(1,8/fps),dz=-Math.cos(yaw)*Math.max(1,8/fps)
  if(floor42(player.x+dx,player.z+dz)<o.height)break
  tick(1/fps)
 }
 assert.equal(elevation42(player),o.height,'launch before rim')
 keys.shift=boost;action(' ')
 let maxMove=0,high=0
 for(let k=0;k<fps*5;k++){
  let x=player.x,z=player.z
  tick(1/fps)
  maxMove=Math.max(maxMove,Math.hypot(x-player.x,z-player.z))
  high=Math.max(high,player.group.position.y)
  if(!flight43&&k>2)break
 }
 assert(!flight43&&!jump&&!vy,'jump finished '+[o.id,i,boost,fps])
 assert(Math.abs(high-o.height-6)<.1)
 assert(maxMove<=34/fps+.05,'horizontal snap '+[o.id,i,boost,fps,maxMove])
 assert(legal(player.x,player.z)||deck43,'valid landing '+[o.id,i,boost,fps])
 assert.equal(player.group.position.y,elevation42(player))
 assert.equal(player.hp,900)
}
for(const o of posts42){
 for(const fps of [10,30,60,120]){
  const dirs=o.south?[0,1,2,3,5,6,7]:o.team?[5,6,7]:[1,2,3]
  for(const dir of dirs)for(const boost of [false,true])drop45(o,dir,true,boost,fps)
 }
 reset45()
 player.x=o.south?o.x:o.entry+o.dir*4
 player.z=o.south?o.entry+o.run+9:o.edge+o.span+5
 const below=unit(player.x,player.z,1,'bot')
 below.field=true
 action(' ');run45(110)
 assert.equal(elevation42(player),o.height)
 assert.equal(below.hp,36)
}
console.log('High-point rim, outward jumps, vertical jumps, no aerial stomp or fall damage OK')
