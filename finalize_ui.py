from pathlib import Path
p=Path(__file__).parent
f=p/'dist/app.js';s=f.read_text(encoding='utf-8').replace("scene.ritual=modalOpen&&['bow','prayer','sit'].includes(scene.pose)","scene.ritual=modalOpen&&document.body.className.split(' ').includes('ritual-active')")
s=s.replace("const stage=el('div','bell-stage');", "document.body.classList.add('ritual-active');const stage=el('div','bell-stage');")
f.write_text(s,encoding='utf-8')
f=p/'dist/world.js';s=f.read_text(encoding='utf-8').replace("scene.scale=scene.playing&&mobile?Math.max(scene.width/850,scene.height/990):Math.min(scene.width/C.W,scene.height/C.H);","scene.scale=Math.min(scene.width/C.W,scene.height/C.H);")
f.write_text(s,encoding='utf-8')
f=p/'dist/style.css';s=f.read_text(encoding='utf-8');s+='\nbody.ritual-active .bell-stage{display:none}@media(prefers-reduced-motion:reduce){.scene-enter,.hall-mode #world{animation:none}}body.reduced .scene-enter,body.reduced.hall-mode #world{animation:none}\n';f.write_text(s,encoding='utf-8')
