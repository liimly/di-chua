from pathlib import Path
p=Path('dist')
a=p/'app.js';s=a.read_text(encoding='utf-8');start=s.index('  function startSweep()');end=s.index('  function ',s.index('  function sweep()',start)+4)
s=s[:start]+'''  const SWEEP_MS=1100;
  function startSweep(){closeModal();sidebar(false,false);sweeping=true;scene.sweeping=true;scene.sweepAt=-1e5;scene.sweepPending=false;path=[];scene.path=[];navZone=null;scene.target=null;scene.leaves=Array.from({length:sweepTotal},(_,i)=>({x:465+(i%4)*105+(i%2)*12,y:526+Math.floor(i/4)*76,angle:i*1.7,color:['#ba793e','#c79e48','#b1a450'][i%3],collected:false}));$('sweep-hud').hidden=false;$('arrival').hidden=true;$('sweep-count').textContent='0 / 12 chiếc lá';$('sweep').disabled=false;scene.pose='sweep';document.body.classList.add('sweeping');toast('Cầm chổi rồi! Đến gần lá hoặc bấm “Đến lá gần nhất”, sau đó quét.');}
  function stopSweep(){sweeping=false;scene.sweeping=false;scene.sweepPending=false;scene.sweepAt=-1e5;scene.leaves=[];scene.pose='idle';path=[];scene.path=[];scene.target=null;$('sweep').disabled=false;$('sweep-hud').hidden=true;document.body.classList.remove('sweeping');}
  function nextLeaf(){if(!sweeping||scene.sweepPending)return;const leaf=scene.leaves.filter(l=>!l.collected).sort((a,b)=>Math.hypot(a.x-scene.player.x,a.y-scene.player.y)-Math.hypot(b.x-scene.player.x,b.y-scene.player.y))[0];if(!leaf)return;path=C.route(scene.player,leaf,scene.space);scene.path=path;scene.target=leaf;navZone=null;keys.clear();joy.x=joy.y=0;}
  function sweep(){if(!sweeping||scene.sweepPending)return;const leaves=scene.leaves.filter(l=>!l.collected&&Math.hypot(l.x-scene.player.x,l.y-scene.player.y)<98);if(!leaves.length){toast('Lá còn xa. Bấm “Đến lá gần nhất” rồi quét nhé.');return;}path=[];scene.path=[];scene.target=null;keys.clear();joy.x=joy.y=0;scene.sweepAt=performance.now();scene.sweepPending=true;scene.sweepTarget={x:leaves[0].x,y:leaves[0].y};for(const l of leaves){l.collected=true;l.sweptAt=scene.sweepAt;}scene.pose='sweep';$('sweep').disabled=true;audio.rustle();}
  function finishSweep(now){if(!sweeping||!scene.sweepPending||now-scene.sweepAt<SWEEP_MS)return;scene.sweepPending=false;$('sweep').disabled=false;const n=scene.leaves.filter(l=>l.collected).length;$('sweep-count').textContent=`${n} / ${sweepTotal} chiếc lá`;if(n<sweepTotal){toast('Lá đã vào giỏ. Tiếp tục đến đám lá tiếp theo nhé.');return;}complete('sweep');stopSweep();openModal('Sân đã sạch, lòng có nhẹ hơn?','CẢM ƠN MỘT ĐÔI TAY',body=>{body.append(el('div','summary-flower','❧'),p('Bạn đã gom đủ 12 chiếc lá vào giỏ. Cảm ơn bạn đã chăm sóc không gian chung.'),row(btn('Quét thêm lần nữa',startSweep),btn('Cất chổi, dạo tiếp',closeModal,'button primary')));});}
''' +s[end:]
s=s.replace("$('sweep').onclick=sweep;","$('sweep').onclick=sweep;$('next-leaf').onclick=nextLeaf;")
s=s.replace("if(playing&&!modalOpen&&$('confirm-overlay').hidden){","finishSweep(now);\n    if(playing&&!modalOpen&&$('confirm-overlay').hidden){")
s=s.replace('const steps=Math.max(1,Math.ceil(dt*163/4)),stride=dt*163/steps;','const steps=Math.max(1,Math.ceil(dt*163/4)),stride=scene.sweepPending?0:dt*163/steps;')
a.write_text(s,encoding='utf-8')
f=p/'index.html';s=f.read_text(encoding='utf-8').replace('<div><button class="button primary" id="sweep">','<div><button class="button" id="next-leaf">Đến lá gần nhất</button><button class="button primary" id="sweep">');f.write_text(s,encoding='utf-8')
f=p/'world3d.js';s=f.read_text(encoding='utf-8')
s=s.replace('    const shadow=new T.Mesh', '''    // Broom in actor-local space; wrists follow two points along its shaft.
    const broom=group(body);const broomTop=V(.25,1.65,-.28),broomBottom=V(.65,.08,-.95);
    beam(broom,broomTop,broomBottom,.035,'#927046');
    const broomHead=group(broom,broomBottom.x,broomBottom.y,broomBottom.z);
    for(let i=0;i<11;i++){const x=(i-5)*.045;beam(broomHead,V(x*.35,.20,.06),V(x,.0,-.13),.021,'#c4a56a');}
    beam(broomHead,V(-.17,.16,.025),V(.17,.16,.025),.026,'#846641');
    const basket=group(grounds,(457-750)/60,.05,(720-525)/60);
    cylinder(basket,.45,.34,.52,'#a8814d',0,.26,0);cylinder(basket,.40,.40,.015,'#57442a',0,.53,0);
    torus(basket,.45,.04,'#d0b27d',0,.54,0).rotation.x=Math.PI/2;
    for(let i=0;i<12;i++){const a=i*Math.PI/6;beam(basket,V(Math.sin(a)*.35,.02,Math.cos(a)*.35),V(Math.sin(a)*.44,.51,Math.cos(a)*.44),.018,'#d0b27d');}
    const basketLeaves=group(basket,0,.53,0);for(let i=0;i<12;i++){const l=ball(basketLeaves,.15,['#ba793e','#c79e48','#b1a450'][i%3],Math.sin(i*2.4)*.28,(i%3)*.025,Math.cos(i*2.4)*.28,[1.4,.12,.65]);l.rotation.y=i;}
    const shadow=new T.Mesh''')
