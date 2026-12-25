// Riverfront 41. Keep the main battle independent of the drill's schedule.
// The shared wave engine calls its actor list "foes". On the battlefield it contains both teams.
const front={
 enabled:typeof location==='undefined'||new URLSearchParams(location.search).get('classic')!=='1',
 batch:0,foes:[],rounds:[],safeUntil:0,nextThreat:0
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
 for(const b of units)if(b.mixed)scene.remove(b.group)
 roster41.hidden=true;roster41.open=false
 front.batch=0
 for(const s of front.rounds)scene.remove(s.body,s.ring)
 units=units.filter(u=>!u.field&&!u.mixed)
 front.foes=[];front.rounds=[];front.nextThreat=front.safeUntil=0
 $('wavePanel').hidden=true
}
const attackRange={assault:38,rocket:98,tank:74,gunship:34,diver:28,howitzer:180}
const approachRange={assault:12,rocket:85,tank:26,howitzer:180}
const squadSize=5, laneCap=5, fieldInterval=18
// Start with five distinct roles on each lane. The sixth rotates in as slots open.
const rotations=[
 ['assault','tank','rocket','gunship','diver','howitzer'],
 ['tank','assault','rocket','gunship','howitzer','diver'],
 ['gunship','diver','assault','tank','rocket','howitzer']
]
function fieldRoad(lane,team=1,kind='mech'){
 const name=[$('mode').selectedIndex?'ford':'north','mid',broken?'detour':'south'][lane]
 const road=V.nav.results[kind][name].path
 return team?reverse(road):road
}
// Reserve a complete squad before creating any actors. Never spawn a partial batch.
function deploySquad(team,lane,batch){
 if(!front.enabled||lab||units.length+squadSize>240)return false
 const active=front.foes.filter(b=>b.t===team&&b.lane===lane&&b.hp>0)
 if(active.length>=laneCap)return false
 const pool=rotations[lane],start=(pool.length-batch%pool.length)%pool.length
 const roles=pool.slice(start).concat(pool.slice(0,start))
  .filter(role=>!active.some(b=>b.role===role)).slice(0,laneCap-active.length)
 const slots=[]
 const forward=batch===0?75:230
 for(let j=0;j<squadSize;j++){
  const role=roles[j],road=fieldRoad(lane,team,role?'mech':'infantry')
  const r=role?fieldRoles[role].r:1
  let i=road.findIndex(([x])=>team?x<=400+forward:x>=400-forward)
  for(;i>=0;i--){
   const [x,z]=road[i],p={x,z}
   if(!(role?legal:pass)(x,z)||slots.some(q=>dist(q,p)<8))continue
   if(units.some(u=>u.hp>0&&dist(u,p)<(u.t===team?u.r+r+2:u===player?100:52)))continue
   slots.push({x,z,role,i,road})
   break
  }
  if(i<0)return false
 }
 const squad=batch*6+team*3+lane
 for(const [j,{x,z,i,road,role}] of slots.entries()){
  if(!role){
   const u=spawnTrooper(team,lane,road,i)
   Object.assign(u,{squad,slot:j%2?1:-1,mixed:true})
   continue
  }
  const b=spawnEnemy(role,x,z,front,team)
  Object.assign(b,{squad,lane,road,i,side:batch%2?1:-1,detour:broken,scan:0,
   waypoint:{x:x+(team?-1:1),z}})
  if(b.air)b.y=32
  syncEnemy(b)
 }
 return true
}
function deployFront(){
 const batch=front.batch++
 for(let lane=0;lane<3;lane++)for(const team of [0,1])deploySquad(team,lane,batch)
}
function followRoad(b,dt,direction=1){
 if(!b.air&&(b.pilotLane??b.lane)===2&&broken&&!b.detour&&(b.t?b.x>454:b.x<346)){
  // Return to the junction, then take the intact central crossing.
  const old=b.road,alt=fieldRoad(2,b.t)
  let split=0
  while(split<Math.min(old.length,alt.length)&&old[split][0]===alt[split][0]&&old[split][1]===alt[split][1])split++
  if(b.i>=split){
   b.road=old.slice(split-1,b.i+1).reverse().concat(alt.slice(split));b.i=0
  }else b.road=alt
  b.detour=true
 }
 let budget=dt*(b.frame?b.frame.walk*mobility26(b):b.air?12:b.role==='tank'?6:5)
 while(budget>1e-6){
  const next=b.road[b.i+direction]
  if(!next)return
  const [x,z]=next
  b.waypoint={x,z}
  const d=dist(b,b.waypoint),step=Math.min(d,budget),k=d?step/d:1
  const X=b.x+(x-b.x)*k,Z=b.z+(z-b.z)*k
  if(!b.air){
   if(!(b.feet?pass:legal)(X,Z))return
   if(!b.feet&&units.some(u=>u!==b&&u.type==='mech'&&u.hp>0&&
     Math.hypot(u.x-X,u.z-Z)<(b.frame?Math.min(b.r+2.5,dist(b,u)):b.r+2.5)))return
  }
  b.x=X;b.z=Z;if(!b.frame)b.walk=(b.walk||0)+step;budget-=step
  if(step<d)return
  b.i+=direction
 }
}
function fieldAim(u){
 if(u===player)return playerCentre()
 const y=u.role?u.y+u.height*.55:u.type==='mech'?5.6+elevation42(u):u.type==='bot'?1.5:6
 return new Vec(u.x,y,u.z)
}
function fieldSight(b,target){
 if(b.t===target.t||target.hp<=0||screened55(b,target))return false
 if(target===player&&time<front.safeUntil)return false
 if(target.type==='mech'&&!b.air&&foliage.some(f=>f.group&&bushBlocks20(b,target,f)))return false
 const o=muzzle(b),axis=fieldAim(target).sub(o),d=axis.length()
 return cast(o,axis.normalize(),d+1,false,b).target===target
}
function spottedForArtillery(b,target){
 if(!target||target.hp<=0||target.t===b.t||target.air||target===player&&time<front.safeUntil)return false
 if(model51==='scout'&&b.t===player.t&&player.hp>0&&canSee(player,target))return true
 return units.some(u=>u.t===b.t&&u.hp>0&&u.role!=='howitzer'&&dist(u,target)<105&&(
  u.field?u.focus===target&&fieldSight(u,target):
  u.type==='tower'&&u.t?u.focus22===target&&towerSight22(u,target):
  (u.type==='mech'||u.type==='bot'||u.type==='tower')&&canSee(u,target)))
}
function chooseFocus(b){
 const mech=b.t?player:rival,arc=b.role==='howitzer'
 const eligible=u=>{
  if(u.t===b.t||u.hp<=0||u===player&&time<front.safeUntil)return false
  const d=dist(b,u)
  if(arc)return d>=38&&d<=180&&spottedForArtillery(b,u)
  if(u.air&&(b.role==='diver'||u.y>22&&!b.air))return false
  return d<(u.type==='mech'?(b.air?105:110):Math.max(64,attackRange[b.role]))&&fieldSight(b,u)
 }
 if(!pilots57.length&&eligible(mech))return mech
 let best=Infinity,found=null
 for(const u of units){
  if((!pilots57.length&&u===mech)||u.t===b.t||u.hp<=0)continue
  const gap=dist(b,u)-(u.type==='mech'?38:0)
  if(gap<best&&eligible(u)){found=u;best=gap}
 }
 return found
}
function fieldFlight(b,dt){
 const flank=b.role==='gunship'
 const offset=new Vec(b.side*(flank?21:12),0,flank?16:-12).applyAxisAngle(upAxis,b.approachYaw??yaw)
 const x=clamp(b.focus.x+offset.x,4,796),z=clamp(b.focus.z+offset.z,4,436)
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
  b.focus=chooseFocus(b)
  if(b.air&&b.focus&&before!==b.focus)b.approachYaw=b.focus===player?yaw:b.t?0:Math.PI
  if(b.role==='assault'&&before===player&&!b.focus&&d<45)b.coverUntil=time+.9
  b.group.visible=debug||view!==2||d<sensor28(player)
  b.spotted=debug||b.group.visible&&!screened55(player,b)&&clear(player,b,b.air?b.y:2)&&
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
 else if(gap>approachRange[b.role]&&!(focus.air&&gap<=attackRange[b.role]))followRoad(b,dt)
 const range=attackRange[b.role]
 if(gap>range||time<b.nextFire)return
 if(b.role==='howitzer'?!spottedForArtillery(b,focus):!fieldSight(b,focus))return
 const aimedAtPlayer=focus===player
 const target=fieldAim(focus)
 if(b.role==='howitzer')target.y=elevation42(focus)+.55
 if(aimedAtPlayer&&!['assault','gunship'].includes(b.role)){
  const flight=b.role==='howitzer'?2.6:b.role==='diver'?diveDuration:muzzle(b).distanceTo(target)/spec.speed
  const eta=time+spec.delay+flight
  if(eta<front.nextThreat)return
  front.nextThreat=eta+2
 }
 b.lock={target,due:time+spec.delay,aimedAtPlayer}
}

