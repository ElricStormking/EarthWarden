const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.15,4000),renderer=new T.WebGLRenderer({antialias:true}),$=i=>document.getElementById(i)
document.body.append(renderer.domElement);scene.background=new T.Color(0x152631);scene.add(new T.HemisphereLight(0xfaffff,0x8fa4b0,1.65));let sun=new T.DirectionalLight(0xffedcf,2);sun.position.set(-300,600,180);scene.add(sun)
const box=new T.BoxGeometry(),cone=new T.ConeGeometry(.5,1,6),mat={},blue=0x23c4ff,red=0xff5946,teams=[blue,red],grid=atob(G),nav=V.nav.results.infantry
function mesh(x,y,z,w,h,d,c,g=box,parent=scene){let m=new T.Mesh(g,mat[c]??=new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function path(a,c,y){let l=new T.Line(new T.BufferGeometry().setFromPoints(a.map(([x,z])=>new T.Vector3(x,y,z))),new T.LineBasicMaterial({color:c}));scene.add(l);return l}
function strip(a,w,c,y){a.slice(1).forEach(([x,z],i)=>{let [u,v]=a[i];mesh((x+u)/2,y,(z+v)/2,w,.12,Math.hypot(x-u,z-v)+2,c).rotation.y=Math.atan2(x-u,z-v)})}
// One cross-section for the rendered gorge, landing test and drop warning.
// Take the union of the river segments with round joins at each bend.
const depth49=42,river49=Array.from({length:441},(_,z)=>{
 const r=V.riverWidth/2
 let left=800,right=0
 for(let i=1;i<V.river.length;i++){
  const [a,b]=V.river[i-1],[c,d]=V.river[i],m=(c-a)/(d-b)
  if(z<b-r||z>d+r)continue
  for(const side of [-1,1]){
   const t=Math.max(b,Math.min(d,z+side*r*m/Math.hypot(1,m)))
   const edge=a+(t-b)*m+side*Math.sqrt(Math.max(0,r*r-(t-z)**2))
   left=Math.min(left,edge);right=Math.max(right,edge)
  }
 }
 return [left,right]
})
const spans49=V.objects.filter(o=>o.collision==='通行')
function channel49(x,z,pad=0){
 if(x<300||x>500||z<0||z>440)return false
 const i=Math.min(439,Math.floor(z)),t=z-i,a=river49[i],b=river49[i+1]
 return x>=a[0]+(b[0]-a[0])*t-pad&&x<=a[1]+(b[1]-a[1])*t+pad
}
function gap49(x,z,pad=0){
 if(x<300||x>500||z<0||z>440)return false
 for(const o of spans49){
  if(o.id==='石橋'&&broken){
   if(onRoof43(o,x,z,pad))return true
  }else if(onRoof43(o,x,z,-pad))return false
 }
 return channel49(x,z,pad)
}
function buildGorge49(){
 const coords=[],colors=[],cache=new Map()
 function quad(a,b,c,d,hex,light=1){
  if(!cache.has(hex))cache.set(hex,new T.Color(hex))
  const tint=cache.get(hex)
  for(const p of [a,b,c,a,c,d]){
   coords.push(...p);colors.push(tint.r*light,tint.g*light,tint.b*light)
  }
 }
 const levels=[0,-1.2,-4,-9,-11,-19,-24,-26,-34,-39,-43]
 const palette=[0x867b65,0x62574b,0x514844,0x83705a,0x4c4847,0x3c4146,0x626160,0x354047,0x2c3a41,0x192b34]
 const rim=(z,k)=>river49[z][k]
 function point(z,k,i){
  const side=k?1:-1
  const cut=i===0?0:.45+Math.abs(Math.sin(z*.19+i*.53+k)*Math.cos(z*.037-i*.41))*2.2
  return [rim(z,k)+side*cut,levels[i]+(i>0&&i<10?Math.sin(z*.08+i)*.65:0),z]
 }
 for(let z=0;z<440;z++){
  const [l,r]=river49[z],[L,R]=river49[z+1],ground=z<180?0x435c50:0x566064
  const under=z>=341&&z<379
  const left=under?346:l,right=under?454:r,nextL=under?346:L,nextR=under?454:R
  quad([0,0,z],[0,0,z+1],[nextL,0,z+1],[left,0,z],ground)
  quad([right,0,z],[nextR,0,z+1],[800,0,z+1],[800,0,z],ground)
  const y=-depth49
  quad([left-4,y,z],[nextL-4,y,z+1],[nextR+4,y,z+1],[right+4,y,z],0x0b4154,.91+.06*Math.sin(z*.202))
  for(let k=0;k<2;k++){
   const a=k?right:left,b=k?nextR:nextL,sign=k?1:-1
   for(let i=0;i<levels.length-1;i++){
    const p=(z,j)=>under?[a,levels[j],z]:point(z,k,j)
    quad(p(z,i),p(z+1,i),p(z+1,i+1),p(z,i+1),palette[i],.88+.14*Math.sin(Math.floor(z/5)*3.1+i))
   }
   if(!under&&!(z>=44&&z<78||z>=184&&z<256)){
    const band=(d,e,h,color)=>quad([a+d*sign,h,z],[b+d*sign,h,z+1],[b+e*sign,h,z+1],[a+e*sign,h,z],color)
    band(0,1.35,.025,0x303231)
    if(z%6<3)band(.22,1.08,.06,0xffad38)
   }
   const foam=(d,e,h,color)=>quad([a-d*sign,h,z],[b-d*sign,h,z+1],[b-e*sign,h,z+1],[a-e*sign,h,z],color)
   foam(-2,2.7+.8*Math.sin(z*.66),y+.025,0x136577)
   if(z%5!==2)foam(-1,.55+.5*Math.sin(z*.79),y+.05,0x71c4c8)
  }
  const x=l+5+(r-l-10)*(.5+.46*Math.sin(z*91.31))
  quad([x,y+.06,z],[x+.4,y+.06,z+.14],[x+.8,y+.06,z+1.7],[x+.6,y+.06,z+1.9],0x408594)
 }
 for(const z of [341,379]){
  const [l,r]=river49[z]
  for(const [a,b] of [[346,l],[r,454]])quad([a,0,z],[b,0,z],[b,-43,z],[a,-43,z],0x514947)
 }
 // The ford is an exposed rock shelf. The bridges remain above open water.
 for(const z of [44,78]){
  const [l,r]=river49[z]
  quad([l-3,0,z],[r+3,0,z],[r+3,-43,z],[l-3,-43,z],0x344952)
  for(let i=0;i<19;i++){
   const x=l+1+(r-l-3)*i/19,sign=z===44?-1:1
   quad([x,.3,z+sign*.04],[x+1.5,.3,z+sign*.04],[x+1.9,-42,z+sign*.75],[x-.5,-42,z+sign*.75],i%3?0x549aa7:0x86bbc1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const cliff=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}))
 cliff.receiveShadow=true;scene.add(cliff)
}
buildGorge49()
for(const a of V.paths){
 if(a!==V.paths[2]){strip(a,18,0x828886,.12);continue}
 const center=a.findIndex(([x,z])=>x===400&&z===360)
 strip([...a.slice(0,center),[345,360]],18,0x828886,.12)
 strip([[455,360],...a.slice(center+1)],18,0x828886,.12)
}
for(const a of V.flanks)strip(a,11,0x736d74,.09)
let lab=false,shade=1,debug=false,yaw=-1.08,pitch=.67,radius=805,drag=null,roof=[],foliage=V.objects.filter(o=>o.collision==='遮視'),brush=[]
function bush(x,z,labOnly=false){
 let q=new T.Group();scene.add(q)
 for(let j=-1;j<=1;j++)mesh(0,4,j*4,5,9,6,0x477d4b,new T.DodecahedronGeometry(.52),q)
 q.position.set(x,0,z);let f={x,z,width:12,height:9,group:q,labOnly};foliage.push(f);return f
}
for(let [x,z] of [[129,90],[192,38],[231,88],[313,42],[468,91],[555,34],[597,80],[682,137]])bush(x,z)
const extraGrass=[[151,220],[218,211],[268,212],[310,220],[490,220],[538,207],[570,229],[649,218],[131,353],[185,395],[243,310],[301,374],[510,329],[565,397],[622,324],[685,367]].map(([x,z])=>bush(x,z))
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
// Scout smoke screens affect optical targeting only. They are never solid.
const screen55={radius:16,height:16,duration:8,reload:24}
let cloud55=null,ready55=0,puffs55=null
function resetSmoke55(){
 cloud55=null;ready55=0
 if(puffs55)puffs55.visible=false
}
function smokeY55(u){
 return u.type==='tower'?22.5:u.type==='bot'?1.6:sightY42(u,6)
}
// Intersect the sight segment with the vertical interval before checking
// horizontal distance. A high sight line can pass over a screen below.
function screened55(a,b){
 const c=cloud55
 if(!c||time>=c.until)return false
 const y=smokeY55(a)-c.y,dy=smokeY55(b)-c.y-y
 let lo=0,hi=1
 if(Math.abs(dy)<1e-6){
  if(y<0||y>screen55.height)return false
 }else{
  const t0=-y/dy,t1=(screen55.height-y)/dy
  lo=Math.max(0,Math.min(t0,t1));hi=Math.min(1,Math.max(t0,t1))
  if(lo>hi)return false
 }
 const x=a.x-c.x,z=a.z-c.z,dx=b.x-a.x,dz=b.z-a.z
 const t=clamp(-(x*dx+z*dz)/(dx*dx+dz*dz||1),lo,hi)
 return (x+dx*t)**2+(z+dz*t)**2<=screen55.radius**2
}
function deploy55(){
 if(model51!=='scout'||view!==2||paused||end||replay19||player.hp<=0||time<ready55)return
 if(jump||vy||flight43){result='煙霧彈 · 落地後施放';until=time+1;return}
 cloud55={x:player.x,z:player.z,y:elevation42(player),start:time,until:time+screen55.duration}
 ready55=time+screen55.reload
 result='已施放煙霧彈';until=time+1
 for(const b of units)if(b.field)b.scan=time
 reportAt51=0
}
function smokeMesh55(){
 // Soft, mottled billboard texture shared by all billows, generated once.
 const n=96,pixels=new Uint8Array(n*n*4)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=i*2/n-1,y=j*2/n-1,r=Math.hypot(x,y)
  const w=Math.sin(x*9+Math.sin(y*6))*Math.sin(y*8-x*3)+.35*Math.cos(x*22+y*17)
  const v=clamp(189+24*w-21*y,120,245)
  pixels.set([v,v+6,v+9,255*clamp((1-r+.065*w)*1.85,0,1)**1.6],4*(j*n+i))
 }
 const map=new T.DataTexture(pixels,n,n)
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 const group=new T.Group()
 for(let i=0;i<38;i++){
  const material=new T.SpriteMaterial({map,color:i%3===0?0x8596a5:0xbac8ce,transparent:true,depthWrite:false})
  group.add(new T.Sprite(material))
 }
 scene.add(group)
 return group
}
function drawSmoke55(){
 const tag=$('smoke55')
 tag.hidden=model51!=='scout'||view!==2||!!end
 if(model51!=='scout')return
 const c=cloud55,cd=Math.max(0,Math.ceil(ready55-time))
 const live=c&&time<c.until
 tag.textContent='4　煙霧彈　'+(live?'煙幕 '+Math.ceil(c.until-time)+' 秒 · ':'')+(cd?'冷卻 '+cd+' 秒':flight43||jump||vy?'落地施放':'就緒')
 tag.style.color=live?'#ffce78':cd?'#afbac4':'#96f1dc'
 if(!live){if(puffs55)puffs55.visible=false;return}
 const group=puffs55??=smokeMesh55(),age=time-c.start
 const swell=.76+.24*Math.min(1,age*2.5)
 group.visible=true;group.position.set(c.x,c.y,c.z)
 group.children.forEach((p,i)=>{
  const angle=i*2.4+.06*age,r=Math.sqrt((i+.5)/38)*10*swell
  const h=5.9+3.1*Math.sin(i*7.3+age*.51)
  p.position.set(r*Math.sin(angle),h*swell,r*Math.cos(angle))
  p.scale.setScalar((16+2.3*Math.cos(i*3+age*.55))*swell)
  p.material.rotation=angle+.12*age
  // Thin the closest billows so the pilot can still make out their feet.
  const d=Math.hypot(cam.position.x-c.x-p.position.x,cam.position.y-c.y-p.position.y,cam.position.z-c.z-p.position.z)
  p.material.opacity=.77*clamp((d-2)/12,.1,1)*Math.min(1,(c.until-time)*3)
 })
}

function canSee(a,b){
 if(screened55(a,b))return false
 let d=dist(a,b);if(d>sensor28(a)||!clear(a,b,a===player||b===player?8+elevation42(player)+jump-duck:8))return false
 if(a.type==='bot'&&b.type==='mech'&&foliage.some(f=>f.group&&bushBlocks20(a,b,f)))return false
 let range=sensor28(a)
 for(let f of foliage){
 if(extraGrass.includes(f)&&!f.group.visible||f.height<7||f.labOnly&&(!lab||brush.indexOf(f)>=shade)||dist(a,f)<=15||b.exposed>time&&dist(b,f)<=15)continue
 if(onRay(a,b,f))range*=f.group?.26:.45}
 return d<Math.max(18,range)
}
function setupLab(active=false){resetSmoke55();resetDummy57();touching45.clear();deck43=flight43=null;clearFront();stopDrill();order27=null;$('notice27').textContent="";lab26=false;restore26(player);restore26(rival);lab23=false;equip23(false);reset17();lane14=null;for(let n of floats14)n.el.remove();floats14=[];impact16=null;seen16=false;ramUntil=0;ramLab=active==="ram";duel=active===true;due=time+4;lock=null;dShots=dHits=0;dLast='';resetMoves();readySide=readyRam=0;cancelShot();
 for(let s of shells){removeMarker57(s);scene.remove(s.line);s.line.geometry.dispose()}shells=[];velocity.set(0,0,0);kick=2;spread=.006;until=0;zoom=phase10=weight10=0;fp=ads=false;lab=true;end='';fast=1;paused=false;keys={};brain={};fire=false
 for(let u of units)if(u!==player&&u!==rival)u.group.visible=u.type!=='bot'
 Object.assign(player,{x:354,z:61,cd:0,exposed:0,hp:player.max});Object.assign(rival,{x:444,z:61,cd:0,hp:frames51.standard.hp,max:frames51.standard.hp,exposed:0})
 tx=399;tz=61;view=1;radius=116;pitch=1.16;yaw=0
 $('lab').textContent='北林停火';$('leaves').disabled=false;$('speed').textContent='1×';$('pause').textContent='暫停 P';$('breakB').disabled=true
}
function updateIntel14(){
 for(let f of brush)f.group.visible=lab&&brush.indexOf(f)<shade
 let seen=false,spotted=false
 for(const m of mechs57)if(m.t){
  const visible=!drill&&canSee(player,m)
  m.group.visible=!drill&&(visible||debug)
  if(visible)spotted=true
  if(!drill&&canSee(m,player))seen=true
 }
 detect16(seen)
 for(let [g,o] of roof)g.visible=deck43?.id===o.id||jump>=o.height||view!==0&&Math.abs(player.x-o.x)>o.width/2+10||view!==0&&Math.abs(player.z-o.z)>o.depth/2+10
 if(lab23&&short56&&armed24){
  $('intel').textContent='近戰訓練　狙擊型耐久靶　'+rival.hp+' / '+rival.max+' HP　·　距離 '+dist(player,rival).toFixed(1)+' m　·　左鍵連按兩次，R 重置'
  return
 }
 $('intel').textContent=(lab?(lane14?lane14.name+' · '+cover14()+' · 雙擊 A 進掩體 · ':'北林試驗 • ')+(duel?'回擊訓練':'靶機停火')+' • T 向東試射　':'')+'我方偵測 '+(spotted?'發現敵機':'無目標')+'　敵機偵測 '+(seen?'已發現我':'未發現我')+'　開火暴露 '+Math.max(0,(player.exposed||0)-time).toFixed(1)+'s　'+(debug?'透視除錯 • '+(brain.state||'待命')+'　敵機 HP '+rival.hp:'')
}

renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;sun.castShadow=true
sun.position.set(-160,590,460);sun.target.position.set(400,0,220);scene.add(sun.target);Object.assign(sun.shadow.camera,{left:-510,right:510,top:490,bottom:-490,far:1700});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.16
scene.background=new T.Color(0xbed1dc);scene.fog=new T.FogExp2(0xc6d3d7,.00065)
const stone=new T.CylinderGeometry(.42,.69,1,7,1),tank=new T.CylinderGeometry(.5,.5,1,12)
for(let i=0;i<43;i++){let a=i*2.4,h=35+65*(1+Math.sin(a*7));mesh(400+760*Math.cos(a),h/2-16,220+520*Math.sin(a),295,h,280,0x667879,cone)}
mesh(400,-52,220,3100,12,2700,0x39494b)
for(const x of [-530,1330])mesh(x,-24,220,1060,42,2700,0x637966)
for(const z of [-540,980])mesh(400,-24,z,800,42,1080,0x637966)
for(let [id,o] of Object.entries(V.interiors)){
 let b=V.objects.find(q=>q.id===id),k=o.roof==='partial'?.42:1
 let g=mesh(b.x,14.5,b.z,b.width,1,b.depth*k,0x516270);roof.push([g,b])
 for(let [x,z] of o.doors){mesh(x,12.75,z,1,2.5,9,0x49535a);mesh(x,11.7,z,1.3,.4,9,0xffc36c)}
}

let bridge,units=[],fx=[],blocks=[],broken=false,time=0,next=0,seq=0,fast=1,paused=false,end='',view=0,width=900,tx=400,tz=220,keys={},fire=false,mouse=new T.Vector2(),aim=new T.Vector3(),ray=new T.Raycaster(),shots=[0,0,0],rerouted=0
const battery59={hp:760,range:160,close:60,blast:8,direct:90,splash:45,reload:5,
 bullet:6,volley:5,gap:.15,rest:1.1}
function unit(x,z,t,type,lane=-1,route=null){let group=new T.Group();scene.add(group);let hp={hq:1600,tower:battery59.hp,mech:900,bot:36}[type],u={x,z,t,type,lane,route,hp,max:hp,group,i:0,cd:0,r:{hq:30,tower:16,mech:3,bot:1}[type]};units.push(u);group.position.set(x,0,z);return u}
// Only marked low roofs accept a landing. For open factories the roof is
// a slab above the existing interior, independent of ground navigation.
const surfaces47=V.objects.filter(o=>o.roofAccess==='jump').map(o=>{
 const indoor=V.interiors[o.id]
 return {...o,depth:o.depth*(indoor?.roof==='partial'?.42:1),bottom:indoor?14:0,
  round:o.model==='儲油槽',building:!!indoor||o.model.includes('殘樓')}

})
const roofs43=surfaces47.filter(o=>o.building)
const solids47=[...surfaces47,...V.objects.filter(o=>o.collision==='實體'&&o.roofAccess!=='jump'),...V.wallSegments]
for(const o of roofs43){
 if(o.bottom)blocks.push(o)
 // Recessed roof paint is visible from the ground along the fascia.
 for(const sign of [-1,1]){
  mesh(o.x+sign*o.width/2,o.height-.38,o.z,.15,.48,Math.min(10,o.depth*.6),0x50efbd)
  mesh(o.x,o.height-.38,o.z+sign*o.depth/2,Math.min(10,o.width*.6),.48,.15,0x50efbd)
 }
 if(!o.bottom)mesh(o.x,o.height*.95,o.z,o.width,.1*o.height,o.depth,0x647480)
}
let deck43=null,flight43=null
function onRoof43(o,x,z,pad=0){
 if(o.round)return Math.hypot(x-o.x,z-o.z)<=o.width/2+pad
 return Math.abs(x-o.x)<=o.width/2+pad&&Math.abs(z-o.z)<=o.depth/2+pad
}
// Select the actual top first. Adjacent wall clearances can overlap,
// and object order should not decide which side catches a landing.
function roofAt43(x,z,pad=0){
 let best,gap=Infinity
 for(const o of surfaces47){
  const dx=Math.abs(x-o.x)-o.width/2,dz=Math.abs(z-o.z)-o.depth/2
  if(dx>pad||dz>pad)continue
  const d=o.round?Math.hypot(x-o.x,z-o.z)-o.width/2:Math.max(dx,dz)
  if(d<=pad&&(d<gap||d===gap&&o.height>best.height)){best=o;gap=d}
 }
 return best
}
function rim47(o){return Math.min(1.5,o.width/4,o.depth/4)}
function fit47(o){
 const inset=rim47(o)
 if(o.round){
  const dx=player.x-o.x,dz=player.z-o.z
  const t=Math.min(1,(o.width/2-inset)/Math.max(.001,Math.hypot(dx,dz)))
  player.x=o.x+dx*t;player.z=o.z+dz*t
 }else{
  player.x=clamp(player.x,o.x-o.width/2+inset,o.x+o.width/2-inset)
  player.z=clamp(player.z,o.z-o.depth/2+inset,o.z+o.depth/2-inset)
 }
}
// Only the player can walk past the navigation margin. Use the actual
// bank and bridge outlines for support, and keep solid scenery intact.
function bank50(x,z){
 return !lab&&gap49(x,z,6)&&openBank49(x,z)
}
function move50(x,z,avoidVehicle=true){
 if(player.hp<=0||!step48(x,z,avoidVehicle))return false
 player.x=x;player.z=z
 // Check actual movement, not camera lean or other collision probes.
 if(!lab&&!flight43&&!deck43&&!jump&&!vy&&gap49(x,z)){
  plunge49(player,'失足墜谷')
  return false
 }
 return true
}
function air49(x,z){
 return !lab&&x>3&&x<797&&z>3&&z<437&&gap49(x,z,6)&&
  !solids47.some(o=>o.height>jump&&(!o.bottom||jump+9>o.bottom)&&onRoof43(o,x,z,1.5))
}
function plunge49(u,cause='墜入河谷'){
 if(lab||!gap49(u.x,u.z))return false
 u.hp=0;u.gorge49=cause
 if(u===player){flight43=deck43=null;jump=vy=0;velocity.set(0,0,0)}
 return true
}
function landing49(){
 if(lab||jump>1e-7||!gap49(player.x,player.z,6))return false
 const {x,z}=player
 if(plunge49(player))return true
 // Feet on the dry lip or on a bridge settle on the same side.
 const safe=legal(x,z)||bank50(x,z)?{x,z}:clearLanding45(x,z,7)
 if(!safe)return false
 player.x=safe.x;player.z=safe.z;land43(null)
 return true
}
function push49(u,dx,dz,distance,ram=false){
 if(u.hp<=0||elevation42(u)||u===player&&(flight43||jump||vy))return false
 const length=Math.hypot(dx,dz)
 if(length<.001)return false
 dx/=length;dz/=length
 if(!ram&&!gap49(u.x,u.z,12))return false
 let x=u.x,z=u.z
 // A close shove has to reach the actual drop. No movement through cover.
 for(let i=.25;i<=distance+.001;i+=.25){
  const a=u.x+dx*i,b=u.z+dz*i
  if(!legal(a,b)){
   if(lab||!gap49(a,b,5)||!openBank49(a,b))break
   if(!gap49(a,b))continue
   u.x=a;u.z=b;return plunge49(u,ram?'遭衝撞墜谷':'遭推擠墜谷')
  }
  x=a;z=b
 }
 if(ram){u.x=x;u.z=z}
 return false
}
function openBank49(x,z){
 return z>3&&z<437&&!solids47.some(o=>!o.bottom&&onRoof43(o,x,z,1.5))
}
function press49(a,b,ox,oz){
 if(lab||a.hp<=0||b.hp<=0||(a===player||b===player)&&(flight43||jump||vy)||elevation42(a)||elevation42(b)||!gap49(b.x,b.z,9))return
 const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),vx=a.x-ox,vz=a.z-oz
 if(d<.01||d>6.2||vx*dx+vz*dz<.001||vx*dx+vz*dz<.7*d*Math.hypot(vx,vz)||!clear(a,b,2))return
 if(push49(b,dx,dz,5)){
  if(a===player){result='敵機墜谷';until=time+2}
  return
 }
 // Maintain contact during a sustained push toward a nearby drop.
 const step=Math.min(.8,(vx*dx+vz*dz)/d)
 const x=b.x+dx*step/d,z=b.z+dz*step/d
 if(gap49(b.x+dx*9/d,b.z+dz*9/d)&&legal(x,z)){
  b.x=x;b.z=z
  if(b===rival)brain.next=0
 }
}
function replayGorge49(u,g,cause){
 const p=new Vec(u.x,0,u.z),camera=new T.PerspectiveCamera(50,innerWidth/innerHeight,.1,1800)
 const [l,r]=river49[Math.round(p.z)]
 const side=p.x<(l+r)/2?1:-1
 const centreZ=p.z<44?Math.min(30,p.z):p.z>78&&p.z<184?clamp(p.z,92,170):
  p.z>256&&p.z<341?clamp(p.z,270,327):p.z>379?Math.max(393,p.z):p.z
 const angle=(centreZ-p.z)/14
 const run=t=>{
  g.position.y=-Math.min(depth49+11,10*t*t)
  g.position.x=p.x+side*Math.min(4,2*t);g.position.z=p.z+angle*Math.min(4,2*t)
  g.rotation.z=-side*Math.min(1.4,.33*t*t)
  g.rotation.x=Math.min(.5,.23*t)
 }
 scene.add(g)
 if(u!==player){
  events19.push({parent:scene,g,body:true,t:0,life:2.4,run})
  result=u.t?'敵機墜谷':'友機墜谷';until=time+2
  return
 }
 player.group.visible=false
 replay19={g,p,camera,run,side,centreZ,gorge:true,t:0}
 fatal19=null;cancelShot();keys={}
 $('kill19').hidden=false;$('cause19').textContent=cause+' · 機甲摔毀'
}
function renderGorge49(dt){
 const a=replay19,{p,camera,side,g}=a
 a.t+=dt;a.run(a.t)
 const h=Math.max(-depth49,g.position.y)
 camera.position.set(p.x+side*16,19+h*.56,a.centreZ)
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 camera.lookAt(g.position.x,Math.max(-depth49,h+3.5),g.position.z)
 renderer.render(scene,camera)
 if(a.t>=2.8)stop19()
}
// Only actual movement can start a fall. Camera lean and path probes must
// never detach the player from a roof. Use the visible edge, not the AI grid.
function open48(x,z,h){
 if(x<=3||x>=797||z<=3||z>=437||broken&&x>=343&&x<=457&&z>=337&&z<=383)return false
 if(drill&&!inDrill(x,z,3)||floor42(x,z)>h+1e-6)return false
 for(const o of solids47){
  if(o.height<=h||!onRoof43(o,x,z)||o.bottom&&h+9<=o.bottom)continue
  if(posts42.some(p=>p.id===o.id))continue
  return false
 }
 return true
}
function step48(x,z,avoidVehicle=true){
 const u=player,h=elevation42(u)
 if(h>0&&!flight43){
  const top=deck43,below=floor42(x,z)
  if(top&&onRoof43(top,x,z))return true
  if(!top&&below>0&&Math.abs(below-h)<=Math.max(1.5,1.4*Math.hypot(x-u.x,z-u.z)))return true
  if(!open48(x,z,h))return false
  // A higher face across a slot narrower than the hull leaves no place
  // to descend. Check only ahead of the moving foot, never along the rim.
  if(top){
   const dx=Math.sign(x-u.x),dz=Math.sign(z-u.z)
   for(let i=.5;i<=6;i+=.5){
    const a=x+dx*i,b=z+dz*i
    if(legal(a,b))break
    if(!open48(a,b,h))return false
    if(roofAt43(a,b))break
   }
  }
  const next=roofAt43(x,z)
  if(next&&next.height===h){deck43=next;return true}
  // Keep walking through the foot of a ramp.
  if(!top&&h<=1.5&&walk42(u,x,z))return true
  flight43={fall:true,launchRoof:top,safe:{x:u.x,z:u.z,deck:top}}
  deck43=null;jump=h;vy=0
  return true
 }
 return walk42(u,x,z)&&(!avoidVehicle||jump>6||!touchesVehicle(x,z))
}
function fall48(dt){
 const f=flight43,{x,z}=player
 if(f.slide){slide45(f,dt);return}
 const prev=jump
 jump+=vy*dt-16*dt*dt;vy-=32*dt
 // A lower ledge can support the feet beside a gap too narrow to stand in.
 const next=roofAt43(x,z)||(!legal(x,z)&&roofAt43(x,z,1.5))
 if(next&&(next!==f.launchRoof||onRoof43(next,x,z))&&prev>=next.height&&jump<=next.height){land43(next);return}
 const h=floor42(x,z)
 if(h&&prev>=h&&jump<=h){land43(null);return}
 if(legal(x,z))f.safe={x,z}
 if(jump>0||landing49())return
 if(legal(x,z)){land43(null);return}
 // The walkable ground starts a few metres beyond many visible walls.
 // Finish that clearance smoothly, without catching the old roof again.
 const clear=(a,b)=>{
  const n=Math.ceil(Math.hypot(a-x,b-z)*3)
  for(let i=1;i<n;i++)if(!open48(x+(a-x)*i/n,z+(b-z)*i/n,0))return false
  return true
 }
 const near=clearLanding45(x,z,12)
 f.slide=near&&clear(near.x,near.z)?near:clearLanding45(x,z,30,clear)||near||f.safe
 jump=Math.min(.04,Math.max(1e-6,prev))
 slide45(f,dt)
}
function roofStep43(x,z){
 if(deck43)return onRoof43(deck43,x,z)||open48(x,z,deck43.height)
 if(flight43&&air49(x,z))return true
 if(flight43?.fall){
  if(!open48(x,z,jump))return false
  // Keep the last clear foothold when hitting the next wall on descent.
  if(legal(player.x,player.z)&&!legal(x,z)&&!floor42(x,z)){
   const near=roofAt43(x,z,4.5)
   if(!near||near.height>jump)return false
  }
  return true
 }
 if(!flight43)return false
 if(flight43.post)return postAir45(x,z)
 const o=roofAt43(x,z,4.5)
 if(!o)return legal(x,z)
 // Once the feet clear the eave, the ground clearance mask is irrelevant.
 if(jump>=o.height){
  if(x<=3||x>=797||z<=3||z>=437||broken&&x>=343&&x<=457&&z>=337&&z<=383)return false
  if(drill&&!inDrill(x,z,3))return false
  for(const other of solids47){
   if(other.height<=jump||other.id===o.id||!onRoof43(other,x,z,1.5))continue
   if(other.bottom&&jump+9<=other.bottom)continue
   return false
  }
  return true
 }
 if(o.bottom&&jump>o.bottom-9&&onRoof43(o,x,z,1.5))return false
 return legal(x,z)
}
function roofApproach44(u){
 if(!flight43||flight43.post||flight43.fall)return
 const o=roofAt43(u.x,u.z,4.5)
 if(!o||jump<o.height||flight43.launchRoof===o)return
 // Ground collision has removed the inward speed. Allow the player to clear
 // the hull margin as soon as the feet are high enough, even on a short tap.
 if(flight43.wall===o&&vy>0){
  for(const k of ['x','z']){
   const edge=(k==='x'?o.width:o.depth)/2
   if(Math.abs(u[k]-o[k])>=edge&&Math.abs(velocity[k])>.01&&velocity[k]*(o[k]-u[k])>0)
    velocity[k]=Math.sign(velocity[k])*Math.max(8,Math.abs(velocity[k]))
  }
  flight43.wall=null
 }
 // When boosting onto a low roof, brake only the excess travel beyond the
 // far lip. Reversing direction and jumping off the roof remain unrestricted.
 // A narrow cover edge can be cleared in one jump. Do not trap a
 // through-jump by braking on the near side of a container.
 if(Math.min(o.width,o.depth)<4)return
 const remaining=(vy+Math.sqrt(vy*vy+64*(jump-o.height)))/32
 if(remaining<=0)return
 for(const k of ['x','z']){
  const dir=Math.sign(velocity[k]),half=(k==='x'?o.width:o.depth)/2
  const distance=half-Math.min(2,half*.65)+(o[k]-u[k])*dir
  if(distance>0&&dir&&distance/remaining<Math.abs(velocity[k]))
   velocity[k]=dir*distance/remaining
 }
}
// High jumps use world-space altitude. Only supported walking uses the
// perimeter stop. A jump can cross the rim or settle back onto the incline.
function postAir45(x,z){
 if(air49(x,z))return true
 if(flight43.constrained)return legal(x,z)
 for(const site of sites45.values())if(jump<site.height&&onRoof43(site,x,z,2.5))return false
 if(x<=3||x>=797||z<=3||z>=437||broken&&x>=343&&x<=457&&z>=337&&z<=383)return false
 const h=floor42(x,z)
 if(h)return jump>=h-1e-6
 if(legal(x,z))return true
 if(onRoof43(flight43.post,x,z,4))return true
 return !blocks.some(b=>b.height>jump&&onRoof43(b,x,z,1.5))
}
function settlePost45(){
 const {x,z}=player,post=flight43.post
 if(floor42(x,z)){
  const [s,v]=local42(post,x,z)
  const inside=clamp(s,0,post.length-3)
  const across=clamp(v,3,post.breadth-3)
  if(post.south){
   player.x=post.edge+across;player.z=post.entry+inside
  }else{
   player.x=post.entry+inside*post.dir
   player.z=post.edge+(inside>=post.run+3?across:across<post.span?Math.min(post.span-3,across):Math.max(post.span+3,across))
   if(across>=post.span)player.x=post.entry+Math.max(3,inside)*post.dir
  }
 }else if(!legal(x,z)){
  // A narrow clearance band can still lie between the lip and the path.
  // Prefer a nearby free cell instead of returning to the launch point.
  const p=clearLanding45(x,z,8)||flight43.safe
  player.x=p.x;player.z=p.z
  if(p.deck){land43(p.deck);return}
 }
 land43(null)
}
function clearLanding45(x,z,radius,reachable=null){
 let best=null,d=Infinity
 for(let a=Math.round(x)-radius;a<=Math.round(x)+radius;a++)
  for(let b=Math.round(z)-radius;b<=Math.round(z)+radius;b++){
   const gap=(a-x)**2+(b-z)**2
   if(gap<d&&legal(a,b)&&(!reachable||reachable(a,b))){best={x:a,z:b};d=gap}
  }
 return best
}
function slide45(f,dt){
 const dx=f.slide.x-player.x,dz=f.slide.z-player.z,d=Math.hypot(dx,dz)
 const t=Math.min(1,dt*clamp(-vy,12,30)/Math.max(d,.001))
 player.x+=dx*t;player.z+=dz*t
 if(t>=1){
  f.safe=f.slide
  f.slide=null
  f.constrained=true
  if(jump<=.05)land43(null)
 }
}
function descend45(dt){
 const f=flight43,{x,z}=player
 if(f.slide){slide45(f,dt);return}
 const h=floor42(x,z),roof=roofAt43(x,z)
 if(legal(x,z))f.safe={x,z}
 const previous=jump
 jump+=vy*dt-(32/3)*dt*dt;vy-=(64/3)*dt
 if(vy>0)return
 if(landing49())return
 if(h&&jump<=h){settlePost45();return}
 if(roof&&jump<=roof.height){land43(roof);return}
 if(!h&&!roof&&!legal(x,z)&&(jump<=0||!postAir45(x,z))){
  // Slide off a rock or the clearance band instead of snapping back uphill.
  f.slide=clearLanding45(x,z,30)||f.safe
  jump=jump<=0?.04:previous
  slide45(f,dt)
  return
 }
 if(jump<=0)settlePost45()
}
function beginLeap43(){
 const height=floor42(player.x,player.z)
 if(height){
  const post=posts42.find(o=>onRoof43(o,player.x,player.z))
  flight43={post,origin:height,safe:{x:player.x,z:player.z}}
  jump=height;vy=16
  return
 }
 const origin=deck43?.height||0
 flight43={launchRoof:deck43,lift:false,wantLift:!!keys.shift,safe:{x:player.x,z:player.z,deck:deck43}}
 deck43=null
 jump=origin
 vy=24
}
function land43(o){
 deck43=o||null
 if(o){
  // Settle the feet inside the rim, including a glancing landing.
  if(!(flight43?.post||flight43?.fall)||!onRoof43(o,player.x,player.z))fit47(o)
 }
 jump=vy=0
 flight43=null
 recover=time+.14
 // Brake at roof contact so a boosted approach does not skid across the deck.
 velocity.clampLength(0,o?0:!empty35&&!raised35&&keys.shift&&keys.w?28*pace53:8*pace53)
}
function settle43(){
 if(flight43.post){settlePost45();return}
 const o=roofAt43(player.x,player.z)
 if(o&&jump>=o.height){land43(o);return}
 if(!legal(player.x,player.z)){
  const p=flight43.safe
  player.x=p.x;player.z=p.z
  land43(p.deck)
 }else land43(null)
}
function leap43(dt,target){
 if(flight43.fall){fall48(dt);return}
 if(flight43.post){descend45(dt);return}
 const f=flight43,{x,z}=player
 const above=roofAt43(x,z)
 if(above&&jump>=above.height)f.safe={x,z,deck:above}
 else if(legal(x,z))f.safe={x,z,deck:null}
 // One additional 9 m of potential altitude during ascent, never stack thrust.
 if(!f.lift&&vy>0&&(keys.shift||f.wantLift)&&!empty35&&energy35>=liftCost52&&!raised35&&!keys.c&&mobility26(player)===1){
  f.lift=true
  vy=Math.sqrt(vy*vy+2*32*9)
  spend43(liftCost52)
 }
 f.wantLift=false
 const prev=jump
 jump+=vy*dt-16*dt*dt;vy-=32*dt
 const slab=roofAt43(x,z,1.5)
 if(slab?.bottom&&prev<slab.height&&jump>slab.bottom-9){
  jump=slab.bottom-9;vy=Math.min(0,vy)
 }
 if(vy>0)return
 // At exactly 18 m there may be no sampled frame above the lip. Resolve
 // the analytic apex, but only when moving into the reachable face.
 if(vy+32*dt>0){
  const lip=roofAt43(x,z,4)
  if(lip&&Math.abs(jump+vy*vy/64-lip.height)<1e-5&&
     (onRoof43(lip,x,z)||(lip.x-x)*target.x+(lip.z-z)*target.z>0)){
   land43(lip);return
  }
 }
 if(above&&prev>=above.height&&jump<=above.height){
  land43(above)
  return
 }
 if(landing49())return
 // A jump beyond the launch lip is a descent, even inside its ground mask.
 if(f.launchRoof&&jump<f.launchRoof.height&&!onRoof43(f.launchRoof,x,z)){
  f.fall=true
  if(jump<=0)fall48(0)
  return
 }
 // Resolve the ground grid's clearance strip outside a wall. A mech that
 // misses the lip returns to the last clear position instead of entering it.
 const near=roofAt43(x,z,4.5)
 if(near&&prev>=near.height&&jump<near.height&&!legal(x,z)){
  if(onRoof43(near,x,z,1.5)){
   land43(near)
  }else{
   const p=f.safe
   player.x=p.x;player.z=p.z
   if(p.deck)land43(p.deck)
  }
 }else if(jump<=1e-7)land43(null)
}
function roofHint43(){
 if(deck43)return deck43.id+' '+(deck43.building?'屋頂':deck43.model)+' '+deck43.height+' m · 直接走出邊緣即可落下　'
 if(flight43?.post)return (vy<0?'下降 ':'跳躍 ')+'高度 '+jump.toFixed(1)+' m　'
 if(flight43)return (flight43.lift?'推進跳躍 ':'跳躍 ')+jump.toFixed(1)+' m　'
 if(lab&&!lane14)return ''
 const o=roofAt43(player.x,player.z,15)
 if(!o)return ''
 if(o.bottom&&onRoof43(o,player.x,player.z))return '室內 · 先離開屋簷　'
 if(o.height>9&&(empty35||energy35<liftCost52))return o.model+' '+o.height+' m · 推進能量不足，等待回充　'
 return o.id+' '+(o.building?'屋頂':o.model)+' '+o.height+' m · '+(o.height>9?'Shift＋空白':'空白')+' 跳上　'
}

