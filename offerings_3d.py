from pathlib import Path
p=Path(__file__).parent
f=p/'dist/world3d.js';s=f.read_text(encoding='utf-8')
a=s.index('    const heldFlowers=group(body);');b=s.index('    const shadow=',a)
s=s[:a]+'''    function bouquet(parent){const g=group(parent);g.userData.petals=[];for(let i=-2;i<=2;i++){const x=i*.10,y=.43-Math.abs(i)*.05,z=(i%2)*.08;beam(g,V(0,0,0),V(x,y,z),.018,'#708759');const flower=blossom(g,x,y,z,'#e2a9b6',.16);g.userData.petals.push(...flower.children.slice(0,7));}for(const m of g.userData.petals)m.material=m.material.clone();return g;}
    const heldFlowers=bouquet(body),placedFlowers=bouquet(hall);placedFlowers.position.set(-6.78,1.29,-1.78);cylinder(hall,.16,.20,.30,'#bdc7bb',-6.78,1.23,-1.78);
    const heldIncense=group(body);cylinder(heldIncense,.021,.021,.72,'#9e5735',0,.16,0);const ember=ball(heldIncense,.035,'#e6a25e',0,.53,0);ember.material=new T.MeshBasicMaterial({color:'#e6a25e'});
    const plantedIncense=group(burner,.10,.90,0);cylinder(plantedIncense,.021,.021,.72,'#9e5735',0,.36,0);ball(plantedIncense,.032,'#e6a25e',0,.73,0);
''' + s[b:]
s=s.replace("let last=0,lastX=scene.player.x,lastY=scene.player.y,yaw=0,prevArea=null;", "let last=0,lastX=scene.player.x,lastY=scene.player.y,yaw=0,prevArea=null,displayMove=0,displayYaw=0,previousMove=0;")
s=s.replace("const ritual=scene.pose==='bow'", "const kind=scene.ritualKind,hasOffering=kind==='flowers'||kind==='incense',ritePhase=scene.demoRitePhase!==undefined?scene.demoRitePhase:scene.riteRunning?Math.min(1,(now-(scene.poseAt||0))/P.RITE_DURATION[kind]):0,off=hasOffering?P.offering(kind,ritePhase):null;\n      const ritual=scene.pose==='bow'")
s=s.replace("if(ritual&&scene.space==='hall')yaw=0;", "if(hasOffering)yaw=kind==='flowers'?1.159:0;else if(ritual&&scene.space==='hall')yaw=0;")
s=s.replace("if(scene.reduced&&scene.pose==='bow')target=P.sample(.32);", "if(off)target={...P.sample(0),lean:scene.reduced?0:off.lean,clasp:0};\n      if(scene.reduced&&scene.pose==='bow')target=P.sample(.32);")
s=s.replace("const p=currentPose,walk=moving&&!ritual&&!scene.reduced?Math.sin(now*.011):0;", "const p=currentPose;const riteWalking=off&&Math.abs(off.move-previousMove)>dt*.03;previousMove=off?off.move:0;const walk=(moving&&!ritual||riteWalking)&&!scene.reduced?Math.sin(now*.011):0;")
s=s.replace("actor.position.y=base;shadow.position.set", "actor.position.y=base;if(off)displayYaw=yaw;displayMove+=((off&&!scene.reduced?off.move:0)-displayMove)*(scene.demoRitePhase!==undefined?1:1-Math.exp(-dt*14));actor.position.x-=Math.sin(displayYaw)*displayMove;actor.position.z-=Math.cos(displayYaw)*displayMove;shadow.position.set")
s=s.replace("const color=C.avatars[scene.avatar||0];", "const color=C.avatars[scene.avatar||0];")
s=s.replace("V(s*.18,.095,p.kneel*.74+walk*.13*s)", "V(s*.18,.095+Math.max(0,walk*s)*.09,p.kneel*.74+walk*.13*s)")
old="const hand=rest.lerp(clasp,p.clasp).lerp(reach,p.reach),elbow=V(...P.solveJoint(shoulder.toArray(),hand.toArray(),.46,[s,-.2,.2]));"
new="let hand=rest.lerp(clasp,p.clasp).lerp(reach,p.reach);if(off){const staticOff=scene.reduced?P.offering(kind,0):off;hand=V(s*.085,staticOff.handY,staticOff.handZ);if(!off.held&&ritePhase>.8)hand.lerp(rest,(ritePhase-.8)/.2);}const elbow=V(...P.solveJoint(shoulder.toArray(),hand.toArray(),.46,[s,-.2,.2]));"
assert old in s;s=s.replace(old,new)
a=s.index("      heldFlowers.visible=");b=s.index("      nameTag.textContent",a)
s=s[:a]+'''      heldFlowers.visible=kind==='flowers'&&off.held;heldIncense.visible=kind==='incense'&&off.held;
      if(off){const held=scene.reduced?P.offering(kind,0):off;heldFlowers.position.set(0,held.handY-.13,held.handZ);heldIncense.position.set(0,held.handY,held.handZ);}
      placedFlowers.visible=scene.activities.includes('flowers')||(kind==='flowers'&&off.placed);plantedIncense.visible=scene.activities.includes('incense')||(kind==='incense'&&off.placed);
      const flowerColor=id=>id==='cúc'?'#e3c16c':id==='huệ'?'#f0ead5':'#e2a9b6';for(const m of heldFlowers.userData.petals)m.material.color.set(flowerColor(scene.flowerType));for(const m of placedFlowers.userData.petals)m.material.color.set(flowerColor(kind==='flowers'&&off.placed?scene.flowerType:scene.offering));
      phaseTag.textContent=off?off.stage:scene.pose==='bow'?P.sample(phase).stage:scene.bowReady?'Sẵn sàng hành lễ':'';
''' +s[b:]
# All four choices are shades of ao lam, including trousers and full-length sleeves.
s=s.replace("const collar=cylinder(body,.14,.18,.16,'#e4d9be'", "const collar=cylinder(body,.14,.18,.16,'#c4ceca'")
s=s.replace("'#64705a'", "'#727f84'")
s=s.replace("sleeve.material=robeMat;const fore=", "sleeve.material=robeMat;const foreSleeve=cylinder(body,.12,.145,1,C.avatars[0].color,0,0,0);foreSleeve.material=robeMat;const fore=")
s=s.replace("armUpper,sleeve,fore,hand", "armUpper,sleeve,foreSleeve,fore,hand")
s=s.replace("segment(l.fore,elbow,hand);l.hand.position.copy(hand);", "segment(l.fore,elbow,hand);segment(l.foreSleeve,elbow,elbow.clone().lerp(hand,.88));l.hand.position.copy(hand);")
s=s.replace("const torso=ball(body,.35", "const torso=ball(body,.37")
s=s.replace("hip.material=robeMat;", "hip.material=robeMat;hip.scale.set(1.15,.85,.9);")
# Offering cameras emphasize hand/prop contact; the bow camera remains the wide rear 3/4 view.
s=s.replace("const blend=scene.reduced?1:", "if(inside&&scene.ritualKind==='incense'){camGoal.set(portrait?4.4:5.0,portrait?7.1:5.2,portrait?11.5:6.3);aimGoal.set(0,1.4,-2.45);}if(inside&&scene.ritualKind==='flowers'){camGoal.set(portrait?-1.8:-1.1,portrait?7.3:5.3,portrait?8.7:4.15);aimGoal.set(-6.25,1.25,-1.7);}\n      const blend=scene.reduced?1:")
f.write_text(s,encoding='utf-8')
