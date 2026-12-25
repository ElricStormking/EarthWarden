const THREE=require('./three.min.js'),V=require('./scenario.json'),G=require('fs').readFileSync('clearance.bin').toString('base64'),els={},innerWidth=1280,innerHeight=720,devicePixelRatio=1,window=globalThis,requestAnimationFrame=()=>{},addEventListener=()=>{},stub=()=>({style:{setProperty(){}},remove(){},addEventListener(){},click(){this.onclick()}}),document={createElement:stub,body:{append(){}},getElementById:i=>els[i]??=stub(),addEventListener(){}}
THREE.WebGLRenderer=class{domElement=stub();shadowMap={};setSize(){}setPixelRatio(){}render(){}}
// GAME SOURCE
$('duel').click()
for(let u of [player,rival])u.group.position.set(u.x,0,u.z)
time+=3;counterFire();warningHUD();console.log($('warn').textContent);time++;counterFire();fly(.6);console.log(dShots,dHits,dLast)
setupLab(true);time+=3;counterFire();player.group.position.z+=8;player.z+=8;time++;counterFire();fly(.6);console.log(dShots,dHits,dLast)
console.log(extraGrass.filter(f=>!legal(f.x,f.z)).map(f=>[f.x,f.z]))
for(let [x,z] of [[151,220],[131,353]]){let a={x:x-40,z},b={x:x+40,z};console.log(canSee(a,b));$('grass').click();console.log(canSee(a,b));$('grass').click()}
for(let gap of [16,0,26,30]){
 $('ramTest').click();rival.x=player.x+gap;action('f');for(let i=0;i<60;i++)maneuver(1/60,new Vec());console.log(gap,rival.hp);if(rival.hp!==(gap<=26?765:900))throw Error('ram')
}
const assert=require('assert')
for(let id of ['mid14','south14']){
 $(id).click();loop(1);assert(!canSee(rival,player))
 for(let k of ['1','2']){onkeydown({key:k});display14();assert.equal(heavy,k==='2');console.log(k,$('heavy14').style.background)}
 cannon(player,Math.PI/2);time+=.05;counterFire();assert(lock);fly(.6);display14();console.log(id,cover14(),rival.hp,floats14.map(f=>f.el.textContent));assert.equal(floats14[0].el.textContent,'−'+(900-rival.hp))
 time+=1.3;counterFire();fly(.6);display14();console.log($('life').textContent);assert(player.hp<900)
 $(id).click();action('a');action('a');for(let i=0;i<30;i++)maneuver(1/60,new Vec());console.log(player.z,cover14());assert(!clear(rival,player,6))
}
$('ramTest').click();action('f');for(let i=0;i<60;i++)loop(100+i*16);assert.equal(floats14[0].el.textContent,'−135')

for(const id of ['mid14','south14']){
 $(id).click();updateIntel14();assert($('det16').hidden)
 cannon(player,Math.PI/2);updateIntel14();assert(!$('det16').hidden)
 time+=3.1;updateIntel14();assert($('det16').hidden)
 action('a');action('a');for(let i=0;i<30;i++)maneuver(1/60,new Vec())
 player.exposed=time+3;updateIntel14();assert($('det16').hidden)
}
yaw=0
for(let [x,z,a] of [[0,-1,0],[1,0,90],[0,1,180],[-1,0,90]])assert(Math.abs(Math.abs(angle16(x,z)*180/Math.PI)-a)<.01)
yaw=-Math.PI/2;assert(Math.abs(angle16(1,0))<.001)
incoming16(1,0,108,'胸甲');draw16();assert($('impact16').textContent.includes('108'));assert(!$('arc16').hidden)
time+=2;draw16();assert($('arc16').hidden)
player.hp=135;draw16();assert(!$('risk16').hidden)
console.log('V16 OK')