// V42: local s runs uphill, v runs across the stairs. North-lane trails face south.
const posts42=V.objects.filter(o=>o.perch).map(o=>{
 const south=o.perch.kind==='ridge'
 const length=south?o.depth:o.width,breadth=south?o.width:o.depth
 const entry=south?o.z-length/2:o.x-o.perch.dir*length/2
 const edge=(south?o.x:o.z)-breadth/2
 return {...o,...o.perch,south,entry,edge,length,breadth,run:length-(south?18:20)}
})
function local42(o,x,z){
 return [(o.south?z-o.entry:(x-o.entry)*o.dir),(o.south?x:z)-o.edge]
}
// Faceted shoulders flank a continuous walkable incline. The corresponding
// projectile boxes subdivide the slope into one-metre elevation bands.
function ridge42(o){
 const positions=[],colors=[]
 function face(a,b,c,hex){
  const color=new T.Color(hex)
  positions.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b)
 }
 let prev
 for(let i=0;i<=10;i++){
  const s=i<=7?i*6:o.run+(i-7)*6,h=Math.min(s/o.run,1)*o.height
  const row=[-1,1].flatMap(side=>{
   const z=o.entry+s,jitter=Math.sin(i*17+side*11)
   return [[o.x+side*(10+jitter),-.15,z],[o.x+side*(8.6+jitter),h*(.65+jitter*.13),z],
    [o.x+side*(6.7+.6*jitter),h,z],[o.x+side*(4+.4*jitter),h+.02,z]]
  })
  row.splice(4,4,...row.slice(4).reverse())
  if(prev)for(let j=0;j<7;j++){
   const rock=[0x656b63,0x74786b,0x818575,0x555e56]
   face(prev[j],row[j],prev[j+1],j===3?0x998f75:j===2||j===4?0x687555:rock[(i+j)%4])
   face(row[j],row[j+1],prev[j+1],j===3?0xa5987e:j===2||j===4?0x74805a:rock[(i*3+j)%4])
  }
  prev=row
 }
 for(let j=1;j<6;j++)face(prev[j],prev[j+1],[o.x,0,o.entry+o.length],0x6b7167)
 face(prev[0],prev[1],[o.x,0,o.entry+o.length],0x545d53)
 face(prev[6],prev[7],[o.x,0,o.entry+o.length],0x545d53)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const crag=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}))
 crag.receiveShadow=crag.castShadow=true
 scene.add(crag)
 for(const s of [0,12,24,36,54])for(const side of [-1,1]){
  const x=o.x+side*6.7,z=o.entry+s,y=Math.min(1,s/o.run)*o.height
  mesh(x,y+.42,z,.45,1.4,.45,0x384841)
  mesh(x,y+1.15,z,.54,.45,.54,teams[o.team])
 }
}
function buildPost42(o){
 const {entry,edge:north,dir,run,span,length:width,breadth:depth,height,team,south}=o
 function tile(x,y,z,w,h,d,c){
  return south?mesh(z,y,x,d,h,w,c):mesh(x,y,z,w,h,d,c)
 }
 const color=teams[team],step=run/height
 function part(s,v,w,d,h){
  const x=entry+dir*(s+w/2),z=north+v+d/2
  blocks.push(south?{x:z,z:x,width:d,depth:w,height:h}:{x,z,width:w,depth:d,height:h})
  if(south)return
  tile(x,h/2,z,w,h,d,0x485867)
  tile(x,h-.09,z,w,.18,d,0x8696a0)
  if(h===height&&w>step){
   for(let y=4;y<height;y+=6)tile(x,y,z,w+.1,1.1,d+.1,0x243846)
   tile(x,h-1,z,w+.18,.6,d+.18,color)
   for(let a of [-1,1])for(let b of [-1,1])
    tile(x+a*(w/2-.46),h/2-.2,z+b*(d/2-.46),1.2,h-.4,1.2,0x687b89)
  }
 }
 part(run,0,width-run,depth,height)
 if(depth>span)part(0,span,run,depth-span,height)
 for(let i=0;i<height;i++){
  part(i*step,0,step,span,i+1)
  if(south)continue
  const x=entry+dir*(i*step+.16)
  tile(x,i+1.02,north+span/2,.32,.045,span-2,i%5===0?0xffd26a:0xc7d3d6)
  for(let v of [.6,span-.6])tile(x+dir*(step/2-.16),i+1.04,north+v,step,.08,1.1,color)
 }
 // A yellow outline marks the tested firing position on the exposed side.
 const padS=south?run+9:4,padV=south?span/2:span+5
 for(const sign of [-1,1]){
  tile(entry+dir*(padS+3*sign),height+.13,north+padV,.32,.08,6,0xffd26a)
  tile(entry+dir*padS,height+.13,north+padV+3*sign,6,.08,.32,0xffd26a)
 }
 // Direction marks at the foot and a firing pad on the flat landing.
 for(let s of [-6,-3,run+3,run+5])for(let sign of [-1,1]){
  const y=s<0?.22:height+.06
  tile(entry+dir*s,y,north+span/2+sign*1.55,1,.1,3.8,s<0?color:0xffd26a).rotation.y=(south?1:-1)*sign*dir*.55
 }
 if(south){ridge42(o);return}
 for(let v of [1,depth-1])tile(entry+dir*(run+(width-run)/2),height+.05,north+v,18,.1,.45,color)
 tile(entry+dir*(width-1),height+.05,north+depth/2,.45,.1,depth-2,color)
}
for(const post of posts42)buildPost42(post)
function floor42(x,z){
 for(const o of posts42){
  if(Math.abs(x-o.x)>o.width/2||Math.abs(z-o.z)>o.depth/2)continue
  const [s,v]=local42(o,x,z)
  if(s>=0&&s<=o.length&&v>=0&&v<=o.breadth)
   return v>=o.span?o.height:Math.min(o.height,s*o.height/o.run)
 }
 return 0
}
function elevation42(u){
 if(u===player&&flight43)return 0
 if(u===player&&deck43)return deck43.height
 return u?.type==='mech'?floor42(u.x,u.z):0
}
function walk42(u,x,z){
 if(u===player&&(deck43||flight43))return roofStep43(x,z)
 if(legal(x,z)||u===player&&bank50(x,z))return true
 if(drill)return false
 for(const o of posts42){
  const [s,v]=local42(o,x,z)
  if(s< -4||s>o.length-3||v<3||v>o.breadth-3)continue
  // Only the stair mouth connects to the ground. Keep the hull inside roof edges.
  if(v<=o.span-3||s>=o.run+3||s>=3&&v>=o.span+3)
   return Math.abs(floor42(x,z)-elevation42(u))<=Math.max(1.5,Math.abs(o.south?z-u.z:x-u.x)*o.height/o.run+.001)
 }
 return false
}
function postHint42(){
 if(flight43)return ''
 for(const o of posts42){
  const [s,v]=local42(o,player.x,player.z),d=Math.hypot(s,v-o.span/2)
  const label=o.south?'北路制高點':'後防兵工廠'
  if(s>0&&s<=o.length&&v>=0&&v<=o.breadth){
   const h=elevation42(player)
   const hint=h<o.height?'':o.south?' · 主橋在'+(o.team?'西南':'東南'):v<o.span?' · 往南繞至側翼':' · 往'+(o.team?'西':'東')+'側黃框'
   return label+(o.south?(h===o.height?' 山頂 ':' 上坡 '):(h===o.height?' 屋頂 ':' 階梯 '))+h.toFixed(1)+' m'+hint+(h===o.height?' · 可直接走下':'')+'　'
  }
  if(d<35)return label+' 入口 '+Math.round(d)+' m · 朝'+(o.south?'南':o.dir>0?'東':'西')+(o.south?'上山　':'登樓　')
 }
 return ''
}
for(let o of [...V.objects,...V.wallSegments]){
if(o.perch)continue
let {x,z,width:w,height:h,depth:d,model:m,id}=o
if(o.collision==='逐牆')continue
if(o.collision==='通行'){
 if(id==='淺灘'){mesh(x,.36,z,w,.24,d,0x578c95);continue}
 const deck=id==='石橋'?new T.Group():scene
 if(deck!==scene)scene.add(deck)
 if(id==='石橋')bridge=deck
 const beam=(x,y,z,w,h,d,color)=>mesh(x,y,z,w,h,d,color,box,deck)
 beam(x,-.55,z,w,2.06,d,0x94999a)
 for(const side of [-1,1]){
  const edge=z+side*(d/2-.65)
  beam(x,.5,edge,w,.06,1.3,0x303638)
  beam(x,-2,edge,w,1.4,1.4,0x46505a)
  for(let i=-w/2+2;i<w/2;i+=6)
   beam(x+i,.55,edge,3,.06,.65,0xffb544)
  for(let i=-w/2+4;i<w/2;i+=12)
   beam(x+i,-3,edge,1.1,3.4,1.5,0x59616a)
 }
 for(const i of [-1,1]){
  const cx=x+i*(id==='石橋'?32:18)
  beam(cx,-23,z,4,42,d-6,0x475564)
  beam(cx,-3,z,7,3,d-2,0x566675)
 }
 continue
}
if(o.collision==='遮視'){mesh(x,h*.44,z,w,h*.8,d,0x2d5743,cone);continue}
if(m==='防禦砲塔'||m==='指揮機庫'){let t=+id.startsWith('R'),u=unit(x,z,t,m==='防禦砲塔'?'tower':'hq');u.site=id;u.tier=o.tier;u.guardLane=o.lane;mesh(0,h*.36,0,w,h*.72,d,0x354451,box,u.group);mesh(0,h*.76,0,w*.92,3,d*.92,teams[t],box,u.group);mesh(0,h*.88,0,w*.61,h*.18,d*.6,0x607484,box,u.group);if(u.type==='tower')mount59(u);continue}
if(['岩塊','岩脊','山脊'].includes(m)){mesh(x,h*.48,z,w,h,d,0x787c79,stone);mesh(x-w*.19,h*.29,z+d*.16,w*.67,h*.68,d*.6,0x8d8d80,stone)}
else if(m==='儲油槽')mesh(x,h/2,z,w,h,d,0xae8b62,tank)
else if(m&&m.includes('殘樓')){
mesh(x,h*.46,z,w,h*.92,d,0x92877c)
for(let i=4;i<h-1;i+=4)mesh(x,i,z,w+.2,1.25,d+.2,0x485057)
for(let j=-1;j<=1;j++)mesh(x+j*w*.37,h*.48,z,2,h,d+.4,0xb0a998)
if(o.roofAccess!=='jump')mesh(x,h-.5,z+d*.28,w,2,d*.45,0x746e68)}
else mesh(x,h/2,z,w,h,d,id.startsWith('N')?0x928472:id.startsWith('K')?0x737876:id.startsWith('S')?0xb07356:o.parent?0x99b2ac:0x899298)
if(h>=2)blocks.push(o)}
// Class tuning is separate from the nine-metre skeleton and ground clearance.
const frames51={
 standard:{name:'中型機甲',role:'均衡作戰',text:'沿用原型機的雙砲、盾牌和機動性。適合熟悉三路戰場。',hp:900,shield:600,walk:8,boost:28,range:320,light:320,scan:265,paint:0x23c4ff,plate:0x879292},
 sniper:{name:'狙擊型',reload:3.6,damage:1.2,hp:780,shield:450,walk:8,boost:28,range:460,light:280,scan:400,paint:0x57ccff,plate:0xc3d4e0,
  role:'遠程直射',text:'比中型主砲多 20% 傷害，瞄準散布縮至三分之一。'},
 scout:{name:'輕型偵察',hp:700,shield:360,walk:11,boost:35,thrust:.8,range:280,light:260,scan:440,paint:0x55ecc1,plate:0x509289,
  blade:{reach:8,hit:400,finisher:500},role:'輕裝機動',text:'推進比中型省能 20%，可為友軍榴彈砲定位。'},
 tank:{name:'重型機甲',reload:3.6,hp:1350,shield:900,guardDrain:7,pace:.8,range:150,light:180,thrust:1.5,damage:1.6,report:310,scan:150,paint:0xffb550,plate:0x92866a,
  role:'前線防禦',text:'中型八成移速。舉盾省能 30%，推進多耗 50%。'},
 mortar:{name:'重砲型',blast:9,direct:185,splash:120,reload:4.5,hp:850,shield:480,walk:7,boost:25,range:380,light:230,scan:240,paint:0xb3a3ff,plate:0x8584aa,
  role:'間接火力',text:'右鍵俯瞰，滑鼠上下調距。榴彈越過掩體打擊小隊。'}
}
for(const [id,spec] of Object.entries(frames51)){
 spec.melee=id==='tank'?'雙手流星錘':spec.blade?'突擊短刀':'動力刀'
 if(spec.pace){
  spec.walk=frames51.standard.walk*spec.pace
  spec.boost=frames51.standard.boost*spec.pace
 }
 spec.secondary=id==='scout'?'速射砲':'輕砲'
 spec.primary=({standard:'重砲',scout:'短管砲',tank:'攻堅砲',sniper:'狙擊砲',mortar:'榴彈砲'})[id]
}
const requested51=typeof location==='undefined'?null:new URLSearchParams(location.search).get('frame')
const model51=Object.hasOwn(frames51,requested51)?requested51:'standard'
const frame51=frames51[model51]
const pace53=frame51.pace??1,guardDrain53=frame51.guardDrain??10
const boostDrain52=20*(frame51.thrust||1),liftCost52=Math.round(120*(frame51.thrust||1))/10
const range42=frame51.range
function reach51(big){return big?frame51.range:frame51.light}
function resist51(damage,u=player){return spec57(u)===frames51.tank?Math.round(damage*.75):damage}
function indirect51(){return model51==='mortar'&&heavy&&!sword23}
const home46={x:87,z:220}
let player=unit(home46.x,home46.z,0,'mech')
let rival=unit(713,220,1,'mech'),brain={},report={fired:0,duels:0,cover:0,states:new Set()}
player.hp=player.max=frame51.hp
// A mixed match draws each AI pilot independently. Keep the slot and
// chassis between respawns. Training retains the fixed red dummy.
function drawTeam57(random=Math.random){
 const pool=Object.values(frames51)
 return Array.from({length:5},()=>pool[Math.floor(random()*pool.length)])
}
const team57=typeof location!=='undefined'&&new URLSearchParams(location.search).get('classic')!=='1'
const pilots57=[],mechs57=[player,rival]
player.frame=frame51
if(team57){
 const draw=drawTeam57()
 for(const [t,l] of [[0,0],[0,2],[1,0],[1,1],[1,2]]){
  const u=t&&l===1?rival:unit(t?721:79,206+14*l,t,'mech')
  u.frame=draw.shift()
  u.hp=u.max=u.frame.hp
  u.pilotLane=l
  pilots57.push(u)
  if(u!==rival)mechs57.push(u)
 }
}
function spec57(u){return u.frame||frames51.standard}
function fireFactor57(f,big){
 return big?(f.damage??(f===frames51.scout ? .8 : 1)):f===frames51.scout ? .7 : 1
}
function resetDummy57(){
 if(!pilots57.length)return
 for(const u of pilots57){
  u.tag57?.remove()
  if(u!==rival)scene.remove(u.group)
 }
 units=units.filter(u=>u.pilotLane==null||u===rival)
 pilots57.length=0;mechs57.length=2
 delete rival.frame;delete rival.pilotLane
 const trim=[]
 rival.group.traverse(m=>{if(m.userData.trim57)trim.push(m)})
 for(const m of trim)m.removeFromParent()
 rival.gun.scale.set(.74,.8,4.3)
 rival.rest27=rival.rest27.filter(([m])=>!m.userData.trim57)
 rival.impact=null
}
function robot(u,spec=null){
 let c=u.pilotLane!=null?teams[u.t]:spec?.paint||teams[u.t],p=u.group,d=0x23303b,steel=spec?.plate||0x879292
 u.legs=[]
 for(let i of [-1,1]){
 let q=new T.Group();q.position.set(i,4,0);u.legs.push(q);p.add(q)
 mesh(0,-1,0,1.3,2,1.35,d,box,q);mesh(0,-2.7,0,1.45,2,1.6,steel,box,q);mesh(0,-3.56,.35,1.65,.88,2.5,d,box,q)
 mesh(0,-2.4,.86,1,.9,.18,c,box,q)
 mesh(i*1.9,6.7,0,1.2,1.7,2.5,c,box,p);mesh(i*2,5.4,.6,.85,1.5,1.6,d,box,p)
 mesh(i*1.12,6,-1.6,1,3,1,d,box,p);mesh(i*1.12,7.55,-1.6,.7,.1,.65,steel,box,p)}
 u.hips=mesh(0,4.3,0,2.9,1.3,2,d,box,p);mesh(0,6.2,0,3,2.6,2.5,steel,box,p);mesh(0,6.6,1.34,2.6,1.4,.48,c,box,p)
 mesh(0,8.25,.3,1.6,1.5,1.6,d,box,p);mesh(0,8.4,1.16,1.3,.34,.16,0xffd762,box,p)
 u.gun=mesh(1.64,6,2.7,.74,.8,4.3,d,box,p)
 // Combat variants retain the same standing height and leg joints.
 if(!spec||spec===frames51.standard)return
 const trim=0x293847,lamp=0xbefaff
 const plate=(x,y,z,w,h,l,color=steel,parent=p)=>{
  const m=mesh(x,y,z,w,h,l,color,box,parent)
  if(u.pilotLane!=null)m.userData.trim57=true
  return m
 }
 for(const i of [-1,1]){
  const leg=u.legs[i>0?1:0]
  plate(i*.72,-2.5,0,.19,1.55,1.25,steel,leg)
  plate(i*.82,6.45,1.61,.66,.65,.12,trim)
  for(let j=0;j<3;j++)plate(i*.82,6.25+j*.2,1.69,.59,.06,.08,steel)
  plate(i*1.95,5.24,1.42,.73,.22,.16,c)
  plate(i*1.12,5.2,-2.18,.5,1.13,.32,c)
  if(spec===frames51.tank){
   plate(i*1.98,6.93,0,1.58,1.85,2.85)
   plate(i*2.0,7.45,1.46,1.42,.25,.09,c)
   plate(i*2.08,5.25,.84,1.23,1.72,1.8)
   plate(i*1.05,5.68,1.35,.87,.8,.32)
   plate(0,-2.58,1,1.57,1.6,.58,steel,leg)
   plate(0,-2.8,1.3,1.25,.23,.08,c,leg)
   plate(i*1.12,4.33,.95,.96,1.52,.63)
   plate(i*.77,7.53,-1.83,1.35,.97,1.18)
  }else if(spec===frames51.scout){
   plate(i*1.34,7.38,-1.6,.36,2.34,1.08,c)
   plate(i*1.34,8.55,-1.6,.36,.15,1.08,lamp)
   plate(i*.86,8.12,-.12,.31,.67,.94,steel)
   plate(i*.86,8.7,-.38,.085,.6,.085,c)
   plate(i*.5,-2.6,-1,.6,1.75,.65,trim,leg)
  }else if(spec===frames51.mortar){
   plate(i*1.05,7.17,-1.95,1.53,3.1,1.76)
   plate(i*1.05,8.42,-1.95,1.56,.28,1.8,c)
   for(let j=0;j<3;j++)plate(i*1.05,6.4+j*.55,-2.88,1.02,.29,.14,trim)
   plate(i*2.07,7.12,1.24,.92,.75,.31,steel)
  }else{
   plate(i*.9,8.22,-.1,.34,.88,.92)
   plate(i*1.95,7.23,1.28,1.05,.33,.21,steel)
   plate(i*.7,7.3,-2.1,.6,1.86,.52,steel)
  }
 }
 if(spec===frames51.sniper){
  plate(0,8.35,1.29,.58,.58,.21,trim)
  plate(0,8.35,1.42,.31,.31,.09,c)
  plate(0,0,.86,.61,.59,.87,trim,u.gun)
  plate(0,0,1.24,.78,.8,.055,c,u.gun)
  plate(0,.66,.15,.51,.41,.34,steel,u.gun)
 }
 if(spec===frames51.mortar)u.gun.scale.set(1.12,1.19,3.65)
}
for(const u of mechs57)robot(u,u.frame)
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
// Reports contain bearing and range, not an unrestricted through-wall view.
function alliedReport51(){
 if(lab||!(model51==='tank'||model51==='mortar'))return null
 const limit=frame51.report||frame51.range+100
 const targets=units.filter(b=>b.t&&b.hp>0&&!b.site&&dist(player,b)>sensor28(player)&&dist(player,b)<limit)
 targets.sort((a,b)=>dist(player,a)-dist(player,b))
 for(const b of targets){
  if(units.some(u=>u!==player&&!u.t&&u.hp>0&&u.role!=='howitzer'&&dist(u,b)<105&&
    (u.field?fieldSight(u,b):['tower','bot'].includes(u.type)&&canSee(u,b))))return b
 }
 return null
}
let reportAt51=0
function report51(){
 const tag=$('intel51')
 tag.hidden=view!==2||lab||!['tank','mortar','scout'].includes(model51)
 if(tag.hidden||time<reportAt51)return
 reportAt51=time+.35
 if(model51==='scout'){
  const count=units.filter(u=>u.hp>0&&u.t&&!u.site&&!u.air&&dist(player,u)<frame51.scan&&canSee(player,u)).length
  tag.textContent='偵察回報　'+count+' 個地面目標'
  return
 }
 const b=alliedReport51()
 if(!b){tag.textContent='友軍偵察　尚無遠處回報';return}
 tag.textContent='友軍偵察　'+(b.type==='mech'?spec57(b).name:b.spec?.name||'步兵')+'　'+heading(Math.atan2(player.x-b.x,player.z-b.z))+'　'+Math.round(dist(player,b))+' m'
}
function feedback(){
 report51()
 $('heavy14').textContent='2 '+frame51.primary
 $('light14').textContent='1 '+frame51.secondary
 let d=Math.round(indirect51()?dist(player,target51()):scoped46?muzzle46().distanceTo(aim):dist(player,aim)),cd=Math.max(0,player.cd)
 $('moves').hidden=view!==2;$('moves').textContent=moveText(); $('hud').hidden=view!==2
 $('hud').textContent=(fp?'第一':'第三')+'人稱 · '+(cursor34?'游標操作 · 放開右 Ctrl 返回':document.pointerLockElement?'已鎖鼠':relock34?'點戰場重新鎖鼠':'自由滑鼠 · Y 連續轉向')+' · '+(sword23?(armed24?frame51.melee:'徒手拳擊'):heavy?(indirect51()?'榴彈砲 · 右鍵俯瞰 · 上下調距':frame51.primary+(scoped46?' · 狙擊 2×':ads?' · 中鍵或左 Alt 2×':'')):frame51.secondary+' '+ammo17+'/'+capacity51)+'   '+velocity.length().toFixed(1)+' m/s   '+label17()+'   ｜   瞄準 '+d+' m'+(d>reach51(heavy)?' · 超出射程':'')+(time<until?'   ｜   '+result:'')
 $('hud').style.borderImage='linear-gradient(to right,#61ffd1 '+(Math.max(0,100-100*cd/(heavy?(frame51.reload||3):ammo17?gap17:reload17)))+'%,#425969 0) 1'
 $('dot').style.color=time<until&&result.startsWith('命中')?'#ff9260':cd>0?'#ffd283':'#73ffce'
}
// Both mounts have independent targets and clocks. Keep towers from
// bombarding opposing structures across the river without a moving target.
function mount59(u){
 const arm=new T.Group(),gun=new T.Group()
 u.group.add(arm,gun)
 u.howitzer59=arm;u.gun59=gun
 arm.position.y=gun.position.y=22.5
 arm.rotation.order=gun.rotation.order='YXZ'
 arm.rotation.y=gun.rotation.y=u.t?-Math.PI/2:Math.PI/2
 arm.rotation.x=-.52
 mesh(0,0,10,5,5,13,0x182832,box,arm)
 mesh(0,0,17,5.8,5.8,3,0x61717f,box,arm)
 mesh(0,0,18.6,4,4,.4,0x101a23,box,arm)
 mesh(0,0,13,5,2,5,teams[u.t],box,gun)
 for(const x of [-1.2,1.2])mesh(x,0,17,1,1,6,0x1c2732,box,gun)
 u.gunAt59=0;u.burst59=0
}
function aimMount59(u,arm,point,arc){
 const start=new Vec(u.x,22.5,u.z)
 const axis=point.clone().sub(start)
 if(arc)axis.y+=4*arcRise51(start,point)
 axis.normalize()
 arm.rotation.y=Math.atan2(axis.x,axis.z)
 arm.rotation.x=-Math.asin(axis.y)
 return start.addScaledVector(axis,arc?19:Math.min(20,start.distanceTo(point)*.8))
}
function defend59(u){
 let near=null,far=null,nd=Infinity,fd=Infinity
 for(const b of units){
  if(b.t===u.t||b.hp<=0||b.type==='tower'||b.type==='hq')continue
  const d=dist(u,b)
  if(d>range21(u))continue
  if(d<=battery59.close){
   if((b===player||d<nd)&&towerSight22(u,b)){
    near=b;nd=b===player?-1:d
   }
  }else if(!b.air&&(b===player||d<fd)&&towerSight22(u,b)){
   far=b;fd=b===player?-1:d
  }
 }
 u.close59=near;u.far59=far
 u.focus22=far===player?far:near||far
 if(near){
  const p=fieldAim(near),o=aimMount59(u,u.gun59,p,false)
  if(time+1e-6>=u.gunAt59){
   hit(u,near,battery59.bullet,o,p)
   flashAt(o,.52,0xffdb80)
   u.burst59=(u.burst59+1)%battery59.volley
   u.gunAt59=time+(u.burst59?battery59.gap:battery59.rest)
  }
 }else u.burst59=0
 if(far){
  // Lock the surface position at launch. A moving target can evade the round.
  const to=new Vec(far.x,elevation42(far),far.z)
  const o=aimMount59(u,u.howitzer59,to,true)
  if(u.cd<=1e-6){
   const line=path([[0,0],[0,0]],u.t?0xff9743:0x62dfff,0)
   line.frustumCulled=false;line.visible=false
   const body=mesh(o.x,o.y,o.z,.62,.62,.62,u.t?0xffbb58:0x56d9ff,geo19)
   const shell={u,o,line,body,h:true,left:battery59.range,frame:battery59}
   setArc59(shell,to)
   shells.push(shell)
   flashAt(o,1.4,0xffde84)
   u.cd=battery59.reload
  }
 }
}
function range21(u){return u.type==='tower'?battery59.range:u.type==='bot'?50:55}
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
 let target=units.filter(b=>b.hp>0&&b.t!==u.t&&(!lab||b===rival)&&!screened55(u,b)&&(b.type!=='mech'||canSee(u,b))&&Math.abs(delta(Math.atan2(b.x-u.x,b.z-u.z),angle))<.06).sort((a,b)=>dist(a,u)-dist(b,u))[0]
 let y=target?.route?1.6:6+elevation42(target)+(target===player?jump-duck:0)-(target?drop27(target):0),height27=6+elevation42(u)-drop27(u)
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
const rev=new Map();function reverse(a){if(!rev.has(a))rev.set(a,a.slice().reverse());return rev.get(a)}function spawnTrooper(t,l,a,i=0){
 let u=unit(...a[i],t,'bot',l,a)
 mesh(0,1,0,1.2,2,1.2,teams[t],box,u.group);mesh(0,2.1,0,.8,.65,.8,0x30363b,box,u.group);mesh(0,2.7,0,2.1,.24,2.1,teams[t],box,u.group);
 u.i=i;u.tag=seq++;u.detour=broken
 return u
}
function wave(){
 if(front.enabled)return deployFront()
 for(const t of [0,1])for(let l=0;l<3;l++){
  const u=spawnTrooper(t,l,fieldRoad(l,t,'infantry'))
  u.squad=Math.floor(u.tag/18)*6+t*3+l
  u.slot=[0,-1,1][Math.floor(u.tag/6)%3]
 }
}
function collapse(){if(broken)return;broken=true;bridge.visible=false;renderer.shadowMap.needsUpdate=true;routes[4].visible=false;routes[5].visible=routes[0].visible
for(let u of units){if(u.air)continue;if(u.z>340&&u.z<380&&u.x>=346&&u.x<=454){if(u.type!=='mech'||!plunge49(u,'石橋中斷墜谷'))u.hp=0;continue}
if(u.field||u.lane!==2||(u.t?u.x<400:u.x>400))continue
let a=u.t?reverse(nav.detour.path):nav.detour.path;let index=a.findIndex(p=>p[0]===(u.t?536:211)&&p[1]===(u.t?329:310));let old=u.route.findIndex(p=>p[0]===(u.t?536:211)&&p[1]===(u.t?329:310))
if(u.i>old){u.route=u.route.slice(old,u.i).reverse().concat(a.slice(index));u.i=0}else u.route=a;rerouted++}
$('breakB').textContent='石橋中斷'}
function sightY42(u,h){
 if(u===player)return elevation42(u)+6+jump-duck-drop27(u)
 if(u.type==='mech')return elevation42(u)+6-drop27(u)
 if(u.role)return u.y+u.height*.55
 return u.route?1.6:u.y??h
}
function clear(a,b,h){
 const dx=b.x-a.x||.00001,dz=b.z-a.z||.00001
 const raised=elevation42(a)||elevation42(b)||(a===player||b===player)&&flight43
 const y=raised?sightY42(a,h):h,dy=raised?sightY42(b,h)-y:0
 for(const o of blocks){
  if(o.height<Math.min(y,y+dy))continue
  const i=(o.x-a.x)/dx,j=(o.z-a.z)/dz,w=o.width/2/Math.abs(dx),d=o.depth/2/Math.abs(dz)
  const near=Math.max(0,i-w,j-d),far=Math.min(1,i+w,j+d)
  if(near<=far&&o.height>=y+dy*(dy<0?far:near)&&(!o.bottom||o.bottom<=y+dy*(dy<0?near:far)))return false
 }
 return true
}
function hit(a,b,damage,origin=null,point=null){
 const source=origin?'塔載機槍':a.route?'步兵':a.type==='hq'?'基地':'砲塔'
 if(origin){
  const l=path([[0,0],[0,0]],0xffec88,0)
  l.geometry.setFromPoints([origin,point]);fx.push({l,age:.09})
 }
 if(b===player&&guard35(a.x-b.x,a.z-b.z)){damage=absorb35(damage);if(!damage){incoming16(a.x-b.x,a.z-b.z,0,dur35?'盾牌格擋':'盾牌破碎');return}}if(b.type==='mech')damage=resist51(damage,b);if(b===player&&b.hp>0&&damage>=b.hp)fatal19={point:new Vec(b.x,5+elevation42(b),b.z),dir:new Vec(a.x-b.x,a.route?-3:6,a.z-b.z).normalize(),label:source+' · 來向示意，無部位判定'}
if(b===player)incoming16(a.x-b.x,a.z-b.z,Math.min(b.hp,damage),source);b.hp-=damage;if(origin)return;fx.push({l:path([[a.x,a.z],[b.x,b.z]],0xffec88,a.route?1.6:a.type==="mech"?6:10),age:.18});if(elevation42(b))fx[fx.length-1].l.geometry.setFromPoints([new Vec(a.x,a.type==="tower"&&a.t?22.5:8,a.z),new Vec(b.x,sightY42(b,6),b.z)]);if(a.lane>=0)shots[a.lane]++}
function legal(x,z){return (!drill||inDrill(x,z,3))&&x>3&&x<797&&z>3&&z<437&&grid.charCodeAt(Math.round(z)*801+Math.round(x))&&!(broken&&x>=343&&x<=457&&z>=337&&z<=383)}
const passBits=atob('/////////////////////////////////////////////////////////////////z8AAOD//////////wPA//////////////////////////////////////////////////////////////////////////////////////////////////////////////////8/AAAA/v////////8HgP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////fwAAAOD/////////DwD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAAA/v///////x8A/v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAAAAOD///////8/APz//////////////////////////////////////////////////////////////////////////////////////////////////////////////////wEAAAAA/v//////fwD4////////////////////////////////////////////////////////////////////////////////////////////AID///////////////////8DAAAAAOD///////8A8P////////////////////////////////////////////////////+//////////////////////////v/////////+/wEA//7//////wAAAAD+////AwAAAAAA/v//////AeD///////+///////////////////////f/////////////////////P/73///3//////+///////////j/////////+P8DAP74//////8BAAAA7P///wcAAAAAAPz//////wPA////////P/7////////////////////H//////////////7///9////+x///x/////7/P/7f///+///7/9////////v/BwD8+///93//AwAAAIj///8PAAAAAAD8////v/8HgH/////////+/////////f//////////3//+///////////4////f/z//9///9/////4///+H///+P////8f/////////w8A+P+//8d//AcAAACw////DwAAAAAA+P///z/+DwB//P/////////////3//H////+////////+P////+/////+//////9////////////+////3////v/////f/////////8fAPD/P/7f//0PAAAA4P///x8AAAAAAPD//////h8A/v3/////////f///x//3////+P////////v/////P/7///////////////////////////////////////////f/////PwDg///+////HwAAAMD///8/AAAAAADw/+////8/APz//////////3/8/9////////v////////////////+/////////////////////////////////3/////////H/////38AwP///////z8AAACA////PwAAAAAA4P+P////fwD4/////7///////f///////////3//v///////3/////////////////////////////////////9//P//////3///////AID///////9/AAAAAP///38AAAAAAMD/v/////8A8P////8//v////////////////9//D/+/////x////////////////////////////////////////3//////////////wEA/////////wAAAAD+/9//AAAAAADA////////AeD///////7///////////////////3//v////9///////////////////////////////////////////////////////8DAP7///////8BAAAA/P8f/wAAAAAAgP///////wPA////7///////////////7///////////////////////////////////PwDg//////8fAPD/////////////////////BwD8////////AwAAAPj/f/8BAAAAAAD///////8HgP///4///////////////4//////////////////DwD4/////////////38AwP//////PwDg//////////////////v//w8A+P///////wcAAADw////AwAAAAAA////////DwD///+///////////////+//////////////////x8A8P//////////////AID//f///38AwP/////////////////j//////////////8PAAAA4N///wMAAAAAAP7//////x8A/v////////////////////////////////////8/AOD////7////9////wEA//H/////AID/////////////////7///////////////HwAAAMAf//8HAAAAAAD8//////8/APz///////////////////////////////////3/fwDAPwDg4////8f///8DAP73v////wEA/////////////////////////////////z8AAACAf///DwAAAAAA/P//////fwD4+7////////////////v////////////f///x//8AgH8AwO/////f////BwD8/z/+//8DAP7v////////////////////////3///9/9/AAAAAP///w8AAAAAAPj///////8A8OM//v/////////////j////////////H///9///AQD/AID//////////w8A+P///v//BwD8j////////////////////////x///8f//wAAAAD+//8fAAAAAADw/x8AAADAAeDv//7/////////////7////////////3///////wMA/gEA//////////8fAPD//////w8A+L////////////////////////9////f/38BAAAA/P//PwAAAAAA8P8/AAAAgAPA//////////////////////////////////////8HAPwDAP7/////////PwDg//////8fAPD///////////////////////////////9/AAAAAPj//38AAAAAAOD/fwAAAAAHgP////////////////////////f/////////////DwD4BwD8/////////38AwP///3//PwDg/////////////////////////////////wUAAADw//9/AAAAAADA//8AAAAADgD////////////////////////H/////////////x8A8A8A+P//////////AID///9//H8AwP////////////////////////////////8PAAAA4P///wAAAAAAwP//AQAAABwA/v//////////////////////3/////////////8/AOAfAPD///////9//wEA//////3/AID//////////////////wcAAAAA////////HwAAAMD///8BAAAAAID//wMAAAA4APz/////////////////////////////////////fwDAPwDg////////f/wDAP7//////wEA//////////////////8PAAAAAP7//////z8AAACA////AQAAAAAA//8HAAAAcAD4//////////////////////////////////////8AgH8AwP/////////9/////////////wMAfv//////////////HwAAAAD8//////9/AAAAAP///wMAAAAAAP//DwAAAOAA8P////////////////////v/////////////////////AID//f////////////////////8HAHz8/////////////z8AAAAA+P///////wAAAAD+//8HAAAAAAD+/x8AAADAAeD////////////////////j/////////////////////wEA//H/////////////////////DwD4/f////////////9/AAAAAPD///////8BAAAA/P//BwAAAAAA/P8/AAAAgAPA///////////////////+7//////////f//////////8DAP73/////////////////////x8A8P///////////////wAAAADg////////AwAAAPj//w8AAAAAAPz/fwAAAAAHgP//////////////////+P8/AOD/////H////////////////////////////wCA//////8/AOD///////////////8BAAAAwP///////wcAAADwv/8fAAAAAAD4//8AAAAADgD///////////////////v/fwDA//f//3//+/////////////////////////8BAP//////fwDA////////////////AwAAAID///////8PAAAA4D/+HwAAAAAA8P//AQAAABwA/v////////////////////8AgP/H/////+P/////////////////////////AwD+//////8AgP///////////////wcAAAAA////////HwAAAMD//j8AAAAAAPD//wMAAAA4APz/////////////////////AQD/3//////v/////////////////////////wcA/P//////AQD///////////////8PAAAAAP7//////z8AAACA//9/AAAAAADg//8HAAAAcAD4/////////////////f///wMA/v//f///////////////9//////v//////8PAPj//////wMA/v//////////////HwAAAAD8//////9/AAAAAP//fwAAAAAAwP//DwAAAOAA8P////////////////H///8HAPz//3/8////////f////8f/////j///////HwDw//////8HAPz//////////////z8AAAAA+P///////wAAAAD+//8AAAAAAID//x8AAADAAeD////////////////3////DwD4/////f///////3/8///f/////7///////z8A4P//f//7DwD4//////////////9/AAAAAPD/////////////////AQAAAACA//c/AAAAgAPA/////////////////////x8A8P////////////v//f/////////////f/79/AMD//3/84x8A8P///////////////wAAAADg/////////////////wEAAAAAAP/HfwAAAAAHgP////////////////////8/AOD/////////f//j////////////////H/8//gCA/////e8/AOD///////////////8BAAAAwP/////////////3//8DAAAAAAD+3/8AAAAADgD/////////////////////fwDA/////////3/87////////////////3////4BAP//////////////////////////AwAAAID/////////////x///BwAAAAAA/v//AQAAABwA/v////////////////////8AgP///////////f//////////////////////AwD+/////////////////////////wcAAAAA/////////////9///////////////wMAAAA4APz/////////////////////AQD//////////////////////////////////wcA/P////////////////////////8PAAAAAP7///////////////////////////8HAAAAcAD4/////////////////////wMA/v/////////////////////+//////////8PAPj/////////////////////////HwAAAAD8////////////////////////////DwAAAOAA8P////////////////8AAAAA/v//////////////////////+P//////////////////////AwD+/////////////z8AAAAA+P///////////////////////////x8AAADAAeD/////////////////AQAAAPz///////////////////////v//////////////////////wcA/P////////////9/AAAAAPD///////////////////////////8/AAAAgAPA/////////////////wMAAAD4//////////////////////////////////////////////8PAPj3/////////////wAAAADg////////////////////////////fwAAAAAHgP////////////////0HAAAA8P/////7//////////////f/////////////////////////HwDwx/////////////8BAAAAwP////////////////////////////8AAAAADgD////////////////xDwAAAOD///f/4//////////////H///////v/////////////////z8A4N//////////////AwAAAID/////////////////////////////AQAAABwA/v//////////////9x8AAADA///H/+////////////3/3///////j/////f//////w8A+P9/AMD//////////////wcAAAAA/////////////////////////////wMAAAA4APz///////////////8/AAAAgP//3//////////////x/////////7/////H//////8fAPD//wCA//////////////8PAAAAAP7///////////////////////////8HAAAAcAD4////////////////fwAAAAD/////////////////9///////////////3///////PwDg//8BAP//////////////HwAAAAD8////BwAA/v//////////////////DwAAAOAA8P////////////////8AAAAA/v//////v///AwD+/////////////////////////38AwP//AwD+/////////////z8AAAAA+P///w8AAPz//////////////////x8AAADAAeD/////////////////AQAAAPz//////z/+/wcA/P//////////////////////////AID//wcA/P////9/AADw//9/AAAAAPD///8fAAD4/////////////////////////wPA/////////////////wMAAAD4/////////v8PAPj//////////////9/////////+/wEA//0PAPj//////wAA4P///wAAAADg////PwAA8P////////////////////////8HgP////////////////8HAAAA4P//////////HwDw//////+///////8f/////+//+P8DAP7xHwDw//////8BAMD///8BAAAAwP///38AAOD/////////////////////////DwD///8HAAAA////////DwAAAID//////////z8A4P//////P/7/////f/////+P//v/BwD89z8A4P//////AwCA////AwAAAID/////AADA/////////////////////////x8A/v//DwAAAP7//////x8AAACA//////////9/AMD////////+////////////v////w8A+P///////////wcAAP///wcAAAAA/////wEAgP////////////////////////8/APz//x8AAAD8//////8/AAAAgP///////////wCA////3/////////////////////8fAPD///////////8PAAD+//8PAAAAAP7///8DAADg////////////////////////fwD4//8/AAAA+P//////fwAAAAD///////////8BAP///x//////////////////////PwDg////////////HwAA/P//HwAAAAD8////BwAAwP////////////////////////8A8P//fwAAAPD///////8AAAAA/v//////////AwD+//9//////////////////////38AwP///////////z8AAPj/////AQAA+P///w8AAID/////////////////////////AeD/AQAAAADg////////AQAAAPw/AACA/////wcA/P//////////////////////////AID//9////////9/AAAA/////wMAAPD///8fAAAA/////////////////////////wPA/wMAAAAAwP///////wMAAAD4fwAAAP////8PAPj/////HwDw//////////////////////8f/////////wAAAP7///8HAADg////PwAAAP7////////////////////f//8HgP8HAAAAAID///////8HAAAA8P8AAAD+////HwDw/////z8A4P////////v//v//////////f///3/////8BAAD8////DwAAwP///38AAAD8////////////////////H///DwD/DwAAAAAA////////DwAAAOD/AQAA/P///z8A4P////9/AMD////////j//j//////////////x//////AwAA+P///x8AAID//wMAAAAA+P///////////////////3///x8A/h8AAAAAAP7//////x8AAADA/wMAAPj/v////////////wCA////////7//7//////////////9/AwAAAAAAAPD///8/AAAA//8HAAAAAPD///////////////////////8+APw/AAAAAAD8//////8/AAAAgP8HAADw9z/+//////////8BAP/////////////////v/////////wcAAAAAAADg////fwAAAP7/DwAAAADg////////////////////////eAD4fwAAAAAA+P//////fwAAAAD/DwAA4Mf//v//////////AwD+////////////7///j/////////8PAAAAAAAAwP////8AAAD8/x8AAAAAwP////////////////////////sA8P8AAAAAAPD///////8AAAAA/h8AAMDf/////////////wcA/P///////////4///7//////////HwAAAAAAAID/////AQAA+P8/AAAAAID/////////////////////////AeD/AQAAAADg////////AQAAAPw/AACA///////////9//8PAPj////f//////+//////////////z8AAAAAAAAA/////wMAAPD/fwAAAAAA/////////////////////////wPA/wMAAAAAwP///////wMAAAD4fwAAAP//////////8X//HwDw////H/////////////////////9/AAAAAAAAAP7///8HAADg//8AAAAAAP7///////////////////////8HgP8HAAAAAID///////8HAAAA8P8AAAD+//////////d//D8A4P///3//////////////7////////wAAAAAAAAD8////DwAAwP//AQAAAAD8////////////////////////DwD/DwAAAAAA////////DwAAAOD/AQAA/P////////////1/AMD//////////////////4////////8BAAAAAAAA+P///x8AAID//wMAAAAAeAAA/////////////////////x8A/h8AAAAAAP7//////x8AAADA/QMAAPj//////////////wCA//////////////////+///v/////AwAAAAAAAPD///////////8HAAAAAPAAAP7///////////////////8/APw/AAAAAAD8//////8/AAAAgPEHAADw//////////////8BAP/////////////////////j/////wcAAAAAAADg////////////DwAAAADgAQD8////////////////////fwD4fwAAAAAA+P//////fwAAAAD3DwAA4P//////f///////////////////////////////7/////8PAAAAAAAAwP///////////x8AAAAAAAAA+P///////////f////////8A8P8AAAAAAPD///////8AAAAA/h8AAMD//////3/8//////////////////////8BAP//////////HwAAAAAAAID///////////8/AAAAAAAAAPAPAAAAAADA//H/////////AeD/AQAAAADg//////////////8/AACA//////3//f////////////////9/////AwD+/////////z8AAAAAAAAA////////////fwAAAAAAAADgHwAAAAAAgP/3/////////////wMAAAAAwP//////////////fwAAAP/////x////////////////////f/z//wcA/P////////9/AAAAAAAAAP7///////////8AAAAAAAAAwB8AAAAAAID///////////////8HAAAAAIDv//////////////8AAAD+////9//////////////////////9v/8PAPj//////////wAAAAAAAAD8////////////AQAAAAAAAIA/AAAAAAAA////////////////DwAAAAAAj///////////////AQAA/P///////3///////////3///9///z/+HwDw//////////8BAAAAAAAA+P///////////wMAAAAAAAAAPwAAAAAAAP///////////////x8AAAAAAL7//////////////wMAABgA8P////9//P//3/////9//P8f/////j8A4P//////////AwAAAAAAAPD///////////8HAAAAAAAAAH4AAAAAAAD+//////////////8/AAAAAAD8//////////////8HAAAwAOD///////3//x////////3/f/////9/AMD//////////wcAAAAAAADg////////////DwAAAAAAAAB8AAAAAAAA/v//////////////fwAAAAAA+P//////////////DwAAYADA//////////9//////////////////wCA//////////8PAAAAAAAAwP///////////x8AAAAAAAAAeAAAAAAAAP7///////////////8AAAAAAPD//////////////x8AAMAAgP///////////////f////////////8BAP//////////HwAAAAAAAID///////////8/AAAAAAAAAPAAAAAAAAD8////////////////AQAAAADg//////////////8/AACAAQD/////////v/////H/////////////AwD+/////////z8AAAAAAAAA////////////fwAAAAAAAADgAAAAAAAA/P///////////////wMAAAAAwP////////////9/fwAAAAMA/v///////z/+///3/////////////wcA/P////////9/AAAAAAAAAP7///////////8AAAAAAAAAwAEAAAAAAPj///////////////8HAAAAAID/////////////f/wAAAAGAPz//////////v////////////////8PAPj//f///////wAAAAAAAAD8////////////AQAAAAAAAIABAAAAAAD43///////////////DwAAAAAA///////////////9AQAADAD4//f/////////////////////////HwDw//H///////8BAAAAAAAA+P///////////wMAAAAAAAAAAwAAAAAA8B///////////////x8AAAAAAP7/BwDA/////////wMAABgA8P/H///////////////////////////////3////////AwAAAAAAAPD///////////8HAAAAAAAAAAIAAAAAAPB////9//////////8/AAAAAAD8/w8AgP////////8HAAAwAOD/3////////////////////////////////////////wcAAAAAAAD+////////////DwAAAAAAAAAAAAAAAADw////8f//////////fwAAAAAA+P8fAAD/////////DwAAYADA///////////////////////////7//////////////8PAAAAAAAA/P//AAD4/////x8AAAAAAAAAAAAAAAAA4P////f///////////8AAAAAAPD/PwAA/v///////x8AAMAAgP////////////////////3/////4///////////////HwAAAAAAAPj//wEA8P////8/AAAAAAAAAAAAAAAAAOD/////////////////AQAAAADg/38AAPz///////8/AACAAQD////////////////////xv////+//3//v/////////z8AAAAAAADw//8DAOD/////fwAAAAAADwAAAAAAAADA/////////////////wMAAAAAwP//AAD4////////fwAAAP//////////////////////9z/+/////x//j/////////9/AAAAAAAA4P//BwDA//////8AAAAAAB4AAAAAAAAAwP////////////////8HAAAAAID//wEA8P////////8AAAD+//////+///////9//////////v////9//7///////////wAAAAAAAMD//w8AgP//////AQAAAAD8/x8AAAAAAID/////////////////DwAAAAAA//8DAOD/////////AQAA/P//////P/73////f/z/////////9/////////////////8BAAAAAACA//8fAAD//////wMAAAAA+P8fAAAAAACA/////////////////x8AAAAAAAAABgDA/////////wMAAPj////////+x//////9/////////8f/////////////////AwAAAAAAAP//PwAA/v////8HAAAAAPD/PwAAAAAAgP////////////////8/AAAAAAAAAAwAgP////////8HAADw/////////9/////////////////fDwD4/////////////////////////38AAPz/////DwAAAADg/z8AAAAAAAD/////////////////fwAAAAAAAAAYAAADAADg////DwAA4P///////////////////////////x8A8P////////8PAADg////////////AAD4/////x8AAAAAwAAAAAAAAAAA/3////////////////8AAAAAAAAAMAAABgAAwP///x8AAMD////////////f//////////8AgP8/AOD/AQD/////DwAAgP///////////wEA8AfA//8/AAAAAIABAAAAAAAAAP5//P//////////////AQAAAAAAAGAAAAwAAID///8/AACA////////////H///////////AQD/fwDA/wMA/v///x8AAAD///////////8DAOAPgP//fwAAAAAAAwAAAAAAAAD+//3//////////////wMAAAAAAADAAAAYAAAA////fwAAAP///////////3///////////wMA/v8AgP8HAPz///8/AAAA/v//////////BwDAHwD///8AAAAAAAYAAAAAAAAA/P////////////////8HAAAAAAAAgAEAMAAAAP7///8AAAD+//////////////////////8HAPz/AQD/DwD4////fwAAAPz//////////w8AgD8AAAAAAAAAAAAMAAAAAAAAAPz///////3/////////DwAAAAAAAAADAGAAAAD8////AQAA/P////7/////////////////DwD4/wMA/h8A8P////8AAAD4//////////8fAAB/AAAAAAAAAAAAGAAAAAAAAAD8///////x/////////x8AAAAAAAAABgDAAAAA+P///wMAAPj////4fwDA////////////7x8A8P8HAPw/AOD/////AQAA8P//////////PwAA/gAAAAAAAAAAADAAAAAAAAAA+P//////9////38AAAA8AAAAAAAAAAwAgAEAAPD///8HAADw////+/8AgP///////v///48/AOD/DwD4fwDA/////wMAAOD//////////38AAPwBAAAAAAAAAABgAAAAAAAAAPD///////////9/AAAAcAAAAAAAAAAYAAADAADg////DwAA4L//////AQD///////j///+/fwDA/x8A8P8AgP////8HAADA//7/////////AAD4AwAAAAAAAAAAwAAAAAAAAADg/////////////wAAAOAAAAAAAAAAMAAABgAAwP///x8AAMA//v///wMA/v/////7//////8AgP8/AOD/AQD/////DwAAgP/4/////////wEA8AcAAAAAAAAAAIABAAAAAAAAgP////////////8BAADAAQAAAAAAAGAAAAwAAID///8/AACA//7///8HAPz/////////////AQB/fwDA/wMA/v///x8AAAD/+/////////8DAOAPAAAAAAAAAAAAAwAAAAAAAAD+////////////AwAAgAMA4P//DwDAAAAYAAAA////fwAAAP//////DwD4/////////////wMAfvwAgP8HAPz///8/AAAA/v//////////BwDAHwAAAAAAAAAAAAYAAAAAAAAA+P///x8AAAAAAAAAAAAHAMD//////wEAMAAAAP7///8AAAD+/////x8A8P////////////8HAPz9////DwD4////fwAAAPz//////////w8AgD8AAAAAAAAAAAAMAAAAAAAAAPD///8/AAAAAAAAAAAADgCA//////8DAGAAAAD8////AQAA/P////8/AOD/+///////////DwD4/////x8A8P////8AAAD4//////////8fAAB/AAAAAAAAAAAAGAAAAAAAAADA////fwAAAAAAAAAAABwAAP//////BwDAAAAA+P///wMAAPj/////fwDA/+P/////////////////////////////AQAA8P//////////PwAA/gAAAAAAAAAAADAAAAAAAAAAAP////8AAAAAAAAAAAA4AAD+/////w8AgAEAAPD///8HAADw//////8AgP/v//////////8AgP///////////////wMAAOD//////////38AAPwBAAAA8P8DAABgAAAAAAAAAAD+////AQAAAAAAAAAAcAAA/P////8fAAADAADg////DwAA4P//////AQD/////////////AQD///////////////8HAADA////////////AAD4AwAAAOD/BwAAwAAAAAAAAAAA+P///wMAAAAAAAAAAOAAAPj/////PwAABgAAwP///x8AAP7//////wMA/v///////////wMA/v//////////////DwAAgP///////////wEA8AcAAADA/w8AAIABAAAAAAAAAOD///8HAAAAAAAAAADAAQDw/////38AAAwAAID///8/AAD8//////8HAPz/////f/////8HAPz//////////////x8AAAD///////////8DAOAPAAAAgP8fAAAAAwACAAAAAACA////DwAAAAAAAAAAgAMA4P//////AAAYAAAA////fwAA+P///////////////n/8////DwD4////7/////////8/AAAA/v//////////BwDAHwAAAAD/PwAAAAYABAAAAAAAAP///R8AAAAAAAAAAAAHAMD//////wEAMAAAAP7///8AAPD///////////////j//f///x8A8P///4//////////fwAAAHz//////////w8AgD8AAAAAHgAAAAAMABgAAAAAAAD8//H/AwAAAAAeAAAADwCA//////8DAGAAAAD8////AQDg///////////////7//////8/AOD///+///////////8AAAB4/P////////8fAAB/AAAAADwAAAAAGAAwAAAAAAAA8P/3/wcAAAAA/P///x8AAP//////BwDAAAAA+P///wMAwP///f//////////////////fwDA////////////////AQAA8P3/////////PwAA/gAAAAB4AAAAADAA4AAAAAAAAOD///8PAAAAAPj/////AAD+/////w8AgAEAAPD///8HAID///H///////////////////8AgP///////////////wMAAOD///////8A/H8AAPwBAAAA8AAAAABgAMABAAAAAACA////HwAAAADw/////wEA/P////8fAAADAADg////DwAA///3////////////////////AQD/7//////9//////8HAADA////////Afj/AAD4AwAAAOABAAAAwACABwAAAAAAAP7//z8AAAAA4P////8DAPj/////PwAABgAAwP///x8AAP7//////////////////////wMA/o//////8f//////DwAAgP///////wPw/wEA8AcAAADAAwAAAIABAB8AAAAAAAD8//9/AAAAAMD/////BwDw/////38AAAwAAID///////////////////////////////8HAPy///////f//////x8AAAD///////8H4P8DAOAPAAAAgAcAAAAAAwB+AAAAAAAA8P///wAAAACA/////w8A4P//////AAAYAAAA/////////////////////////x8A8P//DwD4//////////////8/AAAA/v//////D8D/BwDAHwAAAAAPAAAAAAIAgAAAAAAAAMD///8BAAAAAP//f/8fAMD//////wEAMAAAAP7///////////////////////8/AOD///8HAPz/////////////fwAAAPz//////x+A/w8AgD8AAAAAHgAAAAAEAAADAAAAAAAA////AwAAAAD+/3/8PwCA//////8DAGAAAAD8////////////////////+///fwDA////DwD4//////////////8AAAD4//////8/AP8fAAB/AAAAADwAAAAACAAADgAAAAAAAP7//wcAAAAA/P///X8AAP//////BwDAAAAA+P///////////////////+P///4AgP///x8A8P//////////////AQAA8P//////fwD+PwAA/gAAAAB4AAAAABAAABwAAAAAAAD4//8PAAAAAPj/////AAD+/////w8AgAEAAPD////////////////////v///4AQD///8/AOD//////////////wMAAOD///////8A/H8AAPwB8P///wAAAAAgAAB4AAAAAAAA4P//HwAAAADw/////wEA/P////8fAAADAADg////////////////////////+wMA/v//fwDA//////////////8HAADA////////Afj/AAD4A+D///8BAAAAQAAA8AEAAAAAAMD//z8AAAAA4P////8DAPj/////PwAABgAAwP////////////////////////8HAPz///8AgP//////////////DwAAgP///////wPw/wEA8AfA////AwAAAAAAAOADAAAAAAAA//9/AAAAAMD/////BwDw/////38AAAwAAID/////////////////////////DwD4////AQD//////////////x8AAAD///////8H4P8DAOAPgP///wfABwAAAADADwAAAAAAAPz//wAAAACA/////w8A4P//////AAAYAAAA/////////////////////////x8A8P///wMA/v///////9////8/AAAA/v////+/D8D/BwDAHwD///8PgA8AAAAAgD8AAAAAAAD4//8BAAAAAP////8fAMD//////wEAMAAAAP7///////////////////////8/AOD///8HAPz///////8f////fwAAAPz/////Px6A/w8AgD8A/v//HwAfAAAAAAD/AAAAAAAA4P//AwAAAAD+////PwCA//////8DAOD/AYD/////////////////////////fwDA////DwD4////////f/////8AAAD4//////8+AP8fAAB/APx//z8APgAAAAAA/gEAAAAAAID//wcAAAAA/P///38AAP//////BwDA/wMA//////////////////////////8AgP///x8A8P//////////////AQAA8P//////fwD+PwAA/gD4f/x/AHwAAAAAAPwHAAAAAAAA/v8PAAAAAPj/////AAD+/////w8AgP8HAP7/////////////////////////AQD///8/AOD//////////////wMAAAD4//////8A/H8AAPwB8P/9/wD4AAAAAAD4HwAAAAAAAPz/HwAAAADw/////wEA/P////8fAAD/DwD8f///////////////////////////////fwDA//////////////8HAAAA8P//////Afj/AAD4A+D///8B8AEAAAAA8D8AAAAAAADw/z8AAAAA4P////8DAPj/////PwAA/h8A+H/8////////////////////+///////////////////////////DwAAAOD//////wPw/wEA8AfA////A+ADAAAAAOD/AAAAAAAAwP9/AAAAAMD//+//BwDw/////38AAPw/APD//f///////////////////+P//////////////////////////x8AAADA//////8H4P8DAOAPgP///wfABwAAAADA/wMAAAAAAID//wAAAACA//+P/w8A4P//////AAD4///////////////////////////v/////////v////////////////8/AAAAgP//////D8D/BwDAHwD//////w8AAAAAgP8PAAAAAAAA/v8BAAAAAP//v/8fAMD//////wEA8P////////////////////////////////////j/////////////////fwAAAAD//////x+A/w8AgD8AAAAA//8fAAAAAAD/HwAAAAAAAPj/AwAA4P//////PwCA//////8DAOD////////////////////////////////////7////v/////////////8AAAAA/v////8/AP8fAAB/AAAAAPz/PwAAAAAA/n8AAAAAAADg/wcAAMD//////38AAP//////BwDA//////////////////////////v//////////////z/+////////////AQAAAPz/////fwD+PwAA/gAAAAD4/38AAAAAAPz/AQAAAAAAwP8PAACA////////AAD+/////w8AgP/////////////////////////j///3/////////////v///////////wMAAAD4//////8A/H8AAPwBAAAA8P//AAAAAAD4/wMAAAAAAAD/HwAAAP///////wEA/P////8fAAD///////9/gP//////////////7///x/////////////////////////8HAAAA8P//////Afj/AAD4AwAAAOD//wEAAAAA8P8PAAAAAAAA/D8AAAD+//////8DAPj/////PwAA/v///////wD//////////////////9//////////////////////////DwAAAOD//////wPw/wEA8AcAAADA9/8DAAAAAOD/PwAAAAAAAPh/AAAA/P//////BwDw/////38AAPz///8fAMAB/v///////////////////////////////////////////x8AAADA////f/8H4P8DAOAPAAAAgMf/BwAAAADA/38AAAAAAADg/wAAAPj//////w8A4P//////////////PwCAA/z///////////////////////////////////////////8/AAAAgP///3/8D8D/BwDAHwAAAADf/w8AAAAAgP//AQAAAAAAgP8BAADw////AAAeAMD//wEAAMD//////38AAAf4////////////////////////////+////////////////wAAAAD//////R+A/w8AgD8AAAAA/v8fAAAAAAD//wcAAAAAAAD/AwAA4P///wEAPACA//8DAACA////////AAAO8P///////////////////////////+P///////////////8BAOAB/v////8/AP//HwBwAAAAAPz/PwAAAAAA/v8fAAAAAAAA/AcAAMD///8DAHgAAP//BwAAAP///////wEAHOD///////////////9////////////v////////////////AwDAA/z/////fwD+/z8A4AAAAAD4/38AAAAAAPz7PwAAAAAAAPAPAACA////BwDwAAD+/w8AAAD+/////////z/A////////////////f/z//////9///////////////////wcAgAf4//////8A/P9/AMABAAAA8P//AAAAAAD44/8AAAAAAADAHwAAAP///w8A4AEA/P8fAAAA/P////////9/AAAAAPj////////////9//////8f/////f////////////8PAAAP8P//////Afj//wCAAwAAAOD//wEAAAAA8O//AwAAAAAAgD8AAAD+//////8DAPj/PwAAAPj//////////wAAAADw////////////////////f/////H/////////////HwAAHuD//////wPw//8BAAcAAADA//8DAAAAAOD//wcAAAAAAAB+AAAA/P//////BwDw/38AAADw//////////8BAAAA4P///////////v/////////////3/////////////z8AADzA//////8H4P//AwAOAAAAgP//BwAAAADA//8fAAAAAAAA/AAAAPj//////w8A4P//AAAA4P//////////AwAAAMD///////////j////9//////////////////////9/AAD4////////D8D//wcAHAAAAAD//w8AAAAAgP//fwAAAAAAAPgBAADw//////8fAMD//wEAAMD//////////wcAAACA///////////7////8f///////////////////////wAA8P///////x+A//8PADgAAAAA/v8fAAAAAAD///8AAAAAAADgAwAA4P//////PwCA//8DAACA//////////8PAAAAAP////////////////f///////////////////////8BAOD///////8/AP//HwBwAAAAAPz/PwAAAAAA/v//AwAAAAAAwAcAAMD//////38AAP//BwAAAP///////7//HwAAAAD+////////////////////////////////////////AwDA////////fwD+/z8A4AAAAAD4/38AAAAAAPz//w8AAAAAAAAPAACA////////AAD+/w8AAAD+//////8//j8AAAAA/P///////////////////////////////////////wcAgP////////8A/P9/AMABAAAA8Pv/AAAAAAD4//8/AAAAAAAAHgAAAP///////wEA/P8fAAAA/P////////5/AAAAAPj///////////////////////////////////////8PAAD//////////////wCAAwAAAODj////fwAA8P//fwAAAAAAADwAAAD+/v////8DAPj/PwAAAPj//////////wAAAADw////////////////////////////////////////HwAA/v////////////8BAAcAAADA7/////8AAOD/3/8BAAAAAABwAAAA/Pj/////BwDw738AAADw//////////8BAAAA4P////9//////////////////////////////////z8AAPz////////////3//8PAAAAgP//////AQDA/x//BwAAAAAA4AAAAPj7///f/w8A4I//AAAA4P//////////AwAAAMD/////f/z/////AAD+//9///////////////////9/AAD4////////////x///HwAAAAD//////wMAgP9//w8AAAAAAMABAADw////H/8fAMC//wEAAMD//////////wcAAACA////3//93////wEA/P//f/wfAMD//////////////wAA8P////8DAAAAgN///z8AAAAA/v////8HAAD///8/AAAAAACAAwAA4P//+3//PwCA//8DAACA//////////8PAAAAAP///x///x///f8DAPj////9PwCA//////////////8BAOD/////BwAAAAD///9/AAAAAPz/////DwAA/v///wAAAAAAAAcAAMD//+P//38AAP//BwAAAL//////////HwAAAAD+//9///9///H/BwDw/////38AAP//////////////AwDA/////w8AAAAA/v///wAAAAD4/////x8AAPz///8DAAAAAAAOAACA///v////AAD+/w8AAAA+/v///////z8AAAAA/P/////////3/w8A4P//////AAD+/////////////wcAgP////8fAAAAAPz///4BAAAA8P////8/AAD4////BwAAAAAAHAAAAP///////wEA/P8fAAAA/P7///////9/AAAAAPj//////////////////////wEA/N////////////8PAAD/////PwAAAAD4///4AwAAAOD/////fwAA8P///x8AAAAAADgAAAD+//////8DAPj/PwAAAPj//////////wAAAADw//////////////////////////8f////////////HwAA/v///38AAAAA8P//+wcAAADA//////8AAOD///9/AAAAAABwAAAA/P//////BwDw/38AAADw//////////8BAAAA4P//////////////////////////f////////////z8AAPz/////AAAAAOD///8PAAAAgP//////AQDA/////wAAAAAA8AAAAPj//////w8A4P//AAAA4P//////////AwAAAMD///////////////////////////////////////9/AAD4/////wEAAADA////HwAAAAD//////wMAgP////8AAAAAAMABAADw//////8fAMD//wEAAMD//////////wcAAACA/////////////////////////////////////////wD4//////8DAAAAgP///z8AAAAA/v////8HAAD/////AQAAAACAAwAA4P//////PwCA//8DAACA//////////8PAAAAAP////////////////////////////////////////8B8P//////BwAAAAD///9/AAAAAPz/////DwAA/v///wMAAAAAgAcAAMD//////38AAP//BwAAAP//////////HwAAAAD+////////////////////////////////////////A+D//////w8AAAAA/v///wAAAAD4/////x8AAPz///8DAAAAAAAPAACA////////AAD+/w8AAAD+/////////z8AAAAA/P///////////////////////////////////////wfA//////////////////8BAAAA8P////8/AAD4////BwAAAAAAHgAAAP///////wEA/P8fAAAA/P////////9/AAAAAPj///////////////////////////////////////8PgP//////////////////AwAAAOD//////////////w8AAAAAAD4AAAD+//////8DAPj/PwAAAPj//////////wAHAADw////////////////////////////////////////HwD//////////////////wcAAADA//////////////8PAAAAAAB8AAAA/P8/AAAAgP///38AAADw//////////8BDgAA4P///////////////////////////////////////z8A/v////////////////8PAAAAgP//////////AwD+/////////wAAAPj/fwAAAAD/////AAAA4P//////////AxwAAMD///////////////////////////////////////9/APz/////////////////HwAAAAD//////////wcA/P////////8BAADw//8AAAAA/v///wEAAMD//////////wc4AACA/////////////////////////////////////////wD4/////////////////z8AAAAA/v8HAAAA8P8PAPj/////////AwAA4P//AQAAAPz///8DAACA//////////8P8P///////////////////////wEAAAAAAAAAwP////////8B8P////////////////9/AAAAAPz/DwAAAOD/HwDw/////////////////wMAAAD4////BwAAAP//////////H+D//////////wEAAAAAAAAAwP8DAAAAAAAAAID/////////A+D//////////////////wAAAAD4/x8AAADA/z8A4P////////////////8HAAAA8P///w8AAAD+/////////z/A//////////8DAAAAAAAAAID/BwAAAAAAAAAA/////////wfA//////////////////8BAAAA8P8/AAAAgP9/AMD/////////////////DwAAAOD///8fAAAA/P////////9/gP//////////BwAAAAAAAAAA/w8AAAAAAAAAAP7///////8PgP//////////////////AwAAAHAAAAAAAAD//wCA/////////////////x8AAADA////PwAAAPj//////////wD//////////w8AAAAAAAAAAP4fAAAAAAAAAAD8////////HwD/////////////AAAAAAbA////AAAAAAAA/v8BAP////////////////8/AAAAgP///38AAADw//////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P///////z8A/v///////////wEAAAAMgP///wEAAAAAAPz/AwD+////////////////fwAAAAD/////AAAA4P//////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD///////////////////////8DAAAA+P////8DAAAAAAD4/wcA/P////////////////8AAAAA/v///wEAAMD//////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg////////////////////////BwAAAPD/////BwAAAAAA8P8PAPj///////////////////////////8DAACA////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP///////////////////////w8AAADg////////DwAAAOD/HwDw////////////////////////////BwAAAAEAAPD//////////////////wEAAAAAAAAAwP8DAAAAAAAAAID///////////////////////8fAAAAwP///////x8AAADA/z8A4P///////////////////////////w8AAAACAADg//////////////////8DAAAAAAAAAID/BwAAAAAAAAAA////////////////////////PwAAAID///////8/AAAAgP9/AMD///////////////////////////8fAAAABAAAwP//////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7//////////////////////38AAAAA////////fwAAAAD//wCA////////////////////////////PwAAAAgAAID//////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8////////////////////////AAAAAP7///////8AAAAA/v8BAP///////////////////////////38AAAAQAAAA//////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P///////////////////////wEAAAD8////////AQAAAPz/AwD+////////////////////////////////PwAAAP7/////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD///////////////////////8DAAAA+P///////wMAAAD4/wcA/P///////////////////////////////38AAAD8/////////////////38AAAAAAAAAAPD/AAAAAAAAAADg////////////////////////BwAAAPD///////8HAAAA8P8PAPj/////////////////////////////////AAAA+P//////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////AQAAAP///w8AAADg////////DwAAAOD/HwDw/////////////////////////////////wEAAPD//////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////wMAAAD+//8fAAAAwP///////x8AAADA/z8A4P////////////////////////////////8DAADg//////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////8HAAAA/P//PwAAAID///////8/AAAAgP9/AMD/////////////////////////////////BwAAwP//////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7/////////////DwAAAPj//38AAAAA////////fwAAAAD//wCA/////////////////////////////////w8AAID//////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////////////x8AAADw////AAAAAP7///////8AAAAA/v8BAP////////////////////////////////8fAAAA//////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P////////////8/AAAA4P///wEAAAD8////////AQAAAPz/AwD+////////////////////////////////PwAAAP7/////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////////////fwAAAMD///8DAAAA+P///////wMAAAD4/wcA/P///////////////////////////////38AAAD8/////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////8AAACA////BwAAAPD///////8HAAAA8P8PAPj/////////////////////////////////AAAA+P//////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////AQAAAP///w8AAADg////////DwAAAOD/HwDw/////////////////////////////////wEAAPD//////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////wMAAAD+//8fAAAAwP///////x8AAADA/z8A4P////////////////////////////////8DAADg//////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////8HAAAA/P//PwAAAID///////8/AAAAgP9/AMD/////////////////////////////////BwAAwP//////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7/////////////DwAAAPj//38AAAAA////////fwAAAAD//wCA/////////////////////////////////w8AAID//////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////////////x8AAADw////AAAAAP7///////8AAAAA/v8BAP////////////////////////////////8fAAAA//////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P////////////8/AAAA4P///wEAAAD8////////AQAAAPz/AwD+////////////////////////AQAAAP//PwAAAP7/////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////////////fwAAAMD///8DAAAA+P///////wMAAAD4/wcA/P////////////////8DAAAA+AMAAAD+/38AAAD8/////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////8AAACA////BwAAAPD///////8HAAAA8P8PAPj//////wMA/v//////BwAAAPAHAAAA/P//AAAA+P//////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////AQAAAP///w8AAADg////////////////HwDw//////8HAPz//////w8AAADgDwAAAPj//wEAAPD//////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////wMAAAD+//8fAAAAwP///////////////z8A4P//////DwD4//////8fAAAAwB8AAADw//8DAADg//////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////8HAAAA/P//PwAAAID///////////////9/AMD//////x8A8P//////PwAAAIA/AAAA4P//BwAAwP//////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7/////////////DwAAAPj//38AAAAA/////////////////wCA//////8/AOD//////38AAAAAfwAAAMD//w8AAID//////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////////////x8AAADw////AAAAAP7/////////////////////////fwDA////////AAAAAP4AAACA//8fAAAA//////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P////////////8/AAAA4P///wEAAAD8//////////////////////////8AgP///////wEAAAD8AQAAAP//PwAAAP7/////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////////////fwAAAMD///8DAAAA+P//////////////////////////AQD///////8DAAAA+AMAAAD+/38AAAD8/////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////8AAACA/////////////////////////////////////wMA/v//////BwAAAPAHAAAA/P//AAAA+P//////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////AQAAAP////////////////////////////////////8HAPz//////w8AAADgDwAAAPj//wEAAPD//////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////wMAAAD+////////////////////////////////////DwD4//////8fAAAAwB8AAADw//8DAADg//////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////8HAAAA/P///////////////////////////////////x8A8P//////PwAAAIA/AAAA4P//BwAAwP//////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7/////////////DwAAAPj///////////////////////////////////8/AOD//////38AAAAAfwAAAMD//w8AAID//////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////////////x8AAADw////////////////////////////////////fwDA////////AAAAAP4AAACA//8fAAAA//////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P////////////8/AAAA4P////////////////////////////////////8AgP///////wEAAAD8AQAAAP//PwAAAP7/////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////////////fwAAAMD/////////////////////////////////////AQD///////8DAAAA+AMAAAD+/38AAAD8/////////////////38AAAAAAAAAAPD/AAAAAAAAAADg//////////////8AAACA/////////////////////////////////////wMA/v//////BwAAAPAHAAAA/P//////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP//////////////AQAAAP////////////////////////////////////8HAPz//////w8AAADgDwAAAPj//////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID//////////////wMAAAD+////////////////////////////////////DwD4//////8fAAAAwB8AAADw//////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA//////////////8HAAAA/P///////////////////////////////////x8A8P//////PwAAAIA/AAAA4P//////////////////////////BwAAAAAAAAAA/w8AAAAAAAAAAP7/////////////DwAAAPj///////////////////////////////////8/AOD//////38AAAAAfwAAAMD//////////////////////////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////////////x8AAADw////////////////////////////////////fwDA////////AAAAAP4AAACA//////////////////////////8fAAAAAAAAAAD8PwAAAAAAAAAA+P///////////////////////////////////wEAAAD///////////////8AgP///////wEAAAD8AQAAAP//////////////////////////PwAAAAAAAAAA+H8AAAAAAAAAAPD///////////////////////////////////8DAAAA/v//////////////AQD///////8DAAAA+AMAAAD+/////////////////////////38AAAAAAAAAAPD/AAAAAAAAAADg/////////////////wEA/P//////////////BwAAAPz//////////////wMA/v//////BwAAAPAHAAAA/P//////////////////////////AAAAAAAAAADg/wEAAAAAAAAAwP////////////////8DAPgPAP7//////////w8AAAD4//////////////8HAPz//////w8AAADg/////////////////////////////////wEAAAAAAAAAwP8DAAAAAAAAAID/////////////////BwDwHwD8//////////8fAAAA8P//////////////DwD4//////8fAAAAwAAAAAD+//////////////////////////8DAAAAAAAAAID/BwAAAAAAAAAA/////////////////w8A4D8A+P//////////PwAAAOD//////////////x8A8P//////PwAAAIAAAAAA+P////////////8BAAAA/P//////BwAAAAAAAAAA/w8AAAAAAAAAAP7///////////////8fAMD//////////////38AAADA//////////////8/AOD//////38AAAAAAQAAAPD/////////////AwAAAAAA/////w8AAAAAAAAAAP4fAAAAAAAAAAD8/////wOAAwAAAPj/PwCA////////////////AAAAgP//////////////fwDA////////AAAAAAIAAADg/////z8A/v///wcAAAAAAP7///8fAAAAAAAAAAD8PwAAAAAAAAAA+P////8HAAcAAADw/38AAP///////////////wEAAAD///////////////8AgP///////wEAAAAEAAAAwP////9/APz///8PAAAAAAD8////PwAAAAAAAAAA+H8AAAAAAAAAAPD/////DwAOAAAA4P//AAD+//////////////8DAAAA/v//////////////AQD///////8DAAAACAAAAID//////wD4////HwAAAAAA+P///38AAAAAAAAAAPD/AAAAAAAAAADg/////x8AHAAAAMD//wEA/P//////////////BwAAAPz//////////////wMA/v///////////x8AAAAA//////8B8P///z8AAAAAAPD/////AAAAAAAAAADg/wEAAAAAAAAAwP////8/ADgAAACA//8DAPj///////////////////////////////////8HAPz///////////8/AAAAAP7/////A+D///9/AAAAAADg/////wEAAAAAAAAAwP8DAAAAAAAAAID/////fwBwAAAAAP//BwDw////////////////////////////////////DwD4////////////fwAAAAD8/////wfA/////wAAAAAAwP////8DAAAAAAAAAID/BwAAAAAAAAAA//////8A4AAAAAD+/w8A4P//BwAAAADA/////////////////////////x8A8P////////////8AAAAA+P////8PgP////8BAAAAAID/////BwAAAAAAAAAA////////////////////AcABAAAA/P8fAMD//w8AAAAAgP////////////////////////8/AOD/////////////AwAAAPj/////HwD/////AwAAAAAA/////////////////////////////////////wOAAwAAAPj/PwCA//8fAAAAAAD/////////////////////////fwDA/////////////////////////z8A/v///wcAAAAAAP7///////////////////////////////////8HAAcAAADw/38AAP//PwAAAAAA/v////////////////////////8AgP////////////////////////9/APz///8PAAAAAAD8/////////////wcA8P//////////////////DwAOAAAA4P//AAD+/38AAAAAAPz//////////////wEAAAAAAP7//////////////////////////////wD4////HwAAAAAA+P////////////8PAOD///8A+P///////////x8AHAAAAMD//wEA/P//AAAAAAD4//////////////8BAAAAAAD8//////////////////////////////8B8P///z8AAAAAAPD/////////////HwDA////AfD///////////8/ADgAAACA//8DAPj//wEAAAAA8P//////////////AwAAAAAA/P//////////////////////////////A+D///9/AAAAAADg/////////////z8AgP///wPg////////////fwBwAAAAAP//BwDw//8DAAAAAOD//////////////wcAAAAAAPj/////////////////AwAAABgA/////wfA/////wAAAAAAwP////////////9/AAD///8HwP////////////8A4AAAAAD+/w8A4P//BwAAAADA//8/AAAAAAAAAAAAAAAAAAD4/////////////////wcAAAAwAP7///8PgP////8BAAAAAID//////////wOA////////D4D/////////////AcABAAAA/P8fAMD//w8AAAAAgP//fwAAAAAAAAAAAAAAAAAA8P////////////////8PAAAAYAD8////HwD/////AwAAAAAA//////////8HAP///////////////////////wOAAwAAAPj/PwCA//8fAAAAAAD///8AAAAAAAAAAAAAAAAAAPD/////////////////HwAAAMAA+P///z8A/v///wcAAAAAAP7/////////DwD+//////////////////////8HAAcAAADw/38AAP//PwAAAAAA/v//AQAAAAAAAAAAAAAAAADg/////////////////z8AAACAAfD///9/APz///8PAAAAAAD8////////////////////////////////////DwAOAAAA4P//AAAOAH4AAAAAAPz//wMAAAAAAAAAAAAAAAAAwP////////////////9/AAAAAP///////wD4////HwAAAAAA+P///////////////////////////////////x8AHAAAAMD//wEAHAD8AAAAAAD4//8HAAAAAAAAAAAAAAAAAAD//////////////////wAAAAD+//8DAPgB8P///z8AAAAAAPD///////////////////////////////////8/ADgAAACA//8DADgA+AEAAAAA8P//DwAAAAAAAAAAAAAAAAAA/P////////////////8AAAAA4P//BwDwA+D///9/AAAAAADg//////////////////9/AAAAAAAAwP//////fwBwAAAAAP//BwBwAPADAAAAAOD//x8AAAAAAAAAAAAAAAAAAPD/////////////////AQAAAMD//w8A4AfA/////wAAAAAAwP//////BwAAAAAAAPz/fwAAAAAAAAD///////8A4AAAAAD+/w8A4ADgBwAAAADA//8/AAAAAAAAAAAAAAAAAADA/////////////////wMAAACA//8fAMAPgP////8BAAAAAID//////wcAAAAAAADw//8AAAAAAAAA/v//////AcABAAAA/P8fAMABwA8AAAAAgP//////////fwAABwAAAAAAgP////////////////8HAAAAAP//PwCAHwD/////AwAAAAAA//////8PAAAAAAAA4P//AQAAAAAAAPz//////wOAAwAAAHgAMACAA4AfAAAAAAD///////////8AAA4AAAAAAAD+////////////////DwAAAAD+/////z8A/v///wcAAAAAAP7/////HwAAAAAAAMD//wMAAAAAAAD4//////8HAAcAAADwAGAAAAcAPwAAAAAA/v//////////AQAcAAAAAAAA+P8PAAAAAAAAAOD//x8AAAAA/P////9/APz///8PAAAAAAD8/////z8AAAAAAACA//8HAAAAAAAA8P//////DwAOAAAA4AHAAAAOAH4AAAAAAPz//////////wMAeAAAAAAAAOD/HwAAAAAAAADA//8/AAAAAPj//////wD4////HwAAAAAA+P////9/AAAAAAAAAP//DwAAAAAAAOD//////x8AHAAAAMADgAEAHAD8AAAAAAD4//////////8HAAAAAAAAAACA/z8AAAAAAAAAgP//fwAAAADwA+D///8B8P///z8AAAAAAPD//////wAAAAAAAAD+/x8AAAAAAADA//////8/ADgAAACABwADADgA+AEAAAAA8P///////wOADwAAAAAAAAAAAP5/AAAAAAAAAAD///8AAAAA4AfA////A+D///9/AAAAAADg//////8BAAAAAAAA/P8/AAAAAAAAgP//////fwBwAAAAAA8ABgBwAPADAAAAAOD///////8HAB8AAAQAAAAAAAD4/wAAAAAAAAAA/v//AQAAAMAPgP///wfA/////wAAAAAAwP//////AwAAAAAAAPj/fwAAAAAAAAD///////8A4AAAAAAeAAwA4ADgBwAAAADA////////DwA+AAAIAAAAAAAA4P//HwAAAPz//////wMAAACAHwD///8PgP////8BAAAAAID//////wcAAAAAAADw//8AAAAAAAAA/v//////AcABAAAAPAAYAMD//w8AAAAAgP///////x8AfAAAMAAAAAAAAID//z8AAAD4//////8HAAAAAD8A/v//HwD//////////wMA//////8PAAAAAAAA4P//AQAAAAAAAPz//////wOAAwAAAHgAMACA//8fAAAAAAD///////8/APgAAGAAAAAAAAAA/v9/AAAA8P//////DwAAAAD+/////z8A/v////////8HAP7/////HwAAAAAAAMD//wMAAAAAAAD4//////8HAP//////AGAAAP//PwAAAAAA/v//////fwDwAQDAAQAAAAAAAPj//wAAAOD//////x8AAAAA/P////9/APz/////////DwD8/////z8AAAAAAACA//8HAAAAAAAA8P//////DwD+/////wHAAAD+/38AAAAAAPz///////8A4AMAgAcAAAAAAADw//8BAADA//////8/AAAAAPj//////wD4////////AAAA4P////9/AAAAAAAAAP//DwAAAAAAAOD//////x8A/P////8DgAEA/P//AAAAAAD4////////AcAHAAAPAAAAAAAAwP//AwAAgP8/wP//fwAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////wAAAAAAAAD+/x8AAAAAAADA//////8/APj/////BwADAPj//wEAAAAA8P///////wOADwAAHgAAAAAAAAD//wcAAAD/f4D///8AAAAAAAAAAAAAAAAAAAAAAADw//+f//////8BAAAAAAAA/P8/AAAAAAAAgP//////fwDw////////BwDw//8DAAAAAOD///////8HAB8AAHwAAAAAAAAA/P8PAAAA/v8A////AQAAAAAAAAAAAAAAAAAAAAAA4P//P///////AwAAAAAAAPj/fwAAAAAAAAD///////8AAAAAAAAAAAAAAAAAAAAAAADA////////DwA+AAD4AQAAAAAAAPD/HwAAAPz/Af7//wMAAAAAAAAAAAAAAAAAAAAAAMD//3/+/////wcAAAAAAADw//8AAAAAAAAA/v//////AQAAAAAAAAAAAAAAAAAAAAAAgP///////x8AfAAA8AcAAAAAAADA/z8AAAD4/wP8//8HAAAAAAAAAAAAAAAAAAAAAACA/////P////8PAAAAAAAA4P//AQAAAAAAAPz//////wMAAAAAAAAAAAAAAAAAAAAAAAD///////8/APgAAOAfAAAAAAAAAP9/AAAA8P8H+P//DwAAAAAAAAAAAAAAAAAAAAAAAP////n/////HwAAAAAAAMD//wMAAAAAAAD4//////8HAAAAAAAAAAAAAAAAAAAAAADA////////////AQDAfwAAAAAAAAD8/wAAAOD/D/D//x8AAAAAAAAAAAAAAAAAAAAAAAD+///z/////z8AAAAAAACA//8HAAAAAAAA8P//////DwAAAAAAAAAAAAAAAAAAAAAAgP///////////wMAgP8AAAAAAAAA8P8BAADA/x/g//8/AAAAAAAAAAAAAAAAAAAAAAAA/P////////9/AAAAAAAAAP//DwAAAAAAAOD//////z8AAAAAAAAAAAAAAAAAAAAAAAD///////////8HAAD/AwAAAAAAAMD/AwAAgP8/wP//fwAAAAAAAAAAAAAAAAAAAAAAAPj//////////wAAAAAAAAD+/x8AAAAAAADA//////9/AAAAAPwfAAAAwP///wEAAAAA/v//////////DwAA/g8AAAAAAACA/wcAAAAfAID///8AAAAA4P///w/gA+D////////z//////////8BAAAAAAAA/P8/AAAAAAAAgP///////wAAAAD4P////5///////////////////////x8AAPw/AAAAAAAAAP4PAAAAPgAA////AQAAAMD///8fwAfA////////5///////////AwAAAAAAAPj/fwAAAAAAAAD///////8BAAAA8H/+//8///////////////////////8/AAD4/wAAAAAAAAD4HwAAAHwAAP7//wMAAACA////P4APgP///////8///////////wcAAAAAAADw//8AAAAAAAAA/v//////AwAAAOD//P//f/7/////////////////////fwAA8P8DAAAAAAAA4D8AAAD4AAD8//8HAAAAAP///38AHwD///////+f//////////8PAAAAAAAA4P//AQAAAAAAAPz//////wcAAADA//n////8//////////////////////8AAOD/DwAAAAAAAIB/AAAA8AEA+P//DwAAAAD+////AD4A/v//////P///////////HwAAAAAAAMD//wMAAAAAAAD4//////8PAAAAgP/z////+f//////////////////////AQDA/z8AAAAAAAAA/gAAAOADAPD//x8AAAAA/P///wF8APz//////3/+///z/////z8AAAAAAACA//8HAAAAAAAA8P//////HwAAAAD/5/////P//////////////////////wMAgP//AAAAAAAAAPwBAADABwDg//8/AAAAAPj///8D+AD4/////////P//5/////9/AAAAAAAAAP//DwAAAAAAAOD//////z8AAAAA/s/////n//////////////////////8HAAD//wMAAAAAAADwAwAAgA8AwP//fwAAAADw////B/AB8P////////n//8///////wAAAAAAAAD+/x8AAAAAAADA//////9/AAAAAPyf////z///////////////////////DwAA/v8HAAAAAAAAwAcAAAAfAID///8AAAAA4P///w/gA+D////////z//+f//////8BAAAAAAAA/P8/AAAAAAAAgAD4/////wAAAAD4/////5///////////////////////x8AAPz/HwAAAAAAAIAPAAAAPgAA////AQAAAMD//z8AgAfA////////5w+AP///////AwAAAAAAAPj/fwAAAAAAAAAB8P////8BAAAA8P////8///////////////////////8/AAD4/38AAAAAAAAAHgAAAHwAAP7//wMAAACA//9/AAAPgAEA/P///88fAH/+/////wcAAAAAAADw//8AAAAAAAAAAuD/////AwAAAOD/////f/7/////////////////////fwAA8P//AQAAAAAAADwAAAD4AAD8/////////////wAA/v8DAPj///+fPwD+/P////8PAAAAAAAA4P//AQAAAAAAAATA/////wcAAADA///////8//////////////////////8AAOD//wcAAAAAAABwAAAA8AEA+P////////////8BAPz/BwDw////P38A/Pn/////HwAAAAAAAMD//wMAAAAAAAAIgP////8PAAAAgP//////+f//////////////PwAAAID/AQDA//8fAAAAAAAA4AAAAOADAPD/////////////AwD4/w8A4P///3/+APjz/////z8AAAAAAACA//8HAAAAAAAA8P//////HwAAAAD///////P//////////////38AAAAA/wMAgP//fwAAAAAAAMABAADABwDg//////////////////8fAMD//////P//5/////9/AAAAAAAAAP//HwAAAAAAAPD//////z8AAAAA/v/////n/////////////////P//f/4HAAD///8BAAAAAAAAAwAAgA8AwP////////8AAACA//////////////n//8///////wEAAAAAAAD///////////////////9/AAAAAPyf////z/////////////////n////8DwAA/v//BwAAAAAAAAYAAAAfAID/////////AQAAAP/////////////z//+f/////////////////////////////////////wAAAAD4P////5/////////////////z////+R8AAPz//x8AAAAAAAAMAAAAPgAA/////////wMAAAD+////////////5///P/////////////////////////////////////8BAAAA8H/+//8/////////////////5/////M/AAD4//9/AAAAAAAAGAAAAHwAAP7///////8HAAAA/P///////////////3/+////////////////////////////////////AwAAAOD//P//f/7//////////////8/////nfwAA8P///wAAAAAAADAAAAD4AAD8////////DwAAAPj//////////////////P//////APj//////////////////////////wcAAADA//kPgP/8//////////////+f////z/8AAOD///8DAAAAAADg/////wEA+P///////x8AAADw//////////////////n//////wHw//////////////////////////8PAAAAgP/zHwD/+f//////////////P////5//AQDA////DwAAAAAAwP////8DAPD///////8/AAAA4P/////////////////z//////8D4P////////8BwP//////////////HwAAAAD/5z8A/vP//////////////3/+//8//wMAgP///z8AAAAAAID/////BwDg////////fwAAAMD/////////////////5///////B8D/////////A4D//////////////z8AAAAA/s9/APzn/////////////////P////8HAAD/////AAAAAAAA/////w8AwP////////8AAACA/////////////////8///////w+A/////////wcA//////////////9/AAAAAPyf/wD4z/////////////////n/////DwAA/v///wMAAAAAAP////8fAID/////////AQAAAP////////////////+f//////////////////8PAP7//////////////wAAAAD4P////5/////////////////z/////x8AAPz///8PAAAAAAD8////PwAA/////////wMAAAD+////////////5///P///////////////////HwD8//////////////8BAAAA8H/+//8/////////////////5/////8/AAD4////HwAAAAAA+P///38AAP7///////8HAAAA/P///////////8///3/+/////////////////z8A+ADgAPj/////////AwAAAOD//P//f/7//////////////8//////fwAA8P///x8AAAAAAPj/////APj/////////DwAAAPj///////////+f/////P////////////////9/APABwAHw/////////wcAAADA//n////8//////////////+f//////8AAOD///8/AAAAAADw/////wHw/////////x8AAADw////////////P/////n//////////////////wDgA4AD4P////////8PAAAAgP/z////////////////////P///////AQDA/wOAfwAAAAAA4P////////////////8/AAAA4P///////////3/+///z//////////////////8BwP//B8D/////////HwAAAAD/5////////////////////3/+//8/A/z///8HAH8AAAAAAOD/////////////////fwAAAMD//////////////P//5///////////////////A4D//w+A/////////z8AAAAA/s///////////////////////P//fwb4////DwD+AAAAAADA//////////////////8AAACA/////////////wEAAMD//////////////////wcA//////////////9/AAAAAPyf//////////////////////n///8M8P///////wEAAAAAgP//////////////////AQAAAP////////////8DAACA//////////////////8PAP7//////////////wAAAAD4P//////////////////////z////GeD///////8BAAAAAID//////////////////wMAAAD+////////////////////////////////////HwD8////DwDg//////8BAAAA8H/+////////////////////5z8A/jPA////////AwAAAAAA//////////////////8HAAAA/P///////////////////////////////////////////x8AwP//////AwAAAOD//P///////////////////89/APxngP///////wcAAAAAAP7/////////////////DwAAAPj///////////////////////////////////////////8/AID//////wcAAADA//n////8//////////////+f/wD4zwAfAMD///8HAAAAAAD+/////////////////x8AAADw////////////////////////////////////////////fwAA//////8PAAAAgP/z////+f//////////////P/8B8J8BPgCA////DwAAAAAA/P////////////////8/AAAA4P////////////////////////////////////////////8AAP7/////HwAAAAD/5/////P//////////////3/+A+A/A3wAAP///x8AAAAAAPj/////////////////fwAAAMD//////////////////////x8AAAAAAADA/////////////////////z8AAAAA/s/////n/////////////////P//fwb4AAD+//8fAAAAAADw//////////////////8AAACA//////////////////////8/AAAAAAAAgP////////////////////9/AAAAAPyf////z/////////////////n///8M8AEA/P//PwAAAAAA8P//////////////////AQAAAP//////////////////////fwAAAAAAAAD//////////////////////wAAAAD4P////5/////////////////z////GeD//////38AAAAAAOD//////////////////wMAAAD+//////////////////////8AAAAAAAAA/v////////////////////8BAAAA8H/+//8/////////////////5////zPA//////9/AAAAAADA//////////////////8HAAAA/P//////////////////////AQAAAAAAAPz//////wEAAAAAAPD/////AwAAAOD//P//f/7///////////////////9ngP///////wAAAAAAwP//////////////////DwAAAPj//////////////////////wMAAAAAAAD4//////8DAAAAAADg/////wcAAADA/wEAAAD8////////////////////zwD///////8BAAAAAID//////////////////x8AAADw//////////////////////8HAAAAAAAA8P//////BwAAAAAAwP////8PAAAAgP8DAAAA+P///////////////////58B/v//////AQAAAAAA//////////////////8/AAAA4P//////////////////////DwAAAAAAAOD//////w8AAAAAAID/////HwAAAAD///////////////////////////8/A/z//////wMAAAAAAP//////////////////fwAAAMD//////////////////////x8AAAAAAADA//////8fAAAAAAAA/////z8AAAAA/v//////////////////////////fwb4//////8HAAAAAAD+//////////////////8AAACA//////////////////////8/AAAAAAAAgP//////PwAAAAAAAP7///9/AAAAAPz//////wH///////////////////8M8P//////BwAAAAAA/P//////////////////AQAAAP//////////////////////fwAAAAAAAAD//////38AAAAAAAD8//////////////////8D/v//////////////////GeD//////w8AAAAAAPz//////////////////wMAAAD+//////////////////////8AAAAAAAAA/v//////AAAAAAAA+P//////////////////B/z/////////////5////zPA//////////////////////////////////8HAAAA/P//////////////////////AQAAAAAAAPz//////wEAAAAAAPD//////////////////w/4/////////////8////9ngP//////////////////////////////////DwAAAPj//////////////////////wMAAAAAAAD4//////8DAAAAAADg//////////////////8f8P////////////+f////zwD//////////////////////////////////x8AAAAA//////////////////////8HAAAAAAAA8P//////BwAAAAAAwP//////////////////P+D/////////////P////58B/v////////////////////////////////8/AAAAAP7/////////////////////DwAAAAAAAOD//////w8AAAAAAID//////////////////3/A/////////////3/+//8/A/z/////////////////////////////////fwAAAAD8/////////////////////x8AAAAAAADA//////8fAAAAAAAA////////////////////gP//AQAAwP///////P//f/7///////////////////////////////////8AAAAA+P////////////////////8/AAAAAAAAgP//////PwAAAAAAAP7//////////////////wH//wMAAID///////n////8////////////////////////////////////AQAAAPD/////////////////////fwAAAAAAAAD//////38AAAAAAAD8//////////////////8D/v/n//8////////z////+f///////////////////////////////////wMAAADg//////////////////////8AAAAAAAAA/v//////AAAAAAAA+P//////////////////B/z/z///f/7/////BwAAAPD/////////////////////////fwAAAAD///8HAAAAwP//////////////////////AQAAAAAAAPz//////wEAAAAAAPD//////////////////w/4/5/////8/////w8AAADg//////////////////////////8AAAAA/v//DwAAAID///////8fAAAAwP///////wMAAAAAAAD4//////8DAAAAAADg//////////////////8f8P8/////+f//////////////////////////////////////8f//f/z//x8AAAAA//8PAAAAPgAAAID///////8HAAAAAAAA8P//////BwAAAAAAwP//////////////////P+D/f/7///P//////////////////////////////////////+P////4//8/AAAAAP7/HwAAAHwAAAAA////////DwAAAAAAAOD//////w8AAAAAAID//////////////////3/A///8///n///////////////////////////////////////H////8f//fwAAAAD8/z/////5AAAAAP7//////x8AAAAAAADA//////8fAAAAAAAA////////////////////gP//+f//z///////////////////////////////////////j////+P///8AAAAA+P9//v//8wEAAAD8//////8/AAAAAAAAgP//////PwAAAAAAAP7/////////////PwAAAAD///P//5///////////////////////////////////////x/////H////AQAAAPD///z//+cDAAAA+P//////fwAAAAAAAAD//////38AAAAAAAD8/////////////38AAAAA/v////8///////////////////////////////////////8//v//j////wMAAADg///5///PBwAAAPD///////8AAAAAAAAA/v//////AAAAAAAA+P//////////////AAAAAPz/////f/7/////////////////////////////////////f/z//x////8HAAAAwP//8///nw8AAADg////////AQAAAAAAAPz///8A4AEAAAAAAPD//////////////wEAAAD4///////8///////////////////////////////////////9//8//v//DwAAAID//+f//z8fAAAAwP///////wMAAAAAAAD4////AcADAAAAAADg//////////////8DAAAA8P//////+f//////////////////////////////////////////f/z//x8AAAAA///P//9/PgAAAID///////8HAAAAAAAA8P///wOABwAAAAAAwP//////////////BwAAAOD///////P////////////////////////////////////////////4//8/AAAAAP7/n////3wAAAAA////////DwAAAAAAAOD//////w8AAAAAAID//////////////w8AAADA///////n////////////////////////////////////////////8f//fwAAAAD8/z//////AAAAAP7//////x8AAAAAAADA//////8fAAAAAAAA//////////////8fAAAAgP//////z////////////////////////////////////////////+P///8AAAAA+P9//v///wEAAAD8//////8/AAAAAAAAgP//////PwAAAAAAAP7/////////////PwAAAAD///P//5/////////////////////////////////////////////H////AQAAAPD///z///8DAAAA+P//////fwAAAAAAAAD//////38AAAAAAAD8/////////////38AAAAA/v/n//8/////////////////////////////////////////////j////wMAAADg///5////BwAAAPD///////8AAAAAAAAA/v//fwDwAAAAAAAA+P//////////////AAAAAPz/z///f/7//////////////////////////////////////////x////8HAAAAwP//8////w8AAADg////////AQAAAAAAAPz///8A4AEAAAAAAPD//////////////wEAAAD4/5/////8///////////////////////////////////////9//8//v//DwAAAID//+f///8fAAAAwP///////wMAAAAAAAD4////AcADAAAAAADg//////////////8DAAAA8P8/fwD8+f//////////////////////////////////////8f//f/z//x8AAAAA///P////PwAAAID///////8HAAAAAAAA8P///wOABwAAAAAAwP//////////////BwAAAOD/f/4A+PP//////////////////////////////////////+P////4//8/AAAAAP7/n////3wAAAAA////////DwAAAAAAAOD///8HAA8AAAAAAID//////////////w8AAADA///8AfDn///////////////////////////////////////H////8f//fwAAAAD8/z/////5AAAAAP7//////x8AAAAAAADA////DwAeAAAAAAAA//////////////8fAAAAgP//+QPgz///////////////////////////////////////j38A/OP///8AAAAA+P9//v//8wEAAAD8//////8/AAAAAAAAgP///x8APAAAAAAAAP7/////////////PwAAAAD///MHwJ///////////////////////////////////////x//APjH////AQAAAPD///z//+cDAAAA+P//////fwAAAAAAAAD///8/AHgAAAAAAAD8/////////////38AAAAA/v/n//8///////////////////////////////////////8//gHwj////wMAAADg///5A+DPBwAAAPD///////8AAAAAAAAA/v//fwDwAAAAAAAA+P//////////////AAAAAPz/z///f/7/////////////////////////////////////f/wD4B////8HAAAAwP//8wfAnw8AAADg////////AQAAAAAAAPz///8A4AEAAAAAAPD//////////////wEAAAD4/5/////8///////////////////////////////////////4B8A//v//DwAAAID//+cPgD8fAAAAwP///////wMAAAAAAAD4////AcADAAAAAADg//////////////8DAAAA8P8/////+f//////////////////////////////////////8f//f/z//x8AAAAA///PHwB/PgAAAID///////8HAAAAAAAA8P///wOABwAAAAAAwP//////////////BwAAAOD/f/7//////////////////////////////////////////+P////4//8/AAAAAP7/nz8A/nwAAAAA////////DwAAAAAAAOD///8HAA8AAAAAAID///////8PgP///w8AAADA///8///////////////////////////////////////////H////8f///////x/8/z/////5AAAAAP7//////x8AAAAAAADA//////8fAAAAAAAA////////HwD///8fAAAAgP//+f//////////////////////////////////////////j/////f///////8/+P9//v//8wEAAAD8//////8/AAAAAAAAgP//////PwAAAAAAAP7//////z8A/v//PwAAAAD///P//////////////////////////////////////////x////////////////////z//+cDAAAA+P//////fwAAAAAAAAD//////38AAAAAAAD8//////9/APz//38AAAAA/v/n//////////////////////8HAAAAAADw/38AAADA//8//v/////////////////5///PBwAAAPD/////////////////////////AAAAAAAA+P///////wD4////AAAA+P//z///////////////////////BwAAAAAA8P//AAAAgP//f/z/////////////////////nw8AAADg/////////////////////////wEAAAAAAPD//////////////wEAAPD//5///////////////////////w8AAAAAAOD//wEAAAD////4/////////////////////z8fAAAAwP////////////////////8fAPwDAAAAAADg/wDg//////////8DAADg//8/////+f////////////////8PAAAAAADg//8DAAAA/v//8f////////////////////9//v//////////////////////////PwD4BwAAAAAAwP8BwP8B8P//////////////f/7///P/////////////////HwAAAAAAwP//BwAAAPz//+P///////////////////////wAAAAAAAD4/////////////////38A8A8AAAAAAID/A4D/A+D////////////////8///n/////////////////x8AAAAAAMD//w8AAAD4///H///////////////////////5AQAAAAAA8P////////////////////8fAAAAAAAA/wcA/wfA////////////////+f//z////////////x8AAPA/AAAAAACA//8fAAAA8P//j/////f/////////////////8wMAAAAAAOD/////////////////////PwAAAAAAAP4PAP4PgP////////////////P//5////////////8/AADgPwAAAAAAgP//PwAAAOD//x/////H/////////////////+cHAAAAAADA/////////////////////38AAAAAAAD8HwD8HwADAAD+///////////n//8/////////////fwAAwH8AAAAAAAD//38AAADA//8//v//j//////////////5///PDwAAAAAAgP//////////////////////AAAAAAAA+D8A+D8ABgAA/P//////////z///f/7///////////8AAIB/AAAAAAAA////AAAAgP//f/z//x//////////////8///nx8AAAAAAAD//////////////////////wEAAAAAAPB/APB/AAwAAPj//////////5/////8////////////AQAA/wAAAAAAAP7//wEAAAD////4//8//v///////////+f//z8/AAAAAAAA/v////////////////////8DAAAAAADg/wDg/wAYAADw//////////8/AAAA+P///////////wMAAP4AAAAAAAD+//8DAAAA/v//8f//f/z////////////P//9/fgAAAAAAAPz/////////////////////BwAAAAAAwP8BwP8BMAAA4P//////////fwAAAPD///////////8HAAD8AQAAAAAA/P//BwAAAPz//+P////4////////////n/////wAAAAAAAD4////AwAAAAAAAOD//38A8P//////////A4D/A2AAAEAAAAAA////////////////////////DwAA+AEAAAAAAPz//w8AAAD4///H////8f///////////z/////5AQAAAAAA8P///wcAAAAAAADA////AOD//////////wcA/wfAAACAAAAAAP7//////////////////////x8AAPADAAAAAAD4//8fAAAA8P//DwAAAOD///////////9//v//8wMAAAAAAOD/AcAPAAAAAAAAgP///wHA//////////8PAP4PgAEAAAEAAAD8//////////////////////8/AADgAwAAAAAA8P//PwAAAOD//x8AAADA//////////////z//+cHAAAAAADA/wOAHwAAAAAAAAD/////////////////////HwADAAACAAAA+P////////9/AADA//8PAAAAYAAAwAcAAAAAAPD//38AAADA//////////////////////8BAADADwAAAAAAgP8HAD8AAAAAAAAA/v///////////////////z8ABgAABAAAAPD//////////wAAgP//HwAAAMAAAIAHAAAAAADg////AAAAgP//////////////////////AwAAgB8AAAAAAAD///9/AAAAAAAAAPz///////////////////9/AAwAAAgAAADg//////////8BAAD//z8AAACAAQAADwAAAAAA4P///wEAAAD///////////////////////////8/AAAAAAAA/v///wAAAAAAAAD4/////////////////////wAYAAAQAAAAwP//////////AwAA/v9/AAAAAAMAAA4AAAAAAMD///8DAAAA/v//////////////////////////fwAAAAAAAPz///8BAAAAAAAA8P////////////////////8BMAAAIAAAAID//////////wcAAPz//wAAAAAGAAAcAAAAAADA////BwAAAPz///////////////////////////8AAAAAAAD4////AwAAAAAAAOD/////////////////////A2AAAEAAAAAA//////////8PAAD4//8BAAAADAAAOAAAAAAAgP///w8AAAD4////////////////////////////AQAAAAAA8P///wcAAAAAAADA/////////////////////wfAAACAAAAAAP7/////////HwAA8P//AwAAABgAAHAAAAAAAID///8fAAAA8P///////////////////////////wMAAAAAAOD///8PAAAAAAAAgP//////////DwD+AAD+//8PgAEAAAEAAAD8/////////z8AAOD//wcAAAAwAABgAAAAAAAA////PwAAAOD///////////////////////////8HAAAAAADA////HwAAAAAAAAD//////////x8A/AEA/P//HwADAAACAAAA+P////////9/AADA//8PAAAAYAAAwAAAAAAAAP///38AAADA////////////////////////////DwAAAAAAgP///z8AAAAAAAAA/v////////8/APgDAPj//z8ABgAABAAAAPD//////////wAAgP//HwAAAMAAAIABAAAAAAD+////AAAAgAAAAAD+/////////////////////x8AAAAAAAD///9/AAAAAAAAAPz/////////////BwDw//9/AAwAAAgAAADg//////////8BAAD//z8AAACAAQAAAQAAAAAA/v///wEAAAABAAAA/P////////////////////8/AAAAAAAA/v///wAAAAAAAAD4/////////////w8A4P///wAYAAAQAAAAwP//////////AwAA/v9/AAAAAAMAAAIAAAAAAPz///8DAAAAAgAAAPj/////////////////////fwAAAAAAAPwfAPwBAAAAAAAA8P////////////////////8BMAAAIAAAAID//////////wcAAPz//wAAAAAGAAAEAAAAAAD8DwD+BwAAAAQAAADw//////////////////////8AAAAAAAD4PwD4AwAAAAAAAOD/////AcAHAP//////////A2AAAEAAAAAA//////////8PAAD4//8BAAAADAAACAAAAAAA+B8A/A8AAAAIAAAA4P//////////////////////AQAAAAAA8H8A8AcAAAAAAADA/////wOADwD+/////////wfAAACAAAAAAP7/////////HwAA8P//AwAAABgAABAAAAAAAPg/APgfAAAAEAAAAMD//////////////////////wMAAAAAAOD///8PAAAAAAAAgP////8HAB8A/P////////8PgAEAAAEAAAD8/////////z8AAOD//wcAAAAwAAAgAAAAAADwfwDwPwAAACAAAACA//////////////////////8HAAAAAADA////HwAAAAAAAAD///////8/APj//x8A////HwADAAACAAAA+P////////9/AADA//8PAAAAYAAAQAAAAAAA8P8A4H8AAABAAAAAAP////////////////8AAP7/DwAAAAAAgP///z8AAAAAAAAA/v//////fwDw//8/AP7//z8ABgAABAAAAPD//////////wAAgP//HwAAAMAAAIAAAAAAAOD/AcD/AAAAgAAAAAD+////////////////AQD8/x8AAAAAAAD///9/AAAAAAAAAPz///////8A4P//fwD8//9/AAwAAAgAAADg//////////8BAAD//z8AAACAAQAAAQAAAADA/wOA/wEAAAABAAAA/P///////////////wMA+P8/AAAAAAAA/v///wAAAAAAAAD4////////AcD///8A+P////8fAAAQAAAAwP//////////AwAA/v9/AAAAAAMAAAIAAAAAgP8HAP8DAAAAAgAAAPj///////////////8HAPD/fwAAAAAAAPz///8BAAAAAAAA8P//PwD4/wOA////AfD/////PwAAIAAAAID//////////wcAAPz//wAAAAAGAAAEAAAAAAD/DwD+BwAAAAQAAADw////////////////DwDg//8AAAAAAAD4////AwAAAAAAAOD//38A8P8HAP///////////38AAEAAAAAA//////////8PAAD4//8BAAAADAAAGAAAAAAA/h8A/A8AAAAIAAAA4P//////////////////////AQAAAAAA8P///wcAAAAAAADA////AOD/DwD+////////////AACAAAAAAP7/////////HwAA8P//AwAAABgAADAAAAAAAPw/APgfAAAAEAAAAMD//////////////////////wMAAAAAAOD///8PAAAAAAAAgP///////x8A/P///////////wEAAAEAAAD8/////////////////wcAAAAwAABgAAAAAADwfwDwPwAAACAAAACA//////////////////////8HAAAAAADA////HwAAAAAAAAD///////8/APj/AcD///////8DAAACAAAA+P////////////////8PAAAAYAAAwAAAAAAA4P8A4H8AAABAAAAAAP//////////////////////DwAAAAAAgP///z8AAAAAAAAA/v//////fwDw/wOA////////BwAABAAAAPD/////////////////HwAAAMAAAIABAAAAAMD/////AAAAgAAAAAD+/////////////////////x8AAAAAAAD///9/AAAAAAAAAPz///////////8HAP///////w8AAAgAAADg/////////////////z8AAACAAQAAAwAAAACA/////wEAAAABAAAA/P////////////////////8/AAAAAAAA/v///wAAAAAAAAD4////////AAD+////////BwAQAAAQAAAAwP////////////////9/AAAAAAMAAAYAAAAAAP////8DAAAAAgAAAPj//////////38A8P//////fwAAAAAAAPz///8BAAAAAAAA8P///////wEA/P///////w8AIAAAIAAAAID//////////////////wAAAAAGAAAMAAAAAAD+////BwAAAAQAAADw////////////AOD///////8AAAAAAAD4////AwAAAAAAAOD///////8DAPj///////8fAEAAAEAAAAAA//////////////////8BAAAADAAAOAAAAAAA/P///w8AAAAIAAAA4P///////////wHA/////////////////////wcAAAAAAADA////////BwDw////////PwCAAACA////////////////////////AwAAABgAAHAAAAAAAPD///8fAAAAEAAAAMD/////////B8D///////////////////////8PAAAAAAAAgP///////w8A4P///////38AAAEAAP///////////////////////wcAAAAwAADgAAAAAADg/////////z8AAACA/////////w+A//////////////////////////////////////////////////////////8DAAD+AOD///////////////////8PAAAAYAAAwAEAAAAAwP////////9/AAAAAP////////8fAP///////////////////////////////////////////////////////////////wHA//////////////////////////8AAIADAAAAAID//////////wAAAAD+////////PwD+//////////////////////////////////////////////////////////////8DgP//////////////////////////AQAABwAAAAAA//////////8BAAAA/P///////38A/P///////////////////////////////////////////////////////////////////////////////////////////wMAAA4AAAAAAP7/////////AwAAAPj/////////////////////////////////////////////////////////////////////////////BwD///////////////////////8HAAA8AAAAAAD8/////////wcAAADw/////////////////////////////////////////////////////////////////////////////w8A/v//////////////////////////fwAAAAAA+P////////8PAAAA4P////////////////////////////////////////////////////////////////////////////8fAPz///////////////////////////8AAAAAAOD/////////HwAAAMD/////////////////////////////////////////////////////////////////////////////////////////////////////////////AQAAAADA/////////z8AAACA/////////////////////////////////////////////////////////////////////////////////////////////////////////////wMAAAAAgP////////9/AAAAAP////////////////////////////////////////////////////////////////////////////////////////////////////////////8HAAAAAAD//////////wAAAAD+////////////////////////////////////////////////////////////////////////////////////////////////////////////DwAAAAD8/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////x8AAADw//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9/AADg/////////////////////////////////////////////////////////////////////wE=')
function pass(x,z){
 let i=Math.round(z)*801+Math.round(x)
 return (!drill||inDrill(x,z,.55))&&x>3&&x<797&&z>3&&z<437&&(passBits.charCodeAt(i>>3)&1<<(i&7))&&!(broken&&x>=345.5&&x<=454.5&&z>=340.5&&z<=379.5)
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
 if(b.t===u.t||b.air&&b.y>22||d-b.r>50||d>=best||screened55(u,b)||b.type==='mech'&&!canSee(u,b)||!clear(u,b,1.6))continue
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

// Resolve one impact per approach. Distances for structures use the map's
// rectangular footprint plus the walk grid's hull clearance, not a centre ray.
const sites45=new Map(V.objects.filter(o=>o.model==='指揮機庫'||o.model==='防禦砲塔').map(o=>[o.id,o]))
const touching45=new Set()
function contact45(x,z,landed,ram){
 if(lab&&!drill||player.hp<=0){touching45.clear();return}
 const high=jump+elevation42(player)
 const dx=x*Math.cos(yaw)+z*Math.sin(yaw),dz=-x*Math.sin(yaw)+z*Math.cos(yaw)
 for(const b of units){
  if(b.t===player.t||b.hp<=0||b.air||b.toss||drill&&!b.role)continue
  const site=sites45.get(b.site)
  const foot=b.type==='bot'||b.role==='assault'||b.role==='rocket'
  const bx=b.x-player.x,bz=b.z-player.z
  const gap=site?Math.hypot(Math.max(0,Math.abs(bx)-site.width/2),Math.max(0,Math.abs(bz)-site.depth/2)):
   Math.hypot(bx,bz)-b.r
  const reach=site?3.95:foot?1.9:b.type==='mech'?3:2.8
  if(high>1||gap>reach+1){
   touching45.delete(b)
   continue
  }
  if(high>0||vy||gap>reach||touching45.has(b))continue
  if(ram&&!site){touching45.add(b);continue}
  if(!landed&&(bx*dx+bz*dz<=0||mobility26(player)===0))continue
  if(!clear(player,b,1.2))continue
  touching45.add(b)
  const loss=Math.min(b.hp,foot?36:24)
  b.hp-=loss
  const fraction=site?3/Math.max(3,Math.hypot(bx,bz)):.6
  const p=new Vec(player.x+bx*fraction,foot?1.5:4,player.z+bz*fraction)
  pop14(p,loss);flashAt(p,foot?.7:1.1,0xffbc6c)
  result=(foot?'踩踏':'碰撞')+' −'+loss
  until=time+.8
 }
 for(const b of touching45)if(b.hp<=0||!units.includes(b))touching45.delete(b)
}
function tick(dt){
if(end)return
time+=dt
if(cloud55&&time>=cloud55.until){
 cloud55=null;reportAt51=0
 for(const b of units)if(b.field)b.scan=time
}
if(!lab&&time>=next&&units.length<240){wave();next=time+(front.enabled?fieldInterval:seq%18?1.15:10)}
for(let f of fx)if((f.age-=dt)<=0){scene.remove(f.l);f.l.geometry.dispose()}fx=fx.filter(f=>f.age>0)
for(let u of units){if(u.field||u.hp<=0||lab&&u!==player&&(drill||u!==rival))continue;let ox=u.x,oz=u.z;if(u===player)sync17();else u.cd-=dt
if(u===player){let k=(a,b)=>Number(!!keys[a])-Number(!!keys[b]),x=k('d','a'),z=k('s','w'),s=mobility26(u)*(!empty35&&keys.shift&&mobility26(u)===1?16:8)*pace53*dt/(Math.hypot(x,z)||1)
const wasAir=jump>0||vy!==0,wasRam=!!burst?.ram,right45=x,back45=z
if(view===2)drive(dt,x,z);else{power35(dt,!empty35&&keys.shift&&mobility26(u)===1&&(x||z)?boostDrain52:0);let right=x,back=z;x=right*Math.cos(yaw)+back*Math.sin(yaw);z=-right*Math.sin(yaw)+back*Math.cos(yaw);if(flight43?.fall)fall48(dt)
if(!flight43?.slide){move50(u.x+x*s,u.z,false);move50(u.x,u.z+z*s,false)}
let theta=Math.atan2(aim.x-u.x,aim.z-u.z);u.group.rotation.y=theta
cancelShot()}
if(!wasAir&&!wasRam)for(const m of mechs57)if(m.t)press49(player,m,ox,oz)
contact45(right45,back45,wasAir&&!jump&&!vy,wasRam)
if(player.hp>0)assign58()}
else if(u.pilotLane!=null){
 pilot57(u,dt)
 for(const m of mechs57)if(m.t!==u.t)press49(u,m,ox,oz)
}
else if(u===rival){if(!lab){if(!(time<u.stun)){think(u,dt);press49(u,player,ox,oz)}}else u.group.rotation.y=-Math.PI/2}
else if(u.type==='bot')trooper(u,dt)
else if(u.type==='tower')defend59(u)
else{let best=range21(u),target=null
for(let b of units){if(b.t===u.t||b.hp<=0)continue;let dist=Math.hypot(b.x-u.x,b.z-u.z)-b.r;if(dist<best&&!screened55(u,b)&&(b.type!=="mech"||canSee(u,b))&&clear(u,b,u.route?1.6:8)){target=b;best=dist}}
if(target){if(u.cd<=0){hit(u,target,u.route?9:16);u.cd=u.route?1.3:1}}
}
if(u.legs&&!(u===player&&view===2)){u.walk=(u.walk||0)+Math.hypot(ox-u.x,oz-u.z);u.legs.forEach((q,i)=>q.rotation.x=Math.sin(u.walk*1.3+i*Math.PI)*.28);u.gun.position.z=2.7-Math.max(0,u.cd-3.6)}
u.group.position.set(u.x,elevation42(u)+(u===player?jump:0),u.z);if(u.legs)pose27(u,dt)}
if(lab26)shoot27();if(duel)counterFire();fly(dt)
if(drill){tickDrill(dt);return}
if(!lab&&front.enabled)tickEnemies(front,dt)
for(let u of units)if(u.hp<=0){death19(u);if(u.pilotLane!=null){
 station57(u);restore26(u);u.hp=u.max;u.cd=3;continue
}
if(u===player||u===rival){if(u===rival)brain={};else{touching45.clear();deck43=flight43=null;resetMoves();velocity.set(0,0,0)};u.x=lab23&&u===rival?Math.min(444,player.x+(armed24?11:9)):lane14?lane14.x+(u.t?85:0):lab?(u.t?444:354):(u.t?713:home46.x);u.z=lane14?lane14.z:lab?61:home46.z;restore26(u);u.hp=u.max;u.cd=3;if(u===player){reset17(3);front.safeUntil=time+5}}else{if(u.type==='hq')end=u.t?'藍方勝利':'紅方勝利';scene.remove(u.group)}}units=units.filter(u=>u.hp>0)}
function pulse(t,peak,end){
 if(t<=0||t>=end)return 0
 let u=t<peak?t/peak:(end-t)/(end-peak)
 return u*u*(3-2*u)
}
const Vec=T.Vector3,upAxis=new Vec(0,1,0),velocity=new Vec(),rig10=new T.Group()
player.group.add(rig10)
for(let child of [...player.group.children])if(child!==rig10&&!player.legs.includes(child))rig10.add(child)
// The root follows the reticle. Counter-rotate the leg frame until the feet
// need to turn, leaving the camera, gun, shield and recoil in aiming space.
const legFrame=new T.Group(),waistLimit=2*Math.PI/3,turnSpeed=Math.PI*4/3
player.group.add(legFrame)
legFrame.add(...player.legs)
let feetYaw=yaw
function centreStance(){
 feetYaw=yaw
 legFrame.rotation.y=player.hips.rotation.y=0
}
function turnStance(dt){
 // Transfer only the motion past the waist stop. At rest the base holds
 // its new heading, even while the torso is at the limit.
 const twist=yaw-feetYaw
 let remaining=clamp(twist,-waistLimit,waistLimit)
 if(boost30||burst||cut23)remaining-=clamp(remaining,-turnSpeed*dt,turnSpeed*dt)
 feetYaw=yaw-remaining
 legFrame.rotation.y=-remaining
}
let fp=false,ads=false,zoom=0,heavy=model51!=="scout",kick=2,firedBig=true,spread=.006,phase10=0
function armor(i,cos,h){
 const rating=[80,35,42,37,42,37][i]
 const result=cos<.35?'跳彈':(h?95:44)*cos>=rating?'穿透':'未穿透'
 return [result,result==='穿透'?(h?50:20):0]
}
let shells=[],bursts=[],weight10=0
const bodyParts=['胸甲','頭部','左腿','左臂','右腿','右臂']
for(let u of mechs57)u.group.traverse(q=>{
 if(!q.isMesh)return
 let side=q.position.x>0?4:2
 q.userData.zone=q.parent===u.gun?5:u.legs.includes(q.parent)?(q.parent.position.x>0?4:2):Math.abs(q.position.x)>1.45?side+1:q.position.y>=7.8?1:0
 q.material=q.material.clone()
})
function flashAt(p,size,color){
 let m=new T.Mesh(new T.IcosahedronGeometry(size,0),new T.MeshBasicMaterial({color,transparent:true}))
 scene.add(m);m.position.copy(p);bursts.push({m,t:0})
}
// Mobile artillery, mech mortars and tower batteries share a parabolic path.
function arcPoint51(from,to,k,rise){
 const p=from.clone().lerp(to,k)
 p.y+=4*rise*k*(1-k)
 return p
}
function target51(){
 const d=30+(frame51.range-30)*clamp((pitch+.8)/1.4,0,1)
 return new Vec(player.x-Math.sin(yaw)*d,0,player.z-Math.cos(yaw)*d)
}
const arcRise51=(a,b)=>Math.max(14,dist(a,b)*.21)
function trace51(a,b,team=player){
 const points=[a],rise=arcRise51(a,b)
 for(let i=1;i<=24;i++){
  const p=arcPoint51(a,b,i/24,rise),o=points.at(-1),dir=p.clone().sub(o),len=dir.length()
  const r=cast(o,dir.normalize(),len,false,team,true)
  points.push(r.p)
  if(r.max<len-.001)break
 }
 return points
}
let preview51
function sight51(){
 const active=indirect51()&&ads&&view===2&&!end&&!replay19
 if(preview51)preview51.visible=active
 if(!active)return
 const target=target51(),from=muzzle46(),pts=trace51(from,target),impact=pts.at(-1)
 if(!preview51){
  preview51=new T.Group();scene.add(preview51)
  const ring=new T.Mesh(new T.RingGeometry(frame51.blast-.45,frame51.blast,64),new T.MeshBasicMaterial({side:T.DoubleSide,depthTest:false,transparent:true}))
  ring.rotation.x=-Math.PI/2;ring.renderOrder=7
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(25*3),3))
  const line=new T.Line(geometry,new T.LineBasicMaterial({depthTest:false,transparent:true,color:0xffd77a}))
  line.frustumCulled=false
  line.renderOrder=6
  preview51.add(ring,line)
 }
 const [ring,line]=preview51.children
 ring.material.color.setHex(dist(target,impact)>1?0xff7956:0x77fcd4)
 ring.position.copy(impact);ring.position.y+=.8
 const vertices=line.geometry.attributes.position
 pts.forEach((p,i)=>vertices.setXYZ(i,p.x,p.y,p.z))
 vertices.needsUpdate=true;line.geometry.setDrawRange(0,pts.length)
 aim.copy(target)
 cam.position.copy(target).add(new Vec(0,115,18).applyAxisAngle(upAxis,yaw))
 cam.lookAt(target);cam.updateMatrixWorld()
 player.group.visible=true
 $('rangeRead46').textContent='2×   /   '+Math.round(dist(player,target))+' m'
}
function removeMarker57(s){
 if(s.body)scene.remove(s.body)
 if(!s.ring)return
 scene.remove(s.ring);s.ring.geometry.dispose();s.ring.material.dispose()
}
function shell51(s,dt){
 const f=s.frame||frame51
 s.elapsed=Math.min(s.life,s.elapsed+dt)
 const p=arcPoint51(s.from,s.to,s.elapsed/s.life,s.rise)
 const dir=p.clone().sub(s.o),len=dir.length()
 const r=cast(s.o,dir.normalize(),len,false,s.u)
 if(s.body)s.body.position.copy(r.p)
 s.line.geometry.setFromPoints([s.o.clone(),r.p]);s.line.visible=true;s.o.copy(r.p)
 if(s.elapsed<s.life&&r.max>=len-.001)return
 removeMarker57(s);explosion19(scene,r.p,4,0)
 let hits=0
 for(const b of units){
  if(b.hp<=0||b.t===s.u.t||lab&&(drill?!b.role:b!==rival))continue
  const d=fieldAim(b).distanceTo(r.p)
  if(b!==r.target&&(d>f.blast+b.r||!clear(r.p,b,2)||Math.abs(fieldAim(b).y-r.p.y)>f.blast))continue
  const damage=Math.min(b.hp,resist51(b===r.target?f.direct:f.splash,b))
  if(b===player){
   const dir=s.from.clone().sub(fieldAim(b))
   const label=s.u.type==='tower'?'塔載榴彈':'敵機榴彈'
   incoming16(dir.x,dir.z,damage,label)
   if(damage>=b.hp)fatal19={point:r.p.clone(),dir:dir.normalize(),label}
  }
  b.hp-=damage;hits++
  if(s.u===player)pop14(fieldAim(b),damage)
 }
 if(s.u===player){result=hits?'榴彈命中 '+hits+' 個目標':'榴彈落地';until=time+1.5}
 fx.push({l:s.line,age:.1});s.left=0
}

