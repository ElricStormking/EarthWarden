// Riverfront 38.1. Keep the main battle independent of the drill's schedule.
const front={
 enabled:typeof location==='undefined'||new URLSearchParams(location.search).get('classic')!=='1',
 foes:[],rounds:[],safeUntil:0,nextThreat:0
}
const fieldRoles={
 assault:{...roles.assault,damage:6,cool:2},
 rocket:{...roles.rocket,damage:70,cool:5.5},
 tank:{...roles.tank,hp:300,damage:115,cool:5},
 gunship:{...roles.gunship,damage:16,cool:2.2},
 diver:{...roles.diver,damage:100},
 howitzer:{...roles.howitzer,damage:90,cool:8}
}
$('frontMode').textContent=front.enabled?'混合戰場 · 切換經典':'經典戰場 · 切換混合'
$('frontMode').onclick=()=>{
 const url=new URL(location.href)
 if(front.enabled)url.searchParams.set('classic','1')
 else url.searchParams.delete('classic')
 location.href=url.href
}
function clearFront(){
 for(const b of front.foes){scene.remove(b.group);b.tag.remove()}
 for(const s of front.rounds)scene.remove(s.body,s.ring)
 units=units.filter(u=>!u.field)
 front.foes=[];front.rounds=[];front.nextThreat=front.safeUntil=0
 $('wavePanel').hidden=true
}
const patrolEnd={assault:300,rocket:310,tank:325,howitzer:450,gunship:415,diver:390}
const attackRange={assault:38,rocket:98,tank:74,gunship:34,diver:28,howitzer:180}
const approachRange={assault:12,rocket:85,tank:26,howitzer:180}
const laneCap=5
const rotations=[
 ['rocket','assault','gunship'],
 ['assault','tank','diver'],
 ['gunship','howitzer','rocket'],
 ['tank','rocket','tank'],
 ['diver','gunship','assault']
]
function fieldRoad(lane){
 const name=[$('mode').selectedIndex?'ford':'north','mid',broken?'detour':'south'][lane]
 return reverse(V.nav.results.mech[name].path)
}
function reinforce(lane,tag){
 // Keep the original three lead slots. Two trailing slots fill out
 // the five distinct roles per lane, with no extra spawn calls.
 if(!front.enabled||lab||front.foes.length>=3*laneCap||units.length>=240)return false
 const cycle=Math.floor(tag/18),phase=cycle%3,slot=Math.floor(tag%18/6)
 if(slot===1||slot===2&&phase===2)return false
 const role=rotations[phase+(slot===2?3:0)][lane]
 const peers=front.foes.filter(b=>b.lane===lane)
 if(peers.length>=laneCap||peers.some(b=>b.role===role))return false
 const road=fieldRoad(lane)
 const startX=cycle<3?(role==='howitzer'||slot===2?500:475):650
 let i=road.findIndex(([x])=>x<=startX)
 for(;i>=0;i--){
  const [x,z]=road[i],p={x,z}
  if(!legal(x,z)||units.some(u=>u.hp>0&&dist(u,p)<(u===player?100:u.t?u.r+4:52)))continue
  const b=spawnEnemy(role,x,z,front)
  Object.assign(b,{lane,road,i,side:cycle%2?1:-1,detour:broken,scan:0,stopX:patrolEnd[role]})
  if(b.air)b.y=32
  syncEnemy(b)
  return true
 }
 return false
}
function followRoad(b,dt,direction=1){
 if(!b.air&&b.lane===2&&broken&&!b.detour&&b.x>454){
  // Return to the junction, then take the intact central crossing.
  const old=b.road,alt=fieldRoad(2)
  let split=0
  while(split<Math.min(old.length,alt.length)&&old[split][0]===alt[split][0]&&old[split][1]===alt[split][1])split++
  if(b.i>=split){
   b.road=old.slice(split-1,b.i+1).reverse().concat(alt.slice(split));b.i=0
  }else b.road=alt
  b.detour=true
 }
 if(direction>0&&b.x<=b.stopX)return
 let budget=dt*(b.air?12:b.role==='tank'?6:5)
 while(budget>1e-6){
  const next=b.road[b.i+direction]
  if(!next)return
  const [x,z]=next
  b.waypoint={x,z}
  const d=dist(b,b.waypoint),step=Math.min(d,budget),k=d?step/d:1
  const X=b.x+(x-b.x)*k,Z=b.z+(z-b.z)*k
  if(!b.air){
   if(!(b.feet?pass:legal)(X,Z))return
   if(!b.feet&&Math.hypot(player.x-X,player.z-Z)<b.r+2.5)return
  }
  b.x=X;b.z=Z;b.walk=(b.walk||0)+step;budget-=step
  if(step<d)return
  b.i+=direction
 }
}
function fieldSight(b,target){
 if(target===player){
  if(time<front.safeUntil||player.hp<=0)return false
  if(!b.air&&foliage.some(f=>f.group&&bushBlocks20(b,player,f)))return false
 }
 const p=target===player?playerCentre():new Vec(target.x,1.5,target.z)
 const o=muzzle(b),axis=p.sub(o),d=axis.length()
 return cast(o,axis.normalize(),d+1,false,b).target===target
}
function spottedForArtillery(){
 if(time<front.safeUntil||player.hp<=0)return false
 return units.some(u=>u.t&&u.hp>0&&u.role!=='howitzer'&&dist(u,player)<105&&(
  u.field?u.focus===player&&fieldSight(u,player):
  u.type==='tower'?u.focus22===player&&towerSight22(u,player):
  (u===rival||u.type==='bot')&&canSee(u,player)))
}
function chooseFocus(b,d){
 if(b.role==='howitzer')return d>=38&&d<=180&&spottedForArtillery()?player:null
 if(d<(b.air?105:110)&&fieldSight(b,player))return player
 if(b.air)return null
 let best=64,bot=null
 for(const u of units){
  if(u.t||u.type!=='bot'||u.hp<=0)continue
  const gap=dist(u,b)
  if(gap<best&&fieldSight(b,u)){bot=u;best=gap}
 }
 return bot
}
function fieldFlight(b,dt){
 const flank=b.role==='gunship'
 const offset=new Vec(b.side*(flank?21:12),0,flank?16:-12).applyAxisAngle(upAxis,b.approachYaw??yaw)
 const x=clamp(player.x+offset.x,4,796),z=clamp(player.z+offset.z,4,436)
 const pos=new Vec(b.x,b.y,b.z)
 const next=pos.clone().add(new Vec(x,32,z).sub(pos).setY(0).clampLength(0,dt*(flank?13:17)))
 let altitude=flank?14:18
 for(const o of blocks)if(Math.abs(next.x-o.x)<o.width/2+5&&Math.abs(next.z-o.z)<o.depth/2+5)
  altitude=Math.max(altitude,o.height+3)
 b.y+=clamp(altitude-b.y,-dt*10,dt*16)
 if(b.y>=altitude-.01){b.x=next.x;b.z=next.z}
}
function fieldOrders(b,dt){
 const d=dist(b,player),spec=b.spec
 if(time>=b.scan){
  b.scan=time+.2
  const before=b.focus
  b.focus=chooseFocus(b,d)
  if(b.air&&b.focus===player&&before!==player)b.approachYaw=yaw
  if(b.role==='assault'&&before===player&&!b.focus&&d<45)b.coverUntil=time+.9
  b.group.visible=debug||view!==2||d<sensor28(player)
  b.spotted=debug||b.group.visible&&clear(player,b,b.air?b.y:2)&&
   (b.air||!foliage.some(f=>f.group&&bushBlocks20(player,b,f)))
 }
 if(b.focus?.hp<=0)b.focus=null
 const focus=b.focus
 if(!focus){
  if(b.air)b.y=Math.min(32,b.y+12*dt)
  if((!b.air||b.y>=32)&&!(time<b.coverUntil))followRoad(b,dt)
  return
 }
 const gap=dist(b,focus)
 if(b.air)fieldFlight(b,dt)
 else if(b.role==='rocket'&&gap<40)followRoad(b,dt,-1)
 else if(b.role==='howitzer'&&gap<65)followRoad(b,dt,-1)
 else if(gap>approachRange[b.role])followRoad(b,dt)
 const range=attackRange[b.role]
 if(gap>range||time<b.nextFire)return
 if(b.role==='howitzer'?!spottedForArtillery():!fieldSight(b,focus))return
 const aimedAtPlayer=focus===player
 const target=aimedAtPlayer?playerCentre():new Vec(focus.x,1.5,focus.z)
 if(b.role==='howitzer')target.y=.55
 if(aimedAtPlayer&&!['assault','gunship'].includes(b.role)){
  const flight=b.role==='howitzer'?2.6:b.role==='diver'?diveDuration:muzzle(b).distanceTo(target)/spec.speed
  const eta=time+spec.delay+flight
  if(eta<front.nextThreat)return
  front.nextThreat=eta+2
 }
 b.lock={target,due:time+spec.delay,aimedAtPlayer}
}
