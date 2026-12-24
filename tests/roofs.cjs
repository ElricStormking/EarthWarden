// Drive from each approach with regular controls. Hold the target still and
// remove random spread to isolate sight lines, gun elevation and collisions.
const assert=require('node:assert/strict')
front.enabled=false;next=Infinity;view=2;fp=true;heavy=true;rival.stun=Infinity
units=[player,rival]
function run42(n,buttons={}){keys=buttons;for(let k=0;k<n;k++)tick(1/60)}
function climb42(o){
 resetMoves();reset17();velocity.set(0,0,0);yaw=o.south?-Math.PI:-o.dir*Math.PI/2;pitch=0
 Object.assign(player,o.south?{x:o.x,z:o.entry-8}:{x:o.entry-5*o.dir,z:o.edge+o.span/2})
 run42(o.south?470:415,{w:true});run42(55)
}
function rear42(o){
 yaw=-Math.PI;run42(125,{w:true});run42(54)
 yaw=o.dir*Math.PI/2;run42(368,{w:true});run42(50)
}
function shot42(x,z,glancing=false){
 Object.assign(rival,{x,z,hp:900});restore26(rival);reset17()
 yaw=Math.atan2(player.x-x,player.z-z)
 rival.group.rotation.y=yaw
 pitch=Math.atan2(5.6-(elevation42(player)+8.5),dist(player,rival))
 assert(pitch>=-.8,'within pilot camera pitch')
 run42(115);spread=0;tap=true;run42(1)
 const muzzleY=shells[0]?.o.y
 run42(115)
 assert(muzzleY>elevation42(player)+3,'muzzle above roof')
 if(glancing)assert(result.includes('胸甲'),'near shot must still hit armor')
 else assert(rival.hp<900,'blocked shot to '+[x,z]+' '+result)
}
assert.equal(posts42.length,4)
for(const o of posts42){
 const {from,paths}=coverage42(o)
 assert.equal(from.y,o.height+6)
 if(o.south)assert(paths[1].some(([x,z,visible])=>x===400&&z===225&&visible))
 else for(const path of paths)assert(path.some(([x,z,visible])=>visible&&(o.team?x>685:x<115)))
 const entry=o.south?{x:o.x,z:o.entry-8}:{x:o.entry-5*o.dir,z:o.edge+o.span/2}
 const route=navigate({x:o.team?713:87,z:220},entry)
 assert(dist(route.at(-1),entry)<2,'entrance reachable from HQ')
 player.t=o.team;rival.t=1-o.team
 climb42(o)
 assert.equal(player.group.position.y,o.south?54:36)
 assert.equal(cam.position.y,o.height+8.5)
 assert.equal(playerCentre().y,o.height+5.6)
 assert(moveText().includes(o.south?'山頂':'屋頂'))
 if(!o.south)rear42(o)
 assert.equal(elevation42(player),o.height)
 assert(dist(player,from)<1.1)
 assert(!pass(player.x,player.z)&&!legal(player.x,player.z))
 const routes=V.nav.results.mech
 for(let k of o.south?['mid']:['north','mid','south']){
 const [x,z]=routes[k].path.find(([x,z])=>o.south?x===400:(o.team?x>685:x<200)&&(k==='north'?z===165:k==='south'?z===330:x===(o.team?695:105)))
 if(k==='south'){
  // At 36 m, the steep angle at the old close target now stops at the armor.
  shot42(x,z,true)
  const farther=routes[k].path.find(([a,b])=>b===345&&(o.team?a>685:a<200))
  shot42(...farther)
 }else shot42(x,z)
 }
 // Turn around and retrace the approach, including the rear rooftop corner.
 if(!o.south){
  yaw=-o.dir*Math.PI/2;run42(360,{w:true});run42(55)
  yaw=0;run42(125,{w:true});run42(55)
 }
 yaw=o.south?0:o.dir*Math.PI/2
 run42(478,{w:true});run42(50)
 assert.equal(elevation42(player),0,o.id+' descent')
 assert(legal(player.x,player.z))
}
console.log('Four climbs and descents, two main bridge hits and six HQ lane hits OK')