function setArc59(shell,to){
 const {u,o,frame}=shell
 if(u!==player){
  const ring=new T.Mesh(new T.RingGeometry(frame.blast-.45,frame.blast,48),new T.MeshBasicMaterial({color:u.t?0xff6749:0x4fcfff,side:T.DoubleSide}))
  ring.rotation.x=-Math.PI/2;ring.position.copy(to);ring.position.y+=.65
  scene.add(ring);shell.ring=ring
 }
 Object.assign(shell,{from:o.clone(),to,life:1+dist(o,to)/150,elapsed:0,rise:arcRise51(o,to)})
}
function launch(u,o,axis,h,goal=null){if(!u.parts[h?5:3])return;
 let line=path([[0,0],[0,0]],h?0xffad47:0xfff7be,0)
 line.frustumCulled=false;line.visible=false
 const frame=spec57(u),range=h?frame.range:frame.light
 const shell={u,o,axis,h,line,left:range,range,frame}
 if(h&&frame.blast){
  const to=goal||target51()
   setArc59(shell,to)
 }
 shells.push(shell)
 flashAt(o.clone().addScaledVector(axis,Math.min(4,cast(o,axis,4,false,u).max)),h?.95:.5,0xffde84)
 u.cd=frame.reload||3;u.exposed=time+3
 if(u===player){expose35=time+.65;if(h)heavyAt17=time+(frame51.reload||3);else lightAt17=time+(--ammo17?gap17:reload17);sync17();sound14(h?'heavy':'light');result='飛行中';until=time+2;kick=0;firedBig=h;spread+=h?.025:.007}
}
function fly(dt){
 for(let s of shells){
  if(s.to){shell51(s,dt);continue}
 let step=Math.min(s.left,dt*180),r=cast(s.o,s.axis,step,false,s.u),b=r.target
 s.left-=r.max;s.o.copy(r.p)
 s.line.geometry.setFromPoints([s.o.clone().addScaledVector(s.axis,-Math.min(24,(s.range||320)-s.left)),s.o]);s.line.visible=true
 if(!b&&r.max>=step&&s.left>.001)continue
 let msg='未命中'
 const factor=fireFactor57(s.frame||spec57(s.u),s.h)
 let through35=Infinity
 if(b===player&&guard35(-s.axis.x,-s.axis.z,r.p)){
 through35=absorb35(Math.round((s.h?270:108)*factor));flashAt(r.p,1.4,0x71eaff)
 }
 if(!through35){msg=dur35?'盾牌格擋':'盾牌破碎';incoming16(-s.axis.x,-s.axis.z,0,msg)}else if(b){

 let loss=Math.round((s.h?125:60)*factor)
 if(b.type==='mech'){
 let part=r.face.object,zone=part.userData.zone
 let normal=r.face.face.normal.clone().transformDirection(part.matrixWorld)
 let [outcome,dmg]=armor(zone,Math.abs(normal.dot(s.axis)),s.h)
 loss=Math.min(Math.round(dmg*5.4*factor),through35)
 loss=resist51(loss,b)
 msg=(through35<Infinity?'盾牌破碎 · ':'')+bodyParts[zone]+' '+(damage26(b,zone,loss)?'摧毀':outcome)
 b.impact={part,h:s.h,t:0,sign:Math.sign(part.position.x)}
 }else msg='命中'
 loss=Math.max(0,Math.min(b.hp,loss));if(s.u===player&&loss>0&&(b.type!=='mech'||canSee(player,b))){pop14(r.p,loss);sound14('hit')}if(b===player&&loss>0&&loss>=b.hp)fatal19={point:r.p.clone(),dir:s.axis.clone().negate(),label:'敵機砲擊 · '+msg}
 if(b===player)incoming16(-s.axis.x,-s.axis.z,loss,msg);b.hp-=loss;msg+=' −'+Math.round(loss)
 if(s.u===player&&b?.type==='mech'&&!canSee(player,b))msg='未確認'
 }else if(s.left>.001)msg='掩體阻擋'
 if(lab26&&s.u===rival)$('notice27').textContent=msg; if(duel&&s.u===rival){if(b===player)dHits++;dLast=msg} if(s.u===player){result=msg;until=time+1.4}
 if(b||s.left>.001)flashAt(r.p,s.h?1.8:.9,0xff953e)
 fx.push({l:s.line,age:.08});s.left=0
 }
 shells=shells.filter(s=>s.left>0)
 for(let f of bursts){f.t+=dt;f.m.scale.setScalar(.4+f.t*4);f.m.material.opacity=Math.max(0,1-f.t/.32);if(f.t>=.32){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose()}}
 bursts=bursts.filter(f=>f.t<.32)
 for(let b of mechs57){
 let v=b.impact;if(!v)continue
 let {t,h,part,sign}=v,w=pulse(t,h?.17:.105,h?1.04:.56)
 b.group.rotation.x=(h?.39:.125)*w;b.group.rotation.z=sign*(h?.16:.055)*w
 b.group.position.y=elevation42(b)+(b===player?jump:0)-(h?.54:.18)*pulse(t,.19,h?.91:.49)
 part.material.emissive.setHex(0xffdc85).multiplyScalar(Math.max(0,1-t/.41)*3)
 v.t+=dt;if(t>1.05)b.impact=null
 }
}
function cast(o,d,max,ignoreHidden,source=player,staticOnly=false){
 let face=null

 let r=new T.Ray(o,d),q=new Vec(),box=new T.Box3(),target=null
 function check(x,z,w,h,l,b,bottom=0){
 box.min.set(x-w/2,bottom,z-l/2);box.max.set(x+w/2,h,z+l/2)
 if(r.intersectBox(box,q)&&o.distanceTo(q)<max){max=o.distanceTo(q);target=b}}
 for(let b of blocks)check(b.x,b.z,b.width,b.height,b.depth,null,b.bottom)
 for(let b of units)if(b.t!==source.t&&(staticOnly?b.site:b.hp>0)&&(!ignoreHidden||b.group.visible&&!screened55(source,b))&&(staticOnly||!lab||(drill?b===player||b.role:b.type==='mech'))){
 if(b.role){
 box.min.set(b.x-b.r,b.y,b.z-b.r);box.max.set(b.x+b.r,b.y+b.height,b.z+b.r)
 if(r.intersectBox(box,q)&&o.distanceTo(q)<max){max=o.distanceTo(q);target=b}
 }else if(b.type==='mech'){
 b.group.updateMatrixWorld(true)
 let strike=new T.Raycaster(o,d,0,max).intersectObject(b.group,true).find(r=>r.object.visible)
 if(strike&&strike.distance<max){face=strike;max=strike.distance;target=b}
 }else check(b.x,b.z,b.r*2,b.route?2.7:18,b.r*2,b)
 }
 if(d.y<0&&-o.y/d.y<max){max=-o.y/d.y;target=null}
 return {face,p:r.at(max,new Vec()),target,max}
}
// Use optical magnification relative to the existing right-button view.
// Camera position, reticle centre, projectile spread and range stay unchanged.
let scoped46=false,altUsed46=false
function canScope46(){
 return view===2&&ads&&heavy&&!sword23&&!paused&&!end&&!cursor34&&!replay19&&!!usable26()
}
function setScope46(active){
 scoped46=!!active&&canScope46()
 $('scope46').hidden=!scoped46
}
function muzzle46(){return new Vec((heavy||sword23?-1.64:1.64)+lean,6+elevation42(player)+jump-duck-drop27(player),0).applyAxisAngle(upAxis,yaw).add(new Vec(player.x,0,player.z))}
function updateScope46(){
 if(scoped46&&!canScope46())setScope46(false)
 if(!scoped46)return
 const distance=Math.round(muzzle46().distanceTo(aim))
 $('rangeRead46').textContent='2×   /   '+(distance>reach51(heavy)?'超出射程 '+distance:distance)+' m'
}
function pilotCam(){
 if(scoped46&&!canScope46())setScope46(false)
 let base=new Vec(player.x+lean*Math.cos(yaw),7.8+elevation42(player)+jump-duck-drop27(player)-.65*Math.max(0,drop27(player)-2),player.z-lean*Math.sin(yaw)),offset=fp?new Vec(0,.7,0):new Vec(2.4+1.2*zoom,1.6-.55*zoom,8-1.8*zoom).applyAxisAngle(upAxis,yaw)
 let len=offset.length(),dir=offset.normalize()
 for(let i=.25;i<len;i+=.25){let p=base.clone().addScaledVector(dir,i);if(blocks.some(o=>o.height>p.y&&(!o.bottom||o.bottom<p.y)&&Math.abs(o.x-p.x)<o.width/2+.2&&Math.abs(o.z-p.z)<o.depth/2+.2)){len=i-.2;break}}
 player.group.visible=!fp&&!scoped46&&len>2
 cam.position.copy(base).addScaledVector(dir,len);cam.rotation.set(pitch-(fp?0:.21-.15*zoom),yaw,0,'YXZ');cam.fov=60-10*zoom+8*power30*(1-zoom)
 if(scoped46)cam.fov=360/Math.PI*Math.atan(Math.tan(cam.fov*Math.PI/360)/2)
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 aim.copy(cast(cam.position,cam.getWorldDirection(new Vec()),reach51(heavy),true).p)
 sight51()
}
let jump=0,vy=0,duck=0,lean=0,burst=null,recover=0,readySide=0,readyRam=0,taps={}
function resetMoves(){setScope46(false);if(flight43)settle43();centreStance();raised35=false;power30=0;boost30=false;clear23();
 jump=vy=duck=lean=recover=0;burst=null;taps={}
 player.legs.forEach(l=>l.scale.y=1)
}
function action(k){
 if((raised35||keys.shield&&canGuard35())&&k!=='f')return;if(mobility26(player)<1||cut23)return;
 if(view!==2||paused||end)return
 if(k==='shift'&&flight43&&vy>0)flight43.wantLift=true
 if(k===' '&&!burst&&!jump&&!vy&&time>=recover&&!keys.c){
  if(!lab||lane14)beginLeap43()
  else vy=16
  return
 }
 if(jump||vy||burst||time<recover||keys.c)return
 let ram=k==='f'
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
 if(flight43)leap43(dt,target)
 else if(vy||jump){
 jump+=vy*dt-(32/3)*dt*dt;vy-=(64/3)*dt
 if(jump<=1e-7&&vy<0){jump=vy=0;recover=time+.14;velocity.clampLength(0,!empty35&&!raised35&&keys.shift&&keys.w?28*pace53:8*pace53)}
 }
 if(flight43?.slide){velocity.set(0,0,0);return}
 let damp=1-Math.exp(-14*dt)
 duck+=((keys.c&&mobility26(player)===1&&!jump&&!burst?2.2:0)-duck)*damp
 let side=burst||jump?0:1.65*(Number(!!keys.e)-Number(!!keys.q))
 lean+=(side-lean)*damp
 if(burst){
 let {dir,ram}=burst,step=Math.min(burst.left,dt*(ram?25:20))
 while(step>1e-6){
 let s=Math.min(.2,step),x=u.x+dir.x*s,z=u.z+dir.z*s
 const target57=mechs57.find(m=>m.t&&m.hp>0&&dist(u,m)<6.5&&((m.x-u.x)*dir.x+(m.z-u.z)*dir.z>0||dist(u,m)<.25))||rival
 let gap=dist(u,target57),forward=(target57.x-u.x)*dir.x+(target57.z-u.z)*dir.z
 if(!drill&&elevation42(player)<6&&target57.hp>0&&gap<6.5&&clear(u,target57,5)&&((ram&&gap<=6.2&&(gap<.25||forward>=0))||(Math.hypot(target57.x-x,target57.z-z)<(ram?6.2:5.7)&&forward>0))){
 if(ram){
 let guarded=raised35&&canGuard35()&&keys.shield;player.hp=Math.max(0,player.hp-(guarded?absorb35(60):60));let before=target57.hp;target57.hp=Math.max(0,before-(guarded?110:135));sound14('ram');pop14(new Vec(target57.x,7,target57.z),before-target57.hp);ramUntil=time+2.5;ramMsg='衝撞 −'+(before-target57.hp)+' ｜ 敵機 HP '+before+' → '+target57.hp+(target57.hp?'':' 擊毀');target57.stun=time+.6
 if(push49(target57,dir.x,dir.z,6,true))ramMsg='衝撞 · 敵機墜谷'
 result=ramMsg;until=time+1;flashAt(new Vec(x,4,z),2,0xffae44)
 }
 burst.left=0;break}
 if(!move50(x,z,!ram)){burst.left=0;break}
 step-=s;burst.left-=s
 if(flight43||ram&&ramUnits(dir)){burst.left=0;break}
 }
 if(burst.left<1e-5){burst=null;recover=time+(ram?.55:.15)}
 }else if(time>=recover){
 let sprint=!raised35&&!empty35&&mobility26(u)===1&&keys.shift&&!keys.c&&!keys.q&&!keys.e
 boost30=!!(sprint&&((keys.w&&!keys.s)||(jump&&!flight43&&!keys.a&&!keys.d&&!keys.s)))
 if(boost30){
  if(target.lengthSq()<.001)target.set(0,0,-1).applyAxisAngle(upAxis,yaw)
  target.setLength(jump?34*pace53:frame51.boost)
 }else target.multiplyScalar(frame51.walk/8*mobility26(u)*(keys.c?.45:sprint?1.75:1))
 let accel=boost30?(jump?65:54):flight43?18:jump?6:velocity.length()>9?58:keys.c?15:!keys.w&&!keys.a&&!keys.s&&!keys.d?12:sprint?10:5
 velocity.add(target.sub(velocity).clampLength(0,accel*dt))
 roofApproach44(u)
 let n=Math.max(1,Math.ceil(velocity.length()*dt/.3))
 for(let i=0;i<n;i++)for(let k of ['x','z']){let delta=velocity[k]*dt/n
  const x=u.x+(k==='x'?delta:0),z=u.z+(k==='z'?delta:0)
  if(!move50(x,z)){
   if(flight43&&delta)flight43.wall=roofAt43(x,z,4.5)
   velocity[k]=0
  }
 }
 }
 if(!walk42(u,u.x+lean*Math.cos(yaw),u.z-lean*Math.sin(yaw)))lean=0
}
function heading(angle){
 return String((Math.round(-angle*180/Math.PI)%360+360)%360).padStart(3,'0')+'°'
}
function moveText(){
 let label=boost30?(ads?"全速瞄準推進":jump?'空中推進 '+jump.toFixed(1)+' m':'推進器衝刺'):burst?(burst.ram?'衝撞':'側移'):jump?'跳躍 '+jump.toFixed(1)+' m':time<recover?'回穩':duck>.4?'蹲伏':Math.abs(lean)>.2?'探身':raised35?'舉盾':keys.shift&&!empty35&&!ads?'加速':'行進'
 return roofHint43()+postHint42()+(flight43?'':label)+'　瞄準 '+heading(yaw)+'　下身 '+heading(feetYaw)+'　側移 '+(readySide>time?(readySide-time).toFixed(1)+'s':'就緒')+'　衝撞 '+(readyRam>time?(readyRam-time).toFixed(1)+'s':'就緒')
}

