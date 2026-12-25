// Shared enemy models, collision, attacks and HUD. Each mode owns its actors.
let drill=null
const roles={
 assault: {name:'突擊步兵',hp:36,r:.65,height:1.75,color:0xf15c43,damage:7,delay:.35,cool:1.8,speed:150},
 rocket:  {name:'反機甲步兵',hp:60,r:.75,height:1.75,color:0xffad37,damage:100,delay:1.65,cool:4,speed:43},
 tank:    {name:'主戰坦克',hp:375,r:2.65,height:3.4,color:0xc24e38,damage:165,delay:1.8,cool:3.8,speed:110},
 gunship: {name:'攻擊無人機',hp:120,r:1.85,height:1.45,color:0xe67839,damage:24,delay:.75,cool:1.35,speed:115},
 diver:   {name:'自爆無人機',hp:60,r:1.25,height:1.6,color:0xff3446,damage:145,delay:1.5,radius:6},
 howitzer:{name:'自走榴彈砲',hp:250,r:2.3,height:3.6,color:0xb89155,damage:140,delay:1,cool:5,radius:8}
}
const mixedStart=15, impactGap=1.5, diveDuration=1.25
const scenarios=[
 {name:'步兵戰',hint:'踩踏突擊步兵，留意火箭瞄準',spawns:[
  [0,'assault',397,53],[0,'assault',402,52],[0,'assault',407,53],
  [0,'assault',419,69],[0,'assault',424,70],[0,'assault',429,69],
  [0,'rocket',435,58],[3,'rocket',441,65]]},
 {name:'裝甲混合戰',hint:'坦克砲口亮起時舉盾，利用裝填空檔反擊',spawns:[
  [0,'tank',438,61],[0,'assault',399,53],[0,'assault',403,52],
  [0,'assault',418,69],[0,'rocket',432,65],[6,'tank',448,60]]},
 {name:'空地聯合戰',hint:'注意側後方，閃出紅色落點圈',spawns:[
  [0,'gunship',388,84],[5,'diver',409,39],[10,'howitzer',449,70],
  [mixedStart,'tank',440,61],[mixedStart,'assault',408,53],[mixedStart,'rocket',427,57],
  [mixedStart,'gunship',388,39],[mixedStart,'diver',415,82]]}
]
function touchesVehicle(x,z){
 return (drill||front).foes.some(b=>!b.air&&!b.feet&&b.hp>0&&Math.hypot(x-b.x,z-b.z)<2.4+b.r)
}
function inDrill(x,z,pad){
 return x>335+pad&&x<465-pad&&z>43+pad&&z<79-pad&&
  !drill.cover.some(o=>Math.abs(x-o.x)<o.width/2+pad&&Math.abs(z-o.z)<o.depth/2+pad)
}
function stopDrill(){
 if(!drill)return
 for(const b of drill.foes){scene.remove(b.group);b.tag.remove()}
 for(const s of drill.rounds)scene.remove(s.body,s.ring)
 for(const o of drill.cover)blocks.splice(blocks.indexOf(o),1)
 units=units.filter(b=>!b.role)
 scene.remove(drill.field)
 $('wavePanel').hidden=true
 $('startDrill').textContent='三波測試'
 $('waveExit').hidden=true
 $('warn').textContent=''
 rival.group.visible=true
 drill=null
}
$('startDrill').onclick=()=>startDrill($('waveChoice').selectedIndex||0)
function startDrill(wave){
 if(replay19)stop19()
 // Finish lingering debris and hit effects before a new attempt.
 advance19(10,scene)
 for(const f of bursts){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose()}
 bursts=[]
 setupLab()
 result='';until=0
 shade=0
 $('leaves').disabled=true
 $('leaves').textContent='空地'
 $('waveChoice').selectedIndex=wave
 $('startDrill').textContent='開始 / 重試'
 $('wavePanel').hidden=$('waveExit').hidden=false
 drill={wave,start:time,nextThreat:0,index:0,foes:[],rounds:[],cover:[],field:new T.Group(),cleared:0}
 scene.add(drill.field)
 for(const [x,z] of [[386,53],[408,69]]){
  const o={x,z,width:2,depth:6,height:4}
  blocks.push(o);drill.cover.push(o)
  mesh(x,2,z,2,4,6,0x445667,box,drill.field)
  mesh(x,3.55,z,2.1,.32,6.1,0xe7af53,box,drill.field)
 }
 for(const z of [46,76])mesh(400,.52,z,124,.05,.24,0xffd473,box,drill.field)
 for(const x of [338,462])mesh(x,.52,61,.24,.05,30,0xffd473,box,drill.field)
 Object.assign(player,{x:355,z:61,impact:null})
 player.group.position.set(355,0,61)
 player.group.rotation.set(0,Math.PI/2,0)
 player.gun.quaternion.identity()
 rival.group.visible=false
 $('pilot').click()
 pitch=.065
 spawnDue()
}
function spawnDue(){
 const list=scenarios[drill.wave].spawns
 while(drill.index<list.length&&time-drill.start>=list[drill.index][0]){
  const [,role,x,z]=list[drill.index++]
  spawnEnemy(role,x,z)
 }
}
function spawnEnemy(role,x,z,mode=drill,team=1){
 const field=mode===front
 const spec=field?fieldRoles[role]:roles[role],air=role==='gunship'||role==='diver'
 const b=unit(x,z,team,role)
 Object.assign(b,{field,role,spec,max:spec.hp,hp:spec.hp,r:spec.r,height:spec.height,
  y:air?19:0,air,born:time,nextFire:time+1,side:z<61?-1:1,tag:document.createElement('div')})
 b.tag.className='foeTag'
 document.body.append(b.tag)
 mode.foes.push(b)
 const dark=0x202933,armor=team?0x695955:0x326487,c=team?spec.color:0x4bd6ff
 const part=(x,y,z,w,h,d,color=dark,geo=box)=>mesh(x,y,z,w,h,d,color,geo,b.group)
 if(air){
  part(0,.65,0,1.65,1,2,c)
  part(0,.7,1,.9,.44,.3)
  if(role==='gunship'){
   for(const i of [-1,1]){
    part(i*1.35,.65,0,1.75,.23,1.2)
    part(i*1.75,.9,0,1.4,.36,1.4,armor,tank)
    part(i*.65,.3,.7,.25,.26,1.8)
   }
  }else{
   part(0,1,0,2.7,.2,.82)
   part(0,.65,1.3,.86,.86,1,c,cone).rotation.x=Math.PI/2
  }
 }else if(role==='tank'||role==='howitzer'){
  const spg=role==='howitzer'
  for(const i of [-1,1]){
   part(i*1.94,.72,0,1.1,1.44,5.8)
   part(i*1.94,1.52,0,1.18,.3,5.9,c)
  }
  part(0,1.3,0,3.95,1.25,5.55,armor)
  part(0,2.42,-.25,3.45,1.45,3.4,c,spg?box:tank)
  part(0,3.18,-.5,1.4,.4,1.35)
  part(0,spg?3.8:2.5,2.6,.48,.48,5.6).rotation.x=spg?-.5:0
 }else{
  b.feet=[-1,1].map(i=>part(.18*i,.4,0,.26,.8,.35))
  part(0,1.05,0,.78,.75,.52,c)
  part(0,1.56,0,.53,.38,.49)
  part(.36,1.19,.45,.18,.22,1.2)
  if(role==='rocket')part(-.38,1.48,0,.45,.45,1.8,c,tank).rotation.x=Math.PI/2
  if(!field&&role==='assault'){
   b.cover=drill.cover[b.side<0?0:1]
   b.slot=drill.foes.filter(q=>q!==b&&q.cover===b.cover).length
  }
 }
 b.light=role==='tank'?part(0,2.5,5.4,.8,.8,.8,0xffdf72):part(0,spec.height,.55,.65,.45,.45,0xffdf72)
 b.light.visible=false
 syncEnemy(b)
 return b
}
function syncEnemy(b){
 b.group.position.set(b.x,b.y,b.z)
 const face=b.field?(b.lock?.target||b.focus||b.waypoint||player):player
 b.group.rotation.y=Math.atan2(face.x-b.x,face.z-b.z)
 b.light.visible=!!b.lock
 if(b.lock)b.light.scale.setScalar(.75+.25*Math.cos(time*24))
 if(b.feet)b.feet.forEach((m,i)=>m.rotation.x=Math.sin((b.walk||0)*3+i*Math.PI)*.54)
}

