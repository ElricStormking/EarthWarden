const assert=require('node:assert/strict')
const advance52=(secs,fps=60)=>{for(let i=0;i<Math.round(secs*fps);i++)tick(1/fps)}
const near52=(actual,want)=>assert(Math.abs(actual-want)<1e-5,actual+' vs '+want)
front.enabled=false;next=Infinity;view=2;units=[player,rival];rival.stun=Infinity
yaw=-Math.PI/2
keys={w:true,shift:true};advance52(1)
near52(energy35,70);near52(velocity.length(),22.4)
reset17();velocity.set(0,0,0)
keys={shift:true};action(' ');tick(1/60)
assert(flight43.lift);near52(energy35,82)
keys.w=true;advance52(.5);near52(energy35,67);near52(velocity.length(),27.2)
keys={};advance52(2);assert(!flight43)
rest35=0;energy35=17;keys={shift:true};action(' ');tick(1/60)
assert(!flight43.lift);near52(energy35,17)
keys={};advance52(2)
reset17();keys={shield:true};advance52(1)
near52(energy35,93)
advance52(13)
near52(energy35,2);assert(raised35)
advance52(17/60);assert(raised35)
tick(1/60);assert(empty35&&!raised35);near52(energy35,0);assert.equal(dur35,900)
reset17();keys={};velocity.set(0,0,0)
view=0;yaw=-Math.PI/2
for(const shift of [false,true]){
 const from=player.x
 keys={w:true,shift};advance52(.5)
 near52(player.x-from,shift?6.4:3.2)
}
view=2;keys={};reset17()
for(const fps of [30,60,120,144]){
 for(const [gap,hp] of [[21,650],[21.1,900]]){
  $('lab23').click();rival.x=player.x+gap
  press23();advance52(.6,fps)
  near52(player.x,360)
  assert.equal(rival.hp,hp,'target distance '+gap+' at '+fps)
  assert(flail52.rig.visible&&!blade23.visible)
 }
}
$('lab23').click();rival.x=374
const wall52={x:367,z:61,width:2,depth:12,height:16}
blocks.push(wall52);press23();advance52(.5)
assert.equal(rival.hp,900,'cover stops chain')
blocks.pop()
$('lab23').click();rival.x=374; rival.hp=1200
press23();press23();press23()
advance52(1.3);assert.equal(rival.hp,700)
advance52(.85);assert.equal(rival.hp,300)
for(const side of [3,5]){
 $('lab23').click()
 press23();advance52(.15)
 damage26(player,side,300)
 assert(!usable26()&&!cut23&&!flail52.rig.visible)
 press23();advance52(.6);assert.equal(rival.hp,900)
}
$('lab23').click()
keys={shield:true};advance52(.1)
assert(raised35&&!flail52.rig.visible)
keys={};advance52(.1)
assert(flail52.rig.visible)
$('equip24').click();advance52(.1)
assert(!armed24&&!flail52.rig.visible&&fists24.every(f=>f.visible))
$('equip24').click();equip23(false)
assert(!flail52.rig.visible)
lab=lab23=false;units=[player,rival];blocks=[];foliage=[];front.enabled=false
Object.assign(player,{x:100,z:220})
for(const [gap,hp] of [[140,468],[160,900]]){
 Object.assign(rival,{x:100+gap,z:220,hp:900})
 rival.group.position.set(rival.x,0,rival.z)
 rival.group.rotation.y=Math.PI/2;rival.group.updateMatrixWorld(true)
 launch(player,new Vec(100,6,220),new Vec(1,0,0),true)
 for(let i=0;i<120&&shells.length;i++)fly(1/60)
 assert.equal(rival.hp,hp,'siege cannon at '+gap)
}
console.log('Heavy thrust, two-handed flail, cover, combo and siege cannon OK')