function drive(dt,x,z){
 arms35()
 raised35=!!(keys.shield&&canGuard35())
 if(raised35)queue23=0
 let u=player,target=new Vec(x*5,0,z*(z<0?8:4)).multiplyScalar(1/Math.max(1,Math.hypot(x,z))).applyAxisAngle(upAxis,yaw)
 let airborne=jump>0||vy!==0,oldPhase=phase10
 if(!cut23)maneuver(dt,target);else boost30=false
 // Holding boost against an immovable wall must not drain the jump reserve.
 const blocked=(!lab||lane14)&&velocity.lengthSq()<1&&!!roofAt43(u.x,u.z,5)
 if(blocked)boost30=false
 const usingBoost=boost30||(!empty35&&keys.shift&&!keys.c&&!keys.q&&!keys.e&&mobility26(player)===1&&(x||z)&&!burst&&!cut23)
 power35(dt,raised35?guardDrain53:usingBoost&&!blocked?boostDrain52:0)
 power30+=((boost30?Math.min(1,velocity.length()/19):0)-power30)*(1-Math.exp(-dt*11))
 turnStance(dt)
 u.group.rotation.y=yaw+Math.PI
 let speed=velocity.length()
 phase10+=Math.PI*speed*dt/(2.2+.225*speed)
 zoom+=(Number(ads)-zoom)*(1-Math.exp(-12*dt))
 spread+=(((model51==='sniper'&&heavy&&ads ? .002 : .006)+.029*speed/8)-spread)*(1-Math.exp(-dt*3.5))
 pilotCam()
 let o=muzzle46(),desired=aim.clone().sub(o)
 if(indirect51()){
  const goal=target51()
  desired.copy(goal).sub(o);desired.y+=4*arcRise51(o,goal)
 }
 desired.normalize()
 const local=desired.clone().applyAxisAngle(upAxis,-yaw-Math.PI)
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
 let dir=velocity.clone().normalize().applyAxisAngle(upAxis,-feetYaw)
 u.legs.forEach((l,j)=>{
 let f=(phase10/Math.PI+j)%2,w=f<=1?.5-f:(f-1)**2*(6-4*(f-1))-(f-1)-.5
 let lift=f<=1?0:Math.sin(Math.PI*f)**2*.46*weight10
 let move=w*(2.2+.225*speed)*Math.min(1,speed/3)
 l.scale.y=1-duck/4;l.position.y=4-duck+lift;l.rotation.set(dir.z*move/4*(1-power30)-power30*(j?.42:.68),0,-dir.x*move/4*(1-power30))
 })
 if(!jump&&!burst&&!cut23&&mobility26(player)>0){
  const stride=Math.floor(phase10/Math.PI)
  if(airborne)stomp(-1)
  else if(stride>Math.floor(oldPhase/Math.PI))stomp(stride%2)
 }
 slash23(dt)
}

