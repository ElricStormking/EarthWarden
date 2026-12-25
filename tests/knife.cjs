// The practice dummy uses sniper durability, without changing battlefield AI.
const assert=require('node:assert/strict')
const advance=(seconds,fps=60)=>{for(let i=0;i<Math.round(seconds*fps);i++)tick(1/fps)}
const practice=()=>{$('lab23').click();assert.equal(rival.hp,frames51.sniper.hp);assert.equal(dist(player,rival),14)}
for(const fps of [30,60,120,144]){
 practice();press23();press23()
 advance(.35,fps)
 assert(Math.abs(dist(player,rival)-8)<.001)
 assert.equal(rival.hp,380)
 advance(.42,fps)
 assert(result.includes('擊破'))
 assert.equal(rival.hp,780,'practice respawn')
 practice();rival.x+=.1;press23();advance(.35,fps)
 assert.equal(rival.hp,780,'beyond 8 metres')
}
practice()
const obstacle={x:364,z:61,width:1,depth:10,height:16}
blocks.push(obstacle);press23();advance(.4)
assert.equal(rival.hp,780,'blocked by cover')
blocks.pop()
practice();yaw=Math.PI/2;press23();advance(.4)
assert.equal(rival.hp,780,'behind player')
practice();$('equip24').click();press23();advance(.35)
assert.equal(rival.hp,750,'unarmed hit still deals 150')
$('duel').click();assert.equal(rival.max,900)
assert.equal(rival.hp,900)
armed24=true;lab=duel=lab23=false;units=[player,rival]
front.enabled=false;next=Infinity;view=2;rival.stun=Infinity;equip23(true)
function place(x,z,hp){
 resetMoves();reset17();yaw=-Math.PI/2
 Object.assign(player,{x,z})
 Object.assign(rival,{x:x+14,z,hp})
}
for(const [x,z] of [[236,142],[578,139],[25,296],[749,296]]){
 place(x,z,780)
 assert.equal(elevation42(player),elevation42(rival))
 assert(elevation42(player)>=36)
 press23();press23();advance(.35);assert.equal(rival.hp,380)
 advance(.4);assert(result.includes('擊破'));assert.equal(rival.hp,900)
}
place(245,142,780)
assert.equal(elevation42(rival),0)
press23();advance(.4);assert.equal(rival.hp,780,'no attack from ridge to ground')
place(87,220,900);press23();press23();advance(.78)
assert.equal(rival.hp,100,'medium survives two hits')
place(87,220,1350);press23();press23();press23();advance(1.35)
assert.equal(rival.hp,50,'400 + 400 + 500')
console.log('Scout knife reach, damage, practice, four high posts, cover and vertical gap OK')