// Show live personnel rather than treating the five deployment slots as survivors.
const roster41=$('roster41')
roster41.hidden=!front.enabled
function drawRoster41(){
 markers57()
 const summary=$('rosterCount41')
 const rows=[0,1,2].map(l=>[0,1].map(t=>
  units.filter(b=>b.lane===l&&b.t===t&&b.hp>0)))
 const count=t=>rows.map(r=>r[t].length).join(' / ')
 summary.textContent='3 對 3　北 / 中 / 南　友軍 '+count(0)+'　敵軍 '+count(1)+'　機甲明細'
 if(!roster41.open)return
 const name=type=>type==='bot'?'普通步兵':roles[type].name
 const list=group=>{
  const tally=new Map()
  for(const u of group)tally.set(u.type,(tally.get(u.type)||0)+1)
  return [...tally].map(([role,n])=>name(role)+(n>1?'×'+n:'')).join(' · ')||'—'
 }
 const pilot=(lane,team)=>{
  const waiting=!team&&opening58.lane===null
  const m=!team&&lane===(opening58.lane??1)?player:pilots57.find(u=>u.t===team&&u.pilotLane===lane)
  if(!m||!pilots57.length)return ''
  const hp=!team||m.group.visible?' · '+Math.ceil(m.hp)+' HP':''
  return '<b>'+(m===player?(waiting?'你 · 暫定中路 · ':'你 · '):waiting?'待命 · ':'')+m.frame.name+hp+'</b><br>'
 }
 const html=rows.map(([blue,red],i)=>'<tr><th>'+['北','中','南'][i]+'</th><td>'+pilot(i,0)+list(blue)+'</td><td>'+pilot(i,1)+list(red)+'</td></tr>').join('')
 const body=$('rosterBody41')
 if(body.innerHTML!==html)body.innerHTML=html
}