const originalFov=cam.fov
function frameCamera(){renderer.domElement.style.cursor=cursor34?'default':view===2&&!paused&&!end?'none':'crosshair';
 $('ring').hidden=view!==2
 if(preview51)preview51.visible=false
 if(view===2){cam.aspect=innerWidth/innerHeight;pilotCam();$('dot').style.left='50%';$('dot').style.top='50%';$('ring').style.width=$('ring').style.height=innerHeight*spread*error28(player)/Math.tan(cam.fov*Math.PI/360)+'px';return}
 resetMoves();cam.fov=originalFov;player.legs.forEach(l=>{l.position.y=4;l.rotation.z=0});player.group.visible=true;rig10.rotation.set(0,0,0);rig10.position.set(0,0,0);player.gun.quaternion.identity()

 let aspect=innerWidth/innerHeight;if(view===2){tx=player.x;tz=player.z}
 cam.aspect=aspect;cam.updateProjectionMatrix();let c=new T.Vector3(tx,view===2?5+elevation42(player):0,tz),dir=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),r=radius
 if(view===2)for(let i=2;i<radius;i+=.7){let x=tx+dir.x*i,z=tz+dir.z*i,y=5+elevation42(player)+dir.y*i;if(blocks.some(o=>o.height>y&&Math.abs(o.x-x)<o.width/2+.3&&Math.abs(o.z-z)<o.depth/2+.3)){r=Math.max(2,i-1);break}}
 cam.position.copy(c).addScaledVector(dir,r);cam.lookAt(c);cam.updateMatrixWorld();ray.setFromCamera(mouse,cam)
 if(!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-6),aim))aim.set(player.x-Math.sin(yaw)*150,5,player.z-Math.cos(yaw)*150)
}
onresize=()=>renderer.setSize(innerWidth,innerHeight);onresize()
$('home').onclick=()=>{view=0;tx=400;tz=220;radius=Math.max(632,990*innerHeight/innerWidth);yaw=0;pitch=1.56}
$('pilot').onclick=()=>{view=2;radius=34;yaw=-Math.PI/2;pitch=0;centreStance();velocity.set(0,0,0)}
$('focusB').onclick=()=>{view=1;tx=400;tz=95;radius=364;pitch=.91;yaw=-.28}
$('city').onclick=()=>{view=1;tx=418;tz=340;radius=256;pitch=.74;yaw=-.52}
$('lab').onclick=setupLab;$('leaves').onclick=()=>{shade=(shade+1)%3;$('leaves').textContent=['空地','單層','雙層'][shade]}
oncontextmenu=e=>e.preventDefault()
$('breakB').onclick=collapse;$('pause').onclick=()=>{$('pause').textContent=(cancelShot(),paused=!paused)?'繼續 P':'暫停 P'};$('speed').onclick=()=>{$('speed').textContent=(fast=fast===1?4:fast===4?12:1)+'×'}
let cursor34=false,relock34=false
// Request on the user's actual click/key press. Scripted wave transitions
// must not undo a deliberate Esc or Y release.
function lockOnEntry(){
 if(view!==2||cursor34||paused||end||replay19||document.pointerLockElement)return
 try{renderer.domElement.requestPointerLock?.()?.catch(()=>{})}catch{}
}
const pilotEntries=new Set(['pilot','startDrill','open26','lab23','mid14','south14','ramTest','duel'])
document.addEventListener('click',e=>{
 if(e.isTrusted&&pilotEntries.has(e.target.id))lockOnEntry()
})
function resume34(){
 if(relock34)lockOnEntry()
}
function release34(){
 cursor34=false
 if(view!==2||paused||end||replay19)relock34=false
 resume34()
}
// A recovery is a relocation within the current battle. Do not run the
// death/respawn or reload paths: health, equipment and timers stay intact.
const unstuck46=$('unstuck46'),notice46=$('notice46')
let noticeUntil46=0
function returnPoint46(){
 const free=(x,z)=>legal(x,z)&&!units.some(b=>b!==player&&b.hp>0&&!b.air&&!b.toss&&
  Math.hypot(b.x-x,b.z-z)<3.5+b.r)
 if(free(home46.x,home46.z))return home46
 // Keep the fallback in the open area in front of the friendly hangar.
 let best=null,d=Infinity
 for(let x=79;x<=110;x++)for(let z=196;z<=244;z++){
  const score=(x-home46.x)**2+(z-home46.z)**2
  if(score<d&&free(x,z)){best={x,z};d=score}
 }
 return best
}
function canReturn46(){
 return !lab&&!drill&&!end&&!win19&&!replay19&&player.hp>0&&!$('atlas42').open
}
function returnToBase46(){
 if(!canReturn46())return
 const spawn=returnPoint46()
 notice46.textContent=spawn?'已脫困 · 返回藍方基地':'基地出口被占用，請稍後再試'
 notice46.hidden=false
 noticeUntil46=performance.now()+2200
 if(!spawn)return
 deck43=flight43=null
 touching45.clear()
 cancelShot()
 keys={}
 velocity.set(0,0,0)
 if(view===2){yaw=-Math.PI/2;pitch=0}
 else if(view===1){tx=spawn.x;tz=spawn.z}
 resetMoves()
 player.x=spawn.x;player.z=spawn.z
 player.group.position.set(spawn.x,0,spawn.z)
 player.group.rotation.y=Math.PI/2
 player.gun.quaternion.identity()
 player.impact=null
 rig10.rotation.set(0,0,0);rig10.position.set(0,0,0)
 weight10=phase10=zoom=0
 pose27(player,0)
 ramUntil=until=0
 if(view===2)pilotCam()
}
unstuck46.onclick=()=>{unstuck46.blur?.();returnToBase46()}
function recoveryHUD46(){
 unstuck46.hidden=!!lab||!!drill
 unstuck46.disabled=!canReturn46()
 if(!notice46.hidden&&(performance.now()>=noticeUntil46||lab||end))notice46.hidden=true
}
onkeydown=e=>{
 if($('atlas42').open||$('hangar51').open)return
 if(e.code==='KeyH'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey){$('choose51').click();return}
 if(e.code==='AltLeft'&&canScope46()){
  e.preventDefault()
  altUsed46=true
  if(!e.repeat)setScope46(!scoped46)
  return
 }
 if(e.code==='ControlLeft'){
  if(view===2&&!replay19&&!end){
   e.preventDefault()
   if(!e.repeat&&!paused)keys.shield=true
  }
  return
 }
 if(view===2&&keys.shield&&e.ctrlKey)e.preventDefault?.()
 if(e.code==='ControlRight'&&view===2&&!replay19&&!end){
  e.preventDefault()
  if(!cursor34&&!e.repeat){cursor34=true;relock34=!!document.pointerLockElement||relock34;cancelShot();if(document.pointerLockElement)document.exitPointerLock()}
  return
 }
 if((e.code==='KeyU'||e.key?.toLowerCase()==='u')&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
  if(!e.repeat)returnToBase46()
  return
 }
 if(cursor34)return
 if(replay19){e.preventDefault();if(e.key===' ')stop19();return}
 const k=e.key.toLowerCase()
 if(win19){if(k==='r')location.reload();return}
 if(e.code==='Digit4'||k==='4'){if(!e.repeat)deploy55();return}
 if(!e.repeat)keys[k]=true
 if(k===' '&&view===2)e.preventDefault()
 if(e.repeat)return
 action(k)
 if(k==='r'){
  if(drill)startDrill(drill.wave)
  else if(lab23)$('lab23').click()
  else if(lane14)training14(lane14)
  else if(ramLab)$('ramTest').click()
  else if(lab)setupLab(duel)
  else location.reload()
  return
 }
 if(k==='y'){
  if(view!==2)$('pilot').click()
  if(document.pointerLockElement)document.exitPointerLock()
  else lockOnEntry()
  return
 }
 if(k==='v'){if(view!==2){$('pilot').click();lockOnEntry()}fp=!fp}
 if(k==='3'&&!sword23)equip23(true)
 if((k==='1'||k==='2')&&sword23)equip23(false)
 if((k==='1'||k==='2')&&heavy!==(k==='2')){fire=tap=false;setScope46(false);heavy=k==='2';sync17()}
 arms35()
 if(k==='m'){
  cancelShot()
  if(document.pointerLockElement)document.exitPointerLock()
  if(view===2)$('home').click()
  else{$('pilot').click();lockOnEntry()}
 }
 if(k==='t'&&!drill&&!raised35&&!sword23&&lab&&player.cd<=0&&!paused)cannon(player,Math.PI/2)
 if(k==='f3'){e.preventDefault();debug=!debug}
 if(k==='l')routes.forEach((l,i)=>l.visible=i===4&&broken||i===5&&!broken?false:!l.visible)
 if(k==='p')$('pause').click()
 if(k==='b'&&!drill)collapse()
}
onkeyup=e=>{
 if(e.code==='AltLeft'&&altUsed46){e.preventDefault();altUsed46=false;return}
 if(e.code==='ControlLeft'){keys.shield=raised35=false;return}
 if(e.code==='ControlRight'){
  if(cursor34){e.preventDefault();release34()}
  return
 }
 keys[e.key.toLowerCase()]=false
}
onblur=()=>{altUsed46=false;cursor34=relock34=false;cancelShot();raised35=false;keys={};taps={}}
onmousemove=e=>{
 if($('atlas42').open||$('hangar51').open)return
 if(cursor34||replay19)return
 if(view===2){
  const locked=!!document.pointerLockElement
  if(paused||end||(!locked&&e.target!==renderer.domElement))return
  const sensitivity=scoped46?.001:.002
  yaw-=e.movementX*sensitivity
  pitch=clamp(pitch-e.movementY*sensitivity,-.8,.6)
  return
 }
 if(drag){yaw-=e.movementX*.007;pitch=clamp(pitch+e.movementY*.006,.18,1.56)}mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);$('dot').style.left=e.clientX+'px';$('dot').style.top=e.clientY+'px'}
