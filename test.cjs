const THREE=require('./three.min.js'),V=require('./scenario.json'),G=require('fs').readFileSync('clearance.bin').toString('base64'),els={},innerWidth=1280,innerHeight=720,devicePixelRatio=1,window=globalThis,requestAnimationFrame=()=>{},addEventListener=()=>{},stub=()=>({style:{setProperty(){}},remove(){},addEventListener(){},click(){this.onclick()}}),document={createElement:stub,body:{append(){}},getElementById:i=>els[i]??=stub(),addEventListener(){}}
THREE.WebGLRenderer=class{domElement=stub();shadowMap={};setSize(){}setPixelRatio(){}render(){}}
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.15,4000),renderer=new T.WebGLRenderer({antialias:true}),$=i=>document.getElementById(i)
document.body.append(renderer.domElement);scene.background=new T.Color(0x152631);scene.add(new T.HemisphereLight(0xfaffff,0x8fa4b0,1.65));let sun=new T.DirectionalLight(0xffedcf,2);sun.position.set(-300,600,180);scene.add(sun)
const box=new T.BoxGeometry(),cone=new T.ConeGeometry(.5,1,6),mat={},blue=0x23c4ff,red=0xff5946,teams=[blue,red],grid=atob(G),nav=V.nav.results.infantry
function mesh(x,y,z,w,h,d,c,g=box,parent=scene){let m=new T.Mesh(g,mat[c]??=new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function path(a,c,y){let l=new T.Line(new T.BufferGeometry().setFromPoints(a.map(([x,z])=>new T.Vector3(x,y,z))),new T.LineBasicMaterial({color:c}));scene.add(l);return l}
function strip(a,w,c,y){a.slice(1).forEach(([x,z],i)=>{let [u,v]=a[i];mesh((x+u)/2,y,(z+v)/2,w,.12,Math.hypot(x-u,z-v)+2,c).rotation.y=Math.atan2(x-u,z-v)})}
mesh(400,-1,220,800,2,440,0x566064);mesh(400,.01,90,800,.05,180,0x435c50)
for(let a of V.paths)strip(a,18,0x828886,.12)
for(let a of V.flanks)strip(a,11,0x736d74,.09)
strip(V.river,44,0x20627c,.22)
let lab=false,shade=1,debug=false,yaw=-1.08,pitch=.67,radius=805,drag=null,roof=[],foliage=V.objects.filter(o=>o.collision==='遮視'),brush=[]
function bush(x,z,labOnly=false){
 let q=new T.Group();scene.add(q)
 for(let j=-1;j<=1;j++)mesh(0,4,j*4,5,9,6,0x477d4b,new T.DodecahedronGeometry(.52),q)
 q.position.set(x,0,z);let f={x,z,width:12,height:9,group:q,labOnly};foliage.push(f);return f
}
for(let [x,z] of [[129,90],[192,38],[240,88],[313,42],[468,91],[555,34],[597,80],[682,137]])bush(x,z)
const extraGrass=[[151,220],[218,211],[262,212],[310,220],[490,220],[538,223],[582,229],[649,218],[131,353],[185,395],[243,310],[301,374],[510,329],[565,397],[622,324],[685,367]].map(([x,z])=>bush(x,z))
$("grass").onclick=()=>{for(let f of extraGrass)f.group.visible=!f.group.visible;$("grass").textContent="中南草叢 "+(extraGrass[0].group.visible?"開":"關")}
brush=[bush(364,61,true),bush(377,61,true)]
// Test the full sight segment against the three overlapping bush crowns.
function bushBlocks20(a,b,f){
 if(f.labOnly&&(!lab||brush.indexOf(f)>=shade)||extraGrass.includes(f)&&!f.group.visible)return false
 if(b.exposed>time&&dist(b,f)<=15)return false
 const dx=b.x-a.x,dz=b.z-a.z,len=dx*dx+dz*dz||1
 for(let j=-1;j<=1;j++){
  let x=f.x-a.x,z=f.z+j*4-a.z
  let t=Math.max(0,Math.min(1,(x*dx+z*dz)/len))
  if(((x-t*dx)/2.6)**2+((z-t*dz)/3.12)**2<=1)return true
 }
 return false
}
function canSee(a,b){
 let d=dist(a,b);if(d>sensor28(a)||!clear(a,b,a===player||b===player?8+jump-duck:8))return false
 if(a.type==='bot'&&b.type==='mech'&&foliage.some(f=>f.group&&bushBlocks20(a,b,f)))return false
 let range=sensor28(a)
 for(let f of foliage){
 if(extraGrass.includes(f)&&!f.group.visible||f.height<7||f.labOnly&&(!lab||brush.indexOf(f)>=shade)||dist(a,f)<=15||b.exposed>time&&dist(b,f)<=15)continue
 if(onRay(a,b,f))range*=f.group?.26:.45}
 return d<Math.max(18,range)
}
function setupLab(active=false){order27=null;$('notice27').textContent="";lab26=false;restore26(player);restore26(rival);lab23=false;equip23(false);reset17();lane14=null;for(let n of floats14)n.el.remove();floats14=[];impact16=null;seen16=false;ramUntil=0;ramLab=active==="ram";duel=active===true;due=time+4;lock=null;dShots=dHits=0;dLast='';resetMoves();readySide=readyRam=0;cancelShot();
 for(let s of shells){scene.remove(s.line);s.line.geometry.dispose()}shells=[];velocity.set(0,0,0);kick=2;spread=.006;until=0;zoom=phase10=weight10=0;fp=ads=false;lab=true;end='';fast=1;paused=false;keys={};brain={};fire=false
 for(let u of units)if(u!==player&&u!==rival)u.group.visible=u.type!=='bot'
 Object.assign(player,{x:354,z:61,cd:0,exposed:0,hp:900});Object.assign(rival,{x:444,z:61,cd:0,hp:900,exposed:0})
 tx=399;tz=61;view=1;radius=116;pitch=1.16;yaw=0
 $('lab').textContent='北林停火';$('leaves').disabled=false;$('speed').textContent='1×';$('pause').textContent='暫停 P';$('breakB').disabled=true
}
function updateIntel14(){
 for(let f of brush)f.group.visible=lab&&brush.indexOf(f)<shade
 let seen=canSee(rival,player),spotted=canSee(player,rival);rival.group.visible=spotted||debug;detect16(seen)
 for(let [g,o] of roof)g.visible=view!==0&&Math.abs(player.x-o.x)>o.width/2+10||view!==0&&Math.abs(player.z-o.z)>o.depth/2+10
 $('intel').textContent=(lab?(lane14?lane14.name+' · '+cover14()+' · 雙擊 A 進掩體 · ':'北林試驗 • ')+(duel?'回擊訓練':'靶機停火')+' • T 向東試射　':'')+'我方偵測 '+(spotted?'發現敵機':'無目標')+'　敵機偵測 '+(seen?'已發現我':'未發現我')+'　開火暴露 '+Math.max(0,(player.exposed||0)-time).toFixed(1)+'s　'+(debug?'透視除錯 • '+(brain.state||'待命')+'　敵機 HP '+rival.hp:'')
}

renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;sun.castShadow=true
sun.position.set(-160,590,460);sun.target.position.set(400,0,220);scene.add(sun.target);Object.assign(sun.shadow.camera,{left:-510,right:510,top:490,bottom:-490,far:1700});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.16
scene.background=new T.Color(0xbed1dc);scene.fog=new T.FogExp2(0xc6d3d7,.00065)
const stone=new T.CylinderGeometry(.42,.69,1,7,1),tank=new T.CylinderGeometry(.5,.5,1,12)
for(let i=0;i<43;i++){let a=i*2.4,h=35+65*(1+Math.sin(a*7));mesh(400+760*Math.cos(a),h/2-16,220+520*Math.sin(a),295,h,280,0x667879,cone)}
mesh(400,-9,220,3100,12,2700,0x637966)
for(let [id,o] of Object.entries(V.interiors)){
 let b=V.objects.find(q=>q.id===id),k=o.roof==='partial'?.42:1
 let g=mesh(b.x,14.5,b.z,b.width,1,b.depth*k,0x516270);roof.push([g,b])
 for(let [x,z] of o.doors){mesh(x,12.75,z,1,2.5,9,0x49535a);mesh(x,11.7,z,1.3,.4,9,0xffc36c)}
}

let bridge,units=[],fx=[],blocks=[],broken=false,time=0,next=0,seq=0,fast=1,paused=false,end='',view=0,width=900,tx=400,tz=220,keys={},fire=false,mouse=new T.Vector2(),aim=new T.Vector3(),ray=new T.Raycaster(),shots=[0,0,0],rerouted=0
function unit(x,z,t,type,lane=-1,route=null){let group=new T.Group();scene.add(group);let hp={hq:1600,tower:380,mech:900,bot:36}[type],u={x,z,t,type,lane,route,hp,max:hp,group,i:0,cd:0,r:{hq:30,tower:16,mech:3,bot:1}[type]};units.push(u);group.position.set(x,0,z);return u}
for(let o of [...V.objects,...V.wallSegments]){
let {x,z,width:w,height:h,depth:d,model:m,id}=o
if(o.collision==='逐牆')continue
if(o.collision==='通行'){let q=mesh(x,.36,z,w,.24,d,id==='淺灘'?0x578c95:0x94999a);if(id==='石橋')bridge=q;continue}
if(o.collision==='遮視'){mesh(x,h*.44,z,w,h*.8,d,0x2d5743,cone);continue}
if(m==='防禦砲塔'||m==='指揮機庫'){let t=+id.startsWith('R'),u=unit(x,z,t,m==='防禦砲塔'?'tower':'hq');mesh(0,h*.36,0,w,h*.72,d,0x354451,box,u.group);mesh(0,h*.76,0,w*.92,3,d*.92,teams[t],box,u.group);mesh(0,h*.88,0,w*.61,h*.18,d*.6,0x607484,box,u.group);if(u.type==='tower')mesh(t?-14:14,h*.9,0,25,4,5,0x182832,box,u.group);continue}
if(['岩塊','岩脊','山脊'].includes(m)){mesh(x,h*.48,z,w,h,d,0x787c79,stone);mesh(x-w*.19,h*.29,z+d*.16,w*.67,h*.68,d*.6,0x8d8d80,stone)}
else if(m==='儲油槽')mesh(x,h/2,z,w,h,d,0xae8b62,tank)
else if(m&&m.includes('殘樓')){
mesh(x,h*.46,z,w,h*.92,d,0x92877c)
for(let i=4;i<h-1;i+=4)mesh(x,i,z,w+.2,1.25,d+.2,0x485057)
for(let j=-1;j<=1;j++)mesh(x+j*w*.37,h*.48,z,2,h,d+.4,0xb0a998)
mesh(x,h-.5,z+d*.28,w,2,d*.45,0x746e68)}
else mesh(x,h/2,z,w,h,d,id.startsWith('N')?0x928472:id.startsWith('K')?0x737876:id.startsWith('S')?0xb07356:o.parent?0x99b2ac:0x899298)
if(h>=2)blocks.push(o)}
let player=unit(87,220,0,'mech')
let rival=unit(713,220,1,'mech'),brain={},report={fired:0,duels:0,cover:0,states:new Set()}
function robot(u){
 let c=teams[u.t],p=u.group,d=0x23303b,steel=0x879292
 u.legs=[]
 for(let i of [-1,1]){
 let q=new T.Group();q.position.set(i,4,0);u.legs.push(q);p.add(q)
 mesh(0,-1,0,1.3,2,1.35,d,box,q);mesh(0,-2.7,0,1.45,2,1.6,steel,box,q);mesh(0,-3.56,.35,1.65,.88,2.5,d,box,q)
 mesh(0,-2.4,.86,1,.9,.18,c,box,q)
 mesh(i*1.9,6.7,0,1.2,1.7,2.5,c,box,p);mesh(i*2,5.4,.6,.85,1.5,1.6,d,box,p)
 mesh(i*1.12,6,-1.6,1,3,1,d,box,p);mesh(i*1.12,7.55,-1.6,.7,.1,.65,steel,box,p)}
 mesh(0,4.3,0,2.9,1.3,2,d,box,p);mesh(0,6.2,0,3,2.6,2.5,steel,box,p);mesh(0,6.6,1.34,2.6,1.4,.48,c,box,p)
 mesh(0,8.25,.3,1.6,1.5,1.6,d,box,p);mesh(0,8.4,1.16,1.3,.34,.16,0xffd762,box,p)
 u.gun=mesh(1.64,6,2.7,.74,.8,4.3,d,box,p)
}
robot(player);robot(rival)
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
function navigate(a,b){
 const num=801*441,q=new Int32Array(num),parent=new Int32Array(num),s=Math.round(a.x)+801*Math.round(a.z)
 let first=0,last=1,best=s,score=Infinity;q[0]=s;parent[s]=-1
 while(first<last){let n=q[first++],x=n%801,z=n/801|0,d=(x-b.x)**2+(z-b.z)**2
 if(d<score){score=d;best=n}if(d<2)break
 for(let k of [1,-1,801,-801,802,-802,800,-800]){
 let j=n+k;if(parent[j]||!legal(j%801,j/801|0))continue
 if(Math.abs(k)>1&&Math.abs(k)!==801&&(!legal(x,j/801|0)||!legal(j%801,z)))continue
 parent[j]=n;q[last++]=j}}
 let arr=[];for(let j=best;j!==s;j=parent[j])arr.push({x:j%801,z:j/801|0});return arr.reverse()
}
let result='',until=0
function feedback(){
 let d=Math.round(dist(player,aim)),cd=Math.max(0,player.cd)
 $('moves').hidden=view!==2;$('moves').textContent=moveText(); $('hud').hidden=view!==2
 $('hud').textContent=(fp?'第一':'第三')+'人稱 · '+(cursor34?'游標操作 · 放開右 Ctrl 返回':document.pointerLockElement?'已鎖鼠':relock34?'點戰場重新鎖鼠':'自由滑鼠')+' · '+(sword23?(armed24?'動力刀':'徒手拳擊'):heavy?'重砲':'輕砲 '+ammo17+'/15')+'   '+velocity.length().toFixed(1)+' m/s   '+label17()+'   ｜   瞄準 '+d+' m'+(d>320?' · 超出射程':'')+(time<until?'   ｜   '+result:'')
 $('hud').style.borderImage='linear-gradient(to right,#61ffd1 '+(Math.max(0,100-100*cd/(heavy?3:ammo17?gap17:reload17)))+'%,#425969 0) 1'
 $('dot').style.color=time<until&&result.startsWith('命中')?'#ff9260':cd>0?'#ffd283':'#73ffce'
}
function range21(u){return u.type==='tower'?(u.t?115:86):u.type==='bot'?50:55}
function enemyShot21(u,t,angle){
 const B=brain,light=u.parts[3]&&(!u.parts[5]||dist(u,t)<=65)&&(B.reloadUntil||0)<=time;if(!light&&!u.parts[5])return
 cannon(u,angle,!light)
 if(light){
  B.ammo=(B.ammo??15)-1
  B.volley=(B.volley||0)+1
  if(!B.ammo){B.reloadUntil=time+2;B.ammo=15}
  if(B.volley<5){u.cd=.15;return}
  B.volley=0;u.cd=B.reloadUntil>time?2:1.15
 }else B.volley=0
 B.peek={x:u.x,z:u.z};B.hideUntil=time+Math.min(1.6,u.cd*.65);B.next=0
}
function cannon(u,angle,big=true){
 let target=units.filter(b=>b.hp>0&&b.t!==u.t&&(!lab||b===rival)&&(b.type!=='mech'||canSee(u,b))&&Math.abs(delta(Math.atan2(b.x-u.x,b.z-u.z),angle))<.06).sort((a,b)=>dist(a,u)-dist(b,u))[0]
 let y=target?.route?1.6:6-(target?drop27(target):0),height27=6-drop27(u)
 launch(u,new Vec(u.x,height27,u.z),new Vec(Math.sin(angle),(y-height27)/Math.max(1,target?dist(u,target):100),Math.cos(angle)).normalize(),u===player?heavy:big)
}
function think(u,dt){
 const B=brain
 if(!B.path){B.path=[];B.next=0;B.theta=Math.PI*1.5;B.lane=1;B.stage=0;B.state='推進';B.scan=0}
 if(time>=B.scan){
 B.scan=time+.28
 let choices=units.filter(o=>!o.t&&o.hp>0&&dist(u,o)<260&&clear(u,o,6)&&canSee(u,o))
 let rank=o=>dist(u,o)-(o===player?205:o.type==='tower'?60:0)
 choices.sort((a,b)=>rank(a)-rank(b));let t=choices[0]
 if(t!==B.target){B.next=0;B.target=t;B.ready=time+.45+Math.random()*.45}
 if(t===player){B.last={x:t.x,z:t.z};B.until=time+5}
 if(time>=B.next){
 let goal,state
 let danger=t||(B.until>time?B.last:null)
 if(danger&&u.hp<=u.max*.25){
 state='低血量撤退';goal={x:713,z:220};B.retreat=time+4;B.peek=null
 }else if(B.retreat>time){goal={x:713,z:220};state='脫離交戰'}
 else if(B.peek&&time>=B.hideUntil){
 if(!t&&B.until>time){goal=B.peek;state='探出掩體'}
 else state='重新瞄準'
 B.peek=null
 }else if(!t&&B.peek&&time<B.hideUntil){goal=B.path.at(-1);state='掩護裝填'}
 else if(t&&(u.cd>1.45||B.hideUntil>time)){
 let best=-Infinity
 for(let i=0;i<40;i++){
 let theta=i*2.4,r=8+(i%5)*5,p={x:Math.round(u.x+r*Math.cos(theta)),z:Math.round(u.z+r*Math.sin(theta))}
 if(!legal(p.x,p.z))continue
 let cover=!clear(t,p,6),value=(cover?100:0)-r+dist(t,p)*.34+Math.random()*7
 if(value>best){goal=p;best=value;state=cover?'掩護裝填':'側移拉距'}}
 }else if(t){state='探身瞄準';if(dist(t,u)>155)goal=t}
 else if(B.until>time){
 let bush=foliage.filter(f=>f.group&&!f.labOnly&&f.group.visible&&dist(f,u)<25&&legal(f.x,f.z)&&clear(f,B.last,6)).sort((a,b)=>dist(a,u)-dist(b,u))[0]
 if(bush){goal=bush;state='草叢埋伏'}else{goal=B.last;state='搜索最後目擊點'}
 }
 else{
 if(!B.plan||time>B.plan&&u.x>530){
 let score=[0,0,0];for(let b of units)if(b.lane>=0)score[b.lane]+=b.t?.25:b.x>430?2:0
 score[1]+=B.plan?0:2;score[Math.floor(Math.random()*3)]+=.7;B.lane=score.indexOf(Math.max(...score));B.plan=time+14;B.stage=0}
 if(broken&&B.lane===2){B.lane=1;B.stage=0}
 let a=[[[585,80],[448,61],[350,61],[210,55],[85,205]],[[460,220],[417,205],[383,235],[280,220],[85,220]],[[591,324],[486,329],[400,360],[280,374],[90,234]]][B.lane]
 if(B.stage<a.length-1&&dist(u,{x:a[B.stage][0],z:a[B.stage][1]})<12)B.stage++
 let [x,z]=a[B.stage];goal={x,z};state=['北路支援','中路推進','南路包抄'][B.lane]}
 B.next=time+(B.peek?.35:t?.8:1.2);B.state=state||'觀察';report.states.add(B.state);if(state==='掩護裝填')report.cover++
 B.path=goal?navigate(u,goal):[]
 }}
 let t=B.target;if(t&&(t.hp<=0||!canSee(u,t)))t=null
 let p=B.path[0],look=t||p
 if(look){let angle=Math.atan2(look.x-u.x,look.z-u.z);B.theta+=clamp(delta(angle,B.theta),-dt*1.6,dt*1.6);u.group.rotation.y=B.theta
 if(t&&!(B.retreat>time)&&time>B.ready&&u.cd<=0&&Math.abs(delta(angle,B.theta))<.05&&clear(u,t,6)){enemyShot21(u,t,B.theta+(Math.random()-.5)*.038*error28(u));report.fired++;if(t===player)report.duels++;B.next=0}}
 let budget=8*dt*mobility26(u);while(B.path.length&&budget>0){let p=B.path[0],d=dist(u,p);if(!legal(p.x,p.z)){B.path=[];B.next=0;break}
 if(d<=budget){u.x=p.x;u.z=p.z;budget-=d;B.path.shift()}else{u.x+=(p.x-u.x)*budget/d;u.z+=(p.z-u.z)*budget/d;break}}
}
function onRay(a,b,f){let dx=b.x-a.x,dz=b.z-a.z,t=((f.x-a.x)*dx+(f.z-a.z)*dz)/(dx*dx+dz*dz);return t>0&&t<1&&Math.hypot(a.x+dx*t-f.x,a.z+dz*t-f.z)<f.width*.42}

let routes=[nav.north,nav.ford,V.nav.before.infantry.ford,nav.mid,nav.south,nav.detour].map((o,i)=>path(o.path,[0x74ff70,0xffc041,0xff70ce,0x86f7be,0x86f7be,0xffb973][i],30))
routes.forEach(l=>l.visible=false)
const rev=new Map();function reverse(a){if(!rev.has(a))rev.set(a,a.slice().reverse());return rev.get(a)}function wave(){for(let t of [0,1])for(let l=0;l<3;l++){let a=nav[[$('mode').selectedIndex?'ford':'north','mid',broken?'detour':'south'][l]].path;if(t)a=reverse(a);let u=unit(...a[0],t,'bot',l,a);mesh(0,1,0,1.2,2,1.2,teams[t],box,u.group);mesh(0,2.1,0,.8,.65,.8,0x30363b,box,u.group);mesh(0,2.7,0,2.1,.24,2.1,teams[t],box,u.group);u.tag=seq++;u.squad=Math.floor(u.tag/18)*6+t*3+l;u.slot=[0,-1,1][Math.floor(u.tag/6)%3];u.detour=broken}}
function collapse(){if(broken)return;broken=true;bridge.visible=false;renderer.shadowMap.needsUpdate=true;routes[4].visible=false;routes[5].visible=routes[0].visible
for(let u of units){if(u.z>340&&u.z<380&&u.x>=346&&u.x<=454){u.hp=0;continue}
if(u.lane!==2||(u.t?u.x<400:u.x>400))continue
let a=u.t?reverse(nav.detour.path):nav.detour.path;let index=a.findIndex(p=>p[0]===(u.t?536:211)&&p[1]===(u.t?329:310));let old=u.route.findIndex(p=>p[0]===(u.t?536:211)&&p[1]===(u.t?329:310))
if(u.i>old){u.route=u.route.slice(old,u.i).reverse().concat(a.slice(index));u.i=0}else u.route=a;rerouted++}
$('breakB').textContent='石橋中斷'}
function clear(a,b,h){let dx=b.x-a.x||.00001,dz=b.z-a.z||.00001
for(let o of blocks){if(o.height<h)continue;let i=(o.x-a.x)/dx,j=(o.z-a.z)/dz,w=o.width/2/Math.abs(dx),d=o.depth/2/Math.abs(dz);if(Math.max(0,i-w,j-d)<=Math.min(1,i+w,j+d))return false}return true}
function hit(a,b,damage){if(b===player&&guard35(a.x-b.x,a.z-b.z)){damage=absorb35(damage);if(!damage){incoming16(a.x-b.x,a.z-b.z,0,dur35?'盾牌格擋':'盾牌破碎');return}}if(b===player&&b.hp>0&&damage>=b.hp)fatal19={point:new Vec(b.x,5,b.z),dir:new Vec(a.x-b.x,a.route?-3:6,a.z-b.z).normalize(),label:(a.route?'步兵':'砲塔')+' · 來向示意，無部位判定'}
if(b===player)incoming16(a.x-b.x,a.z-b.z,Math.min(b.hp,damage),a.route?'步兵':'砲塔');b.hp-=damage;fx.push({l:path([[a.x,a.z],[b.x,b.z]],0xffec88,a.route?1.6:a.type==="mech"?6:10),age:.18});if(a.lane>=0)shots[a.lane]++}
function legal(x,z){return x>3&&x<797&&z>3&&z<437&&grid.charCodeAt(Math.round(z)*801+Math.round(x))&&!(broken&&x>=343&&x<=457&&z>=337&&z<=383)}
const passBits=atob('/////////////////////////////////////////////////////////////////z8AAOD//////////wPA//////////////////////////////////////////////////////////////////////////////////////////////////////////////////8/AAAA/v////////8HgP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////fwAAAOD/////////DwD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAAA/v///////x8A/v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAAAAOD///////8/APz//////////////////////////////////////////////////////////////////////////////////////////////////////////////////wEAAAAA/v//////fwD4////////////////////////////////////////////////////////////////////////////////////////////AID///////////////////8DAAAAAOD///////8A8P////////////////////////////////////////////////////+//////////////////////////v/////////+/wEA//7/////////////////AwAAAAAA/v//////AeD///////+///////////////////////f/////////////////////P/73///3//////+///////////j/////////+P8DAP74/////////7//7////wcAAAAAAPz//////wPA////////P/7////////////////////H//////////////7///9////+x///x/////7/P/7f///+///7/9////////v/BwD8+///93////8//o////8PAAAAAAD8////v/8HgH/////////+/////////f//////////3//+///////////4////f/z//9///9/////4///+H///+P////8f/////////w8A+P+//8d//P////6/////DwAAAAAA+P///z/+DwB//P/////////////3//H////+////////+P////+/////+//////9////////////+////3////v/////f/////////8fAPD/P/7f//3//////////x8AAAAAAPD//////h8A/v3/////////f///x//3////+P////////v/////P/7///////////////////////////////////////////f/////PwDg///+/////+////////8/AAAAAADw/+////8/APz//////////3/8/9////////v////////////////+/////////////////////////////////3/////////H/////38AwP////////+P////////PwAAAAAA4P+P////fwD4/////7///////f///////////3//v///////3/////////////////////////////////////9//P//////3///////AID/////////v////////38AAAAAAMD/v/////8A8P////8//v////////////////9//D/+/////x////////////////////////////////////////3//////////////wEA/////////////////9//AAAAAADA////////AeD///////7///////////////////3//v////9///////////////////////////////////////////////////////8DAP7///////////////8f/wAAAAAAgP///////wPA////7///////////////7///////////////////////////////////PwDg//////8fAPD/////////////////////BwD8////////////////f/8BAAAAAAD///////8HgP///4///////////////4//////////////////DwD4/////////////38AwP//////PwDg//////////////////v//w8A+P//////////////////AwAAAAAA////////DwD///+///////////////+//////////////////x8A8P//////////////AID//f///38AwP/////////////////j/////////////////////9///wMAAAAAAP7//////x8A/v////////////////////////////////////8/AOD////7////9////wEA//H/////AID/////////////////7/////////////////////sf//8HAAAAAAD8/wEAAPw/APz///////////////////////////////////3/fwDAPwDg4////8f///8DAP73v////wEA///////////////////////////////////////jf///DwAAAAAA/P8DAAD4fwD4+7////////////////v////////////f///x//8AgH8AwO/////f////BwD8/z/+//8DAP7v////////////////////////3///9///////7////w8AAAAAAPj/BwAA8P8A8OM//v/////////////j////////////H///9///AQD/AID//////////w8A+P///v//BwD8j////////////////////////x///8f///9///////8fAAAAAADw/w8AAOD/AeDv//7/////////////7////////////3///////wMA/gEA//////////8fAPD//////w8A+L////////////////////////9////f/3//f/z/////PwAAAAAA8P8fAADA/wPA//////////////////////////////////////8HAPwDAP7/////////PwDg//////8fAPD///////////////////////////////9//P/9/////38AAAAAAOD/PwAAgP8HgP////////////////////////f/////////////DwD4BwD8/////////38AwP///3//PwDg//////////////////////////////////3///////9/AAAAAADA/38AAAD/DwD////////////////////////H/////////////x8A8A8A+P//////////AID///9//H8AwP///////////////////////////////////////////wAAAAAAwP//AAAA/h8A/v//////////////////////3/////////////8/AOAfAPD///////9//wEA//////3/AID//////////////////wcAAAAA//////////////////8BAAAAAID//wEAAPw/APz/////////////////////////////////////fwDAPwDg////////f/wDAP7//////wEA//////////////////8PAAAAAP7/////////////////AQAAAAAA//8DAAD4fwD4//////////////////////////////////////8AgH8AwP/////////9/////////////wMAfv//////////////HwAAAAD8/////////////////wMAAAAAAP//BwAA8P8A8P////////////////////v/////////////////////AID//f////////////////////8HAHz8/////////////z8AAAAA+P////////////////8HAAAAAAD+/w8AAOD/AeD////////////////////j/////////////////////wEA//H/////////////////////DwD4/f////////////9/AAAAAPD/////////////////BwAAAAAA/P8fAADA/wPA///////////////////+7//////////f//////////8DAP73/////////////////////x8A8P///////////////wAAAADg/////////////////w8AAAAAAPz/PwAAgP8HgP//////////////////+P8/AOD/////H////////////////////////////wCA//////8/AOD///////////////8BAAAAwP//////////////v/8fAAAAAAD4/38AAAD/DwD///////////////////v/fwDA//f//3//+/////////////////////////8BAP//////fwDA////////////////AwAAAID//////////////z/+HwAAAAAA8P//AAAA/h8A/v////////////////////8AgP/H/////+P/////////////////////////AwD+//////8AgP///////////////wcAAAAA/////////////////j8AAAAAAPD//wEAAPw/APz/////////////////////AQD/3//////v/////////////////////////wcA/P//////AQD///////////////8PAAAAAP7///////////////9/AAAAAADg//8DAAD4fwD4/////////////////f///wMA/v//f///////////////9//////v//////8PAPj//////wMA/v//////////////HwAAAAD8////////////////fwAAAAAAwP//BwAA8P8A8P////////////////H///8HAPz//3/8////////f////8f/////j///////HwDw//////8HAPz//////////////z8AAAAA+P////////////////8AAAAAAID//w8AAOD/AeD////////////////3////DwD4/////f///////3/8///f/////7///////z8A4P//f//7DwD4//////////////9/AAAAAPD/////////////////AQAAAACA//cfAADA/wPA/////////////////////x8A8P////////////v//f/////////////f/79/AMD//3/84x8A8P///////////////wAAAADg/////////////////wEAAAAAAP/HPwAAgP8HgP////////////////////8/AOD/////////f//j////////////////H/8//gCA/////e8/AOD///////////////8BAAAAwP/////////////3//8DAAAAAAD+338AAAD/DwD/////////////////////fwDA/////////3/87////////////////3////4BAP//////////////////////////AwAAAID/////////////x///BwAAAAAA/v//AAAA/h8A/v////////////////////8AgP///////////f//////////////////////AwD+/////////////////////////wcAAAAA/////////////9///////////////wEAAPw/APz/////////////////////AQD//////////////////////////////////wcA/P////////////////////////8PAAAAAP7///////////////////////////8DAAD4fwD4/////////////////////wMA/v/////////////////////+//////////8PAPj/////////////////////////HwAAAAD8////////////////////////////BwAA8P8A8P//////////////////////////////////////////////+P//////////////////////AwD+/////////////z8AAAAA+P///////////////////////////w8AAOD/AeD///////////////////////////////////////////////v//////////////////////wcA/P////////////9/AAAAAPD///////////////////////////8fAADA/wPA//////////////////////////////////////////////////////////////////////8PAPj3/////////////wAAAADg////////////////////////////PwAAgP8HgP////////////////3////////////7//////////////f/////////////////////////HwDwx/////////////8BAAAAwP///////////////////////////38AAAD/DwD////////////////x//////////f/4//////////////H///////v/////////////////z8A4N//////////////AwAAAID/////////////////////////////AAAA/h8A/v//////////////9//////////H/+////////////3/3///////j/////f//////w8A+P9/AMD//////////////wcAAAAA/////////////////////////////wEAAPw/APz/////////////////////////3//////////////x/////////7/////H//////8fAPD//wCA//////////////8PAAAAAP7///////////////////////////8DAAD4fwD4////////////////////////////////////////9///////////////3///////PwDg//8BAP//////////////HwAAAAD8////BwAA/v//////////////////BwAA8P8A8P//////////////////////////////v///AwD+/////////////////////////38AwP//AwD+/////////////z8AAAAA+P///w8AAPz//////////////////w8AAOD/AeD///////////////////9//////////z/+/wcA/P//////////////////////////AID//wcA/P////9/AADw//9/AAAAAPD///8fAAD4//////////////////8fAADA/wPA////////////////////f/z//////////v8PAPj//////////////9/////////+/wEA//0PAPj//////wAA4P///wAAAADg////PwAA8P//////////////////PwAAgP8HgP/////////////////////97///////////HwDw//////+///////8f/////+//+P8DAP7xHwDw//////8BAMD///8BAAAAwP///38AAOD//////////////////38AAAD/DwD///8HAAAA/////////////4///////////z8A4P//////P/7/////f/////+P//v/BwD89z8A4P//////AwCA////AwAAAID/////AADA/////////////////////////x8A/v//DwAAAP7///////////+///////////9/AMD////////+////////////v////w8A+P///////////wcAAP///wcAAAAA/////wEAgP////////////////////////8/APz//x8AAAD8/////////////////////////wCA////3/////////////////////8fAPD///////////8PAAD+//8PAAAAAP7///8DAADg////////////////////////fwD4//8/AAAA+P////////////////////////8BAP///x//////////////////////PwDg////////////HwAA/P//HwAAAAD8////BwAAwP////////////////////////8A8P//fwAAAPD////////+////////////////AwD+//9//////////////////////38AwP///////////z8AAPj/////AQAA+P///w8AAID/////////////////////////AeD/AQAAAADg////////+P////8/AACA/////wcA/P//////////////////////////AID//9////////9/AAAA/////wMAAPD///8fAAAA/////////////////////////wPA/wMAAAAAwP////////v/////fwAAAP////8PAPj/////HwDw//////////////////////8f/////////wAAAP7///8HAADg////PwAAAP7////////////////////f//8HgP8HAAAAAID///////////////8AAAD+////HwDw/////z8A4P////////v//v//////////f///3/////8BAAD8////DwAAwP///38AAAD8////////////////////H///DwD/DwAAAAAA////////////////AQAA/P///z8A4P////9/AMD////////j//j//////////////x//////AwAA+P///x8AAID//wMAAAAA+P///////////////////3///x8A/h8AAAAAAP7//////////f///wMAAPj/v////////////wCA////////7//7//////////////9//////wcAAPD///8/AAAA//8HAAAAAPD///////////////////////8+APw/AAAAAAD8//////////H///8HAADw9z/+//////////8BAP/////////////////v//////////////8PAADg////fwAAAP7/DwAAAADg////////////////////////eAD4fwAAAAAA+P/////////3////DwAA4Mf//v//////////AwD+////////////7///j///////////////HwAAwP////8AAAD8/x8AAAAAwP////////////////////////sA8P8AAAAAAPD//////////////x8AAMDf/////////////wcA/P///////////4///7///////////////z8AAID/////AQAA+P8/AAAAAID/////////////////////////AeD/AQAAAADg//////////////8/AACA///////////9//8PAPj////f//////+///////////////////9/AAAA/////wMAAPD/fwAAAAAA/////////////////////////wPA/wMAAAAAwP//////////////fwAAAP//////////8X//HwDw////H////////////////////////////wAAAP7///8HAADg//8AAAAAAP7///////////////////////8HgP8HAAAAAID///////////////8AAAD+//////////d//D8A4P///3//////////////7/////////////8BAAD8////DwAAwP//AQAAAAD8////////////////////////DwD/DwAAAAAA////////////////AQAA/P////////////1/AMD//////////////////4//////////////AwAA+P///x8AAID//wMAAAAAeAAA/////////////////////x8A/h8AAAAAAP7//////////////QMAAPj//////////////wCA//////////////////+///v//////////wcAAPD///////////8HAAAAAPAAAP7///////////////////8/APw/AAAAAAD8//////////////EHAADw//////////////8BAP/////////////////////j//////////8PAADg////////////DwAAAADgAQD8////////////////////fwD4fwAAAAAA+P/////////////3DwAA4P//////f///////////////////////////////7///////////HwAAwP///////////x8AAAAAAAAA+P///////////f////////8A8P8AAAAAAPD//////////////x8AAMD//////3/8//////////////////////8BAP///////////////z8AAID///////////8/AAAAAAAAAPAPAAAAAADA//H/////////AeD/AQAAAADg//////////////8/AACA//////3//f////////////////9/////AwD+//////////////9/AAAA////////////fwAAAAAAAADgHwAAAAAAgP/3/////////////wMAAAAAwP//////////////fwAAAP/////x////////////////////f/z//wcA/P///////////////wAAAP7///////////8AAAAAAAAAwB8AAAAAAID///////////////8HAAAAAIDv//////////////8AAAD+////9//////////////////////9v/8PAPj///////////////8BAAD8////////////AQAAAAAAAIA/AAAAAAAA////////////////DwAAAAAAj///////////////AQAA/P///////3///////////3///9///z/+HwDw////////////////AwAA+P///////////wMAAAAAAAAAPwAAAAAAAP///////////////x8AAAAAAL7//////////////wMAABgA8P////9//P//3/////9//P8f/////j8A4P///////////////wcAAPD///////////8HAAAAAAAAAH4AAAAAAAD+//////////////8/AAAAAAD8//////////////8HAAAwAOD///////3//x////////3/f/////9/AMD///////////////8PAADg////////////DwAAAAAAAAB8AAAAAAAA/v//////////////fwAAAAAA+P//////////////DwAAYADA//////////9//////////////////wCA////////////////HwAAwP///////////x8AAAAAAAAAeAAAAAAAAP7///////////////8AAAAAAPD//////////////x8AAMAAgP///////////////f////////////8BAP///////////////z8AAID///////////8/AAAAAAAAAPAAAAAAAAD8////////////////AQAAAADg//////////////8/AACAAQD/////////v/////H/////////////AwD+//////////////9/AAAA////////////fwAAAAAAAADgAAAAAAAA/P///////////////wMAAAAAwP////////////9/fwAAAAMA/v///////z/+///3/////////////wcA/P///////////////wAAAP7///////////8AAAAAAAAAwAEAAAAAAPj///////////////8HAAAAAID/////////////f/wAAAAGAPz//////////v////////////////8PAPj//f////////////8BAAD8////////////AQAAAAAAAIABAAAAAAD43///////////////DwAAAAAA///////////////9AQAADAD4//f/////////////////////////HwDw//H/////////////AwAA+P///////////wMAAAAAAAAAAwAAAAAA8B///////////////x8AAAAAAP7//////////////wMAABgA8P/H///////////////////////////////3/////////////wcAAPD///////////8HAAAAAAAAAAIAAAAAAPB////9//////////8/AAAAAAD8//////////////8HAAAwAOD/3/////////////////////////////////////////////8PAAD+////////////DwAAAAAAAAAAAAAAAADw////8f//////////fwAAAAAA+P//////////////DwAAYADA///////////////////////////7//////////////////9/HwAA/P///////////x8AAAAAAAAAAAAAAAAA4P////f///////////8AAAAAAPD//////////////x8AAMAAgP////////////////////3/////4///////////////////fzwAAPj///////////8/AAAAAAAAAAAAAAAAAOD/////////////////AQAAAADg//////////////8/AACAAQD////////////////////xv////+//3//v//////////////99AADw////////////fwAAAAAADwAAAAAAAADA/////////////////wMAAAAAwP//////////////fwAAAP//////////////////////9z/+/////x//j////////////////wAA4P////////////8AAAAAAB4AAAAAAAAAwP////////////////8HAAAAAID///////////////8AAAD+//////+///////9//////////v////9//7////////////////8BAMD/////////////AQAAAAD8/x8AAAAAAID/////////////////DwAAAAAA////////////////AQAA/P//////P/73////f/z/////////9///////////////////////AwCA/////////////wMAAAAA+P8fAAAAAACA/////////////////x8AAAAAAAAA/v///////////wMAAPj////////+x//////9/////////8f//////////////////////wcAAP////////////8HAAAAAPD/PwAAAAAAgP////////////////8/AAAAAAAAAPz///////////8HAADw/////////9/////////////////fDwD4////////////////////////////////////DwAAAADg/z8AAAAAAAD/////////////////fwAAAAAAAAD4//8DAADg////DwAA4P///////////////////////////x8A8P////////8PAADg/////////////////////x8AAAAAwAAAAAAAAAAA/3////////////////8AAAAAAAAA8P//BwAAwP///x8AAMD////////////f//////////8AgP8/AOD/AQD/////DwAAgP///////////////wfA//8/AAAAAIABAAAAAAAAAP5//P//////////////AQAAAAAAAOD//w8AAID///8/AACA////////////H///////////AQD/fwDA/wMA/v///x8AAAD///////////////8PgP//fwAAAAAAAwAAAAAAAAD+//3//////////////wMAAAAAAADA//8fAAAA////fwAAAP///////////3///////////wMA/v8AgP8HAPz///8/AAAA/v//////////////HwD///8AAAAAAAYAAAAAAAAA/P////////////////8HAAAAAAAAgP//PwAAAP7///8AAAD+//////////////////////8HAPz/AQD/DwD4////fwAAAPz//////////////z8AAAAAAAAAAAAMAAAAAAAAAPz///////3/////////DwAAAAAAAAD//38AAAD8////AQAA/P////7/////////////////DwD4/wMA/h8A8P////8AAAD4/////////////79/AAAAAAAAAAAAGAAAAAAAAAD8///////x/////////x8AAAAAAAAA/v//AAAA+P///wMAAPj////4fwDA////////////7x8A8P8HAPw/AOD/////AQAA8P////////////8//gAAAAAAAAAAADAAAAAAAAAA+P//////9////38AAAA8AAAAAAAAAPz//wEAAPD///8HAADw////+/8AgP///////v///48/AOD/DwD4fwDA/////wMAAOD////////////3//4BAAAAAAAAAABgAAAAAAAAAPD///////////9/AAAAcAAAAAAAAAD4//8DAADg////DwAA4L//////AQD///////j///+/fwDA/x8A8P8AgP////8HAADA//7/////////x///AwAAAAAAAAAAwAAAAAAAAADg/////////////wAAAOAAAAAAAAAA8P//BwAAwP///x8AAMA//v///wMA/v/////7//////8AgP8/AOD/AQD/////DwAAgP/4/////////9///wcAAAAAAAAAAIABAAAAAAAAgP////////////8BAADAAQAAAAAAAOD//w8AAID///8/AACA//7///8HAPz/////////////AQB/fwDA/wMA/v///x8AAAD/+/////////////8PAAAAAAAAAAAAAwAAAAAAAAD+////////////AwAAgAMA4P//DwDA//8fAAAA////fwAAAP//////DwD4/////////////wMAfvwAgP8HAPz///8/AAAA/v//////////////HwAAAAAAAAAAAAYAAAAAAAAA+P///x8AAAAAAAAAAAAHAMD/////////PwAAAP7///8AAAD+/////x8A8P////////////8HAPz9////DwD4////fwAAAPz//////////////z8AAAAAAAAAAAAMAAAAAAAAAPD///8/AAAAAAAAAAAADgCA/////////38AAAD8////AQAA/P////8/AOD/+///////////DwD4/////x8A8P////8AAAD4//////////////9/AAAAAAAAAAAAGAAAAAAAAADA////fwAAAAAAAAAAABwAAAEAAAD8////AAAA+P///wMAAPj/////fwDA/+P/////////////////////////////AQAA8P///////////////wAAAAAAAAAAADAAAAAAAAAAAP////8AAAAAAAAAAAA4AAACAAAA+P///wEAAPD///8HAADw//////8AgP/v//////////8AgP///////////////wMAAOD/////////BwAAAPABAAAA8P8DAABgAAAAAAAAAAD+////AQAAAAAAAAAAcAAABAAAAPD///8DAADg////DwAA4P//////AQD/////////////AQD///////////////8HAADA/////////w8AAADgAwAAAOD/BwAAwAAAAAAAAAAA+P///wMAAAAAAAAAAOAAAAgAAADg////BwAAwP///x8AAP7//////wMA/v///////////wMA/v//////////////DwAAgP////////8fAAAAwAcAAADA/w8AAIABAAAAAAAAAOD///8HAAAAAAAAAADAAQAQAAAAwP///w8AAID///8/AAD8//////8HAPz/////f/////8HAPz//////////////x8AAAD/////////PwAAAIAPAAAAgP8fAAAAAwACAAAAAACA////DwAAAAAAAAAAgAMAIAAAAID///8fAAAA////fwAA+P///////////////n/8////DwD4////7/////////8/AAAA/v///////38AAAAAHwAAAAD/PwAAAAYABAAAAAAAAP///R8AAAAAAAAAAAAHAEAAAAAA////PwAAAP7///8AAPD///////////////j//f///x8A8P///4//////////fwAAAHz/////////AAAAAD4AAAAAHgAAAAAMABgAAAAAAAD8//H/AwAAAAAeAAAADwCAAAAAAP7//38AAAD8////AQDg///////////////7//////8/AOD///+///////////8AAAB4/P///////wEAAAB8AAAAADwAAAAAGAAwAAAAAAAA8P/3/wcAAAAA/P///x8AAAEAAAD8////AAAA+P///wMAwP///f//////////////////fwDA////////////////AQAA8P3///////8DAAAA+AAAAAB4AAAAADAA4AAAAAAAAOD///8PAAAAAPj/////AAACAAAA+P///wEAAPD///8HAID///H///////////////////8AgP///////////////wMAAOD///////8ABAAAAPABAAAA8AAAAABgAMABAAAAAACA////HwAAAADw/////wEABAAAAPD///8DAADg////DwAA///3////////////////////AQD/7//////9//////8HAADA////////AQgAAADgAwAAAOABAAAAwACABwAAAAAAAP7//z8AAAAA4P////8DAAgAAADg////BwAAwP///x8AAP7///8PAAAA4P///////////wMA/o//////8f//////DwAAgP///////wMQAAAAwAcAAADAAwAAAIABAB8AAAAAAAD8//9/AAAAAMD/////BwAQAAAAwP///w8AAID/////////////HwAAAMD///////////8HAPy///////f//////x8AAAD///////8HIAAAAIAPAAAAgAcAAAAAAwB+AAAAAAAA8P///wAAAACA/////w8AIAAAAID///8fAAAA/////////////z8AAACA/////x8A8P//DwD4//////////////8/AAAA/v//////D0AAAAAAHwAAAAAPAAAAAAIAgAAAAAAAAMD///8BAAAAAP//f/8fAEAAAAAA////PwAAAP7///////////9/AAAAAP////8/AOD///8HAPz/////////////fwAAAPz//////x+AAAAAAD4AAAAAHgAAAAAEAAADAAAAAAAA////AwAAAAD+/3/8PwCAAAAAAP7//38AAAD8/////////////wAAAAD++///fwDA////DwD4//////////////8AAAD4//////8/AAEAAAB8AAAAADwAAAAACAAADgAAAAAAAP7//wcAAAAA/P///X8AAAEAAAD8////AAAA+P////////////8BAAAA/OP///4AgP///x8A8P//////////////AQAA8P//////fwACAAAA+AAAAAB4AAAAABAAABwAAAAAAAD4//8PAAAAAPj/////AAACAAAA+P///wEAAPD/////////////AwAAAPjv///4AQD///8/AOD//////////////wMAAOD///////8ABAAAAPAB8P///wAAAAAgAAB4AAAAAAAA4P//HwAAAADw/////wEABAAAAPD///8DAADg/////////////wcAAADw////+wMA/v//fwDA//////////////8HAADA////////AQgAAADgA+D///8BAAAAQAAA8AEAAAAAAMD//z8AAAAA4P////8DAAgAAADg////BwAAwP////////////8PAAAA4P////8HAPz///8AgP//AQAAAPz/////DwAAgP///////wMQAAAAwAfA////AwAAAAAAAOADAAAAAAAA//9/AAAAAMD/////BwAQAAAAwP///w8AAID/////////////HwAAAMD/////DwD4////AQD//wMAAAD4/////x8AAAD///////8HIAAAAIAPgP///wfABwAAAADADwAAAAAAAPz//wAAAACA/////w8AIAAAAID///8fAAAA/////////////z8AAACA/////x8A8P///wMA/v8HAAAA8N////8/AAAA/v////+/D0AAAAAAHwD///8PgA8AAAAAgD8AAAAAAAD4//8BAAAAAP////8fAEAAAAAA////PwAAAP7///////////9/AAAAAP////8/AOD///8HAPz/DwAAAOAf////fwAAAPz/////Px6AAAAAAD4A/v//HwAfAAAAAAD/AAAAAAAA4P//AwAAAAD+////PwCAAAAAAP7/////AYD//////////////wAAAAD+////fwDA////DwD4/x8AAADAf/////8AAAD4//////8+AAEAAAB8APx//z8APgAAAAAA/gEAAAAAAID//wcAAAAA/P///38AAAEAAAD8/////wMA//////////////8BAAAA/P////8AgP///x8A8P8/AAAAgP//////AQAA8P//////fwACAAAA+AD4f/x/AHwAAAAAAPwHAAAAAAAA/v8PAAAAAPj/////AAACAAAA+P////8HAP7/////////////AwAAAPj/////AQD///8/AOD/fwAAAAD//////wMAAAD4//////8ABAAAAPAB8P/9/wD4AAAAAAD4HwAAAAAAAPz/HwAAAADw/////wEABAAAAPD/////DwD8f////////////wcAAADw////////////fwDA//8AAAAA/v////8HAAAA8P//////AQgAAADgA+D///8B8AEAAAAA8D8AAAAAAADw/z8AAAAA4P////8DAAgAAADg/////x8A+H/8//////////8PAAAA4P//+///////////////AQAAAPz/////DwAAAOD//////wMQAAAAwAfA////A+ADAAAAAOD/AAAAAAAAwP9/AAAAAMD//+//BwAQAAAAwP////8/APD//f//////////HwAAAMD//+P//////////////wMAAAD4/////x8AAADA//////8HIAAAAIAPgP///wfABwAAAADA/wMAAAAAAID//wAAAACA//+P/w8AIAAAAID//////////////////////z8AAACA///v/////////v////8HAAAA8P////8/AAAAgP//////D0AAAAAAHwD//////w8AAAAAgP8PAAAAAAAA/v8BAAAAAP//v/8fAEAAAAAA//////////////////////9/AAAAAP////////////j/////DwAAAOD/////fwAAAAD//////x+AAAAAAD4AAAAA//8fAAAAAAD/HwAAAAAAAPj/AwAA4P//////PwCAAAAAAP7//////////////////////wAAAAD+///////////7////vx8AAADA//////8AAAAA/v////8/AAEAAAB8AAAAAPz/PwAAAAAA/n8AAAAAAADg/wcAAMD//////38AAAEAAAD8//////////////////////8BAAAA/Pv//////////////z8+AAAAgP//////AQAAAPz/////fwACAAAA+AAAAAD4/38AAAAAAPz/AQAAAAAAwP8PAACA////////AAD+////////////////////////////AwAAAPjj///3////////////fgAAAAD//////wMAAAD4//////8ABAAAAPABAAAA8P//AAAAAAD4/wMAAAAAAAD/HwAAAP///////wEA/P////////////////9/gP///////wcAAADw7///x/////////////8AAAAA/v////8HAAAA8P//////Afj/////AwAAAOD//wEAAAAA8P8PAAAAAAAA/D8AAAD+//////8DAPj//////////////////wD///////8PAAAA4P///9//////////////AQAAAPz/////DwAAAOD//////wPw/////wcAAADA9/8DAAAAAOD/PwAAAAAAAPh/AAAA/P//////BwDw//////////////8fAMAB/v//////HwAAAMD//////////////////wMAAAD4/////x8AAADA////f/8H4P////8PAAAAgMf/BwAAAADA/38AAAAAAADg/wAAAPj//////w8A4P//////////////PwCAA/z//////z8AAACA//////////////////8HAAAA8P////8/AAAAgP///3/8D8D/////HwAAAADf/w8AAAAAgP//AQAAAAAAgP8BAADw////AAAeAMD//wEAAMD//////38AAAf4//////9/AAAAAP//////////////+///DwAAAOD//////wAAAAD//////R+A/////z8AAAAA/v8fAAAAAAD//wcAAAAAAAD/AwAA4P///wEAPACA//8DAACA////////AAAO8P///////wAAAAD+/////////////+P//x8AAADA//////8BAOAB/v////8/AP//HwBwAAAAAPz/PwAAAAAA/v8fAAAAAAAA/AcAAMD///8DAHgAAP//BwAAAP///////wEAHOD///////8BAAAA/P9////////////v//8/AAAAgP//////AwDAA/z/////fwD+/z8A4AAAAAD4/38AAAAAAPz7PwAAAAAAAPAPAACA////BwDwAAD+/w8AAAD+/////////z/A////////AwAAAPj/f/z//////9//////fwAAAAD//////wcAgAf4//////8A/P9/AMABAAAA8P//AAAAAAD44/8AAAAAAADAHwAAAP///w8A4AEA/P8fAAAA/P////////9/AAAAAPj//wcAAADw///9//////8f/////f8AAAAA/v////8PAAAP8P//////Afj//wCAAwAAAOD//wEAAAAA8O//AwAAAAAAgD8AAAD+//////8DAPj/PwAAAPj//////////wAAAADw//8PAAAA4P//////////f/////H/AQAAAPz/////HwAAHuD//////wPw//8BAAcAAADA//8DAAAAAOD//wcAAAAAAAB+AAAA/P//////BwDw/38AAADw//////////8BAAAA4P///////////v/////////////3/wMAAAD4/////z8AADzA//////8H4P//AwAOAAAAgP//BwAAAADA//8fAAAAAAAA/AAAAPj//////w8A4P//AAAA4P//////////AwAAAMD///////////j////9//////////8HAAAA8P////9/AAD4////////D8D//wcAHAAAAAD//w8AAAAAgP//fwAAAAAAAPgBAADw//////8fAMD//wEAAMD//////////wcAAACA///////////7////8f//////////DwAAAOD//////wAA8P///////x+A//8PADgAAAAA/v8fAAAAAAD///8AAAAAAADgAwAA4P//////PwCA//8DAACA//////////8PAAAAAP////////////////f//////////x8AAADA//////8BAOD///////8/AP//HwBwAAAAAPz/PwAAAAAA/v//AwAAAAAAwAcAAMD//////38AAP//BwAAAP///////7//HwAAAAD+//////////////////////////8/AAAAgP//////AwDA////////fwD+/z8A4AAAAAD4/38AAAAAAPz//w8AAAAAAAAPAACA////////AAD+/w8AAAD+//////8//j8AAAAA/P//////////////////////////fwAAAAD//////wcAgP////////8A/P9/AMABAAAA8Pv/AAAAAAD4//8/AAAAAAAAHgAAAP///////wEA/P8fAAAA/P////////5/AAAAAPj///////////////////////////8AAAAA/v////8PAAD//////////////wCAAwAAAODj////fwAA8P//fwAAAAAAADwAAAD+/v////8DAPj/PwAAAPj//////////wAAAADw////////////////////////////AQAAAPz/////HwAA/v////////////8BAAcAAADA7/////8AAOD/3/8BAAAAAABwAAAA/Pj/////BwDw738AAADw//////////8BAAAA4P////9//////////////////////////////////z8AAPz////////////3//8PAAAAgP//////AQDA/x//BwAAAAAA4AAAAPj7///f/w8A4I//AAAA4P//////////AwAAAMD/////f/z/////AAD+//9///////////////////9/AAD4////////////x///HwAAAAD//////wMAgP9//w8AAAAAAMABAADw////H/8fAMC//wEAAMD//////////wcAAACA////3//93////wEA/P//f/wfAMD//////////////wAA8P////8DAAAAgN///z8AAAAA/v////8HAAD///8/AAAAAACAAwAA4P//+3//PwCA//8DAACA//////////8PAAAAAP///x///x///f8DAPj////9PwCA//////////////8BAOD/////BwAAAAD///9/AAAAAPz/////DwAA/v///wAAAAAAAAcAAMD//+P//38AAP//BwAAAL//////////HwAAAAD+//9///9///H/BwDw/////38AAP//////////////AwDA/////w8AAAAA/v///wAAAAD4/////x8AAPz///8DAAAAAAAOAACA///v////AAD+/w8AAAA+/v///////z8AAAAA/P/////////3/w8A4P//////AAD+/////////////wcAgP////8fAAAAAPz///4BAAAA8P////8/AAD4////BwAAAAAAHAAAAP///////wEA/P8fAAAA/P7///////9/AAAAAPj//////////////////////wEA/N////////////8PAAD/////PwAAAAD4///4AwAAAOD/////fwAA8P///x8AAAAAADgAAAD+//////8DAPj/PwAAAPj//////////wAAAADw//////////////////////////8f////////////HwAA/v///38AAAAA8P//+wcAAADA//////8AAOD///9/AAAAAABwAAAA/P//////BwDw/38AAADw//////////8BAAAA4P//////////////////////////f////////////z8AAPz/////AAAAAOD///8PAAAAgP//////AQDA/////wAAAAAA8AAAAPj//////w8A4P//AAAA4P//////////AwAAAMD///////////////////////////////////////9/AAD4/////wEAAADA////HwAAAAD//////wMAgP////8AAAAAAMABAADw//////8fAMD//wEAAMD//////////wcAAACA/////////////////////////////////////////wD4//////8DAAAAgP///z8AAAAA/v////8HAAD/////AQAAAACAAwAA4P//////PwCA//8DAACA//////////8PAAAAAP////////////////////////////////////////8B8P//////BwAAAAD///9/AAAAAPz/////DwAA/v///wMAAAAAgAcAAMD//////38AAP//BwAAAP//////////HwAAAAD+////////////////////////////////////////A+D//////w8AAAAA/v///wAAAAD4/////x8AAPz///8DAAAAAAAPAACA////////AAD+/w8AAAD+/////////z8AAAAA/P///////////////////////////////////////wfA//////////////////8BAAAA8P////8/AAD4////BwAAAAAAHgAAAP///////wEA/P8fAAAA/P////////9/AAAAAPj///////////////////////////////////////8PgP//////////////////AwAAAOD//////////////w8AAAAAAD4AAAD+//////8DAPj/PwAAAPj//////////wAHAADw////////////////////////////////////////HwD//////////////////wcAAADA//////////////8PAAAAAAB8AAAA/P8/AAAAgP///38AAADw//////////8BDgAA4P///////////////////////////////////////z8A/v////////////////8PAAAAgP//////////AwD+/////////wAAAPj/fwAAAAD/////AAAA4P//////////AxwAAMD///////////////////////////////////////9/APz/////////////////HwAAAAD//////////wcA/P////////8BAADw//8AAAAA/v///wEAAMD//////////wc4AACA/////////////////////////////////////////wD4/////////////////z8AAAAA/v////////8PAPj/////////AwAA4P//AQAAAPz///8DAACA//////////8P8P///////////////////////wEAAAAAAAAAwP////////8B8P////////////////9/AAAAAPz/////////HwDw/////////////////wMAAAD4////BwAAAP//////////H+D//////////wEAAAAAAAAAwP8DAAAAAAAAAID/////////A+D//////////////////wAAAAD4/////////z8A4P////////////////8HAAAA8P///w8AAAD+/////////z/A//////////8DAAAAAAAAAID/BwAAAAAAAAAA/////////wfA//////////////////8BAAAA8P////////9/AMD/////////////////DwAAAOD///8fAAAA/P////////9/gP//////////BwAAAAAAAAAA/w8AAAAAAAAAAP7///////8PgP//////////////////AwAAAHAAAP///////wCA/////////////////x8AAADA////PwAAAPj//////////wD//////////w8AAAAAAAAAAP4fAAAAAAAAAAD8////////HwD//////////////////wfA////AAD+//////8BAP////////////////8/AAAAgP///38AAADw//////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P///////z8A/v////////////////8PgP///wEA/P//////AwD+////////////////fwAAAAD/////AAAA4P//////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD///////////////////////////////////8DAPj//////wcA/P////////////////8AAAAA/v///wEAAMD//////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg////////////////////////////////////BwDw//////8PAPj///////////////////////////8DAACA////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////////////////////////////////////HwDw////////////////////////////BwAAAP///////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////////////////////////////////////z8A4P///////////////////////////w8AAAD+//////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////////////////////////////////////9/AMD///////////////////////////8fAAAA/P//////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7//////////////////////////////////////////////wCA////////////////////////////PwAAAPj//////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8//////////////////////////////////////////////8BAP///////////////////////////38AAADw//////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P//////////////////////////////////////////////AwD+////////////////////////////////////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD//////////////////////////////////////////////wcA/P///////////////////////////////////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////////////////////////////////////8PAPj/////////////////////////////////////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////////////////////////////////////HwDw/////////////////////////////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////////////////////////////////////z8A4P////////////////////////////////////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////////////////////////////////////9/AMD/////////////////////////////////////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7//////////////////////////////////////////////wCA/////////////////////////////////////////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8//////////////////////////////////////////////8BAP////////////////////////////////////////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P//////////////////////////////////////////////AwD+////////////////////////////////////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD//////////////////////////////////////////////wcA/P///////////////////////////////////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////////////////////////////////////8PAPj/////////////////////////////////////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////////////////////////////////////HwDw/////////////////////////////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////////////////////////////////////z8A4P////////////////////////////////////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////////////////////////////////////9/AMD/////////////////////////////////////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7//////////////////////////////////////////////wCA/////////////////////////////////////////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8//////////////////////////////////////////////8BAP////////////////////////////////////////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P//////////////////////////////////////////////AwD+////////////////////////////////////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD//////////////////////////////////////////////wcA/P///////////////////////////////////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////////////////////////////////////8PAPj//////wMA/v//////////////////////////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////////////////////////////////////HwDw//////8HAPz//////////////////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////////////////////////////////////z8A4P//////DwD4//////////////////////////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////////////////////////////////////9/AMD//////x8A8P//////////////////////////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7//////////////////////////////////////////////wCA//////8/AOD//////////////////////////////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8////////////////////////////////////////////////////////fwDA//////////////////////////////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P////////////////////////////////////////////////////////8AgP//////////////////////////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////////////////////////////////////////////////////////AQD//////////////////////////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg/////////////////////////////////////////////////////////wMA/v//////////////////////////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP////////////////////////////////////////////////////////8HAPz//////////////////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID/////////////////////////////////////////////////////////DwD4//////////////////////////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA/////////////////////////////////////////////////////////x8A8P//////////////////////////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7///////////////////////////////////////////////////////8/AOD//////////////////////////////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8////////////////////////////////////////////////////////fwDA//////////////////////////////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P////////////////////////////////////////////////////////8AgP//////////////////////////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////////////////////////////////////////////////////////AQD//////////////////////////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg/////////////////////////////////////////////////////////wMA/v//////////////////////////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP////////////////////////////////////////////////////////8HAPz//////////////////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID/////////////////////////////////////////////////////////DwD4//////////////////////////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA/////////////////////////////////////////////////////////x8A8P//////////////////////////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7///////////////////////////////////////////////////////8/AOD//////////////////////////////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8////////////////////////////////////////////////////////fwDA//8PAAAA4P////////////////////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P///////////////////////////////////wEAAAD///////////////8AgP//HwAAAMD/////////////////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD///////////////////////////////////8DAAAA/v//////////////AQD//z8AAACA/////////////////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg/////////////////wEA/P//////////////BwAAAPz//////////////wMA/v9/AAAAAP//////////////////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP////////////////8DAPgPAP7//////////w8AAAD4//////////////8HAPz//wAAAAD+/////////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID/////////////////BwDwHwD8//////////8fAAAA8P//////////////DwD4//8BAAAA/P///wAAAAD+//////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA/////////////////w8A4D8A+P//////////PwAAAOD//////////////x8A8P//AwAAAPj///8AAAAA+P//////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7///////////////8fAMD//////////////38AAADA//////////////8/AOD//wcAAADw////AQAAAPD/////////////////fwAA/////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////wOAAwAAAPj/PwCA////////////////AAAAgP//////////////fwDA//8PAAAA4P///wMAAADg/////z8A/v////////8AAP7///8fAAAAAAAAAAD8PwAAAAAAAAAA+P////8HAAcAAADw/38AAP///////////////wEAAAD///////////////8AgP//HwAAAMD///8HAAAAwP////9/AHwAAAAA////AQD8////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////DwAOAAAA4P//AAD+//////////////8DAAAA/v//////////////AQD//z8AAACA////DwAAAID//////wD4AAAAAP7//wMA+P///38AAAAAAAAAAPD/AAAAAAAAAADg/////x8AHAAAAMD//wEA/P//////////////BwAAAPz//////////////wMA/v9/AAAAAP///x8AAAAA//////8B8AEAAAD8//8HAPD/////AAAAAAAAAADg/wEAAAAAAAAAwP////8/ADgAAACA//8DAPj///////////////////////////////////8HAPz//wAAAAD+//8/AAAAAP7/////A+ADAAAA+P//DwDg/////wEAAAAAAAAAwP8DAAAAAAAAAID/////fwBwAAAAAP//BwDw////////////////////////////////////DwD4//8BAAAA/P//fwAAAAD8/////wfABwAAAPD//x8AwP////8DAAAAAAAAAID/BwAAAAAAAAAA//////8A4AAAAAD+/w8A4P//BwAAAADA/////////////////////////x8A8P//AwAAAPj///8AAAAA+P////8PgA8AAADg//8/AID/////BwAAAAAAAAAA////////////////////AcABAAAA/P8fAMD//w8AAAAAgP////////////////////////8/AOD//wcAAADw////AwAAAPj/////HwAfAAAAwP//fwAA/////////////////////////////////////wOAAwAAAPj/PwCA//8fAAAAAAD/////////////////////////fwDA//8PAAAA4P///////////////z8APgAAAID///8AAP7///////////////////////////////////8HAAcAAADw/38AAP//PwAAAAAA/v////////////////////////8AgP//HwAAAMD///////////////9/AHwAAAAA////AQD8/////////////wcA8P//////////////////DwAOAAAA4P//AAD+/38AAAAAAPz//////////////wEAAAAAAP7//////z8AAACA/////////////////wD4AAAAAP7//wMA+P////////////8PAOD///8A+P///////////x8AHAAAAMD//wEA/P//AAAAAAD4//////////////8BAAAAAAD8//////9/AAAAAP////////////////8B8AEAAAD8//8HAPD/////////////HwDA////AfD///////////8/ADgAAACA//8DAPj//wEAAAAA8P//////////////AwAAAAAA/P///////wAAAAD+////////////////A+ADAAAA+P//DwDg/////////////z8AgP///wPg////////////fwBwAAAAAP//BwDw//8DAAAAAOD//////////////wcAAAAAAPj///////8BAAAA/P//AwAAABgA/////wfABwAAAPD//x8AwP////////////9/AAD///8HwP////////////8A4AAAAAD+/w8A4P//BwAAAADA//8/AAAAAAAAAAAAAAAAAAD4////////AwAAAPj//wcAAAAwAP7///8PgA8AAADg//8/AID//////////wOA////////D4D/////////////AcABAAAA/P8fAMD//w8AAAAAgP//fwAAAAAAAAAAAAAAAAAA8P///////wcAAADw//8PAAAAYAD8////HwAfAAAAwP//fwAA//////////8HAP///////////////////////wOAAwAAAPj/PwCA//8fAAAAAAD///8AAAAAAAAAAAAAAAAAAPD///////8PAAAA4P//HwAAAMAA+P///z8APgAAAID///8AAP7/////////DwD+//////////////////////8HAAcAAADw/38AAP//PwAAAAAA/v//AQAAAAAAAAAAAAAAAADg////////HwAAAMD//z8AAACAAfD///9/AHwAAAAA////AQD8////////////////////////////////////DwAOAAAA4P//AAAOAH4AAAAAAPz//wMAAAAAAAAAAAAAAAAAwP///////z8AAACA//9/AAAAAP///////wD4AAAAAP7//wMA+P///////////////////////////////////x8AHAAAAMD//wEAHAD8AAAAAAD4//8HAAAAAAAAAAAAAAAAAAD///////9/AAAAAP///wAAAAD+//8DAPgB8AEAAAD8//8HAPD///////////////////////////////////8/ADgAAACA//8DADgA+AEAAAAA8P//DwAAAAAAAAAAAAAAAAAA/P///////wAAAAD+//8AAAAA4P//BwDwA+ADAAAA+P//DwDg//////////////////9/AAAAAAAAwP//////fwBwAAAAAP//BwBwAPADAAAAAOD//x8AAAAAAAAAAAAAAAAAAPD///////8BAAAA/P//AQAAAMD//w8A4AfABwAAAPD//x8AwP//////BwAAAAAAAPz/fwAAAAAAAAD///////8A4AAAAAD+/w8A4ADgBwAAAADA//8/AAAAAAAAAAAAAAAAAADA////////AwAAAPj//wMAAACA//8fAMAPgA8AAADg//8/AID//////wcAAAAAAADw//8AAAAAAAAA/v//////AcABAAAA/P8fAMABwA8AAAAAgP//////////fwAABwAAAAAAgP///////wcAAADw//8HAAAAAP//PwCAHwAfAAAAwP9/AAAA//////8PAAAAAAAA4P//AQAAAAAAAPz//////wOAAwAAAHgAMACAA4AfAAAAAAD///////////8AAA4AAAAAAAD+//////8PAAAA4P//DwAAAAD+/////z8APgAAAID//wAAAP7/////HwAAAAAAAMD//wMAAAAAAAD4//////8HAAcAAADwAGAAAAcAPwAAAAAA/v//////////AQAcAAAAAAAA+P8PAAAAAAAAAOD//x8AAAAA/P////9/AHwAAAAA//8BAAD8/////z8AAAAAAACA//8HAAAAAAAA8P//////DwAOAAAA4AHAAAAOAH4AAAAAAPz//////////wMAeAAAAAAAAOD/HwAAAAAAAADA//8/AAAAAPj//////wD4AAAAAP7/AwAA+P////9/AAAAAAAAAP//DwAAAAAAAOD//////x8AHAAAAMADgAEAHAD8AAAAAAD4//////////8HAAAAAAAAAACA/z8AAAAAAAAAgP//fwAAAADwA+D///8B8AEAAAD8/wcAAPD//////wAAAAAAAAD+/x8AAAAAAADA//////8/ADgAAACABwADADgA+AEAAAAA8P///////wOADwAAAAAAAAAAAP5/AAAAAAAAAAD///8AAAAA4AfA////A+ADAAAA+P8PAADg//////8BAAAAAAAA/P8/AAAAAAAAgP//////fwBwAAAAAA8ABgBwAPADAAAAAOD///////8HAB8AAAQAAAAAAAD4/wAAAAAAAAAA/v//AQAAAMAPgP///wfABwAAAPD/HwAAwP//////AwAAAAAAAPj/fwAAAAAAAAD///////8A4AAAAAAeAAwA4ADgBwAAAADA////////DwA+AAAIAAAAAAAA4P//HwAAAPz//////wMAAACAHwD///8PgA8AAADg/z8AAID//////wcAAAAAAADw//8AAAAAAAAA/v//////AcABAAAAPAAYAMD//w8AAAAAgP///////x8AfAAAMAAAAAAAAID//z8AAAD4//////8HAAAAAD8A/v//HwAfAAAAwP9/AAAA//////8PAAAAAAAA4P//AQAAAAAAAPz//////wOAAwAAAHgAMACA//8fAAAAAAD///////8/APgAAGAAAAAAAAAA/v9/AAAA8P//////DwAAAAD+/////z8APgAAAID//wAAAP7/////HwAAAAAAAMD//wMAAAAAAAD4//////8HAP//////AGAAAP//PwAAAAAA/v//////fwDwAQDAAQAAAAAAAPj//wAAAOD//////x8AAAAA/P////9/AHwAAAAA//8BAAD8/////z8AAAAAAACA//8HAAAAAAAA8P//////DwD+/////wHAAAD+/38AAAAAAPz///////8A4AMAgAcAAAAAAADw//8BAADA//////8/AAAAAPj//////wD4////////AAAA4P////9/AAAAAAAAAP//DwAAAAAAAOD//////x8A/P////8DgAEA/P//AAAAAAD4////////AcAHAAAPAAAAAAAAwP//AwAAgP8/wP//fwAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////wAAAAAAAAD+/x8AAAAAAADA//////8/APj/////BwADAPj//wEAAAAA8P///////wOADwAAHgAAAAAAAAD//wcAAAD/f4D///8AAAAAAAAAAAAAAAAAAAAAAADw//+f//////8BAAAAAAAA/P8/AAAAAAAAgP//////fwDw////////BwDw//8DAAAAAOD///////8HAB8AAHwAAAAAAAAA/P8PAAAA/v8A////AQAAAAAAAAAAAAAAAAAAAAAA4P//P///////AwAAAAAAAPj/fwAAAAAAAAD///////8AAAAAAAAAAAAAAAAAAAAAAADA////////DwA+AAD4AQAAAAAAAPD/HwAAAPz/Af7//wMAAAAAAAAAAAAAAAAAAAAAAMD//3/+/////wcAAAAAAADw//8AAAAAAAAA/v//////AQAAAAAAAAAAAAAAAAAAAAAAgP///////x8AfAAA8AcAAAAAAADA/z8AAAD4/wP8//8HAAAAAAAAAAAAAAAAAAAAAACA/////P////8PAAAAAAAA4P//AQAAAAAAAPz//////wMAAAAAAAAAAAAAAAAAAAAAAAD///////8/APgAAOAfAAAAAAAAAP9/AAAA8P8H+P//DwAAAAAAAAAAAAAAAAAAAAAAAP////n/////HwAAAAAAAMD//wMAAAAAAAD4//////8HAAAAAAAAAAAAAAAAAAAAAADA////////////AQDAfwAAAAAAAAD8/wAAAOD/D/D//x8AAAAAAAAAAAAAAAAAAAAAAAD+///z/////z8AAAAAAACA//8HAAAAAAAA8P//////DwAAAAAAAAAAAAAAAAAAAAAAgP///////////wMAgP8AAAAAAAAA8P8BAADA/x/g//8/AAAAAAAAAAAAAAAAAAAAAAAA/P////////9/AAAAAAAAAP//DwAAAAAAAOD//////z8AAAAAAAAAAAAAAAAAAAAAAAD///////////8HAAD/AwAAAAAAAMD/AwAAgP8/wP//fwAAAAAAAAAAAAAAAAAAAAAAAPj//////////wAAAAAAAAD+/x8AAAAAAADA//////9/AAAAAPwfAAAAwP///wEAAAAA/v//////////DwAA/g8AAAAAAACA/wcAAAAfAID///8AAAAA4P///w/gA+D////////z//////////8BAAAAAAAA/P8/AAAAAAAAgP///////wAAAAD4P////5///////////////////////x8AAPw/AAAAAAAAAP4PAAAAPgAA////AQAAAMD///8fwAfA////////5///////////AwAAAAAAAPj/fwAAAAAAAAD///////8BAAAA8H/+//8///////////////////////8/AAD4/wAAAAAAAAD4HwAAAHwAAP7//wMAAACA////P4APgP///////8///////////wcAAAAAAADw//8AAAAAAAAA/v//////AwAAAOD//P//f/7/////////////////////fwAA8P8DAAAAAAAA4D8AAAD4AAD8//8HAAAAAP///38AHwD///////+f//////////8PAAAAAAAA4P//AQAAAAAAAPz//////wcAAADA//n////8//////////////////////8AAOD/DwAAAAAAAIB/AAAA8AEA+P//DwAAAAD+////AD4A/v//////P///////////HwAAAAAAAMD//wMAAAAAAAD4//////8PAAAAgP/z////+f//////////////////////AQDA/z8AAAAAAAAA/gAAAOADAPD//x8AAAAA/P///wF8APz//////3/+///z/////z8AAAAAAACA//8HAAAAAAAA8P//////HwAAAAD/5/////P//////////////////////wMAgP//AAAAAAAAAPwBAADABwDg//8/AAAAAPj///8D+AD4/////////P//5/////9/AAAAAAAAAP//DwAAAAAAAOD//////z8AAAAA/s/////n//////////////////////8HAAD//wMAAAAAAADwAwAAgA8AwP//fwAAAADw////B/AB8P////////n//8///////wAAAAAAAAD+/x8AAAAAAADA//////9/AAAAAPyf////z///////////////////////DwAA/v8HAAAAAAAAwAcAAAAfAID///8AAAAA4P///w/gA+D////////z//+f//////8BAAAAAAAA/P8/AAAAAAAAgAD4/////wAAAAD4/////5///////////////////////x8AAPz/HwAAAAAAAIAPAAAAPgAA////AQAAAMD//z8AgAfA////////5w+AP///////AwAAAAAAAPj/fwAAAAAAAAAB8P////8BAAAA8P////8///////////////////////8/AAD4/38AAAAAAAAAHgAAAHwAAP7//wMAAACA//9/AAAPgAEA/P///88fAH/+/////wcAAAAAAADw//8AAAAAAAAAAuD/////AwAAAOD/////f/7/////////////////////fwAA8P//AQAAAAAAADwAAAD4AAD8/////////////wAA/v8DAPj///+fPwD+/P////8PAAAAAAAA4P//AQAAAAAAAATA/////wcAAADA///////8//////////////////////8AAOD//wcAAAAAAABwAAAA8AEA+P////////////8BAPz/BwDw////P38A/Pn/////HwAAAAAAAMD//wMAAAAAAAAIgP////8PAAAAgP//////+f//////////////PwAAAID/AQDA//8fAAAAAAAA4AAAAOADAPD/////////////AwD4/w8A4P///3/+APjz/////z8AAAAAAACA//8HAAAAAAAA8P//////HwAAAAD///////P//////////////38AAAAA/wMAgP//fwAAAAAAAMABAADABwDg//////////////////8fAMD//////P//5/////9/AAAAAAAAAP//HwAAAAAAAPD//////z8AAAAA/v/////n/////////////////P//f/4HAAD///8BAAAAAAAAAwAAgA8AwP////////8AAACA//////////////n//8///////wEAAAAAAAD///////////////////9/AAAAAPyf////z/////////////////n////8DwAA/v//BwAAAAAAAAYAAAAfAID/////////AQAAAP/////////////z//+f/////////////////////////////////////wAAAAD4P////5/////////////////z////+R8AAPz//x8AAAAAAAAMAAAAPgAA/////////wMAAAD+////////////5///P/////////////////////////////////////8BAAAA8H/+//8/////////////////5/////M/AAD4//9/AAAAAAAAGAAAAHwAAP7///////8HAAAA/P///////////////3/+////////////////////////////////////AwAAAOD//P//f/7//////////////8/////nfwAA8P///wAAAAAAADAAAAD4AAD8////////DwAAAPj//////////////////P//////APj//////////////////////////wcAAADA//kPgP/8//////////////+f////z/8AAOD///8DAAAAAADg/////wEA+P///////x8AAADw//////////////////n//////wHw//////////////////////////8PAAAAgP/zHwD/+f//////////////P////5//AQDA////DwAAAAAAwP////8DAPD///////8/AAAA4P/////////////////z//////8D4P////////8BwP//////////////HwAAAAD/5z8A/vP//////////////3/+//8//wMAgP///z8AAAAAAID/////BwDg////////fwAAAMD/////////////////5///////B8D/////////A4D//////////////z8AAAAA/s9/APzn/////////////////P////8HAAD/////AAAAAAAA/////w8AwP////////8AAACA/////////////////8///////w+A/////////wcA//////////////9/AAAAAPyf/wD4z/////////////////n/////DwAA/v///wMAAAAAAP////8fAID/////////AQAAAP////////////////+f//////////////////8PAP7//////////////wAAAAD4P////5/////////////////z/////x8AAPz///8PAAAAAAD8////PwAA/////////wMAAAD+////////////5///P///////////////////HwD8//////////////8BAAAA8H/+//8/////////////////5/////8/AAD4////HwAAAAAA+P///38AAP7///////8HAAAA/P///////////8///3/+/////////////////z8A+ADgAPj/////////AwAAAOD//P//f/7//////////////8//////fwAA8P///x8AAAAAAPj/////APj/////////DwAAAPj///////////+f/////P////////////////9/APABwAHw/////////wcAAADA//n////8//////////////+f//////8AAOD///8/AAAAAADw/////wHw/////////x8AAADw////////////P/////n//////////////////wDgA4AD4P////////8PAAAAgP/z////////////////////P///////AQDA/wOAfwAAAAAA4P////////////////8/AAAA4P///////////3/+///z//////////////////8BwP//B8D/////////HwAAAAD/5////////////////////3/+//8/A/z///8HAH8AAAAAAOD/////////////////fwAAAMD//////////////P//5///////////////////A4D//w+A/////////z8AAAAA/s///////////////////////P//fwb4////DwD+AAAAAADA//////////////////8AAACA/////////////wEAAMD//////////////////wcA//////////////9/AAAAAPyf//////////////////////n///8M8P///////wEAAAAAgP//////////////////AQAAAP////////////8DAACA//////////////////8PAP7//////////////wAAAAD4P//////////////////////z////GeD///////8BAAAAAID//////////////////wMAAAD+////////////////////////////////////HwD8////DwDg//////8BAAAA8H/+////////////////////5z8A/jPA////////AwAAAAAA//////////////////8HAAAA/P///////////////////////////////////////////x8AwP//////AwAAAOD//P///////////////////89/APxngP///////wcAAAAAAP7/////////////////DwAAAPj///////////////////////////////////////////8/AID//////wcAAADA//n////8//////////////+f/wD4zwAfAMD///8HAAAAAAD+/////////////////x8AAADw////////////////////////////////////////////fwAA//////8PAAAAgP/z////+f//////////////P/8B8J8BPgCA////DwAAAAAA/P////////////////8/AAAA4P////////////////////////////////////////////8AAP7/////HwAAAAD/5/////P//////////////3/+A+A/A3wAAP///x8AAAAAAPj/////////////////fwAAAMD//////////////////////x8AAAAAAADA/////////////////////z8AAAAA/s/////n/////////////////P//fwb4AAD+//8fAAAAAADw//////////////////8AAACA//////////////////////8/AAAAAAAAgP////////////////////9/AAAAAPyf////z/////////////////n///8M8AEA/P//PwAAAAAA8P//////////////////AQAAAP//////////////////////fwAAAAAAAAD//////////////////////wAAAAD4P////5/////////////////z////GeD//////38AAAAAAOD//////////////////wMAAAD+//////////////////////8AAAAAAAAA/v////////////////////8BAAAA8H/+//8/////////////////5////zPA//////9/AAAAAADA//////////////////8HAAAA/P//////////////////////AQAAAAAAAPz//////wEAAAAAAPD/////AwAAAOD//P//f/7///////////////////9ngP///////wAAAAAAwP//////////////////DwAAAPj//////////////////////wMAAAAAAAD4//////8DAAAAAADg/////wcAAADA/wEAAAD8////////////////////zwD///////8BAAAAAID//////////////////x8AAADw//////////////////////8HAAAAAAAA8P//////BwAAAAAAwP////8PAAAAgP8DAAAA+P///////////////////58B/v//////AQAAAAAA//////////////////8/AAAA4P//////////////////////DwAAAAAAAOD//////w8AAAAAAID/////HwAAAAD///////////////////////////8/A/z//////wMAAAAAAP//////////////////fwAAAMD//////////////////////x8AAAAAAADA//////8fAAAAAAAA/////z8AAAAA/v//////////////////////////fwb4//////8HAAAAAAD+//////////////////8AAACA//////////////////////8/AAAAAAAAgP//////PwAAAAAAAP7///9/AAAAAPz//////wH///////////////////8M8P//////BwAAAAAA/P//////////////////AQAAAP//////////////////////fwAAAAAAAAD//////38AAAAAAAD8//////////////////8D/v//////////////////GeD//////w8AAAAAAPz//////////////////wMAAAD+//////////////////////8AAAAAAAAA/v//////AAAAAAAA+P//////////////////B/z/////////////5////zPA//////////////////////////////////8HAAAA/P//////////////////////AQAAAAAAAPz//////wEAAAAAAPD//////////////////w/4/////////////8////9ngP//////////////////////////////////DwAAAPj//////////////////////wMAAAAAAAD4//////8DAAAAAADg//////////////////8f8P////////////+f////zwD//////////////////////////////////x8AAAAA//////////////////////8HAAAAAAAA8P//////BwAAAAAAwP//////////////////P+D/////////////P////58B/v////////////////////////////////8/AAAAAP7/////////////////////DwAAAAAAAOD//////w8AAAAAAID//////////////////3/A/////////////3/+//8/A/z/////////////////////////////////fwAAAAD8/////////////////////x8AAAAAAADA//////8fAAAAAAAA////////////////////gP//AQAAwP///////P//f/7///////////////////////////////////8AAAAA+P////////////////////8/AAAAAAAAgP//////PwAAAAAAAP7//////////////////wH//wMAAID///////n////8////////////////////////////////////AQAAAPD/////////////////////fwAAAAAAAAD//////38AAAAAAAD8//////////////////8D/v/n//8////////z////+f///////////////////////////////////wMAAADg//////////////////////8AAAAAAAAA/v//////AAAAAAAA+P//////////////////B/z/z///f/7/////BwAAAPD/////////////////////////fwAAAAD///8HAAAAwP//////////////////////AQAAAAAAAPz//////wEAAAAAAPD//////////////////w/4/5/////8/////w8AAADg//////////////////////////8AAAAA/v//DwAAAID//////////////////////wMAAAAAAAD4//////8DAAAAAADg//////////////////8f8P8/////+f//////////////////////////////////////8f//f/z//x8AAAAA//8PAAAA/v////////////8HAAAAAAAA8P//////BwAAAAAAwP//////////////////P+D/f/7///P//////////////////////////////////////+P////4//8/AAAAAP7/HwAAAPz/////////////DwAAAAAAAOD//////w8AAAAAAID//////////////////3/A///8///n///////////////////////////////////////H////8f//fwAAAAD8/z/////5/////////////x8AAAAAAADA//////8fAAAAAAAA////////////////////gP//+f//z///////////////////////////////////////j////+P///8AAAAA+P9//v//8/////////////8/AAAAAAAAgP//////PwAAAAAAAP7/////////////PwAAAAD///P//5///////////////////////////////////////x/////H////AQAAAPD///z//+f/////////////fwAAAAAAAAD//////38AAAAAAAD8/////////////38AAAAA/v////8///////////////////////////////////////8//v//j////wMAAADg///5///P//////////////8AAAAAAAAA/v//////AAAAAAAA+P//////////////AAAAAPz/////f/7/////////////////////////////////////f/z//x////8HAAAAwP//8///n///////////////AQAAAAAAAPz///8A4AEAAAAAAPD//////////////wEAAAD4///////8///////////////////////////////////////9//8//v//DwAAAID//+f//z///////////////wMAAAAAAAD4////AcADAAAAAADg//////////////8DAAAA8P//////+f//////////////////////////////////////////f/z//x8AAAAA///P//9//v////////////8HAAAAAAAA8P///wOABwAAAAAAwP//////////////BwAAAOD///////P////////////////////////////////////////////4//8/AAAAAP7/n/////z/////////////DwAAAAAAAOD//////w8AAAAAAID//////////////w8AAADA///////n////////////////////////////////////////////8f//fwAAAAD8/z///////////////////x8AAAAAAADA//////8fAAAAAAAA//////////////8fAAAAgP//////z////////////////////////////////////////////+P///8AAAAA+P9//v////////////////8/AAAAAAAAgP//////PwAAAAAAAP7/////////////PwAAAAD///P//5/////////////////////////////////////////////H////AQAAAPD///z/////////////////fwAAAAAAAAD//////38AAAAAAAD8/////////////38AAAAA/v/n//8/////////////////////////////////////////////j////wMAAADg///5//////////////////8AAAAAAAAA/v//fwDwAAAAAAAA+P//////////////AAAAAPz/z///f/7//////////////////////////////////////////x////8HAAAAwP//8///////////////////AQAAAAAAAPz///8A4AEAAAAAAPD//////////////wEAAAD4/5/////8///////////////////////////////////////9//8//v//DwAAAID//+f//////////////////wMAAAAAAAD4////AcADAAAAAADg//////////////8DAAAA8P8/fwD8+f//////////////////////////////////////8f//f/z//x8AAAAA///P//////////////////8HAAAAAAAA8P///wOABwAAAAAAwP//////////////BwAAAOD/f/4A+PP//////////////////////////////////////+P////4//8/AAAAAP7/n/////z/////////////DwAAAAAAAOD///8HAA8AAAAAAID//////////////w8AAADA///8AfDn///////////////////////////////////////H////8f//fwAAAAD8/z/////5/////////////x8AAAAAAADA////DwAeAAAAAAAA//////////////8fAAAAgP//+QPgz///////////////////////////////////////j38A/OP///8AAAAA+P9//v//8/////////////8/AAAAAAAAgP///x8APAAAAAAAAP7/////////////PwAAAAD///MHwJ///////////////////////////////////////x//APjH////AQAAAPD///z//+f/////////////fwAAAAAAAAD///8/AHgAAAAAAAD8/////////////38AAAAA/v/n//8///////////////////////////////////////8//gHwj////wMAAADg///5A+DP//////////////8AAAAAAAAA/v//fwDwAAAAAAAA+P//////////////AAAAAPz/z///f/7/////////////////////////////////////f/wD4B////8HAAAAwP//8wfAn///////////////AQAAAAAAAPz///8A4AEAAAAAAPD//////////////wEAAAD4/5/////8///////////////////////////////////////4B8A//v//DwAAAID//+cPgD///////////////wMAAAAAAAD4////AcADAAAAAADg//////////////8DAAAA8P8/////+f//////////////////////////////////////8f//f/z//x8AAAAA///PHwB//v////////////8HAAAAAAAA8P///wOABwAAAAAAwP//////////////BwAAAOD/f/7//////////////////////////////////////////+P////4//8/AAAAAP7/nz8A/vz/////////////DwAAAAAAAOD///8HAA8AAAAAAID///////8PgP///w8AAADA///8///////////////////////////////////////////H////8f///////x/8/z/////5/////////////x8AAAAAAADA//////8fAAAAAAAA////////HwD///8fAAAAgP//+f//////////////////////////////////////////j/////f///////8/+P9//v//8/////////////8/AAAAAAAAgP//////PwAAAAAAAP7//////z8A/v//PwAAAAD///P//////////////////////////////////////////x////////////////////z//+f/////////////fwAAAAAAAAD//////38AAAAAAAD8//////9/APz//38AAAAA/v/n//////////////////////8HAAAAAADw/38AAADA//8//v/////////////////5///P////////////////////////////////AAAAAAAA+P///////wD4////AAAA+P//z///////////////////////BwAAAAAA8P//AAAAgP//f/z/////////////////////n////////////////////////////////wEAAAAAAPD//////////////wEAAPD//5///////////////////////w8AAAAAAOD//wEAAAD////4/////////////////////z////////////////////////////8fAPwDAAAAAADg/wDg//////////8DAADg//8/////+f////////////////8PAAAAAADg//8DAAAA/v//8f////////////////////9//v//////////////////////////PwD4BwAAAAAAwP8BwP8B8P//////////////f/7///P/////////////////HwAAAAAAwP//BwAAAPz//+P///////////////////////wAAAAAAAD4/////////////////38A8A8AAAAAAID/A4D/A+D////////////////8///n/////////////////x8AAAAAAMD//w8AAAD4///H///////////////////////5AQAAAAAA8P////////////////////8fAAAAAAAA/wcA/wfA////////////////+f//z////////////x8AAPA/AAAAAACA//8fAAAA8P//j/////f/////////////////8wMAAAAAAOD/////////////////////PwAAAAAAAP4PAP4PgP////////////////P//5////////////8/AADgPwAAAAAAgP//PwAAAOD//x/////H/////////////////+cHAAAAAADA/////////////////////38AAAAAAAD8HwD8HwADAAD+///////////n//8/////////////fwAAwH8AAAAAAAD//38AAADA//8//v//j//////////////5///PDwAAAAAAgP//////////////////////AAAAAAAA+D8A+D8ABgAA/P//////////z///f/7///////////8AAIB/AAAAAAAA////AAAAgP//f/z//x//////////////8///nx8AAAAAAAD//////////////////////wEAAAAAAPB/APB/AAwAAPj//////////5/////8////////////AQAA/wAAAAAAAP7//wEAAAD////4//8//v///////////+f//z8/AAAAAAAA/v////////////////////8DAAAAAADg/wDg/wAYAADw//////////8/AAAA+P///////////wMAAP4AAAAAAAD+//8DAAAA/v//8f//f/z////////////P//9/fgAAAAAAAPz/////////////////////BwAAAAAAwP8BwP8BMAAA4P//////////fwAAAPD///////////8HAAD8AQAAAAAA/P//BwAAAPz//+P////4////////////n/////wAAAAAAAD4////AwAAAAAAAOD//38A8P//////////A4D/A2AAAMD/////////////////////////////DwAA+AEAAAAAAPz//w8AAAD4///H////8f///////////z/////5AQAAAAAA8P///wcAAAAAAADA////AOD//////////wcA/wfAAACA/////////////////////////////x8AAPADAAAAAAD4//8fAAAA8P//DwAAAOD///////////9//v//8wMAAAAAAOD/AcAPAAAAAAAAgP///wHA//////////8PAP4PgAEAAP////////////////////////////8/AADgAwAAAAAA8P//PwAAAOD//x8AAADA//////////////z//+cHAAAAAADA/wOAHwAAAAAAAAD/////////////////////HwADAAD+//////////////9/AADA////////fwAAwAcAAAAAAPD//38AAADA//////////////////////8BAADADwAAAAAAgP8HAD8AAAAAAAAA/v///////////////////z8ABgAA/P///////////////wAAgP////////8AAIAHAAAAAADg////AAAAgP//////////////////////AwAAgB8AAAAAAAD///9/AAAAAAAAAPz///////////////////9/AAwAAPj///////////////8BAAD/////////AQAADwAAAAAA4P///wEAAAD///////////////////////////8/AAAAAAAA/v///wAAAAAAAAD4/////////////////////wAYAADw////////////////AwAA/v//AAAAAAIAAA4AAAAAAMD///8DAAAA/v//////////////////////////fwAAAAAAAPz///8BAAAAAAAA8P////////////////////8BMAAA4P///////////////wcAAPz//wEAAAAEAAAcAAAAAADA////BwAAAPz///////////////////////////8AAAAAAAD4////AwAAAAAAAOD/////////////////////A2AAAMD///////////////8PAAD4//8DAAAACAAAOAAAAAAAgP///w8AAAD4////////////////////////////AQAAAAAA8P///wcAAAAAAADA/////////////////////wfAAACA////////////////HwAA8P//BwAAABAAAHAAAAAAAID///8fAAAA8P///////////////////////////wMAAAAAAOD///8PAAAAAAAAgP//////////DwD+AAD+//8PgAEAAP///////////////z8AAOD//w8AAAAgAABgAAAAAAAA////PwAAAOD///////////////////////////8HAAAAAADA////HwAAAAAAAAD//////////x8A/AEA/P//HwADAAD+//////////////9/AADA//8fAAAAQAAAwAAAAAAAAP///38AAADA////////////////////////////DwAAAAAAgP///z8AAAAAAAAA/v////////8/APgDAPj//z8ABgAA/P///////////////wAAgP//PwAAAIAAAIABAAAAAAD+////AAAAgP///////////////////////////x8AAAAAAAD///9/AAAAAAAAAPz/////////////BwDw//9/AAwAAPj///////////////8BAAD//38AAAAAAQAAAQAAAAAA/v///wEAAAD///////////////////////////8/AAAAAAAA/v///wAAAAAAAAD4/////////////w8A4P///wAYAADw////////////////AwAA/v//AAAAAAIAAAIAAAAAAPz///8DAAAA/v//////////////////////////fwAAAAAAAPwfAPwBAAAAAAAA8P////////////////////8BMAAA4P///////////////wcAAPz//wEAAAAEAAAEAAAAAAD8DwD+BwAAAPz///////////////////////////8AAAAAAAD4PwD4AwAAAAAAAOD/////AcAHAP//////////A2AAAMD///////////////8PAAD4//8DAAAACAAACAAAAAAA+B8A/A8AAAD4////////////////////////////AQAAAAAA8H8A8AcAAAAAAADA/////wOADwD+/////////wfAAACA////////////////HwAA8P//BwAAABAAABAAAAAAAPg/APgfAAAA8P///////////////////////////wMAAAAAAOD///8PAAAAAAAAgP////8HAB8A/P////////8PgAEAAP///////////////z8AAOD//w8AAAAgAAAgAAAAAADwfwDwPwAAAOD///////////////////////////8HAAAAAADA////HwAAAAAAAAD///////8/APj//x8A////HwADAAD+//////////////9/AADA//8fAAAAQAAAQAAAAAAA8P8A4H8AAADA//////////////////////8AAP7/DwAAAAAAgP///z8AAAAAAAAA/v//////fwDw//8/AP7//z8ABgAA/P///////////////wAAgP//PwAAAIAAAIAAAAAAAOD/AcD/AAAAgP//////////////////////AQD8/x8AAAAAAAD///9/AAAAAAAAAPz///////8A4P//fwD8//9/AAwAAPj///////////////8BAAD//38AAAAAAQAAAQAAAADA/wOA/wEAAAD//////////////////////wMA+P8/AAAAAAAA/v///wAAAAAAAAD4////////AcD///8A+P////8fAADw////////////////AwAA/v//AAAAAAIAAAIAAAAAgP8HAP8DAAAA/v////////////////////8HAPD/fwAAAAAAAPz///8BAAAAAAAA8P//PwD4/wOA////AfD/////PwAA4P///////////////wcAAPz//wEAAAAEAAAEAAAAAAD/DwD+BwAAAPz/////////////////////DwDg//8AAAAAAAD4////AwAAAAAAAOD//38A8P8HAP///////////38AAMD///////////////8PAAD4//8DAAAACAAAGAAAAAAA/h8A/A8AAAD4////////////////////////////AQAAAAAA8P///wcAAAAAAADA////AOD/DwD+////////////AACA////////////////HwAA8P//BwAAABAAADAAAAAAAPw/APgfAAAA8P///////////////////////////wMAAAAAAOD///8PAAAAAAAAgP///////x8A/P///////////wEAAP///////////////////////w8AAAAgAABgAAAAAADwfwDwPwAAAOD///////////////////////////8HAAAAAADA////HwAAAAAAAAD///////8/APj/AcD///////8DAAD+//////////////////////8fAAAAQAAAwAAAAAAA4P8A4H8AAADA////////////////////////////DwAAAAAAgP///z8AAAAAAAAA/v//////fwDw/wOA////////BwAA/P//////////////////////PwAAAIAAAIABAAAAAMD/////AAAAgP///////////////////////////x8AAAAAAAD///9/AAAAAAAAAPz///////////8HAP///////w8AAPj//////////////////////38AAAAAAQAAAwAAAACA/////wEAAAD///////////////////////////8/AAAAAAAA/v///wAAAAAAAAD4////////AAD+////////BwAQAADw////////////////////////AAAAAAIAAAYAAAAAAP////8DAAAA/v///////////////38A8P//////fwAAAAAAAPz///8BAAAAAAAA8P///////wEA/P///////w8AIAAA4P///////////////////////wEAAAAEAAAMAAAAAAD+////BwAAAPz/////////////////AOD///////8AAAAAAAD4////AwAAAAAAAOD///////8DAPj///////8fAEAAAMD///////////////////////8DAAAACAAAOAAAAAAA/P///w8AAAD4/////////////////wHA/////////////////////wcAAAAAAADA////////BwDw////////PwCAAACA////////////////////////BwAAABAAAHAAAAAAAPD///8fAAAA8P//////////////B8D///////////////////////8PAAAAAAAAgP///////w8A4P///////38AAAEAAP///////////////////////w8AAAAgAADgAAAAAADg/////////////////////////w+A//////////////////////////////////////////////////////////8DAAD+AOD///////////////////8fAAAAQAAAwAEAAAAAwP////////////////////////8fAP///////////////////////////////////////////////////////////////wHA////////////////////PwAAAIAAAIADAAAAAID/////////////////////////PwD+//////////////////////////////////////////////////////////////8DgP///////////////////38AAAAAAQAABwAAAAAA/////////////////////////38A/P//////////////////////////////////////////////////////////////////////////////////////AAAAAAIAAA4AAAAAAP7/////////////////////////////////////////////////////////////////////////////////////////////BwD///////////////////////8HAAA8AAAAAAD8/////////////////////////////////////////////////////////////////////////////////////////////w8A/v//////////////////////////fwAAAAAA+P////////////////////////////////////////////////////////////////////////////////////////////8fAPz///////////////////////////8AAAAAAOD/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AQAAAADA/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wMAAAAAgP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8HAAAAAAD/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////DwAAAAD8/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////x8AAADw//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9/AADg/////////////////////////////////////////////////////////////////////wE=')
function pass(x,z){
 let i=Math.round(z)*801+Math.round(x)
 return x>3&&x<797&&z>3&&z<437&&(passBits.charCodeAt(i>>3)&1<<(i&7))&&!(broken&&x>=345.5&&x<=454.5&&z>=340.5&&z<=379.5)
}
function freeLine(u,x,z){
 let n=Math.ceil(Math.hypot(x-u.x,z-u.z)*3)
 for(let i=1;i<=n;i++)if(!pass(u.x+(x-u.x)*i/n,u.z+(z-u.z)*i/n))return false
 return true
}
function friendly(u,b){
 let x=b.x-u.x,z=b.z-u.z,d=x*x+z*z||1
 return units.some(q=>{
 if(q===u||q.t!==u.t||!q.route&&q.type!=='mech'||q.hp<=0)return false
 let k=((q.x-u.x)*x+(q.z-u.z)*z)/d
 return k>0&&k<1&&(q.x-u.x-x*k)**2+(q.z-u.z-z*k)**2<(q.r+.15)**2})
}
function trooper(u,dt){
 let a=u.route,n=a.length-1,i=Math.min(u.i,n),best=Infinity,target,blocked=false,near=[],lead=u
 for(let b of units){
 if(b===u||b.hp<=0)continue
 let d=Math.hypot(b.x-u.x,b.z-u.z)
 if(b.route&&d<5)near.push(b)
 if(b.squad===u.squad&&b.route===a&&b.tag<lead.tag)lead=b
 if(b.t===u.t||d-b.r>50||d>=best||b.type==='mech'&&!canSee(u,b)||!clear(u,b,1.6))continue
 if(friendly(u,b)){blocked=true;continue}
 best=d;target=b
 }
 if(target){
 u.group.rotation.y=Math.atan2(target.x-u.x,target.z-u.z)
 if(u.cd<=0){hit(u,target,9);u.cd=1.3;u.lastShot=time}
 if(best-target.r<40)return
 }
 let m=Infinity
 for(let j=i;j<=Math.min(n,i+7);j++){let d=(u.x-a[j][0])**2+(u.z-a[j][1])**2;if(d<m){m=d;u.i=j}}
 u.stall=u.i>i?0:(u.stall||0)+dt;if(u.stall>1)u.merge=i+15; i=u.i
 let [px,pz]=a[Math.max(0,i-4)],[qx,qz]=a[Math.min(n,i+5)],dx=qx-px,dz=qz-pz,L=Math.hypot(dx,dz)||1
 let side=u.slot||((u.squad%2)?1:-1),spread=blocked&&!target?7:target?5:3.6
 let off=i<u.merge?0:lead===u&&!blocked?0:side*spread
 let j=Math.min(n,i+5)
 while(j>i&&!freeLine(u,...a[j]))j--
 let [x,z]=a[j]
 while(Math.abs(off)>.1&&(!freeLine(u,x-dz/L*off,z+dx/L*off)||!freeLine({x,z},x-dz/L*off,z+dx/L*off)))off-=Math.sign(off)*Math.min(.9,Math.abs(off))
 x-=dz/L*off;z+=dx/L*off
 let speed=lead===u?6:Math.max(3,Math.min(8,6+(lead.i-i-(Math.abs(off)<2?(u.slot<0?3:6):2))*.65))
 let step=Math.min(speed*dt,Math.hypot(x-u.x,z-u.z)),ang=Math.atan2(z-u.z,x-u.x)
 for(let turn of [0,.48,-.48,.95,-.95,1.46,-1.46]){
 let X=u.x+step*Math.cos(ang+turn*side),Z=u.z+step*Math.sin(ang+turn*side)
 if(!freeLine(u,X,Z)||near.some(b=>(X-b.x)**2+(Z-b.z)**2<2.2**2))continue
 u.x=X;u.z=Z;break
 }
}

function tick(dt){
if(end)return;time+=dt;if(!lab&&time>=next&&units.length<240){wave();next=time+(seq%18?1.15:10)}
for(let f of fx)if((f.age-=dt)<=0){scene.remove(f.l);f.l.geometry.dispose()}fx=fx.filter(f=>f.age>0)
for(let u of units){if(u.hp<=0||lab&&u!==player&&u!==rival)continue;let ox=u.x,oz=u.z;if(u===player)sync17();else u.cd-=dt
if(u===player){let k=(a,b)=>Number(!!keys[a])-Number(!!keys[b]),x=k('d','a'),z=k('s','w'),s=mobility26(u)*(!empty35&&keys.shift&&mobility26(u)===1?16:8)*dt/(Math.hypot(x,z)||1)
if(view===2)drive(dt,x,z);else{power35(dt,!empty35&&keys.shift&&mobility26(u)===1&&(x||z)?20:0);let right=x,back=z;x=right*Math.cos(yaw)+back*Math.sin(yaw);z=-right*Math.sin(yaw)+back*Math.cos(yaw);if(legal(u.x+x*s,u.z))u.x+=x*s;if(legal(u.x,u.z+z*s))u.z+=z*s
let theta=Math.atan2(aim.x-u.x,aim.z-u.z);u.group.rotation.y=theta
cancelShot()}}
else if(u===rival){if(!lab){if(!(time<u.stun))think(u,dt)}else u.group.rotation.y=-Math.PI/2}
else if(u.type==='bot')trooper(u,dt)
else if(u.type==='tower'&&u.t){
 let target=null,best=range21(u)
 for(let b of units){
 if(b.t===u.t||b.hp<=0)continue
 let d=dist(u,b)
 if(d>range21(u)||(b!==player&&d>best)||!towerSight22(u,b))continue
 target=b;best=d;if(b===player)break
 }
 u.focus22=target
 if(target&&u.cd<=0){hit(u,target,16);u.cd=3}
}
else{let best=range21(u),target=null
for(let b of units){if(b.t===u.t||b.hp<=0)continue;let dist=Math.hypot(b.x-u.x,b.z-u.z)-b.r;if(dist<best&&(b.type!=="mech"||canSee(u,b))&&clear(u,b,u.route?1.6:8)){target=b;best=dist}}
if(target){if(u.cd<=0){hit(u,target,u.route?9:16);u.cd=u.route?1.3:1}}
}
if(u.legs&&!(u===player&&view===2)){u.walk=(u.walk||0)+Math.hypot(ox-u.x,oz-u.z);u.legs.forEach((q,i)=>q.rotation.x=Math.sin(u.walk*1.3+i*Math.PI)*.28);u.gun.position.z=2.7-Math.max(0,u.cd-3.6)}
u.group.position.set(u.x,u===player?jump:0,u.z);if(u.legs)pose27(u,dt)}
if(lab26)shoot27();if(duel)counterFire();fly(dt);for(let u of units)if(u.hp<=0){death19(u);if(u===player||u===rival){if(u===rival)brain={};else{resetMoves();velocity.set(0,0,0)};u.x=lab23&&u===rival?Math.min(444,player.x+(armed24?11:9)):lane14?lane14.x+(u.t?85:0):lab?(u.t?444:354):(u.t?713:87);u.z=lane14?lane14.z:lab?61:220;restore26(u);u.hp=u.max;u.cd=3;if(u===player)reset17(3)}else{if(u.type==='hq')end=u.t?'藍方勝利':'紅方勝利';scene.remove(u.group)}}units=units.filter(u=>u.hp>0)}
function pulse(t,peak,end){
 if(t<=0||t>=end)return 0
 let u=t<peak?t/peak:(end-t)/(end-peak)
 return u*u*(3-2*u)
}
const Vec=T.Vector3,upAxis=new Vec(0,1,0),velocity=new Vec(),rig10=new T.Group()
player.group.add(rig10)
for(let child of [...player.group.children])if(child!==rig10&&!player.legs.includes(child))rig10.add(child)
let fp=false,ads=false,zoom=0,heavy=true,kick=2,firedBig=true,spread=.006,phase10=0
function armor(i,cos,h){
 const rating=[80,35,42,37,42,37][i]
 const result=cos<.35?'跳彈':(h?95:44)*cos>=rating?'穿透':'未穿透'
 return [result,result==='穿透'?(h?50:20):0]
}
let shells=[],bursts=[],weight10=0
const bodyParts=['胸甲','頭部','左腿','左臂','右腿','右臂']
for(let u of [player,rival])u.group.traverse(q=>{
 if(!q.isMesh)return
 let side=q.position.x>0?4:2
 q.userData.zone=u.legs.includes(q.parent)?(q.parent.position.x>0?4:2):Math.abs(q.position.x)>1.45?side+1:q.position.y>=7.8?1:0
 q.material=q.material.clone()
})
function flashAt(p,size,color){
 let m=new T.Mesh(new T.IcosahedronGeometry(size,0),new T.MeshBasicMaterial({color,transparent:true}))
 scene.add(m);m.position.copy(p);bursts.push({m,t:0})
}
function launch(u,o,axis,h){if(!u.parts[h?5:3])return;
 let line=path([[0,0],[0,0]],h?0xffad47:0xfff7be,0)
 line.frustumCulled=false;line.visible=false
 shells.push({u,o,axis,h,line,left:320})
 flashAt(o.clone().addScaledVector(axis,Math.min(4,cast(o,axis,4,false,u).max)),h?.95:.5,0xffde84)
 u.cd=3;u.exposed=time+3
 if(u===player){expose35=time+.65;if(h)heavyAt17=time+3;else lightAt17=time+(--ammo17?gap17:reload17);sync17();sound14(h?'heavy':'light');result='飛行中';until=time+2;kick=0;firedBig=h;spread+=h?.025:.007}
}
function fly(dt){
 for(let s of shells){
 let step=Math.min(s.left,dt*180),r=cast(s.o,s.axis,step,false,s.u),b=r.target
 s.left-=r.max;s.o.copy(r.p)
 s.line.geometry.setFromPoints([s.o.clone().addScaledVector(s.axis,-Math.min(24,320-s.left)),s.o]);s.line.visible=true
 if(!b&&r.max>=step&&s.left>.001)continue
 let msg='未命中'
 let through35=Infinity
 if(b===player&&guard35(-s.axis.x,-s.axis.z,r.p)){
 through35=absorb35(s.h?270:108);flashAt(r.p,1.4,0x71eaff)
 }
 if(!through35){msg=dur35?'盾牌格擋':'盾牌破碎';incoming16(-s.axis.x,-s.axis.z,0,msg)}else if(b){
 let loss=s.h?125:60
 if(b.type==='mech'){
 let part=r.face.object,zone=part.userData.zone
 let normal=r.face.face.normal.clone().transformDirection(part.matrixWorld)
 let [outcome,dmg]=armor(zone,Math.abs(normal.dot(s.axis)),s.h)
 loss=Math.min(dmg*5.4,through35)
 msg=(through35<Infinity?'盾牌破碎 · ':'')+bodyParts[zone]+' '+(damage26(b,zone,loss)?'摧毀':outcome)
 b.impact={part,h:s.h,t:0,sign:Math.sign(part.position.x)}
 }else msg='命中'
 loss=Math.max(0,Math.min(b.hp,loss));if(s.u===player&&loss>0&&(b!==rival||canSee(player,rival))){pop14(r.p,loss);sound14('hit')}if(b===player&&loss>0&&loss>=b.hp)fatal19={point:r.p.clone(),dir:s.axis.clone().negate(),label:'敵機砲擊 · '+msg}
 if(b===player)incoming16(-s.axis.x,-s.axis.z,loss,msg);b.hp-=loss;msg+=' −'+Math.round(loss)
 if(b===rival&&!canSee(player,rival))msg='未確認'
 }else if(s.left>.001)msg='掩體阻擋'
 if(lab26&&s.u===rival)$('notice27').textContent=msg; if(duel&&s.u===rival){if(b===player)dHits++;dLast=msg} if(s.u===player){result=msg;until=time+1.4}
 if(b||s.left>.001)flashAt(r.p,s.h?1.8:.9,0xff953e)
 fx.push({l:s.line,age:.08});s.left=0
 }
 shells=shells.filter(s=>s.left>0)
 for(let f of bursts){f.t+=dt;f.m.scale.setScalar(.4+f.t*4);f.m.material.opacity=Math.max(0,1-f.t/.32);if(f.t>=.32){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose()}}
 bursts=bursts.filter(f=>f.t<.32)
 for(let b of [player,rival]){
 let v=b.impact;if(!v)continue
 let {t,h,part,sign}=v,w=pulse(t,h?.17:.105,h?1.04:.56)
 b.group.rotation.x=(h?.39:.125)*w;b.group.rotation.z=sign*(h?.16:.055)*w
 b.group.position.y=(b===player?jump:0)-(h?.54:.18)*pulse(t,.19,h?.91:.49)
 part.material.emissive.setHex(0xffdc85).multiplyScalar(Math.max(0,1-t/.41)*3)
 v.t+=dt;if(t>1.05)b.impact=null
 }
}
function cast(o,d,max,ignoreHidden,source=player){
 let face=null

 let r=new T.Ray(o,d),q=new Vec(),box=new T.Box3(),target=null
 function check(x,z,w,h,l,b){
 box.min.set(x-w/2,0,z-l/2);box.max.set(x+w/2,h,z+l/2)
 if(r.intersectBox(box,q)&&o.distanceTo(q)<max){max=o.distanceTo(q);target=b}}
 for(let b of blocks)check(b.x,b.z,b.width,b.height,b.depth,null)
 for(let b of units)if(b.t!==source.t&&b.hp>0&&(!ignoreHidden||b.group.visible)&&(!lab||b.type==='mech')){
 if(b.type==='mech'){
 b.group.updateMatrixWorld(true)
 let strike=new T.Raycaster(o,d,0,max).intersectObject(b.group,true).find(r=>r.object.visible)
 if(strike&&strike.distance<max){face=strike;max=strike.distance;target=b}
 }else check(b.x,b.z,b.r*2,b.route?2.7:18,b.r*2,b)
 }
 if(d.y<0&&-o.y/d.y<max){max=-o.y/d.y;target=null}
 return {face,p:r.at(max,new Vec()),target,max}
}
function pilotCam(){
 let base=new Vec(player.x+lean*Math.cos(yaw),7.8+jump-duck-drop27(player)-.65*Math.max(0,drop27(player)-2),player.z-lean*Math.sin(yaw)),offset=fp?new Vec(0,.7,0):new Vec(2.4+1.2*zoom,1.6-.55*zoom,8-1.8*zoom).applyAxisAngle(upAxis,yaw)
 let len=offset.length(),dir=offset.normalize()
 for(let i=.25;i<len;i+=.25){let p=base.clone().addScaledVector(dir,i);if(blocks.some(o=>o.height>p.y&&Math.abs(o.x-p.x)<o.width/2+.2&&Math.abs(o.z-p.z)<o.depth/2+.2)){len=i-.2;break}}
 player.group.visible=!fp&&len>2
 cam.position.copy(base).addScaledVector(dir,len);cam.rotation.set(pitch-(fp?0:.21-.15*zoom),yaw,0,'YXZ');cam.fov=60-10*zoom+8*power30*(1-zoom);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 aim.copy(cast(cam.position,cam.getWorldDirection(new Vec()),320,true).p)
}
let jump=0,vy=0,duck=0,lean=0,burst=null,recover=0,readySide=0,readyRam=0,taps={}
function resetMoves(){raised35=false;power30=0;boost30=false;clear23();
 jump=vy=duck=lean=recover=0;burst=null;taps={}
 player.legs.forEach(l=>l.scale.y=1)
}
function action(k){if(raised35&&k!=="g")return;if(mobility26(player)<1||cut23)return;
 if(view!==2||paused||end)return
 if(k===' '&&!burst&&!jump&&!vy&&time>=recover&&!keys.c){vy=16;return}
 if(jump||vy||burst||time<recover||keys.c)return
 let ram=k==='g'
 if(k==='a'||k==='d'){
 let now=performance.now(),gap=now-(taps[k]??-1000);taps[k]=now
 if(gap>280||time<readySide)return
 taps[k]=-1000
 }else if(!ram||time<readyRam)return
 let dir=new Vec(ram?0:k==='a'?-1:1,0,ram?-1:0).applyAxisAngle(upAxis,yaw)
 burst={dir,ram,left:ram?20:8}
 if(ram)readyRam=time+6;else readySide=time+3
 velocity.set(0,0,0)
}
function maneuver(dt,target){
 let u=player;boost30=false
 if(vy||jump){
 jump+=vy*dt-(32/3)*dt*dt;vy-=(64/3)*dt
 if(jump<=1e-7&&vy<0){jump=vy=0;recover=time+.14;velocity.clampLength(0,!empty35&&!raised35&&keys.shift&&keys.w?28:8)}
 }
 let damp=1-Math.exp(-14*dt)
 duck+=((keys.c&&mobility26(player)===1&&!jump&&!burst?2.2:0)-duck)*damp
 let side=burst||jump?0:1.65*(Number(!!keys.e)-Number(!!keys.q))
 lean+=(side-lean)*damp
 if(burst){
 let {dir,ram}=burst,step=Math.min(burst.left,dt*(ram?25:20))
 while(step>1e-6){
 let s=Math.min(.2,step),x=u.x+dir.x*s,z=u.z+dir.z*s
 let gap=dist(u,rival),forward=(rival.x-u.x)*dir.x+(rival.z-u.z)*dir.z
 if(rival.hp>0&&gap<6.5&&clear(u,rival,5)&&((ram&&gap<=6.2&&(gap<.25||forward>=0))||(Math.hypot(rival.x-x,rival.z-z)<(ram?6.2:5.7)&&forward>0))){
 if(ram){
 let guarded=raised35&&canGuard35()&&keys.f;player.hp=Math.max(0,player.hp-(guarded?absorb35(60):60));let before=rival.hp;rival.hp=Math.max(0,before-(guarded?110:135));sound14('ram');pop14(new Vec(rival.x,7,rival.z),before-rival.hp);ramUntil=time+2.5;ramMsg='衝撞 −'+(before-rival.hp)+' ｜ 敵機 HP '+before+' → '+rival.hp+(rival.hp?'':' 擊毀');rival.stun=time+.6
 for(let i=0;i<24;i++){let X=rival.x+dir.x*.25,Z=rival.z+dir.z*.25;if(!legal(X,Z))break;rival.x=X;rival.z=Z}
 result=ramMsg;until=time+1;flashAt(new Vec(x,4,z),2,0xffae44)
 }
 burst.left=0;break}
 if(!legal(x,z)){burst.left=0;break}
 u.x=x;u.z=z;step-=s;burst.left-=s
 }
 if(burst.left<1e-5){burst=null;recover=time+(ram?.55:.15)}
 }else if(time>=recover){
 let sprint=!raised35&&!empty35&&mobility26(u)===1&&keys.shift&&!keys.c&&!keys.q&&!keys.e
 boost30=!!(sprint&&((keys.w&&!keys.s)||(jump&&!keys.a&&!keys.d&&!keys.s)))
 if(boost30){
  if(target.lengthSq()<.001)target.set(0,0,-1).applyAxisAngle(upAxis,yaw)
  target.setLength(jump?34:28)
 }else target.multiplyScalar(mobility26(u)*(keys.c?.45:sprint?1.75:1))
 let accel=boost30?(jump?65:54):jump?6:velocity.length()>9?58:keys.c?15:!keys.w&&!keys.a&&!keys.s&&!keys.d?12:sprint?10:5
 velocity.add(target.sub(velocity).clampLength(0,accel*dt))
 let n=Math.max(1,Math.ceil(velocity.length()*dt/.3))
 for(let i=0;i<n;i++)for(let k of ['x','z']){let p=u[k];u[k]+=velocity[k]*dt/n;if(!legal(u.x,u.z)){u[k]=p;velocity[k]=0}}
 }
 if(!legal(u.x+lean*Math.cos(yaw),u.z-lean*Math.sin(yaw)))lean=0
}
function moveText(){
 let label=boost30?(ads?"全速瞄準推進":jump?'空中推進 '+jump.toFixed(1)+' m':'推進器衝刺'):burst?(burst.ram?'衝撞':'側移'):jump?'跳躍 '+jump.toFixed(1)+' m':time<recover?'回穩':duck>.4?'蹲伏':Math.abs(lean)>.2?'探身':raised35?'舉盾':keys.shift&&!empty35&&!ads?'加速':'行進'
 return label+'　側移 '+(readySide>time?(readySide-time).toFixed(1)+'s':'就緒')+'　衝撞 '+(readyRam>time?(readyRam-time).toFixed(1)+'s':'就緒')
}

function drive(dt,x,z){
 arms35()
 raised35=!!(keys.f&&canGuard35())
 if(raised35)queue23=0
 let u=player,target=new Vec(x*5,0,z*(z<0?8:4)).multiplyScalar(1/Math.max(1,Math.hypot(x,z))).applyAxisAngle(upAxis,yaw)
 if(!cut23)maneuver(dt,target);else boost30=false
 power35(dt,raised35?10:boost30||(!empty35&&keys.shift&&!keys.c&&!keys.q&&!keys.e&&mobility26(player)===1&&(x||z)&&!burst&&!cut23)?20:0)
 power30+=((boost30?Math.min(1,velocity.length()/19):0)-power30)*(1-Math.exp(-dt*11))
 u.group.rotation.y=yaw+Math.PI
 let speed=velocity.length()
 phase10+=Math.PI*speed*dt/(2.2+.225*speed)
 zoom+=(Number(ads)-zoom)*(1-Math.exp(-12*dt))
 spread+=((.006+.029*speed/8)-spread)*(1-Math.exp(-dt*3.5))
 pilotCam()
 let o=new Vec((heavy||sword23?-1.64:1.64)+lean,6+jump-duck-drop27(player),0).applyAxisAngle(upAxis,yaw).add(new Vec(u.x,0,u.z)),desired=aim.clone().sub(o).normalize(),local=desired.clone().applyAxisAngle(upAxis,-yaw-Math.PI)
 u.gun.quaternion.rotateTowards(new T.Quaternion().setFromUnitVectors(new Vec(0,0,1),local),dt*1.05)
 let axis=new Vec(0,0,1).applyQuaternion(u.gun.quaternion).applyAxisAngle(upAxis,yaw+Math.PI)
 $('ring').style.borderColor=axis.angleTo(desired)>.012?'orange':'white'
 let trigger=tap||(!heavy&&fire);tap=false;if(usable26()&&!sword23&&trigger&&!burst&&time>=recover&&u.cd<=0){
 let a=Math.random()*Math.PI*2,t=Math.sqrt(Math.random())*spread*error28(player)
 axis.add(new Vec(Math.cos(a)*t,Math.sin(a)*t,0).applyAxisAngle(upAxis,yaw)).normalize()
 launch(u,o,axis,heavy)
 }
 let h=firedBig,b=pulse(kick,h?.075:.055,h?.46:.29),a=pulse(kick-.025,h?.13:.105,h?.82:.55),brace=h?pulse(kick-.055,.155,.92):0
 rig10.rotation.set(-(h?.125:.065)*a,(h?-.055:-.036)*a,0,'YXZ')
 let pivot=new Vec(0,4.6,0)
 rig10.position.copy(pivot).sub(pivot.applyQuaternion(rig10.quaternion)).add(new Vec(0,-.17*brace,-.61*brace))
 u.gun.position.z=2.7-(h?.83:.455)*b;kick+=dt
 weight10+=(Math.min(1,speed/8)-weight10)*(1-Math.exp(-12*dt))
 rig10.position.x-=lean;rig10.position.y-=duck+.10*weight10*(1-.8*zoom)*Math.pow(Math.cos(phase10-.28),4)
 let dir=velocity.clone().normalize().applyAxisAngle(upAxis,-yaw)
 u.legs.forEach((l,j)=>{
 let f=(phase10/Math.PI+j)%2,w=f<=1?.5-f:(f-1)**2*(6-4*(f-1))-(f-1)-.5
 let lift=f<=1?0:Math.sin(Math.PI*f)**2*.46*weight10
 let move=w*(2.2+.225*speed)*Math.min(1,speed/3)
 l.scale.y=1-duck/4;l.position.y=4-duck+lift;l.rotation.set(dir.z*move/4*(1-power30)-power30*(j?.42:.68),0,-dir.x*move/4*(1-power30))
 })
 slash23(dt)
}

const originalFov=cam.fov
function frameCamera(){renderer.domElement.style.cursor=cursor34?'default':view===2&&!paused&&!end?'none':'crosshair';
 $('ring').hidden=view!==2
 if(view===2){cam.aspect=innerWidth/innerHeight;pilotCam();$('dot').style.left='50%';$('dot').style.top='50%';$('ring').style.width=$('ring').style.height=innerHeight*spread*error28(player)/Math.tan(cam.fov*Math.PI/360)+'px';return}
 resetMoves();cam.fov=originalFov;player.legs.forEach(l=>{l.position.y=4;l.rotation.z=0});player.group.visible=true;rig10.rotation.set(0,0,0);rig10.position.set(0,0,0);player.gun.quaternion.identity()

 let aspect=innerWidth/innerHeight;if(view===2){tx=player.x;tz=player.z}
 cam.aspect=aspect;cam.updateProjectionMatrix();let c=new T.Vector3(tx,view===2?5:0,tz),dir=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),r=radius
 if(view===2)for(let i=2;i<radius;i+=.7){let x=tx+dir.x*i,z=tz+dir.z*i,y=5+dir.y*i;if(blocks.some(o=>o.height>y&&Math.abs(o.x-x)<o.width/2+.3&&Math.abs(o.z-z)<o.depth/2+.3)){r=Math.max(2,i-1);break}}
 cam.position.copy(c).addScaledVector(dir,r);cam.lookAt(c);cam.updateMatrixWorld();ray.setFromCamera(mouse,cam)
 if(!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-6),aim))aim.set(player.x-Math.sin(yaw)*150,5,player.z-Math.cos(yaw)*150)
}
onresize=()=>renderer.setSize(innerWidth,innerHeight);onresize()
$('home').onclick=()=>{view=0;tx=400;tz=220;radius=Math.max(632,990*innerHeight/innerWidth);yaw=0;pitch=1.56}
$('pilot').onclick=()=>{view=2;radius=34;yaw=-Math.PI/2;pitch=0;velocity.set(0,0,0)}
$('focusB').onclick=()=>{view=1;tx=400;tz=95;radius=364;pitch=.91;yaw=-.28}
$('city').onclick=()=>{view=1;tx=418;tz=340;radius=256;pitch=.74;yaw=-.52}
$('lab').onclick=setupLab;$('leaves').onclick=()=>{shade=(shade+1)%3;$('leaves').textContent=['空地','單層','雙層'][shade]}
oncontextmenu=e=>e.preventDefault()
$('breakB').onclick=collapse;$('pause').onclick=()=>{$('pause').textContent=(cancelShot(),paused=!paused)?'繼續 P':'暫停 P'};$('speed').onclick=()=>{$('speed').textContent=(fast=fast===1?4:fast===4?12:1)+'×'}
let cursor34=false,relock34=false
function resume34(){
 if(!relock34||cursor34||view!==2||paused||end||replay19)return
 try{renderer.domElement.requestPointerLock?.()?.catch(()=>{})}catch{}
}
function release34(){
 cursor34=false
 if(view!==2||paused||end||replay19)relock34=false
 resume34()
}
onkeydown=e=>{
 if(e.code==='ControlRight'&&view===2&&!replay19&&!end){
  e.preventDefault()
  if(!cursor34&&!e.repeat){cursor34=true;relock34=!!document.pointerLockElement||relock34;cancelShot();if(document.pointerLockElement)document.exitPointerLock()}
  return
 }
 if(cursor34)return
 if(replay19){e.preventDefault();if(e.key===' ')stop19();return}if(win19){if(e.key.toLowerCase()==='r')location.reload();return}let k=e.key.toLowerCase();keys[k]=true;if(k===' '&&view===2)e.preventDefault();if(e.repeat)return;action(k);if(k==='r'){if(lab23)$('lab23').click();else if(lane14)training14(lane14);else if(ramLab)$('ramTest').click();else if(lab)setupLab(duel);else location.reload();return}if(k==='y'){if(view!==2)$('pilot').click();if(document.pointerLockElement)document.exitPointerLock();else try{renderer.domElement.requestPointerLock?.()?.catch(()=>{})}catch{};return}if(k==='v'){if(view!==2)$('pilot').click();fp=!fp}if(k==='3'&&!sword23)equip23(true);if((k==='1'||k==='2')&&sword23)equip23(false);if((k==='1'||k==='2')&&heavy!==(k==='2')){fire=tap=false;heavy=k==='2';sync17()}arms35();if(k==='m')cancelShot();if(k==='m'&&document.pointerLockElement)document.exitPointerLock();if(k==='t'&&!raised35&&!sword23&&lab&&player.cd<=0&&!paused)cannon(player,Math.PI/2);if(k==='f3'){e.preventDefault();debug=!debug}if(k==='l')routes.forEach((l,i)=>l.visible=i===4&&broken||i===5&&!broken?false:!l.visible);if(k==='p')$('pause').click();if(k==='m')view===2?$('home').click():$('pilot').click();if(k==='b')collapse()};onkeyup=e=>{if(e.code==="ControlRight"&&cursor34){e.preventDefault();release34()}keys[e.key.toLowerCase()]=false};onblur=()=>{cursor34=relock34=false;cancelShot();ads=false;fire=false;keys={}}