// Only the opening assigns lanes. These are the three exits at the blue HQ,
// not tracking regions for the rest of the battle.
const opening58={lane:null,deadline:5,exit:12,names:['北','中','南']}
function assign58(){
 if(!pilots57.length||lab||opening58.lane!==null)return
 const side=player.z-home46.z,advance=player.x-home46.x
 const turned=Math.abs(side)>=opening58.exit-1e-6&&Math.abs(side)*2>=advance
 if(!turned&&time+1e-6<opening58.deadline)return
 const lane=turned?(side<0?0:2):1
 opening58.lane=lane
 // The AI staged beside the chosen exit walks to the unclaimed middle.
 // The other one keeps its lane. Neither chassis is rerolled or teleported.
 const mate=pilots57.find(m=>!m.t&&m.pilotLane===lane)
 if(!mate)return
 // Keep the spawn pad clear even when the player immediately returns home.
 // The strip halfway to either exit clears both stationary mechs.
 const road=fieldRoad(1,0),offset=home46.z+Math.sign(side)*opening58.exit/2
 const merge=road.findIndex(([x])=>x>=home46.x+13)
 mate.pilotLane=1
 mate.road=[[mate.x,mate.z],[mate.x,offset],[home46.x+7,offset],...road.slice(merge)]
 mate.i=0;mate.waypoint=null;mate.detour=false
}
function laneHud58(){
 const tag=$('lane58')
 tag.hidden=!pilots57.length||!!end||lab
 if(tag.hidden)return
 const {lane,names,deadline}=opening58
 if(lane===null){
  tag.textContent='開局選路　'+Math.ceil(deadline-time)+' 秒\n往北或南出發，留中路則自動分配'
  tag.style.color='#ffda89'
 }else{
  tag.textContent='開局　你走'+names[lane]+'路 · 友機走'+names.filter((n,i)=>i!==lane).join('、')+'路'
  tag.style.color='#9fe6ff'
 }
}
function station57(u){
 const lane=u.pilotLane
 u.road=fieldRoad(lane,u.t)
 u.i=!u.t&&opening58.lane===null?0:8
 // The usual middle-lane start is the player's respawn pad.
 if(!u.t&&lane===1)u.i=u.road.findIndex(([x])=>x>=home46.x+7)
 u.detour=lane===2&&broken
 const [x,z]=u.road[u.i]
 u.x=x;u.z=z;u.group.position.set(x,0,z)
 u.group.rotation.set(0,u.t?-Math.PI/2:Math.PI/2,0)
 u.ai={scan:time,aim:time+.6,ammo:u.frame===frames51.scout?24:15}
 u.stun=0;u.walk=0;u.impact=null;u.waypoint=null
}
function observe57(u,t){
 if(canSee(u,t))return true
 const f=u.frame
 if(!u.parts[1]||(!f.blast&&f!==frames51.sniper&&f!==frames51.tank))return false
 if(dist(u,t)>Math.max(f.range,f.light))return false
 if(!f.blast&&(screened55(u,t)||!clear(u,t,6)))return false
 return units.some(a=>a!==u&&a.t===u.t&&a.hp>0&&dist(a,t)<105&&(
  a.field?a.role!=='howitzer'&&a.focus===t&&fieldSight(a,t):
  a.type==='tower'?towerSight22(a,t):(a.type==='bot'||a.type==='mech')&&canSee(a,t)))
}
function pilotTarget57(u){
 const f=u.frame,maxRange=Math.max(f.light,f.range)
 let best=Infinity,target=null
 for(const b of units){
  if(b.t===u.t||b.hp<=0||b===player&&time<front.safeUntil)continue
  const d=dist(u,b)
  if(d>maxRange||b.air&&b.y>24&&f.blast)continue
  const rank=d-(b.type==='mech'?58:b.site?18:0)
  if(rank>=best||!observe57(u,b))continue
  best=rank;target=b
 }
 return target
}
function pilotFire57(u,b){
 const f=u.frame,A=u.ai,d=dist(u,b),rapid=f===frames51.scout
 const main=u.parts[5]&&d<=f.range&&(!f.blast||d>=30&&!b.air)
 const light=u.parts[3]&&d<=f.light&&!(A.reload>time)&&
  (!main||d<(rapid?105:f===frames51.tank?23:60))
 if(!light&&!main)return
 const arc=!light&&f.blast
 if(!arc&&(!clear(u,b,6)||screened55(u,b)))return
 const o=new Vec(u.x,6+elevation42(u)-drop27(u),u.z)
 const target=arc?new Vec(b.x,elevation42(b),b.z):fieldAim(b)
 const axis=target.clone().sub(o)
 if(arc)axis.y+=4*arcRise51(o,target)
 else{
  const error=(f===frames51.sniper&&!light ? .012 : .038)*error28(u)
  axis.applyAxisAngle(upAxis,(Math.random()-.5)*error)
 }
 launch(u,o,axis.normalize(),!light,arc?target:null)
 if(light){
  A.volley=(A.volley||0)+1
  u.cd=rapid ? .095 : .15
  if(--A.ammo===0){A.ammo=rapid?24:15;A.reload=time+2;u.cd=2}
  else if(A.volley>=(rapid?8:5))u.cd=1.15
  if(u.cd>1)A.volley=0
 }
}
function pilot57(u,dt){
 if(time<u.stun||!u.t&&opening58.lane===null)return
 const A=u.ai,f=u.frame
 if(time>=A.scan||A.target?.hp<=0){
  A.scan=time+.28
  const t=pilotTarget57(u)
  if(t!==A.target)A.aim=time+.55
  A.target=t
 }
 const t=A.target,range=t?dist(u,t):Infinity
 const stop=f.blast?300:f===frames51.sniper?315:f===frames51.tank?70:f===frames51.scout?90:155
 const back=t&&((u.hp<u.max*.25&&range<120)||((f.blast||f===frames51.sniper)&&range<65))
 const path=u.road[u.i+1]
 const look=t||(path&&{x:path[0],z:path[1]})
 if(look){
  const angle=Math.atan2(look.x-u.x,look.z-u.z)
  u.group.rotation.y+=clamp(delta(angle,u.group.rotation.y),-dt*1.6,dt*1.6)
  if(t&&time>=A.aim&&u.cd<=0&&Math.abs(delta(angle,u.group.rotation.y))<.06&&observe57(u,t))pilotFire57(u,t)
 }
 if(!t||range>stop||back||(!u.parts[5]&&range>f.light*.8)){
  followRoad(u,dt,back?-1:1)
 }
}
function markers57(){
 for(const u of pilots57){
  const el=u.tag57
  el.hidden=!!end||roster41.open||!u.group.visible||u.hp<=0
  if(el.hidden)continue
  const point=new Vec(u.x,elevation42(u)+11,u.z).project(cam)
  el.hidden=point.z>1||point.z< -1||Math.abs(point.x)>.88||Math.abs(point.y)>.83
  if(el.hidden)continue
  el.style.left=(1+point.x)*innerWidth/2+'px'
  el.style.top=(1-point.y)*innerHeight/2+'px'
  el.textContent=(u.t?'敵':opening58.lane===null?'待命':'友')+' · '+u.frame.name+' '+Math.ceil(u.hp)
 }
}
for(const u of pilots57){
 station57(u)
 const el=u.tag57=document.createElement('div')
 el.className='foeTag mech57'+(u.t?'':' friendly')
 el.hidden=true;document.body.append(el)
}