let tap=false
function cancelShot(){setScope46(false);queue23=0;tap=fire=ads=false;drag=null}
renderer.domElement.onmousedown=e=>{
 if(cursor34)return
 if(relock34&&view===2&&!document.pointerLockElement&&!paused&&!end&&!replay19){resume34();relock34=false;return}

 if(e.button===1&&view===2){
  e.preventDefault?.()
  if(canScope46())setScope46(!scoped46)
  return
 }
 if(replay19||paused||end||!(e.button===0||e.button===2))return
 if(view!==2&&e.button===0)return
 if(view!==2){drag=true;return}
 if(e.button===0&&sword23){press23();return}if(e.button===0){fire=true;tap=tap||player.cd<=0}
 else ads=true

}
onmouseup=e=>{if(e.button===2){ads=false;setScope46(false)}if(e.button===0)fire=false;drag=null}
document.onpointerlockchange=()=>{
 if(!document.pointerLockElement)cancelShot()
 else if(cursor34)document.exitPointerLock()
 else relock34=false
}
onwheel=e=>{
 if(canScope46()&&e.deltaY&&e.target===renderer.domElement){
  e.preventDefault?.();setScope46(e.deltaY<0);return
 }
 if(cursor34){e.preventDefault();return}radius=clamp(radius*(e.deltaY>0?1.15:.86),12,1400)}