onmousemove=e=>{if(cursor34||replay19)return;if(view===2){if(!paused&&!end&&(document.pointerLockElement||e.target===renderer.domElement)){yaw-=e.movementX*.002;pitch=clamp(pitch-e.movementY*.002,-.8,.6)}return}if(drag){yaw-=e.movementX*.007;pitch=clamp(pitch+e.movementY*.006,.18,1.56)}mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);$('dot').style.left=e.clientX+'px';$('dot').style.top=e.clientY+'px'}
let tap=false
function cancelShot(){raised35=false;queue23=0;tap=fire=ads=false;drag=null}
renderer.domElement.onmousedown=e=>{
 if(cursor34)return
 if(relock34&&view===2&&!document.pointerLockElement&&!paused&&!end&&!replay19){resume34();relock34=false;return}

 if(replay19||paused||end||!(e.button===0||e.button===2))return
 if(view!==2&&e.button===0)return
 if(view!==2){drag=true;return}
 if(e.button===0&&sword23){press23();return}if(e.button===0){fire=true;tap=tap||player.cd<=0}
 else ads=true

}
onmouseup=e=>{if(e.button===2)ads=false;if(e.button===0)fire=false;drag=null}
document.onpointerlockchange=()=>{
 if(!document.pointerLockElement)cancelShot()
 else if(cursor34)document.exitPointerLock()
 else relock34=false
}
onwheel=e=>{if(cursor34){e.preventDefault();return}radius=clamp(radius*(e.deltaY>0?1.15:.86),12,1400)}