// Main battlefield infantry share footfalls and ram contacts with the drill.
function stomp(side){
 if(elevation42(player)>3)return
 for(const b of units){
  if(b.t!==1||b.hp<=0||!(b.role==='assault'||!lab&&b.type==='bot')||dist(player,b)>5)continue
  for(const i of [0,1]){
   if((side!==-1&&i!==side)||!player.parts[2+i*2])continue
   const foot=new Vec()
   player.legs[i].children[2].getWorldPosition(foot)
   foot.x+=player.x-player.group.position.x
   foot.z+=player.z-player.group.position.z
   if(dist(foot,b)>1.7||!clear(player,b,1))continue
   pop14(new Vec(b.x,2,b.z),b.hp);b.hp=0
   flashAt(new Vec(b.x,.7,b.z),1,0xffc174)
   break
  }
 }
}
function ramUnits(dir){
 if(elevation42(player)>3||lab&&!drill)return false
 for(const b of units){
  const foot=b.type==='bot'||b.role==='assault'||b.role==='rocket'
  if(b.t!==1||b.hp<=0||(!foot&&!['tank','howitzer'].includes(b.role)))continue
  if(dist(player,b)>2.6+b.r||(b.x-player.x)*dir.x+(b.z-player.z)*dir.z<0||!clear(player,b,1))continue
  const guarded=raised35&&canGuard35()&&keys.shield
  const n=Math.min(b.hp,guarded?110:135)
  b.hp-=n;pop14(new Vec(b.x,3,b.z),n);sound14('ram')
  if(!foot)player.hp=Math.max(0,player.hp-(guarded?absorb35(60):60))
  if(b.role==='tank'||!b.hp&&!foot){b.lock=null;b.nextFire=time+1;return true}
  const g=foot?b.group.clone():b.group
  if(foot)scene.add(g)
  const x=b.x,z=b.z
  let reach=0
  while(reach<9&&(foot?pass:legal)(x+dir.x*(reach+.25),z+dir.z*(reach+.25)))reach+=.25
  if(foot){
   events19.push({parent:scene,g,body:true,t:0,life:.72,run(t){
    const k=Math.min(1,t/.72)
    g.position.set(x+dir.x*reach*k,14*k*(1-k),z+dir.z*reach*k)
    g.rotation.z=k*4
   }})
  }else{
   b.toss={x,z,dir,reach,start:time};b.lock=null;b.nextFire=time+1.5
   return true
  }
 }
 return false
}