$('ramTest').click();onkeydown({key:'1'})
function hold17(){renderer.domElement.onmousedown({button:0})}
function step17(n){for(let i=0;i<n;i++){time+=1/60;sync17();drive(1/60,0,0)}}
hold17();step17(10);assert.equal(ammo17,13);onmouseup({button:0});step17(30);assert.equal(ammo17,13)
hold17();step17(109);assert.equal(ammo17,0);assert.equal(shells.length,15);assert.equal(player.cd.toFixed(1),'2.0')
onkeydown({key:'2'});hold17();step17(1);assert.equal(shells.length,16)
onkeydown({key:'1'});hold17();step17(118);assert.equal(ammo17,0);step17(1);assert.equal(ammo17,14)
onkeydown({key:'2'});assert(player.cd>0);step17(100);assert.equal(shells.length,17)
$('ramTest').click();assert.equal(ammo17,15);assert.equal(player.cd,0)
console.log('V18 OK')
assert.equal(player.max,900);assert.equal(rival.max,900)
assert.equal(armor(0,.8,true)[0],'未穿透')
assert.equal(armor(2,1,false)[0],'穿透')
document.getElementById("mid14").click();onkeydown({key:'2'})
for(let i=1;i<=4;i++){
 time+=3;sync17();cannon(player,Math.PI/2);fly(.6);assert.equal(rival.hp,Math.max(0,900-i*270))
}
console.log('V18.1 OK')

death19(rival);assert(!win19);advance19(4,scene)
$('mid14').click();player.hp=100;launch(rival,new Vec(rival.x,6,rival.z),new Vec(-1,0,0),true);fly(.6);assert(fatal19);death19(player);assert(replay19);for(let i=0;i<44;i++)render19(.1)
assert(!replay19);death19(units.find(u=>u.type==='tower'&&u.t));assert(!win19)
death19(units.find(u=>u.type==='hq'&&u.t));assert(win19);advance19(4,scene);assert.equal(events19.length,0);console.log('V19 OK')
$('mid14').click();lab=false
let foot=unit(120,220,1,'bot',0,[[120,220],[121,220]])
Object.assign(foot,{slot:1,squad:77,tag:1,i:0,stall:0,merge:0,cd:0})
units=[foot,player]
function check20(x,z,fx,fz,visible){
 Object.assign(player,{x,z,hp:900});Object.assign(foot,{x:fx,z:fz,cd:0})
 trooper(foot,.016);console.log(x,z,fx,fz,player.hp);assert.equal(player.hp,visible?891:900)
}
check20(151,220,120,220,false)
check20(151,226,151,230,false)
check20(160,220,120,220,false)
player.exposed=time+3;check20(151,220,120,220,true)
time+=3;check20(151,220,120,220,false)
$('grass').click();check20(151,220,120,220,true);$('grass').click()
check20(131,353,110,353,false)
console.log('V20 OK')
check20(129,90,112,90,false)

assert.equal(range21({type:'tower',t:1}),160)
assert.equal(range21({type:'tower',t:0}),160)
assert.equal(range21({type:'hq',t:1}),55)
units=[player,rival];brain={};lab=false;Object.assign(rival,{x:160,z:220,hp:900});Object.assign(player,{x:140,z:220,hp:900,exposed:time+3})
for(let i=0;i<5;i++){enemyShot21(rival,player,-Math.PI/2);assert(!shells.at(-1).h)}
assert(brain.peek&&rival.cd>1)
rival.hp=200;think(rival,.016);assert.equal(brain.state,'低血量撤退')
player.x=80;enemyShot21(rival,player,-Math.PI/2);assert(shells.at(-1).h)
console.log('V21 OK')
brain={until:time+5,last:{x:140,z:220}};rival.hp=900;units=[rival];think(rival,.016);assert.equal(brain.state,'草叢埋伏')
brain={until:time+5,last:{x:140,z:220},peek:{x:165,z:220},hideUntil:time-.1};think(rival,.016);assert.equal(brain.state,'探出掩體')
console.log('AI OK')
// Isolate tower damage from the training duel and the preceding AI shots.
duel=false;lock=null
for(const s of shells){scene.remove(s.line);s.line.geometry.dispose()}
shells=[]
end='';next=Infinity;lab=false;view=0;player.exposed=0
for(let a of towers22){
 units=[a,player];let found=false
 for(let i=0;i<360;i++){
 let x=Math.cos(i*.01745),z=Math.sin(i*.01745)
 function place(d){Object.assign(player,{hp:900,x:a.x+x*d,z:a.z+z*d});a.cd=0}
 place(159.9);if(!legal(player.x,player.z)||!towerSight22(a,player))continue
 tick(.016);assert.equal(player.hp,900);assert.equal(a.far59,player);assert.equal(shells.length,1)
 const fired=shells.pop();removeMarker57(fired);scene.remove(fired.line)
 place(160.1);tick(.016);assert.equal(player.hp,900);assert.equal(shells.length,0);assert(!a.focus22)
 found=true;break
 }
 assert(found)
}
console.log("V22 OK")
let testTower=towers22[0];units=[testTower,player]
Object.assign(testTower,{x:120,z:220,cd:0});Object.assign(player,{x:151,z:220,hp:900,exposed:0})
tick(.01);assert.equal(player.hp,900);assert(!testTower.focus22)
player.exposed=time+3;tick(.01);assert.equal(player.hp,894);assert(testTower.focus22===player)
time+=3;testTower.cd=0;tick(.01);assert.equal(player.hp,894);assert(!testTower.focus22)
console.log('concealment OK')
player.exposed=time+10;testTower.cd=0;testTower.gunAt59=0;testTower.burst59=0;player.hp=900
tick(.01);assert.equal(player.hp,894);assert.equal(testTower.burst59,1)
for(let i=0;i<60;i++)tick(.01)
assert.equal(player.hp,870);assert.equal(testTower.burst59,0)
for(let i=0;i<109;i++)tick(.01)
assert.equal(player.hp,870);tick(.02);assert.equal(player.hp,864)
console.log('Tower machine-gun volley and rest OK')

