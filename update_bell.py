from pathlib import Path
p=Path('dist/poses.js');s=p.read_text(encoding='utf-8');needle='  root.TemplePoses='
s=s.replace(needle,'''  const BELL_TIMING={impact:1450,complete:2800,duration:4000};
  function bell(elapsed){
    const t=Math.max(0,Math.min(4000,elapsed));
    // milliseconds, approach, mallet head height/depth, torso flexion
    const keys=[[0,0,1.62,-.56,0],[650,.22,1.62,-.56,0],[1150,.22,1.82,-.22,-.06],[1450,.22,1.65,-.83,.13],[1580,.22,1.65,-.83,.13],[2050,.22,1.68,-.48,0],[2350,.22,1.62,-.56,0],[2800,0,1.62,-.56,0],[4000,0,1.62,-.56,0]];
    let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const a=keys[i-1],b=keys[i],u=smooth((t-a[0])/(b[0]-a[0]));const o={};['move','headY','headZ','lean'].forEach((k,j)=>o[k]=a[j+1]+(b[j+1]-a[j+1])*u);o.stage=t<650?'Bước tới chuông':t<1150?'Nâng dùi, lấy đà':t<1580?'Đánh chuông':t<2350?'Thu dùi nhẹ nhàng':t<2800?'Lùi về vị trí đứng':'Lắng nghe tiếng ngân';return o;
  }
''' +needle).replace('sample,offering,solveJoint','sample,offering,bell,BELL_TIMING,solveJoint');p.write_text(s,encoding='utf-8')
p=Path('dist/app.js');s=p.read_text(encoding='utf-8').replace("scene.bowReady=false;}","scene.bowReady=false;scene.bellReady=false;scene.bellRunning=false;}")
a=s.index('  function bellMenu()');b=s.index('  function ',a+4)
s=s[:a]+'''  function bellMenu(){openModal('Lắng nghe một tiếng ngân.','GÁC CHUÔNG · ĐỂ ÂM THANH ĐI QUA',body=>{document.body.classList.add('ritual-active');scene.bellReady=true;scene.bellRunning=false;scene.player={x:355,y:380};const stage=el('div','bell-stage');stage.append(svgNode('bell'));body.append(stage,p('Cầm dùi, bước tới và đánh nhẹ vào thân chuông. Tiếng ngân bắt đầu khi dùi chạm chuông.'));const message=el('div','gentle-card','Một tiếng chuông có thể là lời nhắc trở về với hiện tại.');const action=btn('Đánh chuông',()=>{if(scene.bellRunning)return;action.disabled=true;action.textContent='Đang đánh chuông…';scene.bellRunning=true;scene.bellActionAt=performance.now();message.textContent='Bước tới · nâng dùi · lấy đà…';later(()=>{scene.bellAt=performance.now();audio.bell();stage.classList.add('ringing');action.textContent='Đang ngân…';message.textContent=state.settings.muted?'Chuông đang ngân trong yên lặng. Bạn có thể bật âm thanh ở góc trên.':'Lắng nghe tiếng chuông chậm rãi lắng xuống…';},TemplePoses.BELL_TIMING.impact);later(()=>{complete('bell');},TemplePoses.BELL_TIMING.complete);later(()=>{scene.bellRunning=false;action.disabled=false;action.textContent='Đánh chuông lần nữa';message.textContent='Bạn có thể đánh thêm một tiếng, hoặc thong thả dạo tiếp.';},TemplePoses.BELL_TIMING.duration);},'button primary');body.append(message,row(action,btn('Dạo tiếp',closeModal)));});}
''' +s[b:];p.write_text(s,encoding='utf-8')
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace("roof(bell,3.8,3,2.9);const bellMesh=", "const bellRoof=group(bell);roof(bellRoof,3.8,3,2.9);const bellMesh=")
s=s.replace("torus(bell,.49,.06,'#a39358',0,2.4,0).rotation.x=Math.PI/2;", "torus(bell,.49,.06,'#a39358',0,2.4,0).rotation.x=Math.PI/2;const bellSwing=group(bell,0,2.35,0);bellSwing.add(bellMesh);bellMesh.position.set(0,-.60,0);torus(bellSwing,.65,.035,'#b4a36c',0,-1.18,0).rotation.x=Math.PI/2;")
s=s.replace('    const shadow=new T.Mesh', '''    const mallet=group(body);const malletShaft=cylinder(mallet,.034,.034,1,'#805b36',0,0,0),malletHead=cylinder(mallet,.10,.10,.33,'#a8834b',0,0,0);malletHead.rotation.z=Math.PI/2;
    const impactRings=group(bell,0,1.65,.66);for(let i=0;i<2;i++){const r=torus(impactRings,.18,.012,'#e5c67a',0,0,0);r.material=new T.MeshBasicMaterial({color:'#e5c67a',transparent:true,opacity:0,depthWrite:false});}
    const shadow=new T.Mesh''')
