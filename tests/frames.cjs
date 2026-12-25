const assert=require('node:assert/strict')
const expected={
 standard:[900,600,8,265,320,320],scout:[700,360,11,440,260,280],
 sniper:[780,450,8,400,280,460],tank:[1350,900,6.4,150,180,150],
 mortar:[850,480,7,240,230,380]
}
const [hp,shield,pace,scan,light,main]=expected[model51]
assert.deepEqual([player.hp,dur35,sensor28(player),reach51(false),reach51(true)],[hp,shield,scan,light,main])
assert.equal(rival.hp,900);assert.equal(sensor28(rival),265)
player.group.updateMatrixWorld(true)
const bounds=new T.Box3().setFromObject(player.group)
assert(Math.abs(bounds.max.y-9)<.001&&Math.abs(bounds.min.y)<.001,'height '+model51)
front.enabled=false;next=Infinity;view=2;fp=true;units=[player,rival];rival.stun=Infinity
keys={w:true};yaw=-Math.PI/2
for(let j=0;j<160;j++)tick(1/60)
assert(Math.abs(velocity.length()-pace)<.001,'walking')
keys={};velocity.set(0,0,0)
hit(rival,player,100)
assert.equal(player.hp,hp-(model51==='tank'?75:100))
reset17()
assert.equal(ammo17,model51==='scout'?24:15)
assert.equal(dur35,shield)
startDrill(0)
assert.equal(player.hp,hp);assert.equal(dur35,shield)
stopDrill();lab=false;units=[player,rival];blocks=[];foliage=[];front.enabled=false
Object.assign(player,{x:100,z:220})
Object.assign(rival,{x:350,z:220,hp:900})
rival.group.position.set(rival.x,0,rival.z);rival.group.updateMatrixWorld(true)
if(model51==='tank'){
 assert(!canSee(player,rival));assert(!alliedReport51())
 const ally=unit(300,220,0,'bot')
 assert.equal(alliedReport51(),rival)
 ally.hp=0;assert(!alliedReport51())
}
if(model51==='scout')assert(spottedForArtillery({t:0},rival))
const fire51=()=>{
 yaw=-Math.PI/2;pitch=(250-30)/(380-30)*1.4-.8;heavy=true;ads=true
 launch(player,new Vec(100,6,220),new Vec(1,0,0),true)
 for(let i=0;i<260&&shells.length;i++)fly(1/60)
}
if(model51==='mortar'){
 const obstruction={x:220,z:220,width:10,depth:20,height:16}
 blocks.push(obstruction)
 const ally=unit(350,222,0,'bot'),bystander=unit(350,224,1,'bot')
 fire51();assert(rival.hp<900,'clear low wall')
 assert.equal(ally.hp,36);assert.equal(bystander.hp,0)
 obstruction.height=90;rival.hp=900
 fire51();assert.equal(rival.hp,900,'intercept at high wall')
}else{
 fire51();assert.equal(rival.hp<900,main>=250,'direct fire range '+model51)
 rival.x=510;rival.hp=900;rival.group.position.x=510
 fire51();assert.equal(rival.hp<900,model51==='sniper','long-range shot '+model51)
}

if(model51==='standard'||model51==='sniper'){
 const sniper=model51==='sniper'
 Object.assign(rival,{x:240,hp:900})
 rival.group.position.x=240;rival.group.rotation.y=Math.PI/2
 rival.group.updateMatrixWorld(true)
 fire51()
 assert.equal(900-rival.hp,sniper?324:270,'direct chest hit')
 assert(Math.abs(heavyAt17-time-(sniper?3.6:3))<1e-6)
 const site=unit(200,220,1,'tower')
 fire51();assert.equal(site.max-site.hp,sniper?150:125,'structure')
 const after=site.hp
 launch(player,new Vec(100,6,220),new Vec(1,0,0),false)
 for(let i=0;i<120&&shells.length;i++)fly(1/60)
 assert.equal(after-site.hp,60,'light sidearm unchanged')
 units=[player,rival];scene.remove(site.group)
}

// Compare active thrust under identical inputs. The lab has an unobstructed run.
if(model51==='scout'||model51==='standard'){
 const scout=model51==='scout'
 const near=(actual,want)=>assert(Math.abs(actual-want)<1e-5,actual+' vs '+want)
 const step=n=>{for(let i=0;i<n;i++)tick(1/60)}
 setupLab();rival.z=90;$('pilot').click();keys={w:true,shift:true}
 step(60);near(velocity.length(),scout?35:28);near(energy35,scout?84:80)
 step((scout?375:300)-61)
 assert(energy35>0&&!empty35)
 tick(1/60);assert(empty35);near(energy35,0)
 lab=false;resetMoves();reset17();velocity.set(0,0,0)
 Object.assign(player,{x:87,z:220})
 keys={shift:true};action(' ');tick(1/60)
 assert(flight43.lift);near(energy35,scout?90.4:88)
 keys.w=true;step(30);near(energy35,scout?82.4:78)
 keys={};step(135);assert(!flight43)
 reset17();keys={shield:true};step(60);near(energy35,90);assert.equal(dur35,shield)
 view=0;reset17();keys={w:true,shift:true};step(60);near(energy35,scout?84:80)
 console.log('Thrust duration, ground, air, jump, shield and map energy OK',model51)
}

units=[player,rival];player.hp=0;tick(1/60)
assert.equal(player.hp,hp);assert.equal(dur35,shield)
console.log('Frame, loadout, damage, sensor and respawn OK',model51)