// Batch static scenery only. Keep destructible and cutaway elements separate.
let batches=new Map()
for(let o of [...scene.children]){
 if(!o.isMesh||o===bridge||roof.some(([g])=>g===o))continue
 let k=o.geometry.uuid+o.material.uuid
 if(!batches.has(k))batches.set(k,[])
 batches.get(k).push(o)
}
for(let a of batches.values())if(a.length>2){
 let g=new T.InstancedMesh(a[0].geometry,a[0].material,a.length)
 a.forEach((o,i)=>{o.updateMatrix();g.setMatrixAt(i,o.matrix);scene.remove(o)})
 g.castShadow=g.receiveShadow=true;scene.add(g)
}
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
let prev=0;function loop(t){let real=Math.min(.1,(t-prev)/1000);if(replay19){prev=t;render19(real);requestAnimationFrame(loop);return}advance19(paused?0:real,scene);frameCamera();let dt=Math.min(.15,(t-prev)/1000)*fast;prev=t;if(!paused)while(dt>0&&!replay19){tick(Math.min(dt,.1));dt-=.1}
$('stats').textContent='時間 '+Math.floor(time)+'s　基地 '+units.filter(u=>u.type==='hq').map(u=>u.hp).join(' / ')+'　機甲 '+player.hp+'　'+label17()+'　小兵命中 北 / 中 / 南 '+shots.join(' / ')+'　藍方近 1.3 秒開火人數 '+[0,1,2].map(l=>units.filter(u=>!u.t&&u.lane===l&&time-u.lastShot<1.3).length).join(' / ')+'　改道 '+rerouted+'　'+end
$('alert').textContent=broken?'橋面單位移除，後續走中路':'北路模式於下一批生效';updateIntel14();warningHUD();feedback();exhaust30();renderer.render(scene,cam);display14();requestAnimationFrame(loop)}
requestAnimationFrame(loop)