function advanceGround(b,goal,speed,dt){
 const infantry=!!b.feet
 const allowed=infantry?pass:legal
 const angle=Math.atan2(goal.z-b.z,goal.x-b.x)
 const step=Math.min(dist(b,goal),speed*dt)
 for(const turn of [0,.55,-.55,1.12,-1.12,1.56,-1.56]){
  const x=b.x+step*Math.cos(angle+b.side*turn),z=b.z+step*Math.sin(angle+b.side*turn)
  if(!allowed(x,z)||(!infantry&&Math.hypot(x-player.x,z-player.z)<2.5+b.r)||drill.foes.some(q=>q!==b&&!q.air&&q.hp>0&&
    Math.hypot(q.x-x,q.z-z)<Math.min(q.r+b.r+.25,dist(b,q))))continue
  b.x=x;b.z=z;b.walk=(b.walk||0)+step;return
 }
}
function playerCentre(){
 return new Vec(player.x+lean*Math.cos(yaw),5.6+elevation42(player)+jump-duck-drop27(player),player.z-lean*Math.sin(yaw))
}
function muzzle(b){return new Vec(b.x,b.y+b.height*.78,b.z)}
function trackEnemy(b,dt){
 const d=dist(b,player),spec=b.spec
 if(b.toss){
  const {x,z,dir,reach,start}=b.toss,k=Math.min(1,(time-start)/.75)
  b.x=x+dir.x*reach*k;b.z=z+dir.z*reach*k;b.y=10*k*(1-k)
  if(k===1)b.toss=null
  return
 }
 if(b.dive){
  const {from,to,start}=b.dive,k=Math.min(1,(time-start)/diveDuration)
  const p=from.clone().lerp(to,k*k)
  const old=muzzle(b),axis=p.clone().sub(old),len=axis.length()
  const r=cast(old,axis.normalize(),len,false,b)
  b.x=r.p.x;b.z=r.p.z;b.y=r.p.y-b.height*.78
  if(k===1||r.max<len){
   blast(b,r.p,from)
   b.hp=0
  }
  return
 }
 // Break sighted locks before launch. Rounds and committed dives keep flying.
 if(b.lock&&cloud55&&(b.field&&b.role==='howitzer'
    ?!spottedForArtillery(b,b.focus):screened55(b,b.lock.target)))b.lock=null
 if(b.lock){
  if(time>=b.lock.due){
   const {target,aimedAtPlayer}=b.lock
   b.lock=null
   if(b.role==='diver')b.dive={from:muzzle(b),to:target,start:time,aimedAtPlayer}
   else fireRound(b,target)
   b.nextFire=time+(spec.cool||0)
  }
  return
 }
 if(b.field){fieldOrders(b,dt);return}
 const target=playerCentre()
 const deltaAim=target.clone().sub(muzzle(b))
 const sight=!screened55(b,player)&&cast(muzzle(b),deltaAim.clone().normalize(),deltaAim.length()+2,false,b).target===player
 let ready=sight
 switch(b.role){
  case 'assault':{
   // Form behind the barricade, then break from its inside corner in succession.
   const c=b.cover
   if(c&&d>14&&player.x<c.x){
    const goal={x:c.x+2.5,z:c.z+b.side*(b.slot-1)*1.6}
    if(!b.leave){
     advanceGround(b,goal,6,dt)
     if(dist(b,goal)<2||time-b.born>5)b.leave=time+.85
     return
    }
    if(time<b.leave)return
    if(b.x>c.x-2){
     advanceGround(b,{x:b.x>c.x+1.6&&Math.abs(b.z-c.z)<4?c.x+2:c.x-3,z:c.z-b.side*5},6,dt)
     return
    }
    b.cover=null
   }
   if(d>5)advanceGround(b,player,6,dt)
   ready=sight&&d<36
   break
  }
  case 'rocket':
   if(d<43)advanceGround(b,{x:2*b.x-player.x,z:2*b.z-player.z},4,dt)
   else if(d>88||!sight)advanceGround(b,{x:player.x,z:61},4,dt)
   ready=sight&&d<98
   break
  case 'tank':
   if(d>18||!sight)advanceGround(b,{x:player.x,z:clamp(player.z,60,62)},7,dt)
   ready=sight&&d<67
   break
  case 'howitzer':
   if(d<68)advanceGround(b,{x:2*b.x-player.x,z:b.z},4,dt)
   target.y=.55;ready=true
   break
  case 'gunship':
  case 'diver':{
   const flank=b.role==='gunship'
   const aimX=clamp(player.x+(flank?-11:12),340,460)
   const aimZ=clamp(player.z+b.side*(flank?13:11),46,76)
   const goal=new Vec(aimX,flank?14:18,aimZ)
   const pos=new Vec(b.x,b.y,b.z)
   // Move inward to regain sight when a wall obscures the preferred flank.
   if(!sight&&pos.distanceTo(goal)<2)goal.lerp(target,.6)
   pos.add(goal.sub(pos).clampLength(0,dt*(flank?13:17)))
   b.x=pos.x;b.y=pos.y;b.z=pos.z
   ready=sight&&d<(flank?32:26)&&(!flank||b.x<player.x+2)
   break
  }
 }
 if(!ready||time<b.nextFire||screened55(b,player))return
 if(drill.wave===2&&time-drill.start>=mixedStart){
  // Keep the next artillery impact out of the first mixed volley.
  if(b.role==='howitzer'&&time-drill.start<mixedStart+5.3)return
  if(b.role==='rocket'||b.role==='tank'||b.role==='diver'){
   // Wait before locking so the aim point and visible countdown stay honest.
   const flight=b.role==='diver'?diveDuration:muzzle(b).distanceTo(target)/spec.speed
   const eta=time+spec.delay+flight
   if(eta<drill.nextThreat)return
   drill.nextThreat=eta+impactGap
  }
 }
 b.lock={target,due:time+spec.delay}
}
const dangerCircle=new T.RingGeometry(.94,1,64)
const supportPaint=new T.MeshBasicMaterial({color:0x41cbff,side:T.DoubleSide})
const dangerPaint=new T.MeshBasicMaterial({color:0xff3925,side:T.DoubleSide})
function fireRound(b,to){
 const from=muzzle(b),arc=b.role==='howitzer',spec=b.spec
 const life=arc?2.6:from.distanceTo(to)/spec.speed
 const radius=arc?.56:b.role==='rocket'?.37:b.role==='tank'?.44:.16
 const body=mesh(from.x,from.y,from.z,radius,radius,radius,b.t?0xffca55:0x77ddff,geo19)
 const ring=new T.Group()
 if(arc){
  const circle=new T.Mesh(dangerCircle,b.t?dangerPaint:supportPaint)
  circle.rotation.x=-Math.PI/2;circle.scale.setScalar(spec.radius)
  ring.add(circle);ring.position.copy(to)
  for(let i=0;i<4;i++){
   const p=i*Math.PI/2
   mesh(Math.sin(p)*spec.radius,.8,Math.cos(p)*spec.radius,.21,1.6,.21,b.t?0xff4a28:0x41cbff,box,ring)
  }
  scene.add(ring)
 }
 flashAt(from,.65,0xffbf47)
 const mode=b.field?front:drill
 mode.rounds.push({b,from,to,life,body,ring,arc,start:time})
}
function damagePlayer(b,p,from,blockable=true){
 if(!b.t||player.hp<=0||b.field&&time<front.safeUntil)return
 const dir=from.clone().sub(p).normalize()
 let n=b.spec.damage
 if(blockable&&guard35(dir.x,dir.z,p))n=absorb35(n)
 n=Math.min(resist51(n),player.hp)
 incoming16(dir.x,dir.z,n,b.spec.name+(n?'':' · 格擋'))
 if(n>=player.hp)fatal19={point:p.clone(),dir,label:b.spec.name+' · '+(blockable?'命中':'爆炸')}
 player.hp-=n
 flashAt(p,1,n?0xff8736:0x69ffff)
}
function blast(b,p,from){
 explosion19(scene,p,3,0)
 const dive=b.role==='diver'
 if(b.field)for(const u of units){
  if(u===player||u.t===b.t||u.hp<=0||u.air)continue
  const gap=Math.hypot(Math.max(0,Math.abs(p.x-u.x)-u.r),Math.max(0,Math.abs(p.z-u.z)-u.r))
  if(gap<=b.spec.radius&&clear(p,u,1))u.hp-=resist51(b.spec.damage,u)
 }
 if(!b.t||dist(p,player)>b.spec.radius||!clear(p,player,1))return
 if(!dive&&(jump>3||p.y<elevation42(player)-3))return
 if(dive&&Math.abs(p.y-playerCentre().y)>6)return
 damagePlayer(b,p,from,dive)
}
function advanceRound(s){
 const {b,body,from,to,arc}=s
 const k=Math.min(1,(time-s.start)/s.life)
 if(!k)return true
 const p=arcPoint51(from,to,k,arc?28:0)
 if(arc){
  s.ring.scale.setScalar(1+.025*Math.sin(time*18))
 }
 const d=p.clone().sub(body.position),len=d.length()
 const r=cast(body.position,d.normalize(),len,false,b)
 body.position.copy(r.p)
 if(k<1&&r.max>=len)return true
 if(arc)blast(b,r.p,from)
 else if(r.target===player)damagePlayer(b,r.p,from)
 else if(b.field&&r.target&&r.target.t!==b.t){
  r.target.hp-=resist51(b.spec.damage,r.target)
  flashAt(r.p,.6,0xffaa5b)
 }else flashAt(r.p,.6,0xffaa5b)
 scene.remove(body,s.ring)
 return false
}
function tickEnemies(mode,dt){
 for(const b of mode.foes){
  if(b.hp<=0)continue
  trackEnemy(b,dt)
  syncEnemy(b)
 }
 mode.rounds=mode.rounds.filter(advanceRound)
 mode.foes=mode.foes.filter(b=>{
  if(b.hp>0)return true
  if(!b.feet&&!b.dive)explosion19(scene,muzzle(b),b.air?1.6:2.5,0)
  b.tag.remove();scene.remove(b.group)
  return false
 })
 units=units.filter(b=>!b.role||b.hp>0)
}
function tickDrill(dt){
 if(drill.cleared){
  if(time>=drill.cleared)startDrill(drill.wave+1)
  return
 }
 spawnDue()
 tickEnemies(drill,dt)
 if(player.hp<=0){
  death19(player);end='機體損毀'
 }else if(!drill.foes.length&&!drill.rounds.length&&drill.index===scenarios[drill.wave].spawns.length){
  if(drill.wave===2)end='三波測試完成'
  else drill.cleared=time+3
 }
 if(end){cancelShot();document.exitPointerLock?.()}
}