units=[player,rival];end='';win19=false
$('lab23').click();hold17();step17(35);assert.equal(rival.hp,650);assert.equal(queue23,0);assert(Math.abs(player.x-360)<.01)
$('lab23').click();rival.x=366
for(let i=0;i<3;i++){hold17();onmouseup({button:0});step17(30);console.log(stage23,player.x,rival.hp);assert(player.x>=359.99&&dist(player,rival)>=5.79);assert.equal(rival.hp,[650,400,0][i])}
$('lab23').click();hold17();hold17();hold17();step17(100);assert(dist(player,rival)>=5.79);assert.equal(rival.hp,0)
$('lab23').click();yaw=Math.PI/2;hold17();step17(80);assert.equal(rival.hp,900);assert.equal(stage23,0);console.log('V23 OK')

$('equip24').click();assert(!armed24)
for(let n of [750,600,300]){hold17();step17(30);assert.equal(rival.hp,n);assert(!blade23.visible);assert(fists24[0].visible)}
step17(70);assert.equal(rival.hp,300)
onkeydown({key:'1'});assert(!fists24[0].visible);onkeydown({key:'3'});assert(!armed24)
$('lab23').click();rival.x=368;hold17();step17(40);assert.equal(rival.hp,900)
$('equip24').click();assert(armed24);console.log('V24 OK')
for(let weapon of [true,false]){
 if(armed24!==weapon)$('equip24').click()
 $('lab23').click();rival.x=420
 for(let i=1;i<=3;i++){hold17();step17(30);assert(Math.abs(player.x-354-i*6)<.01)}
 console.log(weapon,player.x)
 $('lab23').click();rival.x=420
 let original=legal;legal=(x,z)=>x<357&&original(x,z);hold17();step17(30);assert(player.x<357&&player.x>356.8);legal=original
}
console.log('V25 OK')

$('open26').click()
for(let u of [player,rival]){
 assert(!damage26(u,3,108));assert(damage26(u,3,108));assert.equal(u.parts[3],0)
 damage26(u,2,270);assert.equal(mobility26(u),.5)
 damage26(u,4,270);assert.equal(mobility26(u),0)
}
onkeydown({key:'1'});assert(!usable26());onkeydown({key:'2'});assert(usable26())
let before26=player.x;drive(.1,0,-1);assert.equal(player.x,before26)
damage26(player,5,270);assert(!usable26());$('open26').click();assert.equal(mobility26(player),1);assert(usable26());console.log('V26 OK')
$('open26').click();rival.group.position.set(386,0,61);rival.group.rotation.set(0,0,0);rival.legs.forEach(l=>l.rotation.set(0,0,0))
let origin26=new Vec(384,6.7,48),axis26=new Vec(0,0,1)
launch(player,origin26.clone(),axis26,true);fly(.1)
console.log(rival.parts,rival.hp);assert.equal(rival.parts[3],0)
assert(!cast(origin26,axis26,15,false,player).target)
rival.hp=0;tick(.01);assert.equal(rival.parts[3],216)
console.log('Projectile OK')

