import json
from pathlib import Path
from base64 import b64encode
def r(f):return Path(f).read_text(encoding='utf8')
audio={n:'data:audio/mpeg;base64,'+b64encode(Path(n+'.mp3').read_bytes()).decode() for n in ['light','heavy','hit','ram','bgm']}
Path('index.html').write_text(r('ui.html')+'<script>/*'+r('LICENSE-three.txt')+'*/\n'+r('three.min.js')+'\n</script><script>const V='+r('scenario.json')+',G="'+b64encode(Path('clearance.bin').read_bytes()).decode()+'";\n'+'const builtIn15='+json.dumps(audio)+';'+r('game.js')+'\n'+r('waves.js')+'\n'+r('frontline.js')+'\n'+r('hangar.js')+'</script>',encoding='utf8',newline='\n')
