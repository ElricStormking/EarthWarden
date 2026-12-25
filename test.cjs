const fs = require('node:fs')
const read = name => fs.readFileSync(name, 'utf8')
const [harness, checks] = read('tests/regression.cjs').split('// GAME SOURCE')
const source = [harness, read('game.js'), read('waves.js'), read('frontline.js')].join('\n')
for (const suite of [checks + '\n' + read('tests/waves.cjs'), read('tests/frontline.cjs'), read('tests/towers.cjs'), read('tests/midlane.cjs'), read('tests/roofs.cjs'), read('tests/jump.cjs'), read('tests/contact.cjs'), read('tests/recovery-scope.cjs'), read('tests/surfaces.cjs'), read('tests/walk-off.cjs'), read('tests/gorge.cjs')]) {
  new Function('require', source + '\n' + suite)(require)
}

for (const frame of ['standard','sniper','scout','tank','mortar']) {
  for (const suite of ['tests/frames.cjs', 'tests/smoke.cjs']) {
    new Function('require','location', source + '\n' + read(suite))(require, { search: '?frame=' + frame })
  }
}

new Function('require','location', source + '\n' + read('tests/heavy.cjs'))(require, { search: '?frame=tank' })
new Function('require','location', source + '\n' + read('tests/knife.cjs'))(require, { search: '?frame=scout' })
