// Render the actual loadouts, with a common scale and lighting.
function portraits51(){
 const preview=new T.WebGLRenderer({alpha:true,antialias:true})
 preview.setSize(388,404)
 const world=new T.Scene(),eye=new T.OrthographicCamera(-6.4,6.4,6.65,-6.65,.1,100)
 eye.position.set(12,10.5,25);eye.lookAt(0,5,0)
 const key=new T.DirectionalLight(0xfff1dc,2.3),rim=new T.DirectionalLight(0x88cfff,2)
 key.position.set(6,12,8);rim.position.set(-7,5,-6)
 world.add(new T.HemisphereLight(0xf3faff,0x7c97b3,1.65),key,rim)
 const images={}
 for(const [id,spec] of Object.entries(frames51)){
  const obj={group:new T.Group(),t:0}
  robot(obj,spec);world.add(obj.group)
  obj.group.rotation.y=-.18
  obj.gun.rotation.x=id==='mortar'?-.75:-.12
  preview.render(world,eye)
  images[id]=preview.domElement.toDataURL()
  world.remove(obj.group)
 }
 preview.dispose()
 return images
}
if(typeof location!=='undefined'&&$('hangar51').showModal){
 const panel=$('hangar51'),start=$('launch51'),choose=$('choose51'),cards=$('cards51')
 const initial=!Object.hasOwn(frames51,requested51)
 let picked=model51,resume=false,lock=false,first=initial
 $('class51').textContent=frame51.name+' · 基本型'
 choose.textContent='機庫 H · '+frame51.name
 function select(id){
  picked=id
  for(const b of cards.children)b.setAttribute('aria-pressed',String(b.dataset.frame===id))
  const change=!first&&picked!==model51
  start.textContent=(change?'換機重開':first?'出擊':'繼續駕駛')+'　'+frames51[id].name+'　→'
  $('deployHint51').textContent=change?'換機會重開本局，重置雙方兵力與基地。':first&&pilots57.length?'開局 '+opening58.deadline+' 秒內選路　／　朝北或南移動 '+opening58.exit+' m，或留在中路　／　友機分路後固定':'1 副武器　 2 主武器　 3 近戰　 4 輕型施放煙霧彈　／　H 開啟機庫'
 }
 function open(){
  if(replay19||end||panel.open||$('atlas42').open)return
  resume=!paused;lock=!!document.pointerLockElement
  if(lock)document.exitPointerLock()
  if(resume)$('pause').click()
  keys={};cancelShot()
  if(!cards.children.length){
   const portraits=portraits51()
   for(const [id,s] of Object.entries(frames51)){
    const card=document.createElement('button')
    card.className='mech51';card.dataset.frame=id
    card.style.setProperty('--tone', '#'+s.paint.toString(16).padStart(6,'0'))
    const stats=[['機體 HP',s.hp],['盾牌',s.shield],['主武器',s.range+' m'],['偵測',s.scan+' m'],['步速',s.walk+' m/s']]
    card.innerHTML='<div class="portrait51"><span class="role51">'+s.role+'</span><img alt="" src="'+portraits[id]+'"></div><div class="body51"><strong>'+s.name+'</strong><span>'+s.text+'</span><span class="gear51">1 '+s.secondary+'　2 '+s.primary+'<br>3 '+s.melee+(id==='scout'?'　4 煙霧彈':'')+'</span>'+stats.map(([k,v])=>'<div class="stat51">'+k+'<em>'+v+'</em></div>').join('')+'</div>'
    card.onclick=()=>select(id)
    cards.append(card)
   }
  }
  select(model51);panel.showModal()
  cards.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 panel.onclose=()=>{
  first=false
  if(resume&&paused)$('pause').click()
  if(lock&&view===2&&!paused)relock34=true
 }
 $('cancel51').onclick=()=>panel.close()
 choose.onclick=open
 start.onclick=()=>{
  if(picked!==model51){
   const url=new URL(location.href)
   url.searchParams.set('frame',picked)
   location.href=url.href
   return
  }
  if(resume&&paused)$('pause').click()
  resume=lock=false;panel.close()
  if(view!==2)$('pilot').click()
  lockOnEntry()
 }
 if(initial)open()
 else{$('pilot').click();relock34=true}
}
