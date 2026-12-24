// Verify landings and firing through actual pilot input with stationary targets.
const assert=require('node:assert/strict')
front.enabled=false;next=Infinity;view=2;fp=true;heavy=true;rival.stun=Infinity;units=[player,rival]
function approach43(o,dir,gap,fps=60,boost=o.height>9,delay=0){
 deck43=flight43=null;resetMoves();reset17();velocity.set(0,0,0)
 yaw=dir*Math.PI/2;pitch=0
 player.x=o.x+Math.round(Math.sin(yaw))*(o.width/2+gap)
 player.z=o.z+Math.round(Math.cos(yaw))*(o.depth/2+gap)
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
function run42(n,buttons={}){keys=buttons;for(let k=0;k<n;k++)tick(1/60)}
function shot42(x,z){
 Object.assign(rival,{x,z,hp:900});restore26(rival);reset17()
 yaw=Math.atan2(player.x-x,player.z-z)
 rival.group.rotation.y=yaw
 pitch=Math.atan2(5.6-(elevation42(player)+8.5),dist(player,rival))
 run42(115);spread=0;tap=true;run42(1)
 const muzzleY=shells[0]?.o.y
 run42(115)
 return [x,z,muzzleY,rival.hp,result]
}

const targets43={R03:[0,232,331],R06:[1,314,368],R08:[0,362,368],
 R13:[0,437,360],R16:[3,671,341],R18:[0,622,324],
 M1:[1,255,233],M2:[0,308,233],M3:[1,596,239],M4:[0,670,220]}
assert.equal(roofs43.length,10)
for(const fps of [10,30,60,120])for(const o of roofs43){
 const [dir,x,z]=targets43[o.id]
 const [id,peak]=approach43(o,dir,o.height>9?9:5,fps)
 assert.equal(id,o.id,o.id+' landing '+fps)
 assert.equal(peak,o.height>9?18:9)
 assert.equal(player.group.position.y,o.height)
 assert.equal(cam.position.y,8.5+o.height)
 assert(!flight43&&moveText().includes(o.id))
 if(fps===60){
  shot42(x,z)
  assert(rival.hp<900,o.id+' shot')
 }
 yaw=dir*Math.PI/2+Math.PI;keys={w:true}
 // Approach the edge, then jump before walking off it.
 for(let i=0;i<fps*6;i++){
  const remaining=dir%2?o.width/2-Math.abs(player.x-o.x):o.depth/2-Math.abs(player.z-o.z)
  if(remaining<=1.8)break
  tick(1/fps)
 }
 assert.equal(deck43,o)
 action(' ')
 for(let i=0;i<fps*3;i++)tick(1/fps)
 assert(!deck43&&!flight43&&legal(player.x,player.z),o.id+' exit '+fps)
}
const high43=roofs43.find(o=>o.id==='M1')
assert.equal(approach43(high43,1,9,60,false)[0],undefined)
assert.equal(approach43(high43,1,9,60,true,.25)[0],'M1')
const closed43=V.objects.filter(o=>o.roofAccess==='closed')
assert(closed43.length>0)
for(const o of closed43){
 assert(!roofAt43(o.x,o.z))
 assert(!walk42(player,o.x,o.z))
}
// No pass through a ceiling or through a partial roof's missing section.
for(const o of roofs43.filter(o=>o.bottom)){
 const a=new Vec(o.x+6,12,o.z),axis=new Vec(0,1,0)
 assert.equal(cast(a,axis,10,false).max,2)
 if(o.depth<25)assert(!roofAt43(o.x,o.z+15))
}
deck43=flight43=null;resetMoves();reset17();velocity.set(0,0,0)
Object.assign(player,{x:87,z:220})
keys={shift:true};energy35=0;empty35=true;action(' ')
let max43=0
for(let i=0;i<100;i++){tick(1/60);max43=Math.max(max43,jump)}
assert.equal(Math.round(max43),9)
assert(!jump&&!flight43)
console.log('Ten low roofs, four frame rates, real gun hits, late boost, no energy, ceiling and exit OK')

// V44: hold the controls against the collision margin, not just the ideal
// approach distance. Exercise actual key handlers for quick taps and holds.
function input44(key,down=true){
 const e={key,code:key===' '?'Space':key==='Shift'?'ShiftLeft':'KeyW',preventDefault(){}}
 if(down)onkeydown(e)
 else onkeyup(e)
}
function wallJump44(o,dir,fps,hold,spawn=false){
 deck43=flight43=null;resetMoves();reset17();velocity.set(0,0,0)
 yaw=dir*Math.PI/2;pitch=0;keys={}
 player.x=spawn?87:o.x+Math.round(Math.sin(yaw))*(o.width/2+9)
 player.z=spawn?220:o.z+Math.round(Math.cos(yaw))*(o.depth/2+9)
 input44('w')
 if(hold)input44('Shift')
 for(let i=0;i<fps*(spawn?6:4);i++)tick(1/fps)
 assert(legal(player.x,player.z)&&onRoof43(o,player.x,player.z,4.5),'at wall '+o.id)
 assert(energy35>=12,'blocked boost used jump reserve')
 if(!hold&&o.height>9)input44('Shift')
 input44(' ');input44(' ',false)
 if(!hold)input44('Shift',false)
 for(let i=0;i<fps*2.5;i++){
  tick(1/fps)
  if(deck43){input44('w',false);input44('Shift',false)}
 }
 assert.equal(deck43?.id,o.id,'wall climb '+o.id+' '+fps+' hold '+hold)
 assert.equal(player.group.position.y,o.height)
}
for(const fps of [10,30,60,120]){
 wallJump44(high43,3,fps,true,true)
 for(const o of roofs43){
  const dir=targets43[o.id][0]
  wallJump44(o,dir,fps,true)
  wallJump44(o,dir,fps,false)
 }
}
console.log('Sustained push from spawn, ten wall approaches, tapped and held boost OK')