// Batch static scenery only. Keep destructible and cutaway elements separate.
for(const parent of [scene,bridge]){
let batches=new Map()
for(let o of [...parent.children]){
 if(!o.isMesh||o===bridge||roof.some(([g])=>g===o))continue
 let k=o.geometry.uuid+o.material.uuid
 if(!batches.has(k))batches.set(k,[])
 batches.get(k).push(o)
}
for(let a of batches.values())if(a.length>2){
 let g=new T.InstancedMesh(a[0].geometry,a[0].material,a.length)
 a.forEach((o,i)=>{o.updateMatrix();g.setMatrixAt(i,o.matrix);parent.remove(o)})
 g.castShadow=g.receiveShadow=true;parent.add(g)
}
}
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
let prev=0;function loop(t){let real=Math.min(.1,(t-prev)/1000);if(replay19){prev=t;render19(real);requestAnimationFrame(loop);return}advance19(paused?0:real,scene);frameCamera();let dt=Math.min(.15,(t-prev)/1000)*fast;prev=t;if(!paused)while(dt>0&&!replay19){tick(Math.min(dt,.1));dt-=.1}
$('stats').textContent='時間 '+Math.floor(time)+'s　基地 '+units.filter(u=>u.type==='hq').map(u=>u.hp).join(' / ')+'　機甲 '+player.hp+'　'+label17()+'　小兵命中 北 / 中 / 南 '+shots.join(' / ')+'　藍方普通步兵近 1.3 秒開火人數 '+[0,1,2].map(l=>units.filter(u=>!u.t&&u.lane===l&&time-u.lastShot<1.3).length).join(' / ')+'　改道 '+rerouted+'　'+end
$('alert').textContent=broken?'橋面單位移除，後續走中路':'北路模式於下一批生效';updateIntel14();warningHUD();feedback();laneHud58();exhaust30();drawSmoke55();renderer.render(scene,cam);display14();if(drill||!lab&&front.enabled)drawEnemies(drill||front);requestAnimationFrame(loop)}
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
 let o=new Vec(rival.x,6+elevation42(rival)-drop27(rival),rival.z),d=new Vec(player.x,6+elevation42(player)+jump-duck-drop27(player),player.z).sub(o).normalize()
 if(!canSee(rival,player)||cast(o,d,320,false,rival).target!==player){due=time+1.2;return}
 lock={o,d};rival.group.rotation.y=Math.atan2(d.x,d.z)
 }
 if(lock){rival.group.rotation.y=Math.atan2(lock.d.x,lock.d.z)
 if(time>=due){launch(rival,lock.o,lock.d,!!rival.parts[5]);dShots++;lock=null;due=time+4}}
}
function warningHUD(){
 if(!lab&&gap49(player.x,player.z,11)){
  $('warn').textContent=gap49(player.x,player.z)?'⚠ 河谷上空 · 落入即摧毀':'⚠ 河谷邊緣 · 踏空即墜毀'
  return
 }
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
function display14(){recoveryHUD46();updateScope46();hud35();screen28();panel26();draw16();show22();
 if(paused!==wasPaused14){wasPaused14=paused;music14()}
 let hp=Math.max(0,player.hp),v=hp/player.max
 $('health').style.setProperty('--hp',v<=.25?'#ff6256':v<=.5?'#ffc554':'#62e5b4')
 $('life').textContent=Math.round(hp)+' / '+player.max;$('bar').style.width=v*100+'%'
 for(let [id,on] of [['light14',!heavy&&!sword23],['heavy14',heavy&&!sword23],['bladeTab',sword23]]){
 let style=$(id).style;style.background=on?'#ffcf72':'#273d4a';style.color=on?'#142431':'#b0c2c9'
 }
 $('load14').textContent=label17();$('mag17').hidden=heavy||sword23;$('mag17').textContent='▮'.repeat(ammo17)+'▯'.repeat(capacity51-ammo17)+'  '+ammo17+'/'+capacity51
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
 label.textContent=h.kind+'  '+(h.n?'−'+Math.round(h.n)+' HP':'未扣血')+(h.down&&!drill?' · 已重生':'')
 arc.style.opacity=label.style.opacity=Math.min(1,(1.6-time+h.t)*3)
}

const capacity51=model51==='scout'?24:15,gap17=model51==='scout' ? .095 : .15,reload17=2
if(capacity51>15)$('mag17').style.fontSize='clamp(7px, .75vw, 9px)'
let ammo17=capacity51,lightAt17=0,heavyAt17=0
function reset17(delay=0){expose35=0;dur35=frame51.shield;energy35=100;empty35=raised35=false;rest35=0;clear23();next23=time+delay;
 ammo17=capacity51;lightAt17=heavyAt17=time+delay;fire=tap=false;sync17()
}
function sync17(){
 if(!ammo17&&time+1e-8>=lightAt17)ammo17=capacity51
 player.cd=Math.max(0,(sword23?next23:heavy?heavyAt17:lightAt17)-time-1e-8)
}
function label17(){if(!usable26())return "手臂損毀";if(sword23)return stage23===3&&time<next23?(armed24?(flail52?'重錘收招':'重斬收招'):'重拳收招'):stage23+' / 3';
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
 if(u.type!=='mech')return
 let g=u.group.clone();g.visible=true;g.position.set(u.x,0,u.z)
 if(u.gorge49){replayGorge49(u,g,u.gorge49);u.gorge49=false;return}
 if(u!==player){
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
 if(replay19.gorge){
  scene.remove(replay19.g);player.group.visible=view!==2||!fp
  replay19=null;$('kill19').hidden=true;impact16=null;keys={};cancelShot();return
 }
 let r=replay19;advance19(10,r.world);r.ball.material.dispose();r.mark.material.dispose();r.line.geometry.dispose();r.line.material.dispose()
 replay19=null;$('kill19').hidden=true;impact16=null;keys={};cancelShot()
}
function render19(dt){
 if(replay19.gorge){renderGorge49(dt);return}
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
 if(screened55(a,b))return false
 if(b.type==="mech"&&foliage.some(f=>f.group&&bushBlocks20(a,b,f)))return false
 const dx=b.x-a.x||.00001,dz=b.z-a.z||.00001,y=sightY42(b,6)
 for(const o of blocks){
  let x=(o.x-a.x)/dx,z=(o.z-a.z)/dz,w=o.width/2/Math.abs(dx),l=o.depth/2/Math.abs(dz)
  let far=Math.min(1,x+w,z+l),near=Math.max(0,x-w,z-l)
  if(near<=far&&o.height>=22.5+(y-22.5)*(y>22.5?near:far)&&(!o.bottom||o.bottom<=22.5+(y-22.5)*(y>22.5?far:near)))return false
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
for(let a of towers22)for(const radius of [battery59.range,battery59.close]){
 let ring=new T.Mesh(new T.RingGeometry(radius-.45,radius,128),new T.MeshBasicMaterial({color:radius===battery59.close?0xffb448:0xff5838,transparent:true,opacity:.65,side:T.DoubleSide,depthWrite:false}))
 ring.rotation.x=-Math.PI/2;ring.position.y=.65;a.group.add(ring)
}
function show22(){
 let arr=towers22.filter(a=>a.hp>0),hot=arr.filter(a=>a.focus22===player&&dist(a,player)<=range21(a)&&towerSight22(a,player))
 let a=(hot.length?hot:arr).sort((a,b)=>dist(a,player)-dist(b,player))[0],tag=$('tower22')
 tag.hidden=lab||!a||!!end
 if(!tag.hidden){
 let d=dist(a,player)
 const near=d<=battery59.close,weapon=near?'機槍':'榴彈砲'
 const clock=seconds=>seconds>0?seconds.toFixed(1)+' 秒':'就緒'
 const state=hot.length?'⚠ '+weapon+'鎖定 ×'+hot.length:d>range21(a)?'敵塔射程外':weapon+'範圍 · 未鎖定'
 tag.textContent=a.site+' '+['北','中','南'][a.guardLane]+(a.tier==='front'?'前塔':'內塔')+' · '+state+'\n'+d.toFixed(1)+' / '+(near?battery59.close:range21(a))+' m　塔 HP '+Math.ceil(a.hp)+' / '+a.max
 if(d<=range21(a))tag.textContent+='\n機槍 '+clock(a.gunAt59-time)+'　榴彈砲 '+clock(a.cd)
 tag.style.color=hot.length?'#ff937a':'#d6e5ea'
 }
}

let sword23=false,lab23=false,stage23=0,queue23=0,cut23=null,next23=0,expires23=0
const short56=frame51.blade
const blade23=new T.Group();scene.add(blade23);blade23.visible=false
mesh(0,0,.6,.24,.24,1.6,0x172b38,box,blade23)
mesh(0,0,1.4,1.4,.32,.27,0xf8a640,box,blade23)
mesh(0,0,4.55,.66,.18,6.2,0x415872,box,blade23)
const edge23=mesh(-.32,0,4.7,.2,.22,6.3,0x6cffff,box,blade23)
if(short56){
 blade23.scale.set(1.26,1.15,.75)
 mesh(0,0,1.75,1.18,.32,.48,frame51.paint,box,blade23)
 mesh(.27,0,3.35,.25,.25,3.2,0x283e48,box,blade23)
}
edge23.material=new T.MeshBasicMaterial({color:0x6cffff})
function clear23(){if(flail52)flail52.rig.visible=false;stage23=queue23=0;cut23=null;blade23.visible=false;for(let f of fists24)f.visible=false}
function equip23(on){setScope46(false);clear23();sword23=on;fire=tap=false;player.gun.visible=!on&&!!player.parts[5];sync17()}
function meleeReach56(){
 return !armed24?7:flail52?15:short56?.reach??10
}
$('lab23').onclick=()=>{
 setupLab();lab23=true;shade=0;$('leaves').textContent='空地'
 rival.x=player.x+6+meleeReach56()
 if(short56&&armed24)rival.hp=rival.max=frames51.sniper.hp
 $('pilot').click();equip23(true)
}
function press23(){if(keys.shield||raised35)return;if(!usable26())return;
 if(burst||jump||vy||time<recover||stage23===3&&time<next23)return
 if(time>=expires23)stage23=0
 if(stage23+queue23<3)queue23++
}
function slash23(dt){
 if(raised35||sword23&&!usable26()){clear23();return}if(!sword23)return
 const hammer=!!flail52&&armed24
 if(!queue23&&time>=expires23)stage23=0
 if(queue23&&time>=next23&&!burst&&!jump&&time>=recover){
 queue23--;stage23++;let big=stage23===3
 next23=time+(hammer?(big?1.16:.74):(big?.93:.46))
 expires23=time+(hammer?(big?1.16:1.4):(big?.93:1.05))
 cut23={age:0,impact:hammer?(big?.49:.34):(big?.31:.21),dir:new Vec(0,0,-1).applyAxisAngle(upAxis,yaw),angle:yaw,big,sign:stage23===2?-1:1,done:false}
 player.exposed=time+3;velocity.set(0,0,0)
 }
 const c=cut23;blade23.visible=armed24&&!hammer
 let theta=1.05,lift=0,tilt=-.35
 if(c){
 let old=c.age;c.age+=dt
 let k=clamp(c.age/c.impact,0,1)
 let step=6*mobility26(player)*(k-clamp(old/c.impact,0,1))
 while(step>1e-7){
 let s=Math.min(.1,step),x=player.x+c.dir.x*s,z=player.z+c.dir.z*s
 if(!drill&&mechs57.some(m=>m.t&&m.hp>0&&Math.hypot(m.x-x,m.z-z)<Math.min(5.8,dist(player,m))))break
 if(!move50(x,z)||flight43)break
 step-=s
 }
 lift=Math.sin(k*Math.PI)
 const swing=clamp((k-.45)/.55,0,1)
 theta=c.sign*(1.35-1.32*swing-1.2*clamp((c.age-c.impact)/.14,0,1))
 tilt=c.big?-.95+1.12*swing:-.18+.28*swing
 if(k===1&&!c.done){
 c.done=true;let n=0,knockout=false
 const knife=armed24&&short56,reach=meleeReach56()
 const damage=knife?(c.big?knife.finisher:knife.hit):armed24?(c.big?400:250):(c.big?300:150)
 for(let b of units){
 if(b.t===player.t||b.hp<=0||b.y>8||lab&&(drill?!b.role:b!==rival))continue
 let d=dist(player,b)
 const limit=b.type==='mech'?reach:(armed24?reach-2:4)+b.r
 if(d>limit+1e-6)continue
 // A scout and a target on the same high perch are within vertical reach.
 const heightGap=knife&&b.type==='mech'?Math.abs(elevation42(player)+jump-elevation42(b)):elevation42(player)
 if(heightGap>6&&!b.air||(b.x-player.x)*c.dir.x+(b.z-player.z)*c.dir.z<(armed24?.5:.766)*d||!clear(player,b,b.role?Math.min(5,b.height):b.route?2:5))continue
 let loss=Math.min(b.hp,damage);b.hp-=loss;n++
 if(knife&&b.type==='mech'&&!b.hp)knockout=true
 let p=new Vec(b.x,b.role?b.y+b.height/2:b.route?1.6:5+elevation42(b),b.z);flashAt(p,c.big?2.4:1.3,0xffb53e);pop14(p,loss)
 }
 if(n)sound14(c.big?'ram':'hit')
 result=(hammer?(c.big?'重錘':'錘擊'):armed24?(c.big?'重斬':'斬擊'):(c.big?'重拳':'拳擊'))+(n?' 命中':' 落空');until=time+.5
 if(knockout){result='突擊短刀 · 擊破敵機';until=time+1.2}
 }
 if(c.age>(hammer?1.93*c.impact:c.big?.65:.42))cut23=null
 }
 let a=c?c.angle:yaw
 if(hammer){poseFlail52(c,a);return}
 blade23.position.set(1.6,5.4-duck-drop27(player)+lift*.6+elevation42(player)+jump,-1.4).applyAxisAngle(upAxis,a).add(new Vec(player.x,0,player.z))
 blade23.rotation.set(tilt,a+Math.PI+theta,0,'YXZ')
 pose24(c,a)
 edge23.material.color.setHex(c?.big?0xff922f:short56?frame51.paint:0x6cffff)
 if(c){let leg=player.legs[c.sign>0?0:1];leg.position.y+=lift*.65;leg.rotation.x-=lift*.55;rig10.rotation.y=theta*.32}
}

let armed24=true
// The mace and both forearms share the same grip points. Local -Z is forward.
// Only the heavy chassis needs this mesh. Attach it to the scene so it can
// also be seen in first person, without adding hitboxes to the player.
function makeFlail52(){
 const rig=new T.Group(),head=new T.Group(),steel=0x637989,gold=0xffac39
 const add=(parent,geometry,color)=>mesh(0,0,0,1,1,1,color,geometry,parent)
 const rod=add(rig,new T.CylinderGeometry(.17,.19,1,10),0x303e48)
 const arms=[-1,1].map(side=>{
  const hand=mesh(0,0,0,.87,.84,.85,0x182732,box,rig)
  const arm=mesh(0,0,0,.96,1,1,0xa68554,box,rig)
  const cuff=add(rig,new T.CylinderGeometry(.55,.55,.36,10),gold)
  return {side,hand,arm,cuff}
 })
 const ring=new T.TorusGeometry(.21,.079,6,12)
 const chain=Array.from({length:15},(_,i)=>add(rig,ring,i%2?0xb6c4c7:steel))
 add(head,new T.DodecahedronGeometry(1.13,0),0x344758)
 add(head,new T.TorusGeometry(1.03,.095,6,20),gold).rotation.x=Math.PI/2
 const spike=new T.ConeGeometry(.24,.67,6)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/3,v=new Vec(Math.sin(a),i<6?.59:-.59,Math.cos(a)).normalize()
  const tip=add(head,spike,i%2?gold:0xc6d3d7)
  tip.position.copy(v).multiplyScalar(1.23);tip.quaternion.setFromUnitVectors(upAxis,v)
 }
 rig.add(head);rig.visible=false;scene.add(rig)
 return {rig,head,chain,arms,rod}
}
const flail52=model51==='tank'?makeFlail52():null
function segment52(m,a,b){
 const axis=b.clone().sub(a)
 m.position.copy(a).lerp(b,.5)
 m.scale.y=axis.length()
 m.quaternion.setFromUnitVectors(upAxis,axis.normalize())
}
function poseFlail52(c,a){
 const {rig,head,chain,arms,rod}=flail52
 rig.visible=true
 rig.position.set(player.x,elevation42(player)+jump-duck-drop27(player),player.z)
 rig.rotation.y=a
 const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
 const t=c?c.age/c.impact:0,side=c?.sign||1
 const wind=smooth(t/.48),throwing=smooth((t-.48)/.52),follow=smooth((t-1)/.48)
 const pull=smooth((t-1.32)/.6),extend=throwing*(1-pull)
 const arc=side*(1.5*wind-1.5*throwing-1.23*follow)*(1-pull)
 const raised=c?.big?wind*(1-throwing):0
 const grip=new Vec(arc*.54,5.05+raised*1.12+extend*.3,-2.42-.57*extend)
 const shaft=new Vec(.91-.68*extend,.24+raised*.5,-.34-.63*extend).normalize()
 const tip=grip.clone().addScaledVector(shaft,1.68)
 segment52(rod,grip.clone().addScaledVector(shaft,-1.49),tip)
 for(const {side,hand,arm,cuff} of arms){
  const elbow=new Vec(side*2,5.3,-1.1)
  hand.position.copy(grip).addScaledVector(shaft,.72*side)
  segment52(arm,elbow,hand.position)
  cuff.quaternion.copy(arm.quaternion)
  cuff.position.copy(hand.position).lerp(elbow,.28)
 }
 const angle=1.15*(1-wind+pull)+arc
 const r=2.15+7.65*extend+wind*(1-throwing)*2
 const y=2.04+(wind-throwing)*3.22+raised*3+extend*(c?.big?-.45:1.4)
 head.position.set(tip.x*(1-extend)+Math.sin(angle)*r,y,tip.z-Math.cos(angle)*r)
 head.rotation.set(t*2.7,angle,t*side*3)
 const end=head.position.clone().lerp(tip,.075)
 const n=clamp(Math.ceil(tip.distanceTo(end)/.63),5,chain.length)
 const at=k=>{const p=tip.clone().lerp(end,k);p.y-=k*(1-k)*(1-extend)*2;return p}
 for(let i=0;i<chain.length;i++){
  const link=chain[i]
  link.visible=i<n
  if(!link.visible)continue
  const lo=at(i/n),hi=at((i+1)/n)
  segment52(link,lo,hi);link.scale.y*=2.85
  if(i%2)link.rotateY(Math.PI/2)
 }
 if(c)rig10.rotation.y=-arc*.17
}
function meleeLabel52(){
 $('equip24').textContent=(armed24?'卸下':'裝備')+frame51.melee
 $('bladeTab').textContent=armed24?(flail52?'3 錘':'3 刀'):'3 拳'
}
meleeLabel52()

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
 const t=active?c.age/c.impact:0
 const k=t<1?t*t:Math.max(0,1-(t-1)*1.45)
 f.position.set(side*(1.96-k*1.2),5.65-duck-drop27(player)+elevation42(player)+jump+k*(c?.big?1:.3)+(fp?1.25:0),-1.65-k*3.15).applyAxisAngle(upAxis,a).add(new Vec(player.x,0,player.z))
 f.rotation.set(-k*.12,a+side*.2,side*(1-k)*.3,'YXZ')
 })
}
$('equip24').onclick=()=>{
 if(cut23||replay19||paused||end)return
 armed24=!armed24;clear23()
 meleeLabel52()
 if(lab23)$('lab23').click()
}

