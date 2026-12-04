from pathlib import Path
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace("bellMesh.position.set(0,-.60,0);", "bellMesh.position.set(0,-.60,0);ball(bellSwing,.49,'#9f9257',0,0,0,[1,.5,1]);for(const [r,y]of [[.50,-.20],[.56,-.60],[.61,-1.0]])torus(bellSwing,r,.018,'#b4a36c',0,y,0).rotation.x=Math.PI/2;")
s=s.replace("camGoal.set(portrait?-2.8:-2.0,portrait?6.5:4.5,portrait?6:2.6)","camGoal.set(portrait?1.0:0,portrait?7:4.6,portrait?2:0.7)")
p.write_text(s,encoding='utf-8')
p=Path('dist/motion-viewer.js');s=p.read_text(encoding='utf-8').replace("function setMode(value){mode=value;", "function setMode(value){document.querySelector('header strong').textContent=value==='bell'?'Gác chuông An Nhiên':'Chánh điện An Nhiên';mode=value;")
# Verify the header selector against the existing viewer markup before using it.
if '<strong>' not in Path('dist/animation.html').read_text(encoding='utf-8'):s=s.replace("document.querySelector('header strong').textContent=value==='bell'?'Gác chuông An Nhiên':'Chánh điện An Nhiên';",'')
p.write_text(s,encoding='utf-8')