function compare10(name){
 let was=paused;paused=true;keys={};fire=ads=false
 let frame=document.createElement('iframe'),back=document.createElement('button')
 frame.style='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:20;background:#123'
 back.style='position:fixed;top:15px;right:15px;z-index:21';back.textContent='Esc 釋放滑鼠 · 返回戰場'
 frame.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(document.getElementById(name).value),ch=>ch.charCodeAt(0)))
 frame.onload=()=>frame.contentWindow.focus()
 back.onclick=()=>{frame.remove();back.remove();paused=was;window.focus()}
 document.body.append(frame,back)
}

let duel=false,due=0,lock=null,dShots=0,dHits=0,dLast=''
$('duel').onclick=()=>{setupLab(true);shade=0;$('leaves').textContent='空地';$('pilot').click()}
function counterFire(){
 if((!rival.parts[3]&&!rival.parts[5])||player.hp<=0||rival.hp<=0||time<rival.stun){lock=null;due=time+4;return}
 if(!lock&&time>=due-1.2){
 let o=new Vec(rival.x,6-drop27(rival),rival.z),d=new Vec(player.x,6+jump-duck-drop27(player),player.z).sub(o).normalize()
 if(!canSee(rival,player)||cast(o,d,320,false,rival).target!==player){due=time+1.2;return}
 lock={o,d};rival.group.rotation.y=Math.atan2(d.x,d.z)
 }
 if(lock){rival.group.rotation.y=Math.atan2(lock.d.x,lock.d.z)
 if(time>=due){launch(rival,lock.o,lock.d,!!rival.parts[5]);dShots++;lock=null;due=time+4}}
}
function warningHUD(){
 if(time<ramUntil){$('warn').textContent=ramMsg;return}
 $('warn').textContent=!duel?'':'　'+(lock?'⚠ 已鎖定 · '+Math.max(0,due-time).toFixed(1)+' 秒後開火':due-time<=1.21?'搜尋目標':'重新裝填')+'　敵砲命中 '+dHits+'/'+dShots+'　'+dLast+'　'
}