let lab26=false
function mobility26(u){return (Number(u.parts[2]>0)+Number(u.parts[4]>0))*.5}
function usable26(){return sword23?(armed24?(!flail52||player.parts[3])&&player.parts[5]:player.parts[3]||player.parts[5]):player.parts[heavy?5:3]}
function restore26(u){u.lostAt29=null;u.drop27=0;u.legs.forEach(l=>{l.scale.y=1;l.position.y=4});
 u.parts=[0,216,270,216,270,216];if(u.rest27)pose27(u,0)
 u.group.traverse(m=>{if(m.isMesh&&m.userData.zone>=1)m.visible=true})
 u.gun.visible=u!==player||!sword23
}
for(const u of mechs57)restore26(u)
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
  m.rotation.set(pitch,u===player&&m===u.hips?legFrame.rotation.y:0,roll)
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
for(let u of mechs57){
 u.rest27=[]
 u.group.traverse(m=>{if(m.isMesh&&m.parent!==u.gun&&!u.legs.includes(m.parent))u.rest27.push([m,m.position.clone()])})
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
 let o=new Vec(rival.x,6+elevation42(rival)-drop27(rival),rival.z),best=null,score=0
 if(player.parts[z]&&rival.parts[5]){
 player.group.updateMatrixWorld(true)
 player.group.traverse(m=>{
 if(!m.isMesh||!m.visible||m.userData.zone!==z||m===player.gun||m.parent===player.gun)return
 let d=m.getWorldPosition(new Vec()).sub(o).normalize(),r=cast(o,d,320,false,rival)
 if(r.target!==player||r.face?.object.userData.zone!==z)return
 let v=Math.abs(r.face.face.normal.clone().transformDirection(r.face.object.matrixWorld).dot(d))
 if(v>score){best=d;score=v}
 })
 }
 if(!best){$('notice27').textContent='無法瞄準，請正面朝敵或按 R 復原';return}
 launch(rival,o,best,true);$('notice27').textContent='已開砲 · '+bodyParts[z]
}

function sensor28(u){return spec57(u).scan*(u.parts?.[1]===0 ? .5 : 1)}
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

let expose35=0,dur35=frame51.shield,energy35=100,rest35=0,empty35=false,raised35=false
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
function canGuard35(){return dur35>0&&view===2&&!empty35&&player.parts[off35()]&&!cut23&&(!burst||burst.ram)&&!replay19&&!end}
function guard35(x,z,p){
 if(p){
 let h=p.y-elevation42(player)-jump+duck+drop27(player)
 if(h<1.1||h>8.2)return false
 let lateral=(p.x-player.x)*Math.cos(yaw)-(p.z-player.z)*Math.sin(yaw)-lean
 if(time<expose35&&lateral*(off35()===5?-1:1)<=0)return false
 }else if(time<expose35)return false
 if(!raised35||!canGuard35()||!keys.shield)return false
 return -x*Math.sin(yaw)-z*Math.cos(yaw)>=.5*Math.hypot(x,z)
}
function spend43(amount){
 rest35=0;energy35=Math.max(0,energy35-amount)
 if(energy35<1e-6){energy35=0;empty35=true;boost30=raised35=false}
}
function power35(dt,cost){
 if(cost>0)spend43(cost*dt)
 else{
 let wait=Math.max(0,1-rest35);rest35+=dt
 energy35=Math.min(100,energy35+15*Math.max(0,dt-wait))
 if(energy35>=20)empty35=false
 }
}
function arms35(){
 let right=heavy||sword23
 player.gun.position.x=right?1.64:-1.64
 player.gun.userData.zone=right?5:3
 for(const part of player.gun.children){part.visible=heavy;part.userData.zone=player.gun.userData.zone}
 player.gun.visible=!sword23&&!!player.parts[right?5:3]
}
function hud35(){
 let side=off35()===5?1:-1,up=raised35&&canGuard35()&&keys.shield
 let has=dur35>0&&!!player.parts[off35()]
 shield35.visible=!!(view===2&&has&&!replay19&&!end&&(!fp||up)&&!(sword23&&(!armed24||flail52)&&!up))
 plates35.visible=!!up
 shield35.traverse(m=>{if(m.isMesh){m.material.opacity=fp||scoped46?.12:1;m.material.depthWrite=!fp&&!scoped46}})
 shield35.position.set(-side*(up?(time<expose35?2.8:0):2.68)+lean,4.65+elevation42(player)+jump-duck-drop27(player),up?-3.15:-.48).applyAxisAngle(upAxis,yaw).add(new Vec(player.x,0,player.z))
 shield35.rotation.y=yaw+Math.PI+side*(up?0:1.24)
 $('fuel35').style.width=energy35+'%'
 $('fuel35').style.background=empty35?'#ff7658':'#54ddff'
 $('shieldBar35').style.width=100*dur35/frame51.shield+'%';$('shieldHP35').textContent=dur35+' / '+frame51.shield
 $('num35').textContent=Math.floor(energy35)+' / 100'
 $('guard35').textContent=(side===1?'右':'左')+'臂盾 · '+(!dur35?'盾牌破碎':!has?'手臂損毀':empty35?'回充中':up?'正面防禦':'按住左 Ctrl')
}

function absorb35(n){
 let used=Math.min(n,dur35);dur35-=used
 if(!dur35){raised35=false;shield35.visible=false;explosion19(scene,new Vec(player.x,5+elevation42(player)+jump-drop27(player),player.z),1.2,0)}
 return n-used
}

// Overhead range reference. Sample the same projectile collision as live fire,
// excluding moving actors so the diagram describes the fixed battlefield.
function coverage42(o){
 const from=o.south?new Vec(o.x,6+o.height,o.entry+o.run+9)
                   :new Vec(o.entry+o.dir*4,6+o.height,o.edge+o.span+5)
 const paths=['north','mid','south'].map(key=>V.nav.results.mech[key].path.map(([x,z])=>{
  const dir=new Vec(x,5.6,z).sub(from),d=dir.length()
  if(model51==='mortar'){
   const target=new Vec(x,0,z),distance=dist(from,target)
   return [x,z,distance>=30&&distance<=range42&&dist(trace51(from,target,{t:o.team}).at(-1),target)<1]
  }
  const inPitch=Math.atan2(from.y+2.5-5.6,Math.hypot(x-from.x,z-from.z))<=.8
  return [x,z,inPitch&&d<=range42&&cast(from,dir.normalize(),d,false,{t:o.team},true).max>=d-.001]
 }))
 return {from,paths}
}
function drawRange42(ridge){
 const canvas=$('plan42'),ctx=canvas.getContext('2d')
 const blue='#51d5ff',red='#ff8377',ink='#091723',gold='#ffda76',white='#f3fbff',muted='#afc6d5'
 const access=ridge===null,posts=access?posts42:posts42.filter(o=>o.south===ridge),info=access?[]:posts.map(coverage42)
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x-w/2,y-h/2,w,h)}
 function ring(x,z,r,c,w,fill){
  ctx.beginPath();ctx.arc(x,z,r,0,Math.PI*2)
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
 }
 function line(pts,c,w){
  ctx.beginPath();for(const [x,z] of pts)ctx.lineTo(x,z)
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
 }
 function label(x,y,s,px,color=white,align='center'){
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color
  ctx.font='bold '+px+'px "Microsoft JhengHei",sans-serif';ctx.fillText(s,x,y)
 }
 ctx.setTransform(2,0,0,2,0,0)
 rect(450,300,900,600,ink)
 label(50,19,'EARTHWARDEN   /   RIVERFRONT   59',10,blue,'left')
 label(50,42,access?'屋頂與高點  ·  通行方式':ridge?'北路山頂  ·  跨線支援':'基地兵工廠  ·  三路防守',21,white,'left')
 label(850,21,access?'普通跳躍 9 m    /    推進跳躍 18 m':frame51.primary+'射程  '+range42+' m   /   '+(ridge?'山頂 ':'屋頂 ')+posts[0].height+' m',14,gold,'right')
 label(850,43,access?'數字為屋頂或山頂高度，單位為公尺':'射程圈以黃色射擊點為圓心，僅顯示戰場內的部分',10,muted,'right')
 ctx.save();ctx.translate(50,66);ctx.beginPath();ctx.rect(0,0,800,440);ctx.clip()
 rect(400,220,800,440,'#152a36')
 for(let i=0;i<=800;i+=50)line([[i,0],[i,440]],'#2a404c',.6)
 for(let i=0;i<=440;i+=50)line([[0,i],[800,i]],'#2a404c',.6)
 ctx.lineJoin=ctx.lineCap='round'
 line(V.river,'#386d82',47);line(V.river,'#225372',43)
 for(const o of [...V.objects,...V.wallSegments]){
  if(o.perch&&(access||o.perch.kind===(ridge?'ridge':'rear')))continue
  const {x,z,width:w,depth:d,model:m,collision:c}=o
  if(c==='遮視'){ring(x,z,w/2,'#385a50',.5,'#28493f');continue}
  const color=o.id.startsWith('B')?blue:red
  if(m==='防禦砲塔'){rect(x,z,w,d,'#253843');rect(x,z,13,13,color);continue}
  if(m==='指揮機庫'){rect(x,z,w,d,'#081822');label(x,z,'HQ',16,color);continue}
  rect(x,z,w,d,c==='通行'?'#49657a':/岩|山|制高點/.test(m)?'#515c59':'#465362')
 }
 for(const {from:p} of info)ring(p.x,p.z,range42,p.x<400?blue:red,1.8,p.x<400?'#51d5ff10':'#ff837710')
 for(let lane=0;lane<3;lane++){
  if(access){
   line(V.nav.results.mech[['north','mid','south'][lane]].path,'#a2b6bf',1.6)
   continue
  }
  const a=info[0].paths[lane],b=info[1].paths[lane]
  line(a,'#08151d',5);line(a,'#83959c',2)
  for(let i=1;i<a.length;i++){
   const l=a[i][2],r=b[i][2]
   if(l||r)line([a[i-1],a[i]],l&&r?white:l?blue:red,3.6)
  }
 }
 for(const o of posts){
  const c=o.team?red:blue
  rect(o.x,o.z,o.width,o.depth,o.south?'#717d5c':'#334959')
  if(o.south)line([[o.x,o.entry],[o.x,o.entry+o.run]],c,3)
  else line([[o.entry,o.edge+8],[o.entry+35*o.dir,o.edge+8]],c,3)
 }
 if(access){
  for(const o of V.objects.filter(o=>o.roofAccess==='closed'&&o.model!=='指揮機庫')){
   rect(o.x,o.z,o.width,o.depth,'#655259')
   label(o.x,o.z,'×',17,'#ebbbc0')
  }
  for(const o of surfaces47){
   const c=o.height>9?'#59e2b9':'#baf671'
   if(o.round)ring(o.x,o.z,o.width/2,c,.5,c)
   else rect(o.x,o.z,o.width,o.depth,c)
   if(o.building||Math.min(o.width,o.depth)>=8)label(o.x,o.z,o.height,o.building?12:7,ink)
  }
  for(const o of posts){
   const p=o.south?[o.x,o.entry+o.run+9]:[o.entry+o.dir*4,o.edge+o.span+5]
   const e=o.south?[o.x,o.entry]:[o.entry,o.edge+8]
   ring(...p,10,ink,1,gold);label(...p,o.height,10,ink)
   ring(...e,3.5,white,1.4,ink)
  }
 }
 info.forEach(({from:p},i)=>{
  const o=posts[i],c=o.team?red:blue,sign=o.team?-1:1
  const x=p.x+sign*(ridge?18:131),y=p.z+(ridge?36:5)
  line([[p.x,p.z],[x,y]],ink,3);line([[p.x,p.z],[x,y]],gold,1)
  rect(x,y,100,30,ink);rect(x,y-15,100,1.8,c)
  label(x,y-5,(o.team?'紅方':'藍方')+(ridge?'山頂':'兵工廠'),12,c)
  label(x,y+8,'('+p.x+', '+p.z+')',9,white)
  ring(p.x,p.z,6,ink,2,gold);ring(p.x,p.z,1.8,ink,1,ink)
  const entry=o.south?[o.x,o.entry]:[o.entry,o.edge+8]
  ring(...entry,4,white,1.5,ink)
 })
 for(const [z,name] of [[61,'北路 · 淺灘'],[220,'中路 · 主橋'],[360,'南路 · 石橋']]){
  rect(400,z+32,71,18,ink);label(400,z+32,name,10)
 }
 ctx.restore()
 for(let i=0;i<=800;i+=100)label(i+50,518,i,10,muted)
 for(let i=0;i<=400;i+=100)label(36,i+66,i,10,muted,'right')
 label(21,44,'N ↑',11,white)
 if(access){
  for(const [i,[c,s]] of [['#baf671','普通跳上'],['#59e2b9','推進跳上'],['#ebbbc0','×  高樓封閉'],[gold,'狙擊高點'],[white,'固定入口']].entries()){
   rect(55+160*i,547,11,11,c);label(68+160*i,547,s,13,c,'left')
  }
  label(50,575,'朝矮樓移動，按空白起跳，上升時按 Shift 增高。可直接走下屋頂。山頂與兵工廠須由白圈入口登高。',12,muted,'left')
 }else{
 for(const [i,[c,s]] of [[blue,'藍方可直射'],[red,'紅方可直射'],[white,'雙方可直射'],['#83959c','無法直射']].entries()){
  const x=50+i*132
  rect(x+10,545,20,3,c);label(x+27,545,s,12,c,'left')
 }
 ring(600,545,5,ink,1,gold);label(612,545,'射擊點',12,white,'left')
 ring(690,545,4,white,1.5,ink);label(702,545,'入口',12,white,'left')
 line([[750,541],[750,548],[850,548],[850,541]],muted,1);label(800,538,'100 m',10,muted)
 label(50,574,model51==='mortar'?'亮線為榴彈可抵達的地面。建物可能攔截砲彈。':'亮線依站立機甲胸口高度計算，已計入俯角限制、地形與建物遮擋。射擊時仍需考慮散布及移動單位。',12,muted,'left')
 }
 $('access43').setAttribute('aria-pressed',access)
 $('north42').setAttribute('aria-pressed',!!ridge)
 $('base42').setAttribute('aria-pressed',ridge===false)
}
let resume42=false
$('range42').onclick=()=>{
 if(replay19||end)return
 resume42=!paused
 if(resume42)$('pause').click()
 keys={};cancelShot()
 if(document.pointerLockElement)document.exitPointerLock()
 $('atlas42').showModal()
 drawRange42(true)
}
$('access43').onclick=()=>drawRange42(null)
$('north42').onclick=()=>drawRange42(true)
$('base42').onclick=()=>drawRange42(false)
$('close42').onclick=()=>$('atlas42').close()
$('atlas42').onclose=()=>{
 if(resume42&&paused)$('pause').click()
 if(view===2&&!paused)resume34()
}