s=s.replace("      if(hasOffering)yaw=", "      const sweepPhase=Math.min(1,Math.max(0,(now-(scene.sweepAt??-1e5))/1100));const sweeping=scene.sweeping||scene.pose==='sweep',sweepStroke=sweeping&&sweepPhase<1?Math.sin(sweepPhase*Math.PI):0;\n      if(sweeping&&scene.sweepPending&&scene.sweepTarget){const tx=scene.sweepTarget.x-scene.player.x,tz=scene.sweepTarget.y-scene.player.y;if(Math.hypot(tx,tz)>4)yaw=Math.atan2(-tx,-tz);}else if(hasOffering)yaw=")
s=s.replace("      if(off)target=", "      if(sweeping)target={...target,lean:scene.reduced?.08:.08+sweepStroke*.16};\n      if(off)target=")
s=s.replace('      for(const l of limbs){', "      broom.visible=sweeping;broom.rotation.y=scene.reduced?0:-.65+sweepStroke*1.2;\n      broom.updateMatrix();\n      for(const l of limbs){")
s=s.replace('const elbow=V(...P.solveJoint', "if(sweeping)hand=broom.localToWorld(broomTop.clone().lerp(broomBottom,s<0?.20:.48));if(sweeping)body.worldToLocal(hand);const elbow=V(...P.solveJoint")
# localToWorld uses previous parent matrices during pose update; instead transform directly in local space.
s=s.replace('hand=broom.localToWorld(broomTop.clone().lerp(broomBottom,s<0?.20:.48));if(sweeping)body.worldToLocal(hand);','hand=broomTop.clone().lerp(broomBottom,s<0?.20:.48).applyMatrix4(broom.matrix);')
s=s.replace("scene.bowReady?'Sẵn sàng hành lễ':''", "scene.bowReady?'Sẵn sàng hành lễ':scene.sweepPending?'Quét nhẹ · gom lá vào giỏ':''")
s=s.replace("const m=ball(grounds,.12,l.color,p.x,.11,p.z,[1,.15,.45]);leafObjects.push(m);", "const m=group(grounds,p.x,.11,p.z);const leaf=ball(m,.23,l.color,0,0,0,[1.35,.13,.6]);beam(m,V(-.26,.025,0),V(.28,.025,0),.009,'#81633b');m.rotation.y=l.angle;leafObjects.push(m);")
s=s.replace('      leafObjects.forEach((m,i)=>{m.visible=!scene.leaves[i]?.collected;});', '''      basket.visible=scene.sweeping||scene.leaves.length>0;const collected=scene.leaves.filter(l=>l.collected&&now-l.sweptAt>=1000).length;basketLeaves.children.forEach((m,i)=>m.visible=i<collected);
      leafObjects.forEach((m,i)=>{const l=scene.leaves[i],t=l.collected?Math.max(0,Math.min(1,(now-l.sweptAt-180)/820)):0;const origin=pos(l.x,l.y);m.visible=!l.collected||t<1;m.position.copy(origin).lerp(basket.position,t);m.position.y=.11+Math.sin(t*Math.PI)*.65+t*.53;m.rotation.y=l.angle+t*3;m.scale.setScalar(1-t*.25);});''')
s=s.replace("      else if(scene.playing&&scene.area){", "      else if(scene.sweeping){const center=pos(640,625);aimGoal.copy(center).add(V(0,.3,0));camGoal.copy(center).add(V(portrait?2:4,portrait?15:11,portrait?17:12));}\n      else if(scene.playing&&scene.area){")
f.write_text(s,encoding='utf-8')
f=p/'ui3d.css';f.write_text(f.read_text(encoding='utf-8')+'''\nbody.sweeping #sweep-hud{top:auto;bottom:24px;width:min(470px,94%);z-index:8;padding:12px 16px}body.sweeping #sweep-hud>div{flex-wrap:wrap}body.sweeping #sweep-hud strong{margin:4px 0 8px}body.sweeping #ritual-phase{top:85px}body.sweeping #touch-hint{display:none}\n@media(max-width:760px){body.sweeping #sweep-hud{left:auto;right:8px;bottom:18px;transform:none;width:calc(100% - 120px);padding:10px 8px}body.sweeping #sweep-hud .button{padding:8px;min-height:44px}body.sweeping #sweep-hud>span{font-size:10px}body.sweeping #sweep-hud>strong{font-size:18px}}\n''',encoding='utf-8')
print('Implemented 3D sweeping, basket flight, guarded completion and nearest-leaf navigation')
