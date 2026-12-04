from pathlib import Path
p=Path(__file__).parent
f=p/'dist/app.js';s=f.read_text(encoding='utf-8-sig')
s=s.replace("function persist(){state.player", "function persist(){state.area=scene.area||null;state.player")
s=s.replace("function sync(){scene.space=state.space;", "function sync(){scene.area=state.area;scene.space=state.space;")
s=s.replace("audio.volume();}\n  function sync", "audio.volume();immersiveUI();}\n  function sync")
s=s.replace("function navigate(z){if(!playing)","function navigate(z){if(playing){openArea(z.id);return;}if(!playing)")
s=s.replace("function zone(z){activeZone", "function zone(z){if(!scene.area){openArea(z.id);return;}activeZone")
s=s.replace("scene.space='hall';scene.player", "scene.area='temple';scene.space='hall';scene.player")
s=s.replace("scene.space='grounds';scene.player={...state.groundsPlayer}","scene.area=null;scene.space='grounds';scene.player={...state.groundsPlayer}")
s=s.replace("$('arrival').hidden=true;if(announce)","$('arrival').hidden=true;immersiveUI();if(announce)")
s=s.replace("if(scene.space==='hall'&&scene.playing)","if(scene.space==='hall'&&scene.playing)")
s=s.replace("stage.classList.add('bowing');scene.pose='bow';", "stage.classList.add('bowing');scene.poseAt=performance.now();scene.pose='bow';")
s=s.replace("scene.pose='prayer';view.classList", "scene.poseAt=performance.now();scene.pose='prayer';view.classList")
s=s.replace("$('modal-overlay').hidden=false;build", "$('modal-overlay').hidden=false;document.body.classList.remove('ritual-active');build")
s=s.replace("body.append(stage,progress,status,row(", "document.body.classList.add('ritual-active');body.append(stage,progress,status,row(")
s=s.replace("const view=ritualScene();body.append(view);", "const view=ritualScene();document.body.classList.add('ritual-active');body.append(view);")
s=s.replace("view.classList.add('incense-ritual');", "view.classList.add('incense-ritual');document.body.classList.add('ritual-active');")
s=s.replace("$('modal-overlay').hidden=true;modalOpen=false;", "$('modal-overlay').hidden=true;document.body.classList.remove('ritual-active');modalOpen=false;")
s=s.replace("if(nearest){if(!inside", "if(nearest){if(!inside")
# Install controls after existing handlers, before the render loop starts.
anchor="  let last=performance.now();"
extra="""
  let sidebarOpen=!matchMedia('(max-width:760px)').matches&&state.settings.sidebar!==false;
  function sidebar(value,remember=true){sidebarOpen=value;if(modalOpen)closeModal();keys.clear();path=[];scene.path=[];navZone=null;joy.x=joy.y=0;document.body.classList.toggle('sidebar-open',playing&&value);$('sidebar-toggle').setAttribute('aria-expanded',String(value));$('sidebar-toggle').textContent=value?'☰ Đóng menu':'☰ Menu';$('sidebar-shade').hidden=!(playing&&value&&matchMedia('(max-width:760px)').matches);if(remember&&!matchMedia('(max-width:760px)').matches){state.settings.sidebar=value;persist();}world.resize();}
  function immersiveUI(){const area=playing&&(scene.space==='hall'?'temple':scene.area);document.body.classList.toggle('immersive',playing);$('scene-toolbar').hidden=!playing;$('scene-title').textContent=area?(C.zones.find(z=>z.id===area)?.name||'Chính điện'):'Khuôn viên chùa';$('back-grounds').hidden=!area;document.body.classList.toggle('sidebar-open',playing&&sidebarOpen);$('sidebar-toggle').setAttribute('aria-expanded',String(sidebarOpen));}
  function openArea(id){if(!playing)return;if(modalOpen)closeModal();if(sweeping)stopSweep();if(scene.space==='hall')leaveHall(false);scene.area=id;path=[];scene.path=[];navZone=null;keys.clear();joy.x=joy.y=0;const z=C.zones.find(z=>z.id===id);if(!z)return;scene.player={x:z.x,y:z.y};if(id==='temple')enterHall();else {visitZone(z);persist();updateRail();}sidebar(false,false);immersiveUI();$('world-wrap').classList.remove('scene-enter');void $('world-wrap').offsetWidth;$('world-wrap').classList.add('scene-enter');world.resize();}
  function backGrounds(){if(modalOpen)closeModal();if(sweeping)stopSweep();const id=scene.area;if(scene.space==='hall')leaveHall(false);else{const z=C.zones.find(z=>z.id===id);if(z)scene.player={x:z.x,y:z.y};}scene.area=null;path=[];scene.path=[];navZone=null;persist();updateRail();sidebar(!matchMedia('(max-width:760px)').matches&&state.settings.sidebar!==false,false);immersiveUI();}
  $('sidebar-toggle').onclick=()=>sidebar(!sidebarOpen);$('sidebar-close').onclick=()=>sidebar(false);$('sidebar-shade').onclick=()=>sidebar(false,false);$('back-grounds').onclick=backGrounds;
  $('scene-action').onclick=()=>{if(scene.space==='hall')templeMenu();else if(scene.area)zone(C.zones.find(z=>z.id===scene.area));else mapMenu();};
  $('scene-sound').onclick=()=>$('sound').click();$('sidebar-settings').onclick=settings;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebarOpen)sidebar(false,false);});
"""
s=s.replace(anchor,extra+anchor)
# sidebarOpen is read during initial sync, after the declaration above.
f.write_text(s,encoding='utf-8')
f=p/'dist/core.js';s=f.read_text(encoding='utf-8-sig');s=s.replace("reduced:st.reduced===true}","reduced:st.reduced===true,sidebar:st.sidebar!==false}")
s=s.replace("reduced:false},space:","reduced:false,sidebar:true},area:null,space:")
s=s.replace("s.space=raw.space", "s.area=zones.some(z=>z.id===raw.area)?raw.area:null;\n    s.space=raw.space")
f.write_text(s,encoding='utf-8')
f=p/'dist/world.js';s=f.read_text(encoding='utf-8-sig');s=s.replace("scene.scale=scene.playing&&mobile?", "scene.scale=scene.playing&&mobile?")
start=s.index('      const vw=scene.width/scene.scale')
end=s.index('      ctx.save();ctx.scale(scene.scale',start)
s=s[:start]+"""      const focus={gate:{x:750,y:815,w:670,h:500},yard:{x:690,y:610,w:750,h:490},pond:{x:1170,y:600,w:660,h:550},bell:{x:355,y:285,w:600,h:500},temple:{x:750,y:550,w:1350,h:1000}}[scene.space==='hall'?'temple':scene.area];
      if(scene.playing&&focus)scene.scale=Math.max(scene.width/focus.w,scene.height/focus.h);
      const vw=scene.width/scene.scale,vh=scene.height/scene.scale;
      scene.cam.x=focus&&scene.playing?C.clamp(scene.player.x-vw/2,0,Math.max(0,C.W-vw)):(C.W-vw)/2;
      scene.cam.y=focus&&scene.playing?C.clamp(scene.player.y-vh*.58,0,Math.max(0,C.H-vh)):(C.H-vh)/2;
"""+s[end:]
s=s.replace("const bow=scene.pose==='bow';if(bow||scene.pose==='sit'){g.scale(1,.65);g.translate(0,8);}","const bow=scene.pose==='bow';if(bow){const phase=scene.reduced?.55:Math.sin(Math.min(1,Math.max(0,(t*1000-(scene.poseAt||0))/2200))*Math.PI);g.translate(0,phase*13);g.scale(1,1-phase*.65);g.rotate(-phase*.4);}else if(scene.pose==='sit'){g.scale(1,.65);g.translate(0,8);}")
f.write_text(s,encoding='utf-8')
f=p/'dist/index.html';s=f.read_text(encoding='utf-8-sig');s=s.replace('<main id="app">','<div id="scene-toolbar" hidden><button id="sidebar-toggle" aria-expanded="false" aria-controls="journey-panel">☰ Menu</button><button id="back-grounds">← Về khuôn viên</button><strong id="scene-title">Khuôn viên chùa</strong><button id="scene-action">Hoạt động</button><button id="scene-sound" aria-label="Bật hoặc tắt âm thanh">♫ Âm thanh</button></div><button id="sidebar-shade" aria-label="Đóng menu" hidden></button><main id="app">')
s=s.replace('<div class="eyebrow">CHÙA AN NHIÊN</div>','<button id="sidebar-close" class="button">Đóng menu ×</button><div class="eyebrow">CHÙA AN NHIÊN</div>')
s=s.replace('<button class="text-button" id="end-visit">','<button id="sidebar-settings" class="button">Cài đặt</button><button class="text-button" id="end-visit">')
f.write_text(s,encoding='utf-8')
with (p/'dist/style.css').open('a',encoding='utf-8') as f:f.write('''
body.immersive{padding:0;overflow:hidden}body.immersive .site-header,body.immersive>footer{display:none}body.immersive #app{display:block;margin:0;min-height:100dvh}body.immersive .world-section{position:fixed;inset:0;display:block;padding:0}body.immersive .world-wrap{position:absolute;inset:0;height:100dvh!important;min-height:0;max-height:none;border:0;border-radius:0}body.immersive .world-top,body.immersive .world-bottom{display:none}#scene-toolbar{position:fixed;top:env(safe-area-inset-top,0);left:0;right:0;z-index:35;display:flex;gap:8px;align-items:center;padding:12px;background:linear-gradient(#f6f2e8ed,#f6f2e8a0)}#scene-toolbar button{border:1px solid #bec6ae;background:#faf8eeee;border-radius:8px;padding:10px 13px;min-height:44px;color:#465b3d}#scene-title{flex:1;text-align:center;font:20px Georgia}body.immersive .journey-panel{display:block!important;position:fixed;left:0;top:70px;bottom:0;width:300px;overflow:auto;z-index:34;background:#f5f3eaf5;padding:18px;transform:translateX(-100%);visibility:hidden;transition:transform .25s,visibility .25s;box-shadow:5px 0 30px #28392215}body.immersive.sidebar-open .journey-panel{transform:none;visibility:visible}body.immersive.sidebar-open .world-section{left:300px;transition:left .25s}#sidebar-close{width:100%;margin-bottom:14px}#sidebar-shade{position:fixed;inset:65px 0 0;border:0;background:#263b3266;z-index:33}body.immersive .map-button,body.immersive .hall-exit{top:80px}body.immersive .joystick{bottom:calc(25px + env(safe-area-inset-bottom,0px))}.scene-enter{animation:scene-fade .45s ease-out}@keyframes scene-fade{from{opacity:.25}to{opacity:1}}body.ritual-active #modal-overlay{background:transparent;backdrop-filter:none;align-items:flex-end;padding:14px;pointer-events:none}body.ritual-active #modal{pointer-events:auto;max-width:560px;max-height:43dvh;padding:20px 24px;box-shadow:0 10px 35px #293e2825}body.ritual-active .bow-stage,body.ritual-active .ritual-stage{display:none}body.ritual-active .modal h2{font-size:22px;margin:5px 0}body.ritual-active .progress-text{margin:5px 0;font-size:20px}body.ritual-active .actions{margin-top:10px}
@media(max-width:760px){#scene-toolbar{gap:5px;flex-wrap:wrap;padding:8px}#scene-toolbar button{font-size:10px;padding:8px}#scene-title{font-size:14px;min-width:90px}#scene-sound{font-size:0!important}#scene-sound:before{content:'♫';font-size:18px}body.immersive.sidebar-open .world-section{left:0}body.immersive .journey-panel{top:65px;width:min(310px,86vw)}body.immersive .journey-panel:before{display:none}body.immersive .journey-panel h1,body.immersive .journey-panel .greeting,body.immersive #destinations,body.immersive #hall-destinations,body.immersive .journey-heading{display:block!important}body.immersive #destinations[hidden],body.immersive #hall-destinations[hidden]{display:none!important}body.immersive .journal-button{position:static;margin:12px 0}body.immersive .map-button,body.immersive .hall-exit{top:105px}body.immersive .arrival{bottom:calc(35px + env(safe-area-inset-bottom,0px))}body.ritual-active #modal{max-height:48dvh}body.ritual-active #modal-kicker{font-size:7px}}
''')
