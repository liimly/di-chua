from pathlib import Path
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace("for(const x of [-1.5,1.5])for(const z of [-1.05,1.05])cylinder(bell,.1,.14,2.7,'#826044',x,1.5,z);", "const bellPosts=[];for(const x of [-1.5,1.5])for(const z of [-1.05,1.05])bellPosts.push({mesh:cylinder(bell,.1,.14,2.7,'#826044',x,1.5,z),front:z>0});")
s=s.replace('(!scene.reduced?activeMove:0)', '(bellPose||!scene.reduced?activeMove:0)').replace("bellRoof.visible=scene.area!=='bell'&&!scene.bellReady;", "bellRoof.visible=scene.area!=='bell'&&!scene.bellReady;bellPosts.forEach(p=>p.mesh.visible=!p.front||bellRoof.visible);")
p.write_text(s,encoding='utf-8')
