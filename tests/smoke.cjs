const assert=require('node:assert/strict')
const smokeKey=(repeat=false)=>onkeydown({key:'4',code:'Digit4',repeat})
front.enabled=false;next=Infinity;view=2;units=[player,rival];rival.stun=Infinity
blocks=[];foliage=[]
Object.assign(player,{x:100,z:220})
Object.assign(rival,{x:175,z:220})
rival.group.position.set(175,0,220);rival.group.rotation.y=Math.PI/2
player.group.position.set(100,0,220)
const tower={x:180,z:220,type:'tower',t:1}
const infantry={x:125,z:220,type:'bot',t:1}
const ally={x:85,z:220,type:'bot',t:0}
const spg={x:195,z:220,t:1,role:'howitzer'}
assert(canSee(player,rival)&&canSee(infantry,player)&&towerSight22(tower,player))
assert(spottedForArtillery(spg,player))
paused=true;smokeKey();paused=false
smokeKey(true);assert(!cloud55)
view=0;smokeKey();assert(!cloud55);view=2
jump=3;smokeKey();assert(!cloud55);jump=0
const state=()=>[player.hp,ammo17,heavy,energy35,dur35]
const before=state()
smokeKey();drawSmoke55()
if(model51!=='scout'){
 assert(!cloud55&&$('smoke55').hidden)
}else{
 assert(cloud55&&puffs55.visible&&!$('smoke55').hidden)
 assert.deepEqual(state(),before)
 assert(!canSee(player,rival)&&!canSee(rival,player))
 assert(!canSee(infantry,player)&&!canSee(infantry,ally)&&!towerSight22(tower,player))
 assert(!spottedForArtillery(spg,player))
 assert(screened55({x:80,z:235,y:5},{x:130,z:235,y:5}))
 assert(!screened55({x:80,z:237,y:5},{x:130,z:237,y:5}))
 assert(!screened55({x:80,z:220,y:17},{x:130,z:220,y:17}))
 assert(clear(player,rival,6),'no physical barrier')
 launch(player,new Vec(100,6,220),new Vec(1,0,0),true)
 for(let i=0;i<100&&shells.length;i++)fly(1/60)
 assert.equal(rival.hp,684,'scout cannon penetrates smoke')
 const b=spawnEnemy('tank',140,220,front)
 b.scan=0;b.focus=player;b.lock={target:playerCentre(),due:time,aimedAtPlayer:true}
 assert(!fieldSight(b,player));assert(!chooseFocus(b))
 b.waypoint={x:140,z:220}
 b.coverUntil=time+1
 trackEnemy(b,1/60)
 assert(!b.lock&&!front.rounds.length)
 player.z=260;smokeKey()
 assert.equal(cloud55.z,220,'stationary screen and cooldown')
 assert(canSee(player,rival))
 player.z=220;time=7.99;tick(.02);drawSmoke55()
 assert(!cloud55&&!puffs55.visible&&canSee(player,rival)&&towerSight22(tower,player))
 assert(fieldSight(b,player))
 smokeKey();assert(!cloud55)
 time=23.99;smokeKey();assert(!cloud55)
 time=24;smokeKey();assert(cloud55)
 startDrill(0);assert(!cloud55&&!ready55)
 smokeKey();assert(cloud55)
 for(const role of Object.keys(roles)){
  const foe=spawnEnemy(role,389,61)
  foe.lock={target:playerCentre(),due:time};foe.nextFire=0
  trackEnemy(foe,1/60)
  assert(!foe.lock&&!foe.dive&&!drill.rounds.length,role)
 }
 console.log('Scout smoke: bilateral sight, allies, cover, ammunition, cooldown, tower, field and all drill roles OK')
}