let ramUntil=0,ramMsg='',ramLab=false
$('ramTest').onclick=()=>{setupLab('ram');shade=0;$('leaves').textContent='空地';rival.x=370;$('pilot').click()}

let lane14=null,floats14=[]
function training14(l){
 setupLab(true);lane14=l;due=time+1.2;shade=0;$('leaves').disabled=true;$('leaves').textContent='空地'
 if(!extraGrass[0].group.visible)$('grass').click()
 Object.assign(player,{x:l.x,z:l.z});Object.assign(rival,{x:l.x+85,z:l.z,stun:0})
 for(let u of [player,rival])u.group.position.set(u.x,0,u.z)
 $('pilot').click()
}
$('mid14').onclick=()=>training14({x:300,z:224,name:'中路'})
$('south14').onclick=()=>training14({x:610,z:324,name:'南方廢墟'})
function cover14(){
 if(!clear(rival,player,6))return '實體掩體（6 m 射線）'
 return canSee(rival,player)?'已暴露':'未被偵測'
}
function pop14(p,n){
 let el=document.createElement('div');el.className='damage';el.textContent='−'+Math.round(n)
 document.body.append(el);floats14.push({p:p.clone(),el,start:time})
}
function display14(){hud35();screen28();panel26();draw16();show22();
 if(paused!==wasPaused14){wasPaused14=paused;music14()}
 let hp=Math.max(0,player.hp),v=hp/player.max
 $('health').style.setProperty('--hp',v<=.25?'#ff6256':v<=.5?'#ffc554':'#62e5b4')
 $('life').textContent=Math.round(hp)+' / '+player.max;$('bar').style.width=v*100+'%'
 for(let [id,on] of [['light14',!heavy&&!sword23],['heavy14',heavy&&!sword23],['bladeTab',sword23]]){
 let style=$(id).style;style.background=on?'#ffcf72':'#273d4a';style.color=on?'#142431':'#b0c2c9'
 }
 $('load14').textContent=label17();$('mag17').hidden=heavy||sword23;$('mag17').textContent='▮'.repeat(ammo17)+'▯'.repeat(15-ammo17)+'  '+ammo17+'/15'
 floats14=floats14.filter(({p,el,start})=>{
 let t=time-start;if(t>=1.15){el.remove();return false}
 let q=p.clone().project(cam),ok=Math.abs(q.z)<=1&&Math.abs(q.x)<1&&Math.abs(q.y)<1
 el.style.left=(ok?(q.x+1)*50:55)+'%'
 el.style.top=Math.max(innerHeight*.26,(ok?(1-q.y)*.5:.5)*innerHeight-24-55*t)+'px'
 el.style.opacity=Math.min(1,(1.15-t)*3);return true
 })
}
const audio14=new Map()
let muted14=false,wasPaused14=false
function level14(){return muted14?0:Number($('vol14').value)/100}
function sound14(name){
 let src=audio14.get(name);if(!src||muted14)return
 let a=src.cloneNode();a.volume=level14();a.play().catch(()=>{})
}
function music14(){
 let a=audio14.get('bgm');if(!a)return
 a.volume=level14()*.38;a.loop=true
 if(paused||muted14)a.pause();else a.play().catch(()=>{})
}
$('audio14').onclick=()=>$('files14').click()
$('files14').onchange=e=>{
 for(let f of e.target.files){
 let name=f.name.toLowerCase().replace(/\.[^.]+$/,'')
 if(!['light','heavy','hit','ram','bgm'].includes(name))continue
 let old=audio14.get(name);if(old){old.pause();URL.revokeObjectURL(old.src)}
 audio14.set(name,new Audio(URL.createObjectURL(f)))
 }
 $('audio14').textContent='音檔 '+audio14.size+'/5';music14();e.target.value=''
}
$('vol14').oninput=music14
$('mute14').onclick=()=>{muted14=!muted14;$('mute14').textContent=muted14?'取消靜音':'靜音';music14()}