for(let z of [2,4,3,5]){
 $('open26').click();$('aim27'+z).click()
 for(let i=0;i<120;i++)tick(1/60)
 console.log(z,player.parts,$('notice27').textContent);assert.equal(player.parts[z],0)
}
for(let u of [player,rival]){
 restore26(u);damage26(u,2,270);pose27(u,1);assert.equal(drop27(u),1.95)
 damage26(u,4,270);pose27(u,1);assert.equal(drop27(u),4.3);assert(Math.abs(u.gun.position.y-1.7)<.01);restore26(u);assert.equal(u.gun.position.y,6)
}
console.log('V27 OK')
$('open26').click()
for(let z of [2,4]){$('aim27'+z).click();for(let i=0;i<240;i++)tick(1/60);assert.equal(player.parts[z],0)}
console.log(player.hp,drop27(player));assert.equal(drop27(player),4.3)

$('open26').click();$('aim271').click()
for(let i=0;i<120;i++)tick(1/60)
screen28();console.log($('notice27').textContent);assert.equal(player.parts[1],0);assert(!$('optic28').hidden);assert.equal(sensor28(player),132.5);assert.equal(error28(player),2)
view=0;screen28();assert($('optic28').hidden)
$('open26').click();screen28();assert($('optic28').hidden);assert.equal(player.parts[1],216)
assert(!damage26(rival,1,108));assert(damage26(rival,1,108));assert.equal(sensor28(rival),132.5);assert.equal(sensor28(player),265)
console.log('V28 OK')

$('open26').click();damage26(player,1,270)
for(const [t,lost] of [[0,true],[1.5,true],[2.99,true],[3,false],[7.99,false],[8,true],[8.81,true],[9.99,true],[10,false],[16,true],[17.99,true],[18,false]]){
 time=player.lostAt29+t;screen28();assert.equal($('optic28').className==='lost29',lost);assert.equal($('signal29').hidden,!lost)
}
view=0;screen28();assert($('signal29').hidden);view=2;restore26(player);screen28();assert($('optic28').hidden);assert($('signal29').hidden);console.log('V29 OK')

function jumpTest30(assist,fps){
 $('open26').click();rival.x=444;keys={w:true};velocity.set(8,0,0);action(' ')
 let high=0,top=0
 for(let i=0;i<fps*1.5;i++){if(assist&&i>=fps*.25)keys.shift=true;time+=1/fps;drive(1/fps,0,-1);high=Math.max(high,jump);top=Math.max(top,velocity.length())}
 console.log(fps,assist,player.x-354,high,top);assert(Math.abs(high-6)<.01);assert.equal(jump,0);return player.x-354
}
for(let fps of [30,60,120]){let n=jumpTest30(false,fps),b=jumpTest30(true,fps);assert(b>n*2)}
$('open26').click();keys={w:true,shift:true};for(let i=0;i<60;i++){time+=1/60;drive(1/60,0,-1)}
assert.equal(velocity.length(),28);assert(power30>.9);damage26(player,2,270);drive(.016,0,-1);assert(!boost30);console.log('V30 OK')
for(let fps of [30,60,120]){
 for(let air of [false,true]){
 $('open26').click();keys={w:true,shift:true};if(air)action(' ')
 function run(seconds){for(let i=0;i<Math.round(seconds*fps);i++){time+=1/fps;drive(1/fps,0,-1);assert(boost30)}}
 run(.6);assert.equal(velocity.length(),air?34:28)
 renderer.domElement.onmousedown({button:2});run(.35);assert(ads&&power30>.6);assert.equal(velocity.length(),air?34:28)
 onmouseup({button:2});run(.35);assert(!ads);assert.equal(velocity.length(),air?34:28)
 $('open26').click();keys={w:true,shift:true};renderer.domElement.onmousedown({button:2});if(air)action(' ');run(.6);assert.equal(velocity.length(),air?34:28)
 }
}
console.log('V32 OK')

