from pathlib import Path
p=Path(__file__).parent
f=p/'dist/core.js';s=f.read_text(encoding='utf-8')
old="[{name:'Áo xanh lá',color:'#7d9270',hair:'#3d302b'}, {name:'Áo nâu đất',color:'#aa7961',hair:'#292b29'}, {name:'Áo vàng nhạt',color:'#cfb873',hair:'#533a2b'}, {name:'Áo xanh trời',color:'#719fa5',hair:'#292c33'}]"
new="[{name:'Áo lam dịu',color:'#8e9b9e',hair:'#3d302b'}, {name:'Áo lam khói',color:'#7d898c',hair:'#292b29'}, {name:'Áo lam bạc',color:'#a6b0b0',hair:'#533a2b'}, {name:'Áo lam xanh',color:'#879ca4',hair:'#292c33'}]"
assert old in s;s=s.replace(old,new).replace("area:null,space:'grounds'","offering:'sen',area:null,space:'grounds'")
s=s.replace("s.area=zones.some", "s.offering=['sen','cúc','huệ'].includes(raw.offering)?raw.offering:'sen';\n    s.area=zones.some")
f.write_text(s,encoding='utf-8')
f=p/'dist/app.js';s=f.read_text(encoding='utf-8')
s=s.replace("state.area=scene.area||null;", "state.offering=scene.offering||state.offering;state.area=scene.area||null;")
s=s.replace("scene.ritualKind=null;scene.bowReady=false;", "scene.ritualKind=null;scene.riteRunning=false;scene.bowReady=false;")
s=s.replace("function sync(){scene.area", "function sync(){scene.offering=state.offering;scene.area")
s=s.replace("function flowers(){let selected='sen';", "function flowers(){let selected=state.offering||'sen';")
s=s.replace("body.append(p('Chọn loài hoa bạn yêu thích.'));", "scene.ritualKind='flowers';scene.flowerType=selected;scene.riteRunning=false;scene.pose='prayer';body.append(p('Chọn hoa, nâng lên bằng hai tay rồi đặt vào bình trên bàn dâng hoa.'));")
s=s.replace("selected=id;grid.querySelectorAll", "selected=id;scene.flowerType=id;grid.querySelectorAll")
s=s.replace("scene.poseAt=performance.now();scene.pose='prayer';scene.ritualKind='flowers';", "scene.poseAt=performance.now();scene.riteRunning=true;scene.pose='prayer';scene.ritualKind='flowers';")
s=s.replace("},1800);},'button primary');body.append(grid", "},window.TemplePoses.RITE_DURATION.flowers);},'button primary');body.append(grid")
s=s.replace("const view=ritualScene();view.classList.add('incense-ritual');", "scene.ritualKind='incense';scene.riteRunning=false;scene.pose='prayer';const view=ritualScene();view.classList.add('incense-ritual');")
s=s.replace("scene.poseAt=performance.now();scene.pose='prayer';scene.ritualKind='incense';", "scene.poseAt=performance.now();scene.riteRunning=true;scene.pose='prayer';scene.ritualKind='incense';")
s=s.replace("scene.pose='idle';scene.ritualKind=null;complete('incense');", "scene.pose='prayer';scene.riteRunning=false;scene.ritualKind=null;complete('incense');")
s=s.replace("},2200);},'button primary');body.append(row(action));", "},window.TemplePoses.RITE_DURATION.incense);},'button primary');body.append(row(action));")
s=s.replace("Chắp tay, cúi chào và dành một khoảnh khắc cho điều mình trân quý.","Nâng hương, đưa tay tới lư và cắm nén hương vào lớp tro. Hương sẽ ở lại trong lư sau khi bạn buông tay.")
f.write_text(s,encoding='utf-8')
for f in (p/'tests').glob('*.cjs'):
 s=f.read_text(encoding='utf-8')
 for old,new in [('Áo xanh lá','Áo lam dịu'),('Áo nâu đất','Áo lam khói'),('Áo vàng nhạt','Áo lam bạc'),('Áo xanh trời','Áo lam xanh')]:s=s.replace(old,new)
 s=s.replace("h.advance(1800);assert.ok(h.state().activities.includes('flowers'))", "h.advance(6400);assert.ok(h.state().activities.includes('flowers'))")
 s=s.replace("h.advance(2200);assert.ok(h.state().activities.includes('incense'))", "h.advance(6200);assert.ok(h.state().activities.includes('incense'))")
 f.write_text(s,encoding='utf-8')