if(typeof builtIn15!=='undefined'){
 for(let [name,src] of Object.entries(builtIn15))audio14.set(name,new Audio(src))
 function start15(){
  if(!muted14&&!paused&&audio14.get('bgm').paused)music14()
 }
 window.addEventListener('click',start15)
 window.addEventListener('keydown',e=>{if(!e.repeat)start15()})
}

let impact16=null,seen16=false,seenAt16=0
function detect16(seen){
 if(seen&&!seen16)seenAt16=time
 seen16=seen
 const tag=$('det16')
 tag.hidden=!seen
 tag.style.boxShadow=time-seenAt16<.85?'0 0 20px #ffb736bb':'none'
 tag.style.top=view===2?'32%':'36%'
}
function incoming16(x,z,n,kind){
 if(n<0)return
 impact16={x,z,n,kind,t:time,down:n>=player.hp}
}
function angle16(x,z){
 return Math.atan2(x*Math.cos(yaw)-z*Math.sin(yaw),-x*Math.sin(yaw)-z*Math.cos(yaw))
}
function draw16(){
 $('risk16').hidden=player.hp>player.max*.25
 const h=impact16,arc=$('arc16'),label=$('impact16')
 label.hidden=!h||time-h.t>=1.6
 arc.hidden=label.hidden||view!==2||h.down
 if(label.hidden)return
 arc.style.transform='rotate('+angle16(h.x,h.z)+'rad)'
 label.textContent=h.kind+'  '+(h.n?'−'+Math.round(h.n)+' HP':'未扣血')+(h.down?' · 已重生':'')
 arc.style.opacity=label.style.opacity=Math.min(1,(1.6-time+h.t)*3)
}