for(let first of [false,true]){
 $('open26').click();fp=first
 for(let right of [false,true]){
 ads=right;let oldYaw=yaw,oldPitch=pitch
 onmousemove({target:renderer.domElement,movementX:40,movementY:-20});frameCamera()
 assert(Math.abs(yaw-oldYaw+.08)<1e-6);assert(Math.abs(pitch-oldPitch-.04)<1e-6)
 assert.equal($('dot').style.left,'50%');assert.equal($('dot').style.top,'50%')
 let saved=yaw;onmousemove({target:$('open26'),movementX:80,movementY:0});assert.equal(yaw,saved)
 paused=true;onmousemove({target:renderer.domElement,movementX:80,movementY:0});assert.equal(yaw,saved);paused=false
 }
}
console.log('V33 OK')

$('open26').click()
const ctrl34={key:'Control',code:'ControlRight',preventDefault(){}}
const motion34={target:renderer.domElement,movementX:25,movementY:5}
for(let locked of [false,true]){
 document.pointerLockElement=locked?renderer.domElement:null
 document.exitPointerLock=()=>{document.pointerLockElement=null;document.onpointerlockchange()}
 renderer.domElement.requestPointerLock=()=>{document.pointerLockElement=renderer.domElement;document.onpointerlockchange()}
 onkeydown({...ctrl34,code:'ControlLeft'});assert(!cursor34)
 fire=ads=true;let initial=yaw;onkeydown(ctrl34);frameCamera();assert.equal(renderer.domElement.style.cursor,'default')
 assert(!document.pointerLockElement);onmousemove(motion34);assert.equal(yaw,initial)
 renderer.domElement.onmousedown({button:0});renderer.domElement.onmousedown({button:2});assert(!fire&&!ads&&!tap)
 onkeyup(ctrl34);assert.equal(!!document.pointerLockElement,locked);onmousemove(motion34);assert.notEqual(yaw,initial)
}
onkeydown(ctrl34);onblur();assert(!cursor34&&!relock34);console.log('V34 OK')

$('open26').click();keys={shift:true,w:true};for(let i=0;i<300;i++)drive(1/60,0,-1)
assert(empty35);assert.equal(energy35,0);keys={};power35(1,0);assert.equal(energy35,0);power35(2,0);assert.equal(energy35,30)
$('open26').click();onkeydown({key:'2'});keys={shield:true};drive(.1,0,0);assert.equal(off35(),3);assert.equal(energy35,99);assert(guard35(1,0));assert(!guard35(-1,0))
$('aim273').click();for(let i=0;i<110;i++)tick(1/60);assert.equal(player.hp,900);assert.equal(player.parts[1],216)
damage26(player,3,216);drive(.01,0,0);assert(!raised35)
onkeydown({key:'1'});drive(.01,0,0);assert.equal(off35(),5);assert(raised35);console.log('V35 OK')

$('open26').click();keys={shield:true};onkeydown({key:'2'})
for(let n of [330,60,0]){
 $('aim273').click();for(let i=0;i<240;i++)tick(1/60);console.log(dur35,player.hp);assert.equal(dur35,n)
}
assert.equal(player.hp,690);assert.equal(player.parts[3],6)
onkeydown({key:'1'});assert.equal(dur35,0);assert(!canGuard35());$('open26').click();assert.equal(dur35,600)
keys={shield:true};drive(.01,0,0);hit({x:player.x-20,z:player.z,lane:-1},player,16);assert.equal(player.hp,884);assert.equal(dur35,600)
console.log('Shield OK')

for(let [h,d] of [[8.65,0],[.5,1],[.5,-1],[5,0]]){
 $('open26').click();keys={shield:true};tick(.016);player.group.updateMatrixWorld(true)
 launch(rival,new Vec(player.x+30,h,player.z+d),new Vec(-1,0,0),true);fly(.25)
 console.log(h,d,player.hp,dur35);assert.equal(dur35,h===5?330:600);assert.equal(player.hp,h===5?900:630)
}
expose35=time+.65
assert.notEqual(guard35(1,0,new Vec(player.x,5,player.z+1)),guard35(1,0,new Vec(player.x,5,player.z-1)))
$('ramTest').click();rival.x=player.x+9;keys={shield:true};drive(.01,0,0);action('f');for(let i=0;i<60;i++)maneuver(1/60,new Vec());assert.equal(dur35,540);assert.equal(player.hp,900);console.log('Guard ram OK')
