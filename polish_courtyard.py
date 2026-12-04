from pathlib import Path
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace('PerspectiveCamera(45,1,.1,100)','PerspectiveCamera(45,1,.1,250)').replace('direction=V(.16,.78,.62).normalize()','direction=(camera.aspect<.8?V(.62,.78,.08):V(.16,.78,.62)).normalize()')
s=s.replace("const fov=overview?50:45;", "world.fog.near=overview?100:36;world.fog.far=overview?190:75;const fov=overview?50:45;")
s=s.replace("z.id==='bell'?3.1:1.1", "z.id==='bell'?4.6:1.1")
p.write_text(s,encoding='utf-8')