const gap17=.15,reload17=2
let ammo17=15,lightAt17=0,heavyAt17=0
function reset17(delay=0){expose35=0;dur35=600;energy35=100;empty35=raised35=false;rest35=0;clear23();next23=time+delay;
 ammo17=15;lightAt17=heavyAt17=time+delay;fire=tap=false;sync17()
}
function sync17(){
 if(!ammo17&&time+1e-8>=lightAt17)ammo17=15
 player.cd=Math.max(0,(sword23?next23:heavy?heavyAt17:lightAt17)-time-1e-8)
}
function label17(){if(!usable26())return "手臂損毀";if(sword23)return stage23===3&&time<next23?(armed24?'重斬收招':'重拳收招'):stage23+' / 3';
 if(!player.cd)return '就緒'
 if(!heavy&&ammo17&&player.cd<=gap17)return '連射'
 return (heavy?'裝填 ':'換彈 ')+(Math.ceil(player.cd*10)/10).toFixed(1)+'s'
}

let replay19=null,events19=[],fatal19=null,win19=false
const geo19=new T.IcosahedronGeometry(1,0),floor19=new T.GridHelper(100,50,0x428890,0x284151)
function orb19(parent,c){
 let m=new T.Mesh(geo19,new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false}))
 parent.add(m);return m
}
function explosion19(parent,p,size,delay){
 let g=new T.Group();parent.add(g);g.position.copy(p)
 for(let i=0;i<36;i++)orb19(g,i<6?[0xfff8bd,0xff8020,0xffbb30][i%3]:i<16?0x474348:i%3?0xffac38:0x24262b)
 let lamp=new T.PointLight(0xff8321,4,size*6);g.add(lamp)
 events19.push({parent,g,t:-delay,life:2,run(t){
 g.visible=t>=0;if(t<0)return
 lamp.intensity=5*Math.max(0,1-t*2)
 g.children.slice(0,36).forEach((m,i)=>{
 let a=i*2.4,r=size*(i<6?.45:i<16?.65:1.3+i%5*.38),v=i<6?.46:i<16?1.15:1
 let k=Math.min(1,t/v),d=r*k
 m.position.set(Math.sin(a)*d,size*(i<16?k*(1+i%4*.33):Math.max(-.25,(2+i%6*.6)*k-5*k*k)),Math.cos(a)*d)
 m.scale.setScalar(size*(i<6?.85:i<16?.46:.055)*(i<16?Math.sin(Math.PI*Math.sqrt(k)):.9))
 m.material.opacity=1-k*k
 })
 }})
}
function advance19(dt,parent){
 events19=events19.filter(e=>{
 if(e.parent!==parent)return true
 e.t+=dt;e.run(e.t);if(e.t<e.life)return true
 parent.remove(e.g);if(!e.body)e.g.children.forEach(m=>m.material?.dispose());return false
 })
}
function fall19(g,t){
 let k=clamp(t/.92,0,1)
 g.rotation.z=-1.53*k*k
 g.position.y=Math.max(0,2.45*k*k-1.25*Math.sin(k*Math.PI))
 for(let leg of g.children.filter(c=>c.isGroup&&c.position.x!==0&&c.children.length===3))leg.rotation.x=.8*Math.sin(k*Math.PI)
}
function death19(u){
 let p=new Vec(u.x,3,u.z)
 if(u.type==='hq'||u.type==='tower'){
 let big=u.type==='hq'
 for(let i=0;i<(big?5:2);i++)explosion19(scene,p.clone().add(new Vec(i?Math.sin(i*4)*u.r*.55:0,i*1.6,i?Math.cos(i*4)*u.r*.55:0)),big?19:10,i*.22)
 if(big&&u.t){win19=true;$('win19').hidden=false;cancelShot();document.exitPointerLock?.()}
 return
 }
 if(u!==player&&u!==rival)return
 let g=u.group.clone();g.visible=true;g.position.set(u.x,0,u.z)
 if(u===rival){
 scene.add(g);events19.push({parent:scene,g,body:true,t:0,life:2.3,run:t=>fall19(g,t)})
 explosion19(scene,p,5,.72);return
 }
 let world=new T.Scene(),camera=new T.PerspectiveCamera(47,innerWidth/innerHeight,.1,180)
 world.background=new T.Color(0x0c1821);world.add(g,new T.HemisphereLight(0xffffff,0x607787,2),floor19);floor19.position.copy(p);floor19.position.y=0
 let info=fatal19||{point:p.clone(),dir:new Vec(0,0,1),label:'受擊位置推估'}
 let ball=orb19(world,0xffdc52),mark=orb19(world,0xff4020)
 mark.material.depthTest=false;mark.renderOrder=10;mark.position.copy(info.point)
 let line=new T.Line(new T.BufferGeometry().setFromPoints([info.point,info.point.clone().addScaledVector(info.dir,18)]),new T.LineBasicMaterial({color:0xffad40}))
 world.add(line);explosion19(world,p,5,2.85)
 replay19={world,camera,g,p,info,ball,mark,line,t:0};fatal19=null;cancelShot();keys={}
 $('kill19').hidden=false;$('cause19').textContent=info.label
}
function stop19(){
 if(!replay19)return
 let r=replay19;advance19(10,r.world);r.ball.material.dispose();r.mark.material.dispose();r.line.geometry.dispose();r.line.material.dispose()
 replay19=null;$('kill19').hidden=true;impact16=null;keys={};cancelShot()
}
function render19(dt){
 let {world,camera,g,p,info,ball,mark,line}=replay19,t=replay19.t+=dt
 let k=clamp(t/1.65,0,1),out=clamp((t-2.1)/.8,0,1)
 let side=info.dir.clone();side.y=0;if(side.lengthSq()<.001)side.z=1
 side.normalize().applyAxisAngle(upAxis,.48+.65*k)
 let focus=p.clone().lerp(info.point,.64*k*(1-out));camera.position.copy(focus).addScaledVector(side,19-7*k+10*out);camera.position.y+=4;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.lookAt(focus)
 ball.position.copy(info.point).addScaledVector(info.dir,14*(1-k));ball.scale.setScalar(.25);ball.visible=t<1.65
 mark.visible=t>=1.65&&t<2.85;mark.scale.setScalar(.5+.12*Math.sin(t*20));line.visible=t<2.25
 if(t>2.1)fall19(g,t-2.1)
 advance19(dt,world);renderer.render(world,camera);if(t>=4.35)stop19()
}

function towerSight22(a,b){
 if(b.type==="mech"&&foliage.some(f=>f.group&&bushBlocks20(a,b,f)))return false
 const dx=b.x-a.x||.00001,dz=b.z-a.z||.00001,y=b===player?6+jump-duck-drop27(player):b.route?1.6:6
 for(const o of blocks){
  let x=(o.x-a.x)/dx,z=(o.z-a.z)/dz,w=o.width/2/Math.abs(dx),l=o.depth/2/Math.abs(dz)
  let far=Math.min(1,x+w,z+l)
  if(Math.max(0,x-w,z-l)<=far&&o.height>=22.5+(y-22.5)*far)return false
 }
 if(b.type==='mech'){
 let range=265
 for(let f of foliage){
 if(extraGrass.includes(f)&&!f.group.visible||f.height<7||f.labOnly||dist(a,f)<=15||b.exposed>time&&dist(b,f)<=15)continue
 if(onRay(a,b,f))range*=f.group?.26:.45
 }
 if(dist(a,b)>=Math.max(18,range))return false
 }
 return true
}
const towers22=units.filter(u=>u.type==='tower'&&u.t)
for(let a of towers22){
 let ring=new T.Mesh(new T.RingGeometry(114.55,115,128),new T.MeshBasicMaterial({color:0xff5838,transparent:true,opacity:.65,side:T.DoubleSide,depthWrite:false}))
 ring.rotation.x=-Math.PI/2;ring.position.y=.65;a.group.add(ring)
}
function show22(){
 let arr=towers22.filter(a=>a.hp>0),hot=arr.filter(a=>a.focus22===player&&dist(a,player)<=115&&towerSight22(a,player))
 let a=(hot.length?hot:arr).sort((a,b)=>dist(a,player)-dist(b,player))[0],tag=$('tower22')
 tag.hidden=lab||!a||!!end
 if(!tag.hidden){
 let d=dist(a,player)
 tag.textContent=(hot.length?'⚠ 敵塔鎖定 ×'+hot.length:d>115?'敵塔射程外':'射程內 · 未鎖定')+'　'+d.toFixed(1)+' / 115 m'
 tag.style.color=hot.length?'#ff937a':'#d6e5ea'
 }
}