s=s.replace("      const ritual=scene.pose", "      const ringing=scene.bellReady||scene.demoBellTime!==undefined;const bellPose=ringing?P.bell(scene.demoBellTime!==undefined?scene.demoBellTime:scene.bellRunning?now-scene.bellActionAt:0):null;\n      const ritual=scene.pose")
s=s.replace("      if(sweeping&&scene.sweepPending", "      if(ringing)yaw=0;else if(sweeping&&scene.sweepPending")
s=s.replace("      if(sweeping)target=", "      if(bellPose)target={...target,lean:scene.reduced?0:bellPose.lean};\n      if(sweeping)target=")
s=s.replace("const riteWalking=off&&Math.abs(off.move-previousMove)>dt*.03;previousMove=off?off.move:0;", "const activeMove=off?off.move:bellPose?bellPose.move:0;const riteWalking=Math.abs(activeMove-previousMove)>dt*.03;previousMove=activeMove;")
s=s.replace("if(off)displayYaw=yaw;", "if(off||bellPose)displayYaw=yaw;").replace("(off&&!scene.reduced?off.move:0)","(!scene.reduced?activeMove:0)").replace("scene.demoRitePhase!==undefined?1:","scene.demoRitePhase!==undefined||scene.demoBellTime!==undefined?1:")
s=s.replace('      broom.visible=sweeping;', '''      mallet.visible=!!bellPose;const malletEnd=bellPose?V(0,bellPose.headY,bellPose.headZ):V(0,1.62,-.56),malletStart=V(0,1.15,-.18);if(bellPose){segment(malletShaft,malletStart,malletEnd);malletHead.position.copy(malletEnd);}
      broom.visible=sweeping;''')
s=s.replace('if(sweeping)hand=broomTop', "if(bellPose)hand=malletStart.clone().lerp(malletEnd,s<0?.32:.61).add(V(s*.055,0,0));if(sweeping)hand=broomTop")
s=s.replace("phaseTag.textContent=off?", "phaseTag.textContent=bellPose?(scene.bellRunning||scene.demoBellTime!==undefined?bellPose.stage:'Sẵn sàng đánh chuông'):off?")
s=s.replace("bellMesh.rotation.z=bt>=0&&bt<4&&!scene.reduced?Math.sin(bt*9)*.06*Math.exp(-bt):0;", "bellSwing.rotation.x=bt>=0&&bt<5&&!scene.reduced?Math.sin(bt*10)*.055*Math.exp(-bt*.8):0;bellRoof.visible=scene.area!=='bell'&&!scene.bellReady;impactRings.children.forEach((r,i)=>{const t=bt-i*.18;r.visible=t>=0&&t<1&&!scene.reduced;r.scale.setScalar(1+Math.max(0,t)*4);r.material.opacity=Math.max(0,.65*(1-t));});")
s=s.replace("      if(prevArea!==", "      if(!inside&&scene.playing&&scene.area==='bell'){camGoal.set(portrait?-2.8:-2.0,portrait?6.5:4.5,portrait?6:2.6);aimGoal.set(-6.58,1.1,-3.35);}\n      if(prevArea!==")
p.write_text(s,encoding='utf-8')
p=Path('dist/ui3d.css');s=p.read_text(encoding='utf-8')+'\nbody.ritual-active .bell-stage{display:none}\n';p.write_text(s,encoding='utf-8')
print('Implemented articulated bell strike, contact sound and camera')
