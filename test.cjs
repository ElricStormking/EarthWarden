const fs = require('node:fs')
const read = name => fs.readFileSync(name, 'utf8')
const [harness, checks] = read('tests/regression.cjs').split('// GAME SOURCE')
const source = [harness, read('game.js'), read('waves.js'), read('frontline.js')].join('\n')
for (const suite of [checks + '\n' + read('tests/waves.cjs'), read('tests/frontline.cjs'), read('tests/towers.cjs'), read('tests/battery.cjs'), read('tests/midlane.cjs'), read('tests/roofs.cjs'), read('tests/jump.cjs'), read('tests/contact.cjs'), read('tests/recovery-scope.cjs'), read('tests/surfaces.cjs'), read('tests/walk-off.cjs'), read('tests/gorge.cjs')]) {
  new Function('require', source + '\n' + suite)(require)
}

for (const frame of ['standard','sniper','scout','tank','mortar']) {
  for (const suite of ['tests/frames.cjs', 'tests/smoke.cjs']) {
    new Function('require','location', source + '\n' + read(suite))(require, { search: '?classic=1&frame=' + frame })
  }
}

new Function('require','location', source + '\n' + read('tests/heavy.cjs'))(require, { search: '?classic=1&frame=tank' })
new Function('require','location', source + '\n' + read('tests/knife.cjs'))(require, { search: '?classic=1&frame=scout' })

// Cycle through all five possible rolls, independently of rendering randomness.
const random57=Object.create(Math)
let draw57=0
random57.random=()=>((draw57++%5)+.5)/5
new Function('require','location','Math',source+'\n'+read('tests/pilots.cjs'))(require,{search:'?frame=scout'},random57)

for(const [frame,movement,choice] of [
 ['standard','a',0],['standard','d',2],['standard','w',1],['scout','tap',1],['tank','',1],
 ['tank','wa',0],['tank','wd',2],['sniper','wa',0],['mortar','wd',2],['scout','wd',2]
]){
 new Function('require','location','movement','choice',source+'\n'+read('tests/lanes.cjs'))(require,{search:'?frame='+frame},movement,choice)
}
console.log('Opening assignments, five frames, regrouping, return, respawns and bridge detour OK')