let sword23=false,lab23=false,stage23=0,queue23=0,cut23=null,next23=0,expires23=0
const blade23=new T.Group();scene.add(blade23);blade23.visible=false
mesh(0,0,.6,.24,.24,1.6,0x172b38,box,blade23)
mesh(0,0,1.4,1.4,.32,.27,0xf8a640,box,blade23)
mesh(0,0,4.55,.66,.18,6.2,0x415872,box,blade23)
const edge23=mesh(-.32,0,4.7,.2,.22,6.3,0x6cffff,box,blade23)
edge23.material=new T.MeshBasicMaterial({color:0x6cffff})
function clear23(){stage23=queue23=0;cut23=null;blade23.visible=false;for(let f of fists24)f.visible=false}
function equip23(on){clear23();sword23=on;fire=tap=false;player.gun.visible=!on&&!!player.parts[5];sync17()}
$('lab23').onclick=()=>{setupLab();lab23=true;shade=0;$('leaves').textContent='空地';rival.x=armed24?370:367;$('pilot').click();equip23(true)}
function press23(){if(keys.f||raised35)return;if(!usable26())return;
 if(burst||jump||vy||time<recover||stage23===3&&time<next23)return
 if(time>=expires23)stage23=0
 if(stage23+queue23<3)queue23++
}
function slash23(dt){
 if(raised35){clear23();return}if(!sword23||!usable26())return
 if(!queue23&&time>=expires23)stage23=0
 if(queue23&&time>=next23&&!burst&&!jump&&time>=recover){
 queue23--;stage23++;let big=stage23===3
 next23=time+(big?.93:.46);expires23=time+(big?.93:1.05)
 cut23={age:0,dir:new Vec(0,0,-1).applyAxisAngle(upAxis,yaw),angle:yaw,big,sign:stage23===2?-1:1,done:false}
 player.exposed=time+3;velocity.set(0,0,0)
 }
 const c=cut23;blade23.visible=armed24
 let theta=1.05,lift=0,tilt=-.35
 if(c){
 let old=c.age;c.age+=dt
 let k=clamp(c.age/(c.big?.31:.21),0,1)
 let step=6*mobility26(player)*(k-clamp(old/(c.big?.31:.21),0,1))
 while(step>1e-7){
 let s=Math.min(.1,step),x=player.x+c.dir.x*s,z=player.z+c.dir.z*s
 if(!legal(x,z)||Math.hypot(rival.x-x,rival.z-z)<Math.min(5.8,dist(player,rival)))break
 player.x=x;player.z=z;step-=s
 }
 lift=Math.sin(k*Math.PI)
 const swing=clamp((k-.45)/.55,0,1)
 theta=c.sign*(1.35-1.32*swing-1.2*clamp((c.age-(c.big?.31:.21))/.14,0,1))
 tilt=c.big?-.95+1.12*swing:-.18+.28*swing
 if(k===1&&!c.done){
 c.done=true;let n=0
 for(let b of units){
 if(b.t===player.t||b.hp<=0||lab&&b!==rival)continue
 let d=dist(player,b)
 if(d>(b.type==='mech'?(armed24?10:7):(armed24?8:4)+b.r)||(b.x-player.x)*c.dir.x+(b.z-player.z)*c.dir.z<(armed24?.5:.766)*d||!clear(player,b,b.route?2:5))continue
 let loss=Math.min(b.hp,armed24?(c.big?400:250):(c.big?300:150));b.hp-=loss;n++
 let p=new Vec(b.x,b.route?1.6:5,b.z);flashAt(p,c.big?2.4:1.3,0xffb53e);pop14(p,loss)
 }
 if(n)sound14(c.big?'ram':'hit')
 result=(armed24?(c.big?'重斬':'斬擊'):(c.big?'重拳':'拳擊'))+(n?' 命中':' 落空');until=time+.5
 }
 if(c.age>(c.big?.65:.42))cut23=null
 }
 let a=c?c.angle:yaw
 blade23.position.set(1.6,5.4-duck-drop27(player)+lift*.6+jump,-1.4).applyAxisAngle(upAxis,a).add(new Vec(player.x,0,player.z))
 blade23.rotation.set(tilt,a+Math.PI+theta,0,'YXZ')
 pose24(c,a)
 edge23.material.color.setHex(c?.big?0xff922f:0x6cffff)
 if(c){let leg=player.legs[c.sign>0?0:1];leg.position.y+=lift*.65;leg.rotation.x-=lift*.55;rig10.rotation.y=theta*.32}
}

let armed24=true
const fists24=[-1,1].map(side=>{
 let f=new T.Group();scene.add(f);f.visible=false
 mesh(0,0,.95,1.1,1.15,2.2,0x253745,box,f)
 mesh(0,0,0,1.45,1.48,1.6,0x247ead,box,f)
 for(let j=-1;j<=1;j++)mesh(j*.46,0,-.82,.4,1.17,.36,0xf9ae3f,box,f)
 return f
})
function pose24(c,a){
 fists24.forEach((f,i)=>{
 f.visible=!armed24&&!!player.parts[i?5:3];if(armed24)return
 const side=i*2-1,active=c&&(c.sign===side||!player.parts[i?3:5])
 const t=active?c.age/(c.big?.31:.21):0
 const k=t<1?t*t:Math.max(0,1-(t-1)*1.45)
 f.position.set(side*(1.96-k*1.2),5.65-duck-drop27(player)+jump+k*(c?.big?1:.3)+(fp?1.25:0),-1.65-k*3.15).applyAxisAngle(upAxis,a).add(new Vec(player.x,0,player.z))
 f.rotation.set(-k*.12,a+side*.2,side*(1-k)*.3,'YXZ')
 })
}
$('equip24').onclick=()=>{
 if(cut23||replay19||paused||end)return
 armed24=!armed24;clear23()
 $('equip24').textContent=armed24?'卸下動力刀':'裝備動力刀'
 $('bladeTab').textContent=armed24?'3 刀':'3 拳'
 if(lab23)$('lab23').click()
}

let lab26=false
function mobility26(u){return (Number(u.parts[2]>0)+Number(u.parts[4]>0))*.5}
function usable26(){return sword23?(armed24?player.parts[5]:player.parts[3]||player.parts[5]):player.parts[heavy?5:3]}
function restore26(u){u.lostAt29=null;u.drop27=0;u.legs.forEach(l=>{l.scale.y=1;l.position.y=4});
 u.parts=[0,216,270,216,270,216];if(u.rest27)pose27(u,0)
 u.group.traverse(m=>{if(m.isMesh&&m.userData.zone>=1)m.visible=true})
 u.gun.visible=u!==player||!sword23
}
for(const u of [player,rival])restore26(u)
function damage26(u,z,n){
 if(z<1||!n||!u.parts[z])return false
 u.parts[z]=Math.max(0,u.parts[z]-n)
 if(u.parts[z])return false
 if(z===1)u.lostAt29=time
 const debris=new T.Group(),origin=new Vec()
 u.group.updateMatrixWorld(true)
 u.group.traverse(m=>{
 if(!m.isMesh||m.userData.zone!==z)return
 if(m.visible){
 const copy=m.clone();m.matrixWorld.decompose(copy.position,copy.quaternion,copy.scale)
 if(!debris.children.length)origin.copy(copy.position)
 copy.position.sub(origin);debris.add(copy)
 }
 m.visible=false
 })
 if(debris.children.length&&(u===player||canSee(player,u))){
 debris.position.copy(origin);scene.add(debris)
 const side=z<4?-1:1
 const dir=new Vec(side,0,0).applyAxisAngle(upAxis,u.group.rotation.y)
 events19.push({parent:scene,g:debris,body:true,t:0,life:2.6,run(t){
 debris.position.copy(origin).addScaledVector(dir,Math.min(t,1)*3)
 debris.position.y=Math.max(.6,origin.y+3*t-10*t*t);debris.rotation.z=side*Math.min(t,1)*2.3
 if(t>2)debris.scale.setScalar((2.6-t)/.6)
 }})
 explosion19(scene,origin,1.35,0)
 }
 if(u===player){
 if(z%2===0){boost30=false;power30=0;burst=null;velocity.set(0,0,0)}
 if(!usable26()){cancelShot();clear23()}
 }
 return true
}
function parts26(u){return [1,3,5,2,4].map(i=>bodyParts[i]+(u.parts[i]||'毀')).join('　')}
function panel26(){
 $('status26').textContent=parts26(player)
 $('panel26').hidden=!lab26
 $('stance27').textContent=mobility26(player)===0?'低伏 · 無法移動':mobility26(player)===.5?'單腿支撐 · 半速':'';if(lab26)$('enemy26').textContent='敵機 '+parts26(rival)
}
$('open26').onclick=()=>{setupLab();lab26=true;shade=0;$('leaves').textContent='空地';rival.x=386;$('pilot').click()}
for(let i of [1,2,3,4,5])$('part'+i).onclick=()=>{if(lab26)damage26($('who26').value==='self'?player:rival,i,270)}

function drop27(u){return u.drop27||0}
function pose27(u,dt){
 const mobility=mobility26(u),goal=mobility===1?0:mobility?1.95:4.3
 let h=u.drop27=drop27(u)+clamp(goal-drop27(u),-dt*7,dt*7)
 const prone=clamp((h-1.95)/2.35,0,1),pitch=1.12*prone
 const roll=(u.parts[2]? -1:1)*.23*Math.min(1,h/1.95)*(1-prone)
 for(let [m,p] of u.rest27){
  if(m===u.gun){m.position.y=p.y-h;continue}
  m.rotation.set(pitch,0,roll)
  m.position.copy(p).sub(center27).applyEuler(m.rotation).add(center27)
  m.position.y-=h
  if(m.userData.zone%2===1&&m.userData.zone>=3&&p.z>=0){
   const lower=p.y<6
   m.position.lerp(new Vec(p.x,lower?.86:1.91,lower?1.72:.82),prone)
   m.rotation.x=prone*(lower?-.35:-.77)
  }
 }
 if(h>0)for(let l of u.legs){
 l.position.y=4-Math.min(1.95,h);l.scale.y=l.position.y/4
 }
}
const center27=new Vec(0,6,0)
for(let u of [player,rival]){
 u.rest27=[]
 u.group.traverse(m=>{if(m.isMesh&&!u.legs.includes(m.parent))u.rest27.push([m,m.position.clone()])})
}
let order27=null
for(let z of [1,2,3,4,5])$('aim27'+z).onclick=()=>{
 if(!lab26||paused)return
 order27={z,due:Math.max(time+1,time+rival.cd)}
 $('notice27').textContent='準備射擊 '+bodyParts[z]
}
function shoot27(){
 if(!order27||time<order27.due)return
 let {z}=order27;order27=null
 let o=new Vec(rival.x,6-drop27(rival),rival.z),best=null,score=0
 if(player.parts[z]&&rival.parts[5]){
 player.group.updateMatrixWorld(true)
 player.group.traverse(m=>{
 if(!m.isMesh||!m.visible||m.userData.zone!==z||m===player.gun)return
 let d=m.getWorldPosition(new Vec()).sub(o).normalize(),r=cast(o,d,320,false,rival)
 if(r.target!==player||r.face?.object.userData.zone!==z)return
 let v=Math.abs(r.face.face.normal.clone().transformDirection(r.face.object.matrixWorld).dot(d))
 if(v>score){best=d;score=v}
 })
 }
 if(!best){$('notice27').textContent='無法瞄準，請正面朝敵或按 R 復原';return}
 launch(rival,o,best,true);$('notice27').textContent='已開砲 · '+bodyParts[z]
}

function sensor28(u){return u.parts?.[1]===0?132.5:265}
function error28(u){return u.parts?.[1]===0?2:1}
function screen28(){
 const damaged=player.parts[1]===0
 $('optic28').hidden=!damaged||view!==2||!!replay19||!!end
 $('fault28').hidden=!damaged
 const elapsed=Math.max(0,time-(player.lostAt29??time))
 const remaining=elapsed<8?3-elapsed:2-elapsed%8
 const lost=damaged&&remaining>1e-7&&!$('optic28').hidden
 $('optic28').className=lost?'lost29':''
 $('signal29').hidden=!lost
 if(lost)$('signal29').textContent='影像訊號中斷　重新連線 '+(Math.ceil(remaining*10-1e-8)/10).toFixed(1)+' s'
}

let power30=0,boost30=false
const jets30=new T.Group()
scene.add(jets30)
jets30.visible=false
for(let side of [-1,1])for(let core of [false,true]){
 let flame=new T.Mesh(new T.ConeGeometry(core?.23:.52,1,12),new T.MeshBasicMaterial({color:core?0xdfffff:0x29b9ff,transparent:true,opacity:core?.95:.52,blending:T.AdditiveBlending,depthWrite:false}))
 flame.rotation.x=-Math.PI/2
 flame.position.set(1.12*side,6,-2)
 flame.userData.length=core?2.2:4
 jets30.add(flame)
}
function exhaust30(){
 jets30.visible=view===2&&!fp&&power30>.04&&player.group.visible&&!end
 jets30.position.copy(player.group.position);jets30.rotation.y=player.group.rotation.y
 for(let f of jets30.children){
 let len=f.userData.length*power30*(1+.08*Math.sin(time*55))
 f.scale.y=len;f.position.z=-2-len*.5
 }
}

let expose35=0,dur35=600,energy35=100,rest35=0,empty35=false,raised35=false
const shield35=new T.Group();scene.add(shield35);shield35.visible=false
for(let [x,y,z,w,h,d,c] of [
 [0,0,0,2.8,4.3,.45,0x152937],[0,0,.29,2.48,3.96,.23,0x47758b],
 [0,0,.46,.38,4,.16,0x203344],[0,.85,.57,2.45,.18,.12,0xffc75b],
 [-1.32,0,.3,.14,4.25,.24,0x9ceaff],[1.32,0,.3,.14,4.25,.24,0x9ceaff]
])mesh(x,y,z,w,h,d,c,box,shield35)
const plates35=new T.Group();shield35.add(plates35)
for(let i of [-1,1]){
 mesh(i*2.1,0,0,1.4,4.3,.36,0x365366,box,plates35)
 mesh(0,i*2.85,0,5.6,1.4,.36,0x354c5f,box,plates35)
 mesh(0,i*3.46,.2,5.5,.12,.08,0xf3ae45,box,plates35)
}
shield35.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true}})
function off35(){return !sword23&&!heavy?5:3}
function canGuard35(){return dur35>0&&view===2&&!cursor34&&!empty35&&player.parts[off35()]&&!cut23&&(!burst||burst.ram)&&!replay19&&!end}
function guard35(x,z,p){
 if(p){
 let h=p.y-jump+duck+drop27(player)
 if(h<1.1||h>8.2)return false
 let lateral=(p.x-player.x)*Math.cos(yaw)-(p.z-player.z)*Math.sin(yaw)-lean
 if(time<expose35&&lateral*(off35()===5?-1:1)<=0)return false
 }else if(time<expose35)return false
 if(!raised35||!canGuard35()||!keys.f)return false
 return -x*Math.sin(yaw)-z*Math.cos(yaw)>=.5*Math.hypot(x,z)
}
function power35(dt,cost){
 if(cost>0){
 rest35=0;energy35=Math.max(0,energy35-cost*dt)
 if(energy35<1e-6){energy35=0;empty35=true;boost30=raised35=false}
 }else{
 let wait=Math.max(0,1-rest35);rest35+=dt
 energy35=Math.min(100,energy35+15*Math.max(0,dt-wait))
 if(energy35>=20)empty35=false
 }
}
function arms35(){
 let right=heavy||sword23
 player.gun.position.x=right?1.64:-1.64
 player.gun.userData.zone=right?5:3
 player.gun.visible=!sword23&&!!player.parts[right?5:3]
}
function hud35(){
 let side=off35()===5?1:-1,up=raised35&&canGuard35()&&keys.f
 let has=dur35>0&&!!player.parts[off35()]
 shield35.visible=!!(view===2&&has&&!replay19&&!end&&(!fp||up)&&!(sword23&&!armed24&&!up))
 plates35.visible=!!up
 shield35.traverse(m=>{if(m.isMesh){m.material.opacity=fp?.12:1;m.material.depthWrite=!fp}})
 shield35.position.set(-side*(up?(time<expose35?2.8:0):2.68)+lean,4.65+jump-duck-drop27(player),up?-3.15:-.48).applyAxisAngle(upAxis,yaw).add(new Vec(player.x,0,player.z))
 shield35.rotation.y=yaw+Math.PI+side*(up?0:1.24)
 $('fuel35').style.width=energy35+'%'
 $('fuel35').style.background=empty35?'#ff7658':'#54ddff'
 $('shieldBar35').style.width=dur35/6+'%';$('shieldHP35').textContent=dur35+' / 600'
 $('num35').textContent=Math.floor(energy35)+' / 100'
 $('guard35').textContent=(side===1?'右':'左')+'臂盾 · '+(!dur35?'盾牌破碎':!has?'手臂損毀':empty35?'回充中':up?'正面防禦':'按住 F')
}

function absorb35(n){
 let used=Math.min(n,dur35);dur35-=used
 if(!dur35){raised35=false;shield35.visible=false;explosion19(scene,new Vec(player.x,5+jump-drop27(player),player.z),1.2,0)}
 return n-used
}
$('duel').click()
for(let u of [player,rival])u.group.position.set(u.x,0,u.z)
time+=3;counterFire();warningHUD();console.log($('warn').textContent);time++;counterFire();fly(.6);console.log(dShots,dHits,dLast)
setupLab(true);time+=3;counterFire();player.group.position.z+=8;player.z+=8;time++;counterFire();fly(.6);console.log(dShots,dHits,dLast)
console.log(extraGrass.filter(f=>!legal(f.x,f.z)).map(f=>[f.x,f.z]))
for(let [x,z] of [[151,220],[131,353]]){let a={x:x-40,z},b={x:x+40,z};console.log(canSee(a,b));$('grass').click();console.log(canSee(a,b));$('grass').click()}
for(let gap of [16,0,26,30]){
 $('ramTest').click();rival.x=player.x+gap;action('g');for(let i=0;i<60;i++)maneuver(1/60,new Vec());console.log(gap,rival.hp);if(rival.hp!==(gap<=26?765:900))throw Error('ram')
}
const assert=require('assert')
for(let id of ['mid14','south14']){
 $(id).click();loop(1);assert(!canSee(rival,player))
 for(let k of ['1','2']){onkeydown({key:k});display14();assert.equal(heavy,k==='2');console.log(k,$('heavy14').style.background)}
 cannon(player,Math.PI/2);time+=.05;counterFire();assert(lock);fly(.6);display14();console.log(id,cover14(),rival.hp,floats14.map(f=>f.el.textContent));assert.equal(floats14[0].el.textContent,'−'+(900-rival.hp))
 time+=1.3;counterFire();fly(.6);display14();console.log($('life').textContent);assert(player.hp<900)
 $(id).click();action('a');action('a');for(let i=0;i<30;i++)maneuver(1/60,new Vec());console.log(player.z,cover14());assert(!clear(rival,player,6))
}
$('ramTest').click();action('g');for(let i=0;i<60;i++)loop(100+i*16);assert.equal(floats14[0].el.textContent,'−135')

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

assert.equal(range21({type:'tower',t:1}),115)
assert.equal(range21({type:'tower',t:0}),86)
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
end='';next=Infinity;lab=false;view=0;player.exposed=0
for(let a of towers22){
 units=[a,player];let found=false
 for(let i=0;i<360;i++){
 let x=Math.cos(i*.01745),z=Math.sin(i*.01745)
 function place(d){Object.assign(player,{hp:900,x:a.x+x*d,z:a.z+z*d});a.cd=0}
 place(114.9);if(!legal(player.x,player.z)||!towerSight22(a,player))continue
 tick(.016);assert.equal(player.hp,884);place(115.1);tick(.016);assert.equal(player.hp,900);found=true;break
 }
 assert(found)
}
console.log("V22 OK")
let testTower=towers22[0];units=[testTower,player]
Object.assign(testTower,{x:120,z:220,cd:0});Object.assign(player,{x:151,z:220,hp:900,exposed:0})
tick(.01);assert.equal(player.hp,900);assert(!testTower.focus22)
player.exposed=time+3;tick(.01);assert.equal(player.hp,884);assert(testTower.focus22===player)
time+=3;testTower.cd=0;tick(.01);assert.equal(player.hp,884);assert(!testTower.focus22)
console.log('concealment OK')
player.exposed=time+10;testTower.cd=0;player.hp=900
tick(.01);assert.equal(player.hp,884);assert.equal(testTower.cd,3)
for(let i=0;i<299;i++)tick(.01)
assert.equal(player.hp,884);tick(.02);assert.equal(player.hp,868);console.log('V22.1 OK')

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
$('open26').click();onkeydown({key:'2'});keys={f:true};drive(.1,0,0);assert.equal(off35(),3);assert.equal(energy35,99);assert(guard35(1,0));assert(!guard35(-1,0))
$('aim273').click();for(let i=0;i<110;i++)tick(1/60);assert.equal(player.hp,900);assert.equal(player.parts[1],216)
damage26(player,3,216);drive(.01,0,0);assert(!raised35)
onkeydown({key:'1'});drive(.01,0,0);assert.equal(off35(),5);assert(raised35);console.log('V35 OK')

$('open26').click();keys={f:true};onkeydown({key:'2'})
for(let n of [330,60,0]){
 $('aim273').click();for(let i=0;i<240;i++)tick(1/60);console.log(dur35,player.hp);assert.equal(dur35,n)
}
assert.equal(player.hp,690);assert.equal(player.parts[3],6)
onkeydown({key:'1'});assert.equal(dur35,0);assert(!canGuard35());$('open26').click();assert.equal(dur35,600)
keys={f:true};drive(.01,0,0);hit({x:player.x-20,z:player.z,lane:-1},player,16);assert.equal(player.hp,884);assert.equal(dur35,600)
console.log('Shield OK')

for(let [h,d] of [[8.65,0],[.5,1],[.5,-1],[5,0]]){
 $('open26').click();keys={f:true};tick(.016);player.group.updateMatrixWorld(true)
 launch(rival,new Vec(player.x+30,h,player.z+d),new Vec(-1,0,0),true);fly(.25)
 console.log(h,d,player.hp,dur35);assert.equal(dur35,h===5?330:600);assert.equal(player.hp,h===5?900:630)
}
expose35=time+.65
assert.notEqual(guard35(1,0,new Vec(player.x,5,player.z+1)),guard35(1,0,new Vec(player.x,5,player.z-1)))
$('ramTest').click();rival.x=player.x+9;keys={f:true};drive(.01,0,0);action('g');for(let i=0;i<60;i++)maneuver(1/60,new Vec());assert.equal(dur35,540);assert.equal(player.hp,900);console.log('Guard ram OK')
$('ramTest').click();onkeydown({key:'f'});drive(.01,0,0);assert(raised35&&!burst);onkeydown({key:'g'});assert(burst.ram);console.log('F guard + G ram OK')