function drawEnemies(mode){
 const {wave,start,foes,rounds,index,cleared}=mode,scenario=scenarios[wave]
 const pending=drill?scenario.spawns.length-index:0
 const alerts=[]
 const tags=[],outside=[]
 for(const b of foes){
  const dir=angle16(b.x-player.x,b.z-player.z)
  const side=Math.abs(dir)<.7?'前方':Math.abs(dir)>2.4?'後方':dir<0?'左側':'右側'
  const p=new Vec(b.x,b.y+b.height+1,b.z).project(cam)
  const obscured=b.t&&screened55(player,b)
  const visible=!obscured&&(!b.field||b.spotted&&view===2)&&Math.abs(p.x)<.94&&Math.abs(p.y)<.86&&Math.abs(p.z)<1
  const danger=b.t&&(b.lock||b.dive)
  if(b.t&&!obscured&&!visible&&(!b.field||b.spotted))outside.push({side,d:Math.round(dist(player,b)),name:b.spec.name})
  b.tag.hidden=!visible||!!end
  if(visible&&!end){
   const x=(1+p.x)*innerWidth/2
   let y=(1-p.y)*innerHeight/2
   while(tags.some(t=>Math.abs(t.x-x)<98&&Math.abs(t.y-y)<24))y-=25
   y=Math.max(108,y)
   tags.push({x,y})
   b.tag.style.left=x+'px';b.tag.style.top=y+'px'
   b.tag.className='foeTag'+(!b.t?' friendly':danger?' targeting':'')
   b.tag.textContent=(b.t?'':'友 · ')+b.spec.name+' '+b.hp
  }
  if(danger&&b.role!=='assault'&&(!b.field||b.dive?.aimedAtPlayer||b.lock?.aimedAtPlayer)){
   const count=b.dive?'俯衝':(b.field?(b.role==='diver'?'俯衝前 ':'開火前 '):'')+Math.max(0,b.lock.due-time).toFixed(1)+'s'
   alerts.push(side+' '+b.spec.name+' '+count)
  }
 }
 for(const s of rounds){
  if(!s.b.t||s.b.field&&dist(player,s.to)>20)continue
  if(s.arc)alerts.unshift('榴彈落點 '+dist(player,s.to).toFixed(0)+' m · '+Math.max(0,s.start+s.life-time).toFixed(1)+'s')
  else if(s.b.role==='rocket'||s.b.role==='tank')alerts.push(s.b.role==='rocket'?'火箭來襲':'坦克已開砲')
 }
 if(mode===front){
  const label=$('wavePanel')
  label.textContent=alerts.join('　/　')
  label.hidden=!alerts.length||!!end||view!==2
  drawRoster41()
  const nearby=outside.filter(o=>o.d<55).sort((a,b)=>a.d-b.d)[0]
  if(view===2&&nearby)$('intel').textContent+='　視野外 '+nearby.side+' '+nearby.name+' '+nearby.d+' m'
  return
 }
 $('stats').textContent='第 '+(wave+1)+' / 3 波　'+scenario.name+'　｜　場上 '+foes.length+'　待命 '+pending+'　｜　'+
  (pending?'增援 '+Math.ceil(scenario.spawns[index][0]+start-time)+'s':'清除所有敵軍')
 outside.sort((a,b)=>a.d-b.d)
 $('intel').textContent=outside.length?'視野外　'+outside.slice(0,2).map(o=>o.side+' '+o.name+' '+o.d+' m').join('　'):scenario.hint
 $('wavePanel').textContent=end?end+'　·　R 重試本波':cleared?'區域安全　·　下一波 '+Math.ceil(cleared-time)+'s':alerts.join('　/　')
 $('wavePanel').hidden=!$('wavePanel').textContent
 $('alert').textContent='R 重試本波'
}
