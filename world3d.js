/* Original procedural temple and articulated character. Three.js is vendored locally. */
(function(root){
  'use strict';
  const T=root.THREE,C=root.TempleCore,P=root.TemplePoses,fallback=root.TempleWorld.makeWorld;
  const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=()=>V(0,1,0);
  const pos=(x,y)=>V((x-750)/60,0,(y-525)/60);
  root.TempleWorld.makeWorld=function(canvas){
    let renderer;try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});}catch(e){
      document.getElementById('render-status').textContent='Thiết bị chưa bật WebGL · đang dùng cảnh 2D dự phòng';return fallback(canvas);
    }
    renderer.setPixelRatio(Math.min(root.devicePixelRatio||1,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
    const scene={player:{x:750,y:938},leaves:[],lotuses:[],path:[],avatar:0,gender:'male',pose:'idle',space:'grounds',activities:[],bellAt:-1e5};
    const world=new T.Scene();world.background=new T.Color('#e8dfcb');world.fog=new T.Fog('#e8dfcb',36,75);
    const camera=new T.PerspectiveCamera(45,1,.1,250),aim=V(0,1,0),camGoal=V(18,22,25),aimGoal=V(0,0,0);
    const skyLight=new T.HemisphereLight('#fff0d4','#807b63',2.1);world.add(skyLight);
    const sun=new T.DirectionalLight('#ffdfad',3.0);sun.position.set(-7,16,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-16;sun.shadow.camera.right=16;sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;sun.shadow.normalBias=.035;sun.shadow.bias=-.0002;world.add(sun);
    const fill=new T.DirectionalLight('#c6d8e5',.65);fill.position.set(9,7,-5);world.add(fill);
    const materials=new Map(),geometry=new Map();
    function mat(color,metal=0){const key=color+'-'+metal;if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,roughness:metal?.44:.88,metalness:metal}));return materials.get(key);}
    function geo(kind,args){const key=kind+args.join(',');if(!geometry.has(key))geometry.set(key,new T[kind](...args));return geometry.get(key);}
    function mesh(parent,kind,args,color,x=0,y=0,z=0,scale=null,metal=0){const m=new T.Mesh(geo(kind,args),mat(color,metal));m.position.set(x,y,z);if(scale)m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
    const box=(p,w,h,d,c,x,y,z)=>mesh(p,'BoxGeometry',[w,h,d],c,x,y,z);
    const ball=(p,r,c,x,y,z,scale=null)=>mesh(p,'SphereGeometry',[r,16,12],c,x,y,z,scale);
    const cylinder=(p,rt,rb,h,c,x,y,z,metal=0)=>mesh(p,'CylinderGeometry',[rt,rb,h,20],c,x,y,z,null,metal);
    function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
    function beam(parent,a,b,r,c){const m=cylinder(parent,r,r,a.distanceTo(b),c,0,0,0);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(Y(),b.clone().sub(a).normalize());return m;}
    function torus(p,r,t,c,x,y,z){return mesh(p,'TorusGeometry',[r,t,8,48],c,x,y,z);}
    function plaque(parent,text,w,h,x,y,z,color='#e4cb92',background='#344b3b'){
      const cn=document.createElement('canvas');cn.width=512;cn.height=128;const cx=cn.getContext('2d');cx.fillStyle=background;cx.fillRect(0,0,512,128);cx.strokeStyle=color;cx.lineWidth=3;cx.strokeRect(8,8,496,112);cx.font='500 36px Georgia';cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle=color;cx.fillText(text,256,66,470);
      const tx=new T.CanvasTexture(cn);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);parent.add(m);return m;
    }
    function blossom(parent,x,y,z,color='#e5acaa',size=.24){
      const g=group(parent,x,y,z);for(let k=0;k<7;k++){const a=k*Math.PI*2/7,m=ball(g,size,color,Math.sin(a)*size*.65,.025,Math.cos(a)*size*.65,[.48,.4,1]);m.rotation.y=a;}
      ball(g,size*.35,'#dab96c',0,.06,0);return g;
    }
    function vase(parent,x,y,z){cylinder(parent,.18,.24,.48,'#aab8a0',x,y+.24,z);for(let k=-1;k<=1;k++){beam(parent,V(x,y+.45,z),V(x+k*.15,y+.95-Math.abs(k)*.1,z),.018,'#7d9365');blossom(parent,x+k*.15,y+.95-Math.abs(k)*.1,z);}}
    function candle(parent,x,y,z){cylinder(parent,.1,.16,.16,'#9c7d40',x,y+.08,z,.5);cylinder(parent,.055,.055,.34,'#f2ddb0',x,y+.3,z);const m=ball(parent,.075,'#ffd68b',x,y+.52,z,[.5,1.3,.5]);m.material=new T.MeshBasicMaterial({color:'#ffd68b'});}
    function roof(parent,w,d,y){
      // Two pitched roof planes and upturned terracotta eaves.
      const slope=.38,half=w/2+.45;for(const sign of [-1,1]){const m=box(parent,half,.16,d+1.0,'#9b5f42',sign*half/2,y+.6,0);m.rotation.z=sign*-slope;for(let i=0;i<Math.floor(d/.25);i++){const r=box(parent,half,.035,.025,'#bc8359',sign*half/2,y+.7,-d/2+i*.25);r.rotation.z=sign*-slope;}}
      beam(parent,V(0,y+1.4,-d/2-.5),V(0,y+1.4,d/2+.5),.095,'#ba8353');for(const x of [-w/2-.5,w/2+.5])for(const z of [-d/2-.45,d/2+.45]){beam(parent,V(x*.82,y+.15,z),V(x,y+.6,z),.11,'#b8794c');}
    }
    // Curved tiled temple roof, shared by the facade and the open interior eaves.
    function templeRoof(parent,w,d,y){
      const g=group(parent),nx=20,nz=16,vertices=[],indices=[];
      const roofPoint=(x,z)=>{const u=Math.abs(z)/(d/2);return V(x,y+1.24*(1-u)+.36*u**6+.22*(Math.abs(x)/(w/2))**6*u*u,z);};
      for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)vertices.push(...roofPoint(-w/2+w*i/nx,-d/2+d*j/nz).toArray());
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;indices.push(a,b,a+1,b,b+1,a+1);}
      const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();const surface=new T.Mesh(geometry,mat('#586768'));surface.castShadow=true;surface.receiveShadow=true;g.add(surface);
      const rows=Math.ceil(w/.26),parts=8,count=(rows+1)*parts*2,tiles=new T.InstancedMesh(geo('CylinderGeometry',[.025,.025,1,6]),mat('#81908a'),count),dummy=new T.Object3D();let k=0;
      for(let i=0;i<=rows;i++)for(const sign of [-1,1])for(let j=0;j<parts;j++){const x=-w/2+w*i/rows,a=roofPoint(x,sign*d/2*j/parts),b=roofPoint(x,sign*d/2*(j+1)/parts);a.y+=.035;b.y+=.035;dummy.position.copy(a).add(b).multiplyScalar(.5);dummy.quaternion.setFromUnitVectors(Y(),b.clone().sub(a).normalize());dummy.scale.set(1,a.distanceTo(b),1);dummy.updateMatrix();tiles.setMatrixAt(k++,dummy.matrix);}tiles.receiveShadow=true;g.add(tiles);
      beam(g,V(-w/2-.1,y+1.3,0),V(w/2+.1,y+1.3,0),.075,'#475959');
      for(const sign of [-1,1]){let last=roofPoint(-w/2,sign*d/2);for(let i=1;i<=16;i++){const next=roofPoint(-w/2+w*i/16,sign*d/2);beam(g,last,next,.06,'#465c57');last=next;}}
      return g;
    }
    function lattice(parent,x,y,z,w=1.5,h=1.8){const g=group(parent,x,y,z);box(g,w+.14,h+.16,.10,'#694435',0,0,0);box(g,w,h,.12,'#dfd5b8',0,0,.025);const bars=new T.InstancedMesh(geo('BoxGeometry',[1,1,1]),mat('#907451'),13),dummy=new T.Object3D();let k=0;for(let i=0;i<=5;i++){dummy.position.set(-w/2+w*i/5,0,.105);dummy.scale.set(.025,h,.04);dummy.updateMatrix();bars.setMatrixAt(k++,dummy.matrix);}for(let i=0;i<=6;i++){dummy.position.set(0,-h/2+h*i/6,.105);dummy.scale.set(w,.025,.04);dummy.updateMatrix();bars.setMatrixAt(k++,dummy.matrix);}bars.receiveShadow=true;g.add(bars);return g;}
    const grounds=group(world),hall=group(world);hall.visible=false;
    // Lanterns share one emissive material; only four local lights, no extra shadow maps.
    const lanternGroup=group(grounds),lanterns=[],lanternLights=[];
    const lanternPaper=new T.MeshStandardMaterial({color:'#e9aa62',emissive:'#ff9a35',emissiveIntensity:0,roughness:.8});
    function lantern(x,y,z){const g=group(lanternGroup,x,y,z),shell=new T.Mesh(geo('SphereGeometry',[.23,10,8]),lanternPaper);shell.scale.set(1,1.25,1);g.add(shell);for(const dy of [-.27,.27])cylinder(g,.16,.16,.055,'#674334',0,dy,0);beam(g,V(0,.3,0),V(0,.53,0),.015,'#544331');beam(g,V(0,-.29,0),V(0,-.51,0),.018,'#ad6041');for(let i=0;i<6;i++){const a=i*Math.PI/3;beam(g,V(Math.sin(a)*.20,-.18,Math.cos(a)*.20),V(Math.sin(a)*.20,.18,Math.cos(a)*.20),.009,'#bd734b');}lanterns.push(g);}
    for(const z of [1.1,5.3]){for(const x of [-5.7,5.7]){cylinder(lanternGroup,.045,.065,4.25,'#77573d',x,2.1,z);ball(lanternGroup,.09,'#aa8856',x,4.25,z);}for(let i=0;i<12;i++){const x=-5.7+i*.95,nx=x+.95;beam(lanternGroup,V(x,4.1-.45*(1-(x/5.7)**2),z),V(nx,4.1-.45*(1-(nx/5.7)**2),z),.013,'#66523b');}for(let i=0;i<7;i++){const x=-4.8+i*1.6;lantern(x,3.57-.45*(1-(x/5.7)**2),z);}}
    for(const x of [-3.8,-2.4,2.4,3.8])lantern(x,3.65,-1.65);
    for(const x of [-4,4])for(const z of [1.1,5.3]){const light=new T.PointLight('#ffbc65',0,8,2);light.position.set(x,2.7,z);grounds.add(light);lanternLights.push(light);}
    const nightMotes=group(grounds),motes=[];const moteMaterial=new T.MeshBasicMaterial({color:'#f4df9e',transparent:true,opacity:.7});for(let i=0;i<24;i++){const m=new T.Mesh(geo('SphereGeometry',[.022,4,4]),moteMaterial);m.position.set(Math.sin(i*2.4)*9,.6+(i%5)*.22,Math.cos(i*2.4)*6);nightMotes.add(m);motes.push(m);}
    const skyPresets={day:{bg:'#dce1cc',sky:'#fff0d4',ground:'#807b63',sun:'#ffdfad',power:3,ambient:2.1,fill:.65,x:-7,y:16,z:8,night:0},dawn:{bg:'#e9b6a2',sky:'#f9cfce',ground:'#737c85',sun:'#ffc6a0',power:2.3,ambient:1.45,fill:.55,x:-14,y:7,z:-7,night:0},sunset:{bg:'#c88d7c',sky:'#ffcba2',ground:'#756a83',sun:'#ff9e55',power:2.4,ambient:1.25,fill:.55,x:15,y:6,z:6,night:.25},night:{bg:'#17283f',sky:'#96b5df',ground:'#384b5e',sun:'#b7d3ff',power:.6,ambient:.85,fill:.35,x:-8,y:15,z:-5,night:1}};
    const skyTarget=new T.Color(),groundTarget=new T.Color(),sunTarget=new T.Color(),bgTarget=new T.Color();let lanternStrength=0;
    let cachedDaylight=null,clockPreset=null;
    function atmosphere(now,dt,inside){
      if(scene.daylight&&cachedDaylight!==scene.daylight){cachedDaylight=scene.daylight;const {from,to,mix}=scene.daylight,a=skyPresets[from],b=skyPresets[to];clockPreset={};for(const key of ['bg','sky','ground','sun'])clockPreset[key]=new T.Color(a[key]).lerp(new T.Color(b[key]),mix);for(const key of ['power','ambient','fill','x','y','z','night'])clockPreset[key]=a[key]+(b[key]-a[key])*mix;}
      const preset=(scene.daylight?clockPreset:skyPresets[scene.timeOfDay])||skyPresets.day,blend=scene.reduced?1:1-Math.exp(-dt*1.8);bgTarget.set(inside?'#c7bda6':preset.bg);if(!inside)bgTarget.lerp(weatherColor.set(scene.timeOfDay==='night'?'#243445':'#aebfc0'),rainLevel*.3);world.background.lerp(bgTarget,blend);world.fog.color.copy(world.background);skyLight.color.lerp(skyTarget.set(inside?'#fff0d4':preset.sky),blend);skyLight.groundColor.lerp(groundTarget.set(inside?'#807b63':preset.ground),blend);skyLight.intensity+=((inside?1.55:preset.ambient*(1-rainLevel*.12))-skyLight.intensity)*blend;sun.color.lerp(sunTarget.set(inside?'#ffdfad':preset.sun),blend);sun.intensity+=((inside?2.2:preset.power*(1-rainLevel*.48))-sun.intensity)*blend;sun.position.lerp(V(inside?-7:preset.x,inside?16:preset.y,inside?8:preset.z),blend);fill.intensity+=((inside?.65:preset.fill)-fill.intensity)*blend;renderer.toneMappingExposure=inside?1.03:1.12;lanternStrength+=(preset.night-lanternStrength)*blend;lanternPaper.emissiveIntensity=lanternStrength*2.6;lanternLights.forEach(l=>l.intensity=lanternStrength*12);nightMotes.visible=!inside&&lanternStrength>.4;moteMaterial.opacity=lanternStrength*.65;lanterns.forEach((g,i)=>g.rotation.z=scene.reduced?0:Math.sin(now*.0007+i)*.025);motes.forEach((m,i)=>m.position.y=.6+(i%5)*.22+(scene.reduced?0:Math.sin(now*.0008+i)*.18));canvas.setAttribute('data-time-of-day',scene.timeOfDay||'day');}
    // Exterior: one coherent 3D courtyard, viewed whole or from a nearby camera.
    // Continuous garden floor fills the viewport around the playable courtyard.
    box(grounds,100,.22,100,'#b7c49a',0,-.16,0);box(grounds,22,.05,10.5,'#c9b99a',0,.01,3.0);
    const paving=new T.InstancedMesh(geo('BoxGeometry',[1.13,.014,.81]),mat('#ddcfb3'),192),pavingMatrix=new T.Matrix4();for(let i=0;i<192;i++){pavingMatrix.makeTranslation(-8.7+(i%16)*1.16,.045,-1.30+Math.floor(i/16)*.84);paving.setMatrixAt(i,pavingMatrix);}paving.receiveShadow=true;grounds.add(paving);box(grounds,2.1,.025,3,'#d7c7a5',-6.5,.04,-2.0);
    box(grounds,2.8,.06,24,'#d8c8a5',0,.015,1.5);box(grounds,17,.055,1.25,'#d7c7a5',0,.012,1.8);
    function exteriorBuilding(x,z,w,d,label){const b=group(grounds,x,0,z);box(b,w,.35,d,'#b8aa8a',0,.13,0);box(b,w-.5,2.9,d-.5,'#d5c09a',0,1.7,0);box(b,w*.5,2.35,.09,'#4e4637',0,1.5,d/2-.2);for(const px of [-w/2+.3,w/2-.3])cylinder(b,.105,.14,3.4,'#76513b',px,1.7,d/2-.1);roof(b,w,d,3.2);plaque(b,label,Math.min(w*.55,3),.55,0,2.7,d/2+.01);return b;}
    // Main sanctuary: deep stone plinth, six-bay veranda and two tiled roof tiers.
    const templeFacade=group(grounds,0,0,-5.1);templeFacade.scale.set(1.20,1.08,1.08);
    box(templeFacade,9.7,.44,5.8,'#9d9e8f',0,.22,0);box(templeFacade,9.45,.15,5.65,'#c3bcaa',0,.515,0);box(templeFacade,9.15,.14,5.5,'#e0d3b5',0,.66,0);
    box(templeFacade,8.8,3.65,4.6,'#bbab8b',0,2.53,0);box(templeFacade,8.7,3.35,.10,'#6b4736',0,2.52,2.32);
    for(const x of [-3.45,-2.25,2.25,3.45])lattice(templeFacade,x,2.50,2.40,.92,2.53);
    box(templeFacade,2.15,3.08,.12,'#292e27',0,2.29,2.41);
    for(const sign of [-1,1]){const door=group(templeFacade,sign*1.04,2.29,2.50);door.rotation.y=sign*.62;box(door,.62,3.0,.10,'#80533a',sign*.26,0,0);for(let j=0;j<4;j++)box(door,.42,.035,.025,'#b38d56',sign*.26,-.95+j*.62,.07);}
    const glimpse=group(templeFacade,0,1.19,2.50);cylinder(glimpse,.42,.49,.18,'#a48c54',0,.09,0,.3);cylinder(glimpse,.19,.35,.65,'#cbb16f',0,.48,0,.3);ball(glimpse,.23,'#d9bd79',0,.99,0);ball(glimpse,.23,'#76684b',0,1.12,.03,[1,.45,1]);
    for(const x of [-4.10,-2.7,-1.10,1.10,2.7,4.10]){cylinder(templeFacade,.15,.18,3.65,'#80503a',x,2.54,2.78);cylinder(templeFacade,.25,.30,.18,'#b9b8a5',x,.82,2.78);box(templeFacade,.70,.19,.66,'#577469',x,4.32,2.78);box(templeFacade,.43,.18,.80,'#ad8b55',x,4.13,2.78);}
    box(templeFacade,10.0,.23,5.8,'#4f7165',0,4.40,0);box(templeFacade,9.95,.08,5.9,'#ba9c67',0,4.55,0);
    templeRoof(templeFacade,10.6,6.9,4.63);
    box(templeFacade,7.5,.72,3.4,'#74513b',0,5.76,0);for(const x of [-3.2,-2.4,-1.6,-.8,0,.8,1.6,2.4,3.2]){box(templeFacade,.48,.40,.06,'#d5c8a2',x,5.84,1.74);box(templeFacade,.025,.40,.08,'#97764e',x,5.84,1.80);}
    box(templeFacade,8.4,.18,4.55,'#567366',0,6.22,0);templeRoof(templeFacade,9.1,5.1,6.36);
    for(const sign of [-1,1]){beam(templeFacade,V(sign*3.7,7.66,0),V(sign*4.25,7.83,0),.075,'#aeb7a5');beam(templeFacade,V(sign*4.25,7.83,0),V(sign*4.49,8.12,0),.055,'#aeb7a5');}
    plaque(templeFacade,'AN NHIÊN TỰ',3.25,.61,0,4.03,3.08,'#edcf83','#365c50');
    for(let i=0;i<5;i++){const h=.14*(i+1);box(templeFacade,4.55,h,.43,'#bfb9a4',0,h/2,3.76-i*.235);box(templeFacade,4.62,.025,.45,'#e2d6b9',0,h+.012,3.76-i*.235);}
    for(const sign of [-1,1]){for(const x of [2.5,3.3,4.1]){cylinder(templeFacade,.065,.08,.56,'#c9c8b2',sign*x,1.02,2.97);ball(templeFacade,.11,'#dedbc1',sign*x,1.35,2.97);}box(templeFacade,1.80,.10,.16,'#d4d0b6',sign*3.3,1.20,2.97);}
    box(templeFacade,10.0,.025,1.35,'#d4c8ac',0,.015,4.4);
    const gate=group(grounds,0,0,11.5);for(const x of [-2.2,2.2])cylinder(gate,.16,.21,2.6,'#b69866',x,1.3,0);box(gate,4.7,.5,.75,'#cfba8d',0,2.5,0);roof(gate,4.8,1.2,2.5);plaque(gate,'AN NHIÊN',2.3,.45,0,2.55,.6);
    const bell=group(grounds,-7.98,0,-4);box(bell,3.8,.3,3,'#bcb192',0,.15,0);const bellPosts=[];for(const x of [-1.5,1.5])for(const z of [-1.05,1.05])bellPosts.push({mesh:cylinder(bell,.1,.14,2.7,'#826044',x,1.5,z),front:z>0});const bellRoof=group(bell);roof(bellRoof,3.8,3,2.9);const bellMesh=cylinder(bell,.48,.65,1.2,'#9f9257',0,1.75,0,.55);torus(bell,.49,.06,'#a39358',0,2.4,0).rotation.x=Math.PI/2;const bellSwing=group(bell,0,2.35,0);bellSwing.add(bellMesh);bellMesh.position.set(0,-.60,0);ball(bellSwing,.49,'#9f9257',0,0,0,[1,.5,1]);for(const [r,y]of [[.50,-.20],[.56,-.60],[.61,-1.0]])torus(bellSwing,r,.018,'#b4a36c',0,y,0).rotation.x=Math.PI/2;torus(bellSwing,.65,.035,'#b4a36c',0,-1.18,0).rotation.x=Math.PI/2;
    const lake=group(grounds,8.15,.09,1.1);const water=cylinder(lake,2.8,2.8,.04,'#89b7ad',0,0,0);water.scale.z=.95;water.material=new T.MeshStandardMaterial({color:'#82b1a6',roughness:.3,metalness:.15});for(let i=0;i<28;i++){const a=i*Math.PI*2/28;ball(lake,.29,'#b1ad8e',Math.sin(a)*2.88,.05,Math.cos(a)*2.73,[1.3,.5,1]);}
    for(let i=0;i<9;i++){const a=i*2.4,r=2.4;const x=Math.sin(a)*r,z=Math.cos(a)*r;cylinder(lake,.18,.18,.025,'#708e62',x,.045,z);}
    const lotusSlots=Array.from({length:6},(_,i)=>V((i%3-1)*1.35,.09,i<3?-.92:.86));
    const lotusPalette={pink:'#d995b0',white:'#f6efd8',gold:'#e4bc60'};
    const lotusFocus=torus(lake,.46,.014,'#f7e6af',0,.065,0);lotusFocus.rotation.x=-Math.PI/2;
    const careFx=group(lake),careRings=[];for(let i=0;i<3;i++){const r=torus(careFx,.18,.009,'#e9f1da',0,.018,0);r.rotation.x=-Math.PI/2;r.material=new T.MeshBasicMaterial({color:'#ecf4da',transparent:true,opacity:.6,depthWrite:false});careRings.push(r);}
    const careDrops=Array.from({length:7},()=>ball(careFx,.035,'#d1eee0',0,0,0,[.7,1.5,.7]));
    const seedDrop=ball(careFx,.085,'#856144',0,0,0);
    const koi=Array.from({length:3},(_,i)=>{const fish=group(lake);ball(fish,.16,i%2?'#d99b62':'#ead4ac',0,0,0,[.65,.35,1.8]);ball(fish,.09,'#bc7954',0,.025,-.12,[.8,.4,1]);ball(fish,.10,'#d1ad7f',0,0,.3,[1.3,.22,1]);return fish;});
    function growingLotus(l,now){const g=group(lake),growth=Number.isInteger(l.growth)?l.growth:(l.stage===2?4:0);g.position.copy(lotusSlots[l.slot]);g.userData={growth,slot:l.slot,born:now,petals:[]};const color=lotusPalette[l.color]||lotusPalette.pink;
      if(growth===0)ball(g,.085,'#856144',0,.015,0,[1,.6,1]);
      if(growth>0){const height=[0,.24,.43,.65,.65][growth];beam(g,V(0,0,0),V(0,height,0),.022,'#6d9069');const pad=cylinder(g,growth>1?.32:.17,growth>1?.32:.17,.018,'#739c77',-.19,.025,.07);pad.scale.z=.72;if(growth>1){const pad2=cylinder(g,.25,.25,.018,'#8aad7e',.22,.04,.16);pad2.scale.z=.72;}if(growth===1)ball(g,.11,'#91b782',.03,height,0,[.5,1,.5]);
        if(growth>=3){for(let i=0;i<12;i++){const a=i*Math.PI/6,m=ball(g,1,color,0,0,0,[.085,.25,.095]);g.userData.petals.push({mesh:m,a,inner:i%2===0});}g.userData.center=ball(g,.08,'#dab565',0,height+.02,0,[1,.5,1]);}}
      return g;
    }
    box(grounds,1.9,.18,1.1,'#9e845c',5.0,.15,2.5);for(let i=0;i<9;i++)box(grounds,.03,.025,1.14,'#cbb78b',4.15+i*.21,.25,2.5);
    // Shared seven-lobed maple silhouette: canopy, fallen leaves and sweepable leaves.
    const mapleShape=new T.Shape();const mapleOutline=[[0,-.95],[-.12,-.38],[-.67,-.46],[-.46,-.16],[-.94,.02],[-.65,.18],[-.79,.63],[-.36,.45],[-.32,.9],[-.10,.67],[0,1.15],[.15,.67],[.40,.91],[.38,.42],[.83,.63],[.67,.19],[.96,.02],[.46,-.16],[.69,-.46],[.12,-.38]];
    mapleOutline.forEach(([x,y],i)=>i?mapleShape.lineTo(x,y):mapleShape.moveTo(x,y));mapleShape.closePath();const mapleGeometry=new T.ShapeGeometry(mapleShape);mapleGeometry.rotateX(-Math.PI/2);
    const autumnPalette=['#ce743b','#d99c42','#be563b','#e6ba58','#c88039','#a94537'],mapleTrees=[],canopyInstances=[];
    const leafDummy=new T.Object3D(),leafColor=new T.Color(),leafMaterial=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,side:T.DoubleSide});
    function mapleTree(x,z,i){const g=group(grounds,x,0,z),height=2.6+(i%3)*.16;mapleTrees.push({x,z,height});cylinder(g,.115,.24,height,'#74543e',0,height/2,0);for(let k=0;k<5;k++){const a=k*Math.PI*.4+i*.7;beam(g,V(0,height*.57,0),V(Math.sin(a)*.88,height+.2+(k%2)*.16,Math.cos(a)*.78),.055,'#806048');}
      for(let k=0;k<144;k++){const layer=Math.floor(k/48),radius=[1.35,1.05,.68][layer],a=k*2.39996+i*.8,r=Math.sqrt(((k%48)+.5)/48)*radius,top=Math.sqrt(Math.max(0,1-r*r/(radius*radius)));leafDummy.position.set(x+Math.sin(a)*r,height+.05+layer*.43+top*.28+Math.sin(k*1.7)*.09,z+Math.cos(a)*r*.88);leafDummy.rotation.set(Math.sin(k*2.1)*.85,a,Math.cos(k*1.3)*.75);leafDummy.scale.setScalar(.28+(k%5)*.035);leafDummy.updateMatrix();canopyInstances.push({matrix:leafDummy.matrix.clone(),color:autumnPalette[(i+k%3)%autumnPalette.length]});}}
    function tree(x,z,i){if(i%5===0){mapleTree(x,z,i);return;}const g=group(grounds,x,0,z);cylinder(g,.13,.22,1.9,'#8e7552',0,.95,0);const c=['#96ad7e','#829d76','#a8b68a'][i%3];ball(g,1.05,c,0,2.25,0,[1.15,.9,1]);ball(g,.75,c,.6,2.5,.2);ball(g,.68,c,-.55,2.4,-.2);}
    for(let i=0;i<21;i++){tree(-14.0+(i%2)*.45,-9+i*1.05,i);tree(14.2-(i%2)*.3,-9+i*1.05,i+1);}for(let i=0;i<14;i++)tree(-12.3+i*1.9,-11.3,i);
    const mapleCanopies=new T.InstancedMesh(mapleGeometry,leafMaterial,canopyInstances.length);canopyInstances.forEach((l,i)=>{mapleCanopies.setMatrixAt(i,l.matrix);mapleCanopies.setColorAt(i,leafColor.set(l.color));});mapleCanopies.receiveShadow=true;grounds.add(mapleCanopies);
    const leafCarpet=new T.InstancedMesh(mapleGeometry,leafMaterial,mapleTrees.length*108);mapleTrees.forEach((tree,i)=>{for(let k=0;k<108;k++){const a=k*2.39996+i,r=.22+Math.sqrt(k/108)*1.5;leafDummy.position.set(tree.x+Math.sin(a)*r,.016,tree.z+Math.cos(a)*r);leafDummy.rotation.set(0,a,0);leafDummy.scale.setScalar(.07+(k%4)*.018);leafDummy.updateMatrix();const n=i*108+k;leafCarpet.setMatrixAt(n,leafDummy.matrix);leafCarpet.setColorAt(n,leafColor.set(autumnPalette[(i+k)%autumnPalette.length]));}});grounds.add(leafCarpet);
    const fallingLeaves=new T.InstancedMesh(mapleGeometry,leafMaterial,96);fallingLeaves.instanceMatrix.setUsage(T.DynamicDrawUsage);fallingLeaves.frustumCulled=false;for(let i=0;i<96;i++)fallingLeaves.setColorAt(i,leafColor.set(autumnPalette[(i+3)%autumnPalette.length]));grounds.add(fallingLeaves);
    const guide=group(grounds,1.4,0,10.73);ball(guide,.29,'#d6b99a',0,1.38,0);cylinder(guide,.24,.32,.84,'#b2935f',0,.67,0);ball(guide,.3,'#80715b',0,1.56,0,[1,.35,1]);
    // Personal wish rack; only the active profile supplies lantern IDs and colors.
    const wishGarden=group(grounds),wishObjects=[],wishPaper=new Map();let wishSignature='';
    for(const y of [900,1010]){const left=pos(900,y),right=pos(1260,y);for(const point of [left,right]){cylinder(wishGarden,.065,.085,2.7,'#80694c',point.x,1.35,point.z);box(wishGarden,.4,.12,.4,'#a49779',point.x,.06,point.z);}beam(wishGarden,V(left.x,2.60,left.z),V(right.x,2.60,right.z),.025,'#8b7559');}
    function updateWishLanterns(now){
      wishGarden.visible=scene.playing&&scene.space!=='hall'&&!scene.area&&!scene.sweeping;
      const hang=scene.lanternHang,items=[...(scene.wishLanterns||[])];if(hang?.stage==='hang'&&P.lantern(hang.phase).attached)items.push(hang);const sig=JSON.stringify(items.map(v=>[v.id,v.slot,v.color]));
      if(sig!==wishSignature){wishSignature=sig;for(const v of wishObjects)wishGarden.remove(v.node);wishObjects.length=0;
        for(const item of items){const point=pos(...Object.values(C.lanternSlot(item.slot))),node=group(wishGarden,point.x,1.69,point.z);
          if(!wishPaper.has(item.color)){const color=C.lanternColors[item.color].color;wishPaper.set(item.color,new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.25,roughness:.9}));}
          const body=ball(node,.31,C.lanternColors[item.color].color,0,0,0,[1,1.27,1]);body.material=wishPaper.get(item.color);body.userData.lanternId=item.id;
          for(const y of [-.35,.35])cylinder(node,.22,.22,.055,'#9e814d',0,y,0);beam(node,V(0,.4,0),V(0,.91,0),.012,'#8b7559');beam(node,V(0,-.4,0),V(0,-.65,0),.018,'#b39158');box(node,.13,.19,.025,'#f5e6c5',0,-.77,0);
          wishObjects.push({node,body,id:item.id,slot:item.slot});
        }
      }
      wishObjects.forEach(v=>v.node.rotation.z=scene.reduced||v.id===scene.lanternHang?.id?0:Math.sin(now*.0006+v.slot)*.025);wishPaper.forEach(m=>m.emissiveIntensity=.22+lanternStrength*1.8);canvas.setAttribute('data-wish-lantern-count',String(items.length));
    }
    // The main hall is an open-front architectural cutaway. Nothing covers the ritual sightline.
    box(hall,22,.28,15.7,'#999783',0,-.48,.2);box(hall,21.5,.20,15.3,'#bcb79d',0,-.31,.2);
    box(hall,21,.32,15,'#7e6248',0,-.20,.2);box(hall,20.1,.10,14.1,'#d3bd98',0,-.015,.15);
    for(let i=0;i<3;i++)box(hall,4.6+i*.45,.13,.42,'#b7b29a',0,-.15-i*.13,7.45+i*.38);
    const tiles=new T.InstancedMesh(geo('BoxGeometry',[1.075,.025,.695]),mat('#e1cfaf'),380),tileMatrix=new T.Matrix4();let tileIndex=0;for(let z=-6.6;z<7;z+=.72)for(let x=-9.9;x<10;x+=1.1){tileMatrix.makeTranslation(x+.52,.047,z+.34);tiles.setMatrixAt(tileIndex++,tileMatrix);}tiles.count=tileIndex;tiles.receiveShadow=true;hall.add(tiles);
    box(hall,20.3,5.8,.22,'#ad9270',0,2.85,-6.8);box(hall,20.3,.22,.5,'#604733',0,5.6,-6.6);box(hall,20.1,.16,.35,'#76513a',0,4.9,-6.55);
    for(const x of [-9.85,9.85]){box(hall,.18,1.1,13.5,'#b49b76',x,.6,0);for(const z of [-5.7,-1.5,3.6]){box(hall,.15,3.7,.16,'#836345',x,2.2,z);}}
    for(const x of [-8.3,8.28])for(const z of [-1.883,2.95]){cylinder(hall,.25,.3,5.3,'#71503b',x,2.65,z);cylinder(hall,.4,.43,.2,'#a5906c',x,.15,z);cylinder(hall,.34,.34,.2,'#a48656',x,5.15,z);}
    for(const z of [-4.9,1.8])for(const x of [-7.4,7.4])box(hall,3.2,.35,.4,'#79543c',x,5.2,z);
    // Rear canopy and side eaves convey the whole temple while the front stays open.
    const rearCanopy=group(hall,0,0,-5.55);templeRoof(rearCanopy,22,3.6,5.65);
    for(const x of [-10,10])box(hall,.12,3.7,12.5,'#b8aa8d',x,2.0,.05);
    box(hall,20.4,.30,.44,'#4f7564',0,5.35,-6.48);box(hall,20.4,.06,.48,'#c3a56a',0,5.15,-6.43);
    for(const x of [-9.8,9.8]){box(hall,.48,.28,12.5,'#587865',x,5.38,.05);box(hall,.51,.055,12.5,'#bda36c',x,5.19,.05);for(const z of [-4.8,-1.8,1.2,4.2]){const panel=lattice(hall,x,2.5,z,2.5,2.45);panel.rotation.y=x<0?Math.PI/2:-Math.PI/2;}}
    for(let x=-9;x<=9;x+=1.5){box(hall,.46,.18,.74,'#6b8770',x,5.12,-6.3);box(hall,.24,.18,.94,'#ac875a',x,4.94,-6.25);}
    for(const x of [-8.3,8.28])for(const z of [-1.883,2.95]){box(hall,.9,.18,.65,'#66846c',x,5.23,z);box(hall,.65,.15,.9,'#b3915e',x,5.03,z);}
    // Framed central sanctuary and quiet gold motifs, deliberately clear of the ritual axis.
    box(hall,7.4,4.65,.12,'#5b6c54',0,2.84,-6.60);box(hall,6.9,4.24,.13,'#6c785b',0,2.84,-6.50);
    for(const x of [-3.65,3.65])box(hall,.09,4.65,.18,'#bb9c61',x,2.84,-6.37);
    for(const x of [-6,6]){lattice(hall,x,2.6,-6.48,2.45,3.3);box(hall,2.7,.12,.18,'#64806a',x,4.40,-6.30);}
    // Recessed altar, central statue, lotus pedestal and halo.
    box(hall,8.9,.28,2.6,'#ad8b5e',0,.22,-4.25);box(hall,8.4,.32,2.3,'#d0b485',0,.46,-4.25);box(hall,7.8,.5,1.8,'#77533b',0,.85,-4.5);box(hall,8.3,.16,2.2,'#bb9968',0,1.14,-4.5);
    const statue=group(hall,0,1.25,-4.8),gold='#cbb16f';cylinder(statue,1.13,1.32,.24,'#b79b57',0,.10,0,.4);for(let i=0;i<16;i++){const a=i*Math.PI/8;const pet=ball(statue,.32,'#d5ba7d',Math.sin(a)*1.02,.26,Math.cos(a)*.76,[.7,.6,1]);pet.rotation.y=a;}
    ball(statue,.72,gold,-.43,.48,0,[1.18,.38,.8]);ball(statue,.72,gold,.43,.48,0,[1.18,.38,.8]);
    const robe=cylinder(statue,.38,.85,1.22,gold,0,1.10,0,.3);ball(statue,.43,gold,0,2.04,0,[.88,1.05,.86]);ball(statue,.38,'#76684b',0,2.33,.03,[.95,.45,.9]);ball(statue,.12,'#76684b',0,2.52,.03);
    for(const sign of [-1,1]){beam(statue,V(sign*.38,1.58,0),V(sign*.69,.86,.10),.15,gold);beam(statue,V(sign*.69,.86,.10),V(sign*.12,.75,.47),.13,gold);ball(statue,.13,'#dfc58a',sign*.12,.75,.47);}
    // Statue looks toward the entrance (+Z).
    for(const x of [-.13,.13]){const eye=torus(statue,.052,.012,'#87734b',x,2.05,.36);eye.scale.y=.3;}ball(statue,.06,'#d9bd7d',0,1.99,.38,[.6,1,1]);
    const halo=torus(hall,1.35,.035,'#d9be7c',0,3.25,-5.8);halo.material=new T.MeshBasicMaterial({color:'#d2b771'});torus(hall,1.47,.016,'#c2a96b',0,3.25,-5.81);
    plaque(hall,'CHÁNH ĐIỆN',4.8,.58,0,5.20,-5.60);for(const x of [-4.5,4.5]){plaque(hall,x<0?'TÂM AN':'LÒNG LÀNH',1.6,.48,x,3.65,-6.56);}
    for(const x of [-2.9,2.9]){vase(hall,x,1.23,-4.15);candle(hall,x*.63,1.23,-3.9);}
    for(const x of [-3.9,3.9])candle(hall,x,.65,-3.5);
    const burner=group(hall,0,0,-2.55);cylinder(burner,.55,.38,.42,'#8f8050',0,.7,0,.6);torus(burner,.56,.04,'#b7a36c',0,.92,0).rotation.x=Math.PI/2;for(const x of [-.24,0,.24]){beam(burner,V(x,.9,0),V(x,1.56,0),.015,'#9d6d43');ball(burner,.023,'#d18a4a',x,1.57,0);}for(const x of [-.34,.34])cylinder(burner,.055,.08,.42,'#8f8050',x,.3,0,.6);
    // Three batched, soft particle plumes share one procedural texture.
    const smokeCanvas=document.createElement('canvas');smokeCanvas.width=smokeCanvas.height=64;
    const smokeContext=smokeCanvas.getContext('2d'),smokeGradient=smokeContext.createRadialGradient(32,32,0,32,32,32);
    smokeGradient.addColorStop(0,'rgba(248,241,219,.8)');smokeGradient.addColorStop(.35,'rgba(240,234,215,.45)');smokeGradient.addColorStop(1,'rgba(240,234,215,0)');smokeContext.fillStyle=smokeGradient;smokeContext.fillRect(0,0,64,64);
    const smokeTexture=new T.CanvasTexture(smokeCanvas),smoke=[];
    for(let layer=0;layer<3;layer++){const positions=new Float32Array(24*3),colors=new Float32Array(24*3),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));geometry.setAttribute('color',new T.BufferAttribute(colors,3).setUsage(T.DynamicDrawUsage));
      const cloud=new T.Points(geometry,new T.PointsMaterial({map:smokeTexture,color:'#fff4de',size:[.42,.75,1.1][layer],transparent:true,opacity:[.65,.42,.28][layer],depthWrite:false,vertexColors:true,sizeAttenuation:true}));cloud.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','diffuseColor.a *= vColor.r;');};cloud.frustumCulled=false;burner.add(cloud);smoke.push({cloud,positions,colors,layer});}
    const hallBell=group(hall,4,0,-2.46);box(hallBell,1.27,.14,.87,'#927451',0,.10,0);
    for(const x of [-.57,.57]){cylinder(hallBell,.065,.09,2.65,'#71503a',x,1.4,0);box(hallBell,.22,.12,.27,'#b39a68',x,2.72,0);}
    box(hallBell,1.45,.15,.32,'#806044',0,2.85,0);torus(hallBell,.15,.035,'#b69a5e',0,2.62,0);
    const hallBellSwing=group(hallBell,0,2.50,0);cylinder(hallBellSwing,.38,.52,1.08,'#ac975c',0,-.59,0,.55);ball(hallBellSwing,.38,'#ac975c',0,-.05,0,[1,.55,1]);
    for(const [r,y]of [[.39,-.23],[.45,-.64],[.52,-1.13]])torus(hallBellSwing,r,.026,'#d0b578',0,y,0).rotation.x=Math.PI/2;
    plaque(hallBell,'AN NHIÊN',1.18,.25,0,2.99,.18);
    const hallBellWaves=group(hallBell,0,1.8,.55);for(let i=0;i<3;i++){const r=torus(hallBellWaves,.24,.012,'#e6cb89',0,0,0);r.material=new T.MeshBasicMaterial({color:'#e6cb89',transparent:true,opacity:0,depthWrite:false});}
    const matGroup=group(hall,0,.10,1.48);box(matGroup,2.15,.16,2.85,'#7f936b',0,0,0);box(matGroup,1.97,.035,2.66,'#a4b18b',0,.10,0);box(matGroup,1.77,.015,2.44,'#8b9d76',0,.125,0);
    for(const x of [-3.25,3.25]){box(hall,1.1,.13,1.3,'#8e9e77',x,.12,2.9);box(hall,.97,.025,1.16,'#b4bb96',x,.2,2.9);}
    function table(x,z,w,d){box(hall,w,.16,d,'#aa865b',x,1,z);for(const dx of [-w*.4,w*.4])for(const dz of [-d*.36,d*.36])box(hall,.12,.95,.12,'#7f5c3d',x+dx,.48,z+dz);}
    table(-7.55,-2.1,2.3,1.2);vase(hall,-7.6,1.08,-2.1);table(7.6,.1,2.4,1.3);box(hall,1.5,.035,.8,'#f3e3bc',7.6,1.11,.1);table(-6.8,2.1,2.3,1);candle(hall,-7.3,1.08,2.1);table(7.5,3.65,2.2,.8);
    box(hall,1.5,.16,1.7,'#9aa880',5.33,.15,4.83);
    const stationRings=[];for(const s of C.hall.stations.filter(s=>s.id!=='exit')){const p=pos(s.x,s.y),r=torus(hall,.48,.025,'#c1a66e',p.x,.105,p.z);r.rotation.x=-Math.PI/2;stationRings.push(r);}
    for(const x of [-6.7,6.7])for(const z of [-4.8,3.8]){const lantern=group(hall,x,4.0,z);cylinder(lantern,.3,.3,.65,'#e0bb76',0,0,0);cylinder(lantern,.36,.36,.08,'#845f3e',0,.35,0);cylinder(lantern,.32,.32,.08,'#845f3e',0,-.35,0);beam(lantern,V(0,.4,0),V(0,1.1,0),.02,'#8a6b45');}
    const warm=new T.PointLight('#ffd392',18,14,2);warm.position.set(0,4,-3);hall.add(warm);
    // Articulated avatar: independently positioned hip, spine, head, elbows, wrists, knees and feet.
    const teaPoint=pos(root.TempleTea.point.x,root.TempleTea.point.y),teaGarden=group(grounds,teaPoint.x,.09,teaPoint.z);
    box(teaGarden,3.9,.08,3.6,'#d5c8ab',0,-.02,-.35);
    box(teaGarden,1.4,.12,.48,'#8b6c48',0,.55,.08);for(const x of [-.52,.52])box(teaGarden,.12,.52,.35,'#786344',x,.26,.08);
    box(teaGarden,1.55,.12,.85,'#ad8655',0,.9,-.8);for(const x of [-.58,.58])for(const z of [-1.08,-.52])box(teaGarden,.09,.87,.09,'#8c704b',x,.435,z);
    function teaKettle(parent){const g=group(parent);ball(g,.18,'#798e76',0,0,0,[1,.8,1]);cylinder(g,.13,.15,.05,'#adbd9e',0,.14,0);ball(g,.04,'#65785c',0,.19,0);beam(g,V(-.10,.02,0),V(-.29,.08,0),.045,'#798e76');const handle=torus(g,.16,.025,'#62775e',.08,.02,0);handle.rotation.y=Math.PI/2;return g;}
    function teaCup(parent){const g=group(parent);cylinder(g,.09,.065,.12,'#e8e2ca',0,0,0);cylinder(g,.075,.075,.007,'#987643',0,.064,0);return g;}
    const tableKettle=teaKettle(teaGarden);tableKettle.position.set(.28,1.12,-.64);const tableCup=teaCup(teaGarden);tableCup.position.set(-.06,1.03,-.65);
    const teaFlowers=group(teaGarden,-.62,.96,-.95);teaFlowers.scale.setScalar(.4);vase(teaFlowers,0,0,0);plaque(teaGarden,'GÓC TRÀ · NGHỈ CHÂN',2.3,.55,0,1.3,1.1);box(teaGarden,2.45,.7,.09,'#52664c',0,1.25,1.13);
    const actor=group(world),body=group(actor),skin='#e8bb96',robeMat=mat(C.avatars[0].color);
    const hip=ball(body,.3,C.avatars[0].color,0,0,0,[1,.65,.8]);hip.material=robeMat;hip.scale.set(1.15,.85,.9);
    const torso=ball(body,.37,C.avatars[0].color,0,0,0,[1,1.18,.7]);torso.material=robeMat;
    const collar=cylinder(body,.14,.18,.16,'#c4ceca',0,0,0),head=group(body);ball(head,.43,skin,0,0,0,[1,1.06,.94]);
    const hair=ball(head,.437,C.avatars[0].hair,0,.17,.035,[1,.78,.97]),femaleHair=ball(head,.43,C.avatars[0].hair,0,-.08,.14,[1.06,1.04,.75]);
    const fringe=ball(head,.23,C.avatars[0].hair,-.17,.22,-.29,[1.05,.5,.46]);fringe.rotation.z=-.2;
    for(const x of [-.155,.155]){ball(head,.036,'#433a32',x,-.02,-.379,[.75,1.1,.5]);ball(head,.046,'#dc9e8a',x*1.5,-.13,-.34,[1,.45,.3]);}
    ball(head,.035,'#b9836e',0,-.18,-.391,[1,.3,.25]);const clip=ball(head,.065,'#d6b96f',.39,.03,-.1,[.4,1,.7]);
    const limbs=[];for(const sign of [-1,1]){const armUpper=cylinder(body,.09,.10,1,skin,0,0,0),sleeve=cylinder(body,.14,.16,1,C.avatars[0].color,0,0,0);sleeve.material=robeMat;const foreSleeve=cylinder(body,.12,.145,1,C.avatars[0].color,0,0,0);foreSleeve.material=robeMat;const fore=cylinder(body,.078,.09,1,skin,0,0,0),hand=ball(body,.09,skin,0,0,0,[.8,1.1,.65]);const thigh=cylinder(body,.13,.16,1,'#727f84',0,0,0),calf=cylinder(body,.11,.13,1,'#727f84',0,0,0),knee=ball(body,.125,'#727f84',0,0,0),shoe=ball(body,.16,'#5c5142',0,0,0,[.72,.52,1.45]);limbs.push({sign,armUpper,sleeve,foreSleeve,fore,hand,thigh,calf,knee,shoe});}
    function bouquet(parent){const g=group(parent);g.userData.petals=[];for(let i=-2;i<=2;i++){const x=i*.10,y=.43-Math.abs(i)*.05,z=(i%2)*.08;beam(g,V(0,0,0),V(x,y,z),.018,'#708759');const flower=blossom(g,x,y,z,'#e2a9b6',.16);g.userData.petals.push(...flower.children.slice(0,7));}for(const m of g.userData.petals)m.material=m.material.clone();return g;}
    const heldFlowers=bouquet(body),placedFlowers=bouquet(hall);placedFlowers.position.set(-6.78,1.29,-1.78);cylinder(hall,.16,.20,.30,'#bdc7bb',-6.78,1.23,-1.78);
    const heldIncense=group(body);cylinder(heldIncense,.021,.021,.72,'#9e5735',0,.16,0);const ember=ball(heldIncense,.035,'#e6a25e',0,.53,0);ember.material=new T.MeshBasicMaterial({color:'#e6a25e'});
    const carriedLantern=group(body),carriedPaper=new T.MeshStandardMaterial({color:'#e8bd72',emissive:'#e8bd72',emissiveIntensity:.25,roughness:.9});
    const carriedShell=ball(carriedLantern,.31,'#e8bd72',0,0,0,[1,1.27,1]);carriedShell.material=carriedPaper;
    for(const y of [-.35,.35])cylinder(carriedLantern,.22,.22,.055,'#9e814d',0,y,0);beam(carriedLantern,V(0,.4,0),V(0,.91,0),.012,'#8b7559');beam(carriedLantern,V(0,-.4,0),V(0,-.65,0),.018,'#b39158');box(carriedLantern,.13,.19,.025,'#f5e6c5',0,-.77,0);
    const plantedIncense=group(burner,.10,.90,0);cylinder(plantedIncense,.021,.021,.72,'#9e5735',0,.36,0);ball(plantedIncense,.032,'#e6a25e',0,.73,0);
    // Broom in actor-local space; wrists follow two points along its shaft.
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
    const mallet=group(body);const malletShaft=cylinder(mallet,.034,.034,1,'#805b36',0,0,0),malletHead=cylinder(mallet,.10,.10,.33,'#a8834b',0,0,0);malletHead.rotation.z=Math.PI/2;
    const impactRings=group(bell,0,1.65,.66);for(let i=0;i<2;i++){const r=torus(impactRings,.18,.012,'#e5c67a',0,0,0);r.material=new T.MeshBasicMaterial({color:'#e5c67a',transparent:true,opacity:0,depthWrite:false});}
    const shadow=new T.Mesh(new T.CircleGeometry(.53,24),new T.MeshBasicMaterial({color:'#544733',transparent:true,opacity:.13,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.09;world.add(shadow);
    const weatherGroup=group(grounds),rainCount=420,rainPositions=new Float32Array(rainCount*6),rainSeeds=[];
    function underRoof(x,z){return (Math.abs(x)<6.7&&z> -10.5&&z< -.6)||(x> -10.8&&x< -5.5&&z> -6.4&&z< -1.5)||(Math.abs(x)<3.7&&z>10.1&&z<13.7);}
    // Reject protected roof footprints, including the drift margin.
    for(let i=0;rainSeeds.length<rainCount;i++){const x=-15+((i*7.731)%30),z=-11+((i*3.913)%25);if(!underRoof(x,z)&&!underRoof(x+.45,z+.15))rainSeeds.push({x,z,phase:(i*.618033)%1});}
    const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(rainPositions,3).setUsage(T.DynamicDrawUsage));
    const rainMat=new T.LineBasicMaterial({color:'#bbd4dc',transparent:true,opacity:0,depthWrite:false});
    const rainLines=new T.LineSegments(rainGeo,rainMat);rainLines.frustumCulled=false;weatherGroup.add(rainLines);
    const splashMat=new T.MeshBasicMaterial({color:'#c5e1df',transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false});
    const splashes=new T.InstancedMesh(new T.RingGeometry(.90,1,20),splashMat,32),splashDummy=new T.Object3D();splashes.frustumCulled=false;splashes.instanceMatrix.setUsage(T.DynamicDrawUsage);weatherGroup.add(splashes);
    const mistCanvas=document.createElement('canvas');mistCanvas.width=128;mistCanvas.height=64;const mistCtx=mistCanvas.getContext('2d'),mistGradient=mistCtx.createRadialGradient(64,32,0,64,32,64);mistGradient.addColorStop(0,'rgba(229,235,222,.24)');mistGradient.addColorStop(1,'rgba(229,235,222,0)');mistCtx.fillStyle=mistGradient;mistCtx.fillRect(0,0,128,64);
    const mistMap=new T.CanvasTexture(mistCanvas),mistMat=new T.SpriteMaterial({map:mistMap,transparent:true,opacity:0,depthWrite:false}),mistSprites=[];
    for(let i=0;i<12;i++){const sprite=new T.Sprite(mistMat);sprite.position.set(-12+(i*4.7)%25,.5,-7+(i*3.1)%18);sprite.scale.set(9,2.4,1);weatherGroup.add(sprite);mistSprites.push(sprite);}
    let rainLevel=0,mistLevel=0;
    const weatherColor=new T.Color();
    function updateWeather(now,dt,inside,overview){
      const blend=scene.reduced?1:1-Math.exp(-dt*1.3),rain=scene.weather==='rain',mist=scene.weather==='mist',wind=scene.weather==='wind';
      rainLevel+=((rain?1:0)-rainLevel)*blend;mistLevel+=((mist?1:0)-mistLevel)*blend;
      weatherGroup.visible=!inside;rainLines.visible=!inside&&!scene.reduced&&rainLevel>.015;splashes.visible=!inside&&rainLevel>.015;
      rainMat.opacity=rainLevel*.42;splashMat.opacity=rainLevel*.4;rainGeo.setDrawRange(0,(scene.width<761?180:rainCount)*2);
      if(rainLines.visible){const t=now*.001;for(let i=0;i<rainCount;i++){const r=rainSeeds[i],height=((r.phase-t*.82)%1+1)%1*6.2,j=i*6;rainPositions[j]=r.x+height*.045;rainPositions[j+1]=height+.06;rainPositions[j+2]=r.z;rainPositions[j+3]=rainPositions[j]+.035;rainPositions[j+4]=height+.48;rainPositions[j+5]=r.z+.012;}rainGeo.attributes.position.needsUpdate=true;}
      splashes.count=scene.width<761?16:32;
      if(splashes.visible){for(let i=0;i<splashes.count;i++){const lakeRing=i%2===0,phase=scene.reduced?.45:((now*.00065+i*.173)%1);const a=i*2.39996,r=.3+(i%5)*.39;splashDummy.position.set(lakeRing?8.15+Math.sin(a)*r:-4.7+(i*1.73)%9.4,lakeRing?.125:.035,lakeRing?1.1+Math.cos(a)*r:-.25+(i*1.37)%9.5);splashDummy.rotation.set(-Math.PI/2,0,0);splashDummy.scale.setScalar(.025+phase*.25);splashDummy.updateMatrix();splashes.setMatrixAt(i,splashDummy.matrix);}splashes.instanceMatrix.needsUpdate=true;}
      mistMat.opacity=mistLevel;mistMat.color.copy(world.background).lerp(weatherColor.set('#ffffff'),scene.timeOfDay==='night'?.1:.7);
      mistSprites.forEach((sprite,i)=>{sprite.visible=!inside&&mistLevel>.015;sprite.position.x=-12+(i*4.7)%25+(scene.reduced?0:Math.sin(now*.00012+i)*.8);});
      if(!inside){const distance=camera.position.distanceTo(aim),fogWeight=Math.max(mistLevel,rainLevel*.26);world.fog.near+=(Math.max(12,distance-9)-world.fog.near)*fogWeight;world.fog.far+=(distance+38-world.fog.far)*fogWeight;world.fog.color.copy(world.background);}
      water.material.roughness=.3-rainLevel*.15;
      if(wind)lanterns.forEach((g,i)=>g.rotation.z=scene.reduced?0:Math.sin(now*.00065+i)*.018);
      canvas.setAttribute('data-weather',scene.weather||'clear');canvas.setAttribute('data-weather-particles',String(inside||scene.reduced?0:(rain?scene.width<761?180:rainCount:wind?fallingLeaves.count:0)));
    }
    const leafObjects=[],lotusObjects=[];let leavesRef=null,lotusSignature='';
    const zoneLabels=C.zones.map(z=>{const node=document.createElement('button');node.type='button';node.className='grounds-label';node.textContent=z.name;node.setAttribute('aria-label','Đi đến '+z.name);node.onclick=()=>document.querySelector('#grounds-actions [data-place="'+z.id+'"]')?.click();canvas.parentElement.append(node);return {z,node};});
    const trail=Array.from({length:40},()=>ball(grounds,.055,'#d0a85d',0,.10,0,[1,.25,1]));
    const nameTag=document.getElementById('player-name'),phaseTag=document.getElementById('ritual-phase'),status=document.getElementById('render-status');status.textContent='3D · AN NHIÊN';
    const heldTeaKettle=teaKettle(body),heldTeaCup=teaCup(body),teaStream=cylinder(body,.012,.012,.24,'#d6b67c',0,0,0);
    let last=0,lastX=scene.player.x,lastY=scene.player.y,yaw=0,prevArea=null,displayMove=0,displayYaw=0,previousMove=0;
    const currentPose={hipY:1.1,hipZ:0,lean:0,clasp:0,reach:0,kneel:0};
    function segment(m,a,b,radius=1){m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(Y(),b.clone().sub(a).normalize());m.scale.set(radius,a.distanceTo(b),radius);}
    function animateActor(now,moving,dt){
      const dx=scene.player.x-lastX,dz=scene.player.y-lastY;lastX=scene.player.x;lastY=scene.player.y;
      const kind=scene.ritualKind,hasOffering=kind==='flowers'||kind==='incense',ritePhase=scene.demoRitePhase!==undefined?scene.demoRitePhase:scene.riteRunning?Math.min(1,(now-(scene.poseAt||0))/P.RITE_DURATION[kind]):0,off=hasOffering?P.offering(kind,ritePhase):null;
      const ringing=scene.bellReady||scene.demoBellTime!==undefined;const bellPose=ringing?P.bell(scene.demoBellTime!==undefined?scene.demoBellTime:scene.bellRunning?now-scene.bellActionAt:0):null;
      const tea=scene.tea&&scene.tea.stage!=='walk'?root.TempleTea.pose(scene.tea):null;
      const lampAction=scene.lanternHang,lamp=lampAction?P.lantern(lampAction.phase,lampAction.stage==='walk'):null;
      const greeting=now<(scene.greetingUntil||0);const ritual=greeting||scene.pose==='bow'||scene.pose==='prayer'||scene.bowReady||scene.pose==='sit';
      const sweepPhase=Math.min(1,Math.max(0,(now-(scene.sweepAt??-1e5))/1100));const sweeping=scene.sweeping||scene.pose==='sweep',sweepStroke=sweeping&&sweepPhase<1?Math.sin(sweepPhase*Math.PI):0;
      if(tea)yaw=0;else if(lampAction?.stage==='hang')yaw=0;else if(lampAction?.carryPause>0)yaw=Math.atan2(scene.player.x-lampAction.goal.x,scene.player.y-lampAction.goal.y);else if(ringing)yaw=0;else if(sweeping&&scene.sweepPending&&scene.sweepTarget){const tx=scene.sweepTarget.x-scene.player.x,tz=scene.sweepTarget.y-scene.player.y;if(Math.hypot(tx,tz)>4)yaw=Math.atan2(-tx,-tz);}else if(hasOffering)yaw=kind==='flowers'?1.159:0;else if(greeting&&scene.greetingTarget)yaw=Math.atan2(scene.player.x-scene.greetingTarget.x,scene.player.y-scene.greetingTarget.y);else if(ritual&&scene.space==='hall')yaw=0;else if(moving)yaw=Math.atan2(-dx,-dz);
      const targetQ=new T.Quaternion().setFromAxisAngle(Y(),yaw);actor.quaternion.slerp(targetQ,scene.reduced?1:1-Math.exp(-dt*10));
      const phase=scene.demoPhase!==undefined?scene.demoPhase:Math.min(1,(now-(scene.poseAt||0))/P.DURATION);
      let target={hipY:1.1,hipZ:0,lean:0,clasp:0,reach:0,kneel:0};
      if(scene.pose==='bow')target=P.sample(phase);else if(greeting||scene.pose==='prayer'||scene.bowReady)target=P.sample(0);else if(scene.pose==='sit')target={...P.sample(.32),clasp:0};
      if(bellPose)target={...target,lean:scene.reduced?0:bellPose.lean};
      if(sweeping)target={...target,lean:scene.reduced?.08:.08+sweepStroke*.16};
      if(lamp)target={...target,hipY:lamp.hipY};if(tea)target={...target,hipY:tea.hipY};
      if(off)target={...P.sample(0),lean:scene.reduced?0:off.lean,clasp:Math.max(0,Math.min(1,(ritePhase-.8)/.2))};
      if(scene.reduced&&scene.pose==='bow')target=P.sample(.32);
      const mix=scene.demoPhase!==undefined||scene.pose==='bow'?1:1-Math.exp(-dt*9);for(const k of Object.keys(currentPose))currentPose[k]+=(target[k]-currentPose[k])*mix;
      const p=currentPose;const activeMove=off?off.move:bellPose?bellPose.move:0;const riteWalking=Math.abs(activeMove-previousMove)>dt*.03;previousMove=activeMove;const walk=(moving&&!ritual||riteWalking)&&!scene.reduced?Math.sin(now*.011):0;
      const onPorch=scene.space==='grounds'&&Math.abs(scene.player.x-750)<329&&scene.player.y>=370&&scene.player.y<418, onSteps=scene.space==='grounds'&&Math.abs(scene.player.x-750)<167&&scene.player.y>=418&&scene.player.y<477;
      const base=bellPose?.09+(scene.hallBellReady?0:bellPose.move*.63636):onPorch?.918:onSteps?.09+.828*(477-scene.player.y)/59:scene.space==='hall'&&Math.abs(scene.player.x-750)<64&&scene.player.y>528&&scene.player.y<699?.24:.09;
      actor.position.copy(pos(scene.player.x,scene.player.y));actor.position.y=base;if(off||bellPose)displayYaw=yaw;displayMove+=((bellPose||!scene.reduced?activeMove:0)-displayMove)*(scene.demoRitePhase!==undefined||scene.demoBellTime!==undefined?1:1-Math.exp(-dt*14));actor.position.x-=Math.sin(displayYaw)*displayMove;actor.position.z-=Math.cos(displayYaw)*displayMove;shadow.position.set(actor.position.x,scene.space==='grounds'?base-.005:.085,actor.position.z);
      const h=V(0,p.hipY,p.hipZ),axis=V(0,Math.cos(p.lean),-Math.sin(p.lean)),chest=h.clone().addScaledVector(axis,.37),neck=h.clone().addScaledVector(axis,.70);
      hip.position.copy(h);torso.position.copy(chest);torso.quaternion.setFromUnitVectors(Y(),axis);collar.position.copy(neck);collar.quaternion.copy(torso.quaternion);head.position.copy(h).addScaledVector(axis,1.04);head.rotation.x=-p.lean;
      const color=C.avatars[scene.avatar||0];robeMat.color.set(color.color);for(const m of [hair,fringe,femaleHair])m.material.color.set(color.hair);femaleHair.visible=clip.visible=scene.gender==='female';
      mallet.visible=!!bellPose;const malletEnd=bellPose?V(0,bellPose.headY,bellPose.headZ):V(0,1.62,-.56),malletStart=V(0,1.15,-.18);if(bellPose){segment(malletShaft,malletStart,malletEnd);malletHead.position.copy(malletEnd);}
      broom.visible=sweeping;broom.rotation.y=scene.reduced?0:-.65+sweepStroke*1.2;
      broom.updateMatrix();
      for(const l of limbs){const s=l.sign,hipPoint=h.clone().add(V(s*.17,-.035,0));const ankle=V(s*.18,.095+(lamp?.heel||0)+Math.max(0,walk*s)*.09,tea?-.32*Math.max(0,Math.min(1,(1.1-p.hipY)/.28)):p.kneel*.74+walk*.13*s);const kneePoint=V(...P.solveJoint(hipPoint.toArray(),ankle.toArray(),.52,[0,0,-1]));
        segment(l.thigh,hipPoint,kneePoint);segment(l.calf,kneePoint,ankle);l.knee.position.copy(kneePoint);l.shoe.position.copy(ankle).add(V(0,-.02,p.kneel*.14-.09));
        const shoulder=h.clone().addScaledVector(axis,.53).add(V(s*.31,0,0));
        const rest=V(s*.43,p.hipY-.2,p.hipZ+walk*.23*s),clasp=V(s*.07,p.hipY+.42,p.hipZ-.40),reach=V(s*.31,.10,-.96);
        let hand=rest.lerp(clasp,p.clasp).lerp(reach,p.reach);if(off){const staticOff=scene.reduced?P.offering(kind,0):off;hand=V(s*.085,staticOff.handY,staticOff.handZ);if(!off.held&&ritePhase>.8)hand.lerp(V(s*.07,p.hipY+.42,p.hipZ-.40),(ritePhase-.8)/.2);}if(lamp)hand=V(s*.065,lamp.gripY,lamp.gripZ);if(tea)hand=s>0?V(tea.rx,tea.ry,tea.rz):V(tea.lx,tea.ly,tea.lz);if(bellPose)hand=malletStart.clone().lerp(malletEnd,s<0?.32:.61).add(V(s*.055,0,0));if(sweeping)hand=broomTop.clone().lerp(broomBottom,s<0?.20:.48).applyMatrix4(broom.matrix);const elbow=V(...P.solveJoint(shoulder.toArray(),hand.toArray(),.46,[s,-.2,.2]));
        segment(l.armUpper,shoulder,elbow);segment(l.sleeve,shoulder,shoulder.clone().lerp(elbow,.63));segment(l.fore,elbow,hand);segment(l.foreSleeve,elbow,elbow.clone().lerp(hand,.88));l.hand.position.copy(hand);
      }
      heldTeaKettle.visible=!!tea&&tea.kettle;heldTeaCup.visible=!!tea&&tea.cup;tableKettle.visible=!tea?.kettle;tableCup.visible=!tea?.cup;teaStream.visible=!!tea&&tea.pouring&&!scene.reduced;if(tea){heldTeaKettle.position.set(tea.rx,tea.ry,tea.rz);heldTeaKettle.rotation.z=tea.tilt;heldTeaCup.position.set(tea.lx,tea.ly-.03,tea.lz);teaStream.position.set(.0,1.18,-.64);}
      carriedLantern.visible=!!lamp&&lamp.held;if(lamp){carriedLantern.position.set(0,lamp.gripY-.91,lamp.gripZ);carriedPaper.color.set(C.lanternColors[lampAction.color].color);carriedPaper.emissive.copy(carriedPaper.color);}
      heldFlowers.visible=kind==='flowers'&&off.held;heldIncense.visible=kind==='incense'&&off.held;
      if(off){const held=scene.reduced?P.offering(kind,0):off;heldFlowers.position.set(0,held.handY-.13,held.handZ);heldIncense.position.set(0,held.handY,held.handZ);}
      placedFlowers.visible=scene.activities.includes('flowers')||(kind==='flowers'&&off.placed);plantedIncense.visible=scene.activities.includes('incense')||(kind==='incense'&&off.placed);
      const flowerColor=id=>id==='cúc'?'#e3c16c':id==='huệ'?'#f0ead5':'#e2a9b6';for(const m of heldFlowers.userData.petals)m.material.color.set(scene.flowerColor?({pink:'#d58da8',white:'#f5eed7',gold:'#e2be68'}[scene.flowerColor]):flowerColor(scene.flowerType));for(const m of placedFlowers.userData.petals)m.material.color.set((kind==='flowers'&&off.placed?scene.flowerColor:scene.offeringColor)?({pink:'#d58da8',white:'#f5eed7',gold:'#e2be68'}[kind==='flowers'&&off.placed?scene.flowerColor:scene.offeringColor]):flowerColor(kind==='flowers'&&off.placed?scene.flowerType:scene.offering));
      phaseTag.textContent=tea?tea.stage:lamp?lamp.stage:bellPose?(scene.bellRunning||scene.demoBellTime!==undefined?bellPose.stage:'Sẵn sàng đánh chuông'):off?off.stage:scene.pose==='bow'?P.sample(phase).stage:scene.bowReady?'Sẵn sàng hành lễ':scene.sweepPending?'Quét nhẹ · gom lá vào giỏ':'';
      nameTag.textContent=scene.name||'Khách ghé chùa';const np=actor.localToWorld(head.position.clone().add(V(0,.68,0))).project(camera);nameTag.style.transform=`translate(-50%,-100%) translate(${(np.x*.5+.5)*scene.width}px,${(-np.y*.5+.5)*scene.height}px)`;nameTag.hidden=!scene.playing||np.z>1;
    }
    const visitors=[],visitorMaterials=new Map();let visitorSignature='';
    const together=document.createElement('button');together.type='button';together.className='companions-count';together.hidden=true;together.onclick=()=>scene.openCompanionMenu?.();canvas.parentElement.append(together);
    function visitorMaterial(color){if(!visitorMaterials.has(color))visitorMaterials.set(color,new T.MeshStandardMaterial({color,roughness:.88}));return visitorMaterials.get(color);}
    function makeVisitor(v,i){
      const node=group(v.space==='hall'?hall:grounds),rig=group(node),palette=C.avatars[v.avatar],part=(parent,kind,args,color,x=0,y=0,z=0,scale)=>{const m=mesh(parent,kind,args,color,x,y,z,scale);m.material=visitorMaterial(color);return m;};
      const hips=part(rig,'SphereGeometry',[.30,10,8],palette.color),chest=part(rig,'SphereGeometry',[.37,10,8],palette.color,0,0,0,[1,1.18,.7]),head=group(rig);
      part(head,'SphereGeometry',[.40,12,10],'#e8bb96',0,0,0,[1,1.06,.94]);part(head,'SphereGeometry',[.407,12,10],palette.hair,0,.17,.035,[1,.77,.97]);
      if(v.gender==='female'){part(head,'SphereGeometry',[.40,12,10],palette.hair,0,-.08,.17,[1.06,1.05,.75]);part(head,'SphereGeometry',[.06,8,6],'#d6b96f',.37,0,-.08);}
      for(const sign of [-1,1])part(head,'SphereGeometry',[.03,8,6],'#433a32',sign*.14,-.01,-.367);
      const limbs=[];for(const sign of [-1,1]){const arm=part(rig,'CylinderGeometry',[.10,.12,1,8],palette.color),fore=part(rig,'CylinderGeometry',[.08,.10,1,8],palette.color),hand=part(rig,'SphereGeometry',[.085,8,6],'#e8bb96'),thigh=part(rig,'CylinderGeometry',[.13,.15,1,8],'#727f84'),calf=part(rig,'CylinderGeometry',[.11,.13,1,8],'#727f84'),shoe=part(rig,'SphereGeometry',[.15,8,6],'#5c5142',0,0,0,[.75,.55,1.4]);limbs.push({sign,arm,fore,hand,thigh,calf,shoe});}
      const broom=group(rig),top=V(.25,1.65,-.28),bottom=V(.65,.08,-.95);beam(broom,top,bottom,.025,'#927046');for(let k=0;k<7;k++)beam(broom,bottom.clone().add(V((k-3)*.015,.16,.04)),bottom.clone().add(V((k-3)*.045,0,-.10)),.017,'#c4a56a');
      const cushion=box(node,.85,.035,1.35,'#9fae7d',0,.01,.25);
      const incense=group(rig);cylinder(incense,.021,.021,.72,'#9e5735',0,.16,0);ball(incense,.035,'#e6a25e',0,.53,0);incense.visible=false;
      const planted=v.space==='hall'?group(burner,(i-1)*.16,.90,0):null;if(planted){cylinder(planted,.021,.021,.72,'#9e5735',0,.36,0);ball(planted,.032,'#e6a25e',0,.73,0);planted.visible=false;}
      const label=document.createElement('button');label.type='button';label.className='companion-name'+(v.resident?' resident':'');label.textContent=v.name;label.setAttribute('aria-label',v.resident?'Chào '+v.name:'Điều khiển nhân vật '+v.name);label.onclick=()=>v.resident?scene.greetCompanion?.(v.id):root.TempleAuth?.switchTo(v.id);canvas.parentElement.append(label);
      node.position.copy(pos(v.x,v.y));node.position.y=.09;node.rotation.y=v.heading;
      return {node,rig,hips,chest,head,limbs,broom,cushion,label,v,index:i,incense,planted,floor:.09,pose:{sit:0,greet:0,sweep:0,hipY:1.1,hipZ:0,lean:0,clasp:0,reach:0,kneel:0}};
    }
    function animateVisitor(visitor,v,dt){
      const {node,hips,chest,head,limbs,broom,cushion,pose}=visitor,blend=scene.reduced?1:1-Math.exp(-dt*5),t=v.gait;
      for(const key of ['sit','greet','sweep'])pose[key]+=((!scene.reduced&&(v.action===key||(key==='greet'&&v.action==='prayer'))?1:0)-pose[key])*blend;
      const turn=Math.atan2(Math.sin(v.heading-node.rotation.y),Math.cos(v.heading-node.rotation.y));node.rotation.y+=turn*blend;node.position.copy(pos(v.x,v.y));node.position.y=.09;
      const walking=!scene.reduced&&v.action==='walk',stride=walking?Math.sin(t*5):0,ritual=!scene.reduced&&(v.action==='bow'||v.action==='incense'),off=v.action==='incense'&&!scene.reduced?P.offering('incense',v.ritualPhase||0):null;
      const target=v.action==='bow'&&!scene.reduced?P.sample(v.ritualPhase||0):{hipY:1.10-pose.sit*.43,hipZ:pose.sit*.10,lean:pose.sweep*(.10+Math.sin(t*2.3)*.05)+pose.greet*.07,clasp:pose.greet,reach:0,kneel:pose.sit};
      if(off){target.lean=off.lean;target.clasp=0;}
      for(const k of ['hipY','hipZ','lean','clasp','reach','kneel'])pose[k]+=(target[k]-pose[k])*(ritual?1:blend);
      const hip=V(0,pose.hipY,pose.hipZ),axis=V(0,Math.cos(pose.lean),-Math.sin(pose.lean));
      const onMat=v.space==='hall'&&Math.abs(v.x-750)<64&&v.y>528&&v.y<699;visitor.floor+=((onMat?.24:.09)-visitor.floor)*blend;node.position.y=visitor.floor;
      if(off)node.position.z-=off.move;
      hips.position.copy(hip);chest.position.copy(hip).addScaledVector(axis,.37);chest.quaternion.setFromUnitVectors(Y(),axis);head.position.copy(hip).addScaledVector(axis,1.04);head.rotation.x=-pose.lean;
      cushion.visible=pose.sit>.1&&!onMat;broom.visible=pose.sweep>.03;broom.rotation.y=-.25+Math.sin(t*2.3)*.32;broom.updateMatrix();
      const offset=(visitor.index-1)*.16*Math.max(0,Math.min(1,((v.ritualPhase||0)-.36)/.14));
      visitor.incense.visible=!!off&&off.held;if(off)visitor.incense.position.set(offset,off.handY,off.handZ);if(visitor.planted)visitor.planted.visible=!!v.incensePlaced;
      for(const l of limbs){const sign=l.sign,h=hip.clone().add(V(sign*.17,-.035,0)),ankle=V(sign*.18,.095+Math.max(0,stride*sign)*.09,pose.kneel*.74+stride*.16*sign),knee=V(...P.solveJoint(h.toArray(),ankle.toArray(),.52,[0,0,-1]));segment(l.thigh,h,knee);segment(l.calf,knee,ankle);l.shoe.position.copy(ankle).add(V(0,-.02,pose.kneel*.14-.09));
        const shoulder=hip.clone().addScaledVector(axis,.53).add(V(sign*.31,0,0)),hand=V(sign*.43,hip.y-.18,hip.z+stride*.18*sign);hand.lerp(V(sign*.17,hip.y+.1,-.24),pose.sit);hand.lerp(V(sign*.065,hip.y+.42,hip.z-.40),pose.clasp);hand.lerp(V(sign*.31,.10,-.96),pose.reach);hand.lerp(V(.25,1.65,-.28).lerp(V(.65,.08,-.95),sign<0?.20:.48).applyMatrix4(broom.matrix),pose.sweep);
        if(off){hand.set(sign*.085+offset,off.handY,off.handZ);if(!off.held&&v.ritualPhase>.8)hand.lerp(V(sign*.07,hip.y+.42,hip.z-.40),(v.ritualPhase-.8)/.2);}
        const elbow=V(...P.solveJoint(shoulder.toArray(),hand.toArray(),.46,[sign,-.2,.2]));segment(l.arm,shoulder,elbow);segment(l.fore,elbow,hand);l.hand.position.copy(hand);
      }
    }

    function updateVisitors(now,dt){
      const inside=scene.space==='hall',raw=(inside?scene.hallCompanionStates:scene.companionStates)||[],signature=JSON.stringify(raw.map(v=>[v.id,v.name,v.avatar,v.gender,v.resident,v.space]));
      if(signature!==visitorSignature){visitorSignature=signature;for(const v of visitors){v.node.parent?.remove(v.node);v.planted?.parent?.remove(v.planted);v.label.remove();}visitors.length=0;raw.forEach((v,i)=>visitors.push(makeVisitor(v,i)));}
      const visible=scene.playing&&(inside||(!scene.area&&!scene.sweeping)),quietHall=inside&&(scene.ritual||scene.bowReady||scene.meditating||scene.hallBellReady);
      together.hidden=!visible||quietHall||!visitors.length;together.textContent=(inside?'Cùng điện · ':'Cùng sân · ')+(visitors.length+1)+' nhân vật';together.title='Mở sinh hoạt đồng hành, chào hỏi hoặc chuyển tài khoản.';
      const occupied=[];if(visible){const main=actor.localToWorld(V(0,2.72,0)).project(camera);occupied.push({x:(main.x*.5+.5)*scene.width,y:(-main.y*.5+.5)*scene.height});}
      for(let i=0;i<visitors.length;i++){const visitor=visitors[i],v=raw[i];visitor.node.visible=visible;if(!visible){visitor.label.hidden=true;continue;}animateVisitor(visitor,v,dt);visitor.label.title=(root.TemplePresence?.actionNames[v.action]||'Nghỉ chân')+' · '+(v.resident?'Bấm để chào':'Bấm để chuyển điều khiển');visitor.label.setAttribute('data-action',v.action);const projected=visitor.node.localToWorld(V(0,2.72-visitor.pose.sit*.43,0)).project(camera);visitor.label.hidden=quietHall||projected.z>1||Math.abs(projected.x)>.95||Math.abs(projected.y)>.9;const lx=Math.max(60,Math.min(scene.width-60,(projected.x*.5+.5)*scene.width));let ly=(-projected.y*.5+.5)*scene.height;for(let attempt=0;attempt<12&&occupied.some(p=>Math.abs(p.x-lx)<(scene.width<761?112:150)&&Math.abs(p.y-ly)<48);attempt++)ly-=48;visitor.label.hidden=visitor.label.hidden||ly<95;if(!visitor.label.hidden)occupied.push({x:lx,y:ly});visitor.label.style.left=lx+'px';visitor.label.style.top=ly+'px';}
      canvas.setAttribute('data-companion-count',String(raw.length));canvas.setAttribute('data-companion-actions',raw.map(v=>v.action).join(','));
    }
    function updateDecor(now){
      const windy=scene.weather==='wind',treeLeafCount=scene.width<761?32:64,yardLeafCount=scene.width<761?(windy?12:6):(windy?24:12),leafCount=treeLeafCount+yardLeafCount;fallingLeaves.count=leafCount;
      fallingLeaves.visible=!scene.reduced&&!scene.sweeping&&scene.space!=='hall';if(fallingLeaves.visible){const time=now*(windy?.000055:.000075);for(let i=0;i<leafCount;i++){const tree=mapleTrees[i%mapleTrees.length],phase=(time+i*.173)%1,a=i*2.39996;
        if(i>=treeLeafCount){leafDummy.position.set(-12+((i*3.17+time*(windy?6:3))%24),.12+(1-phase)*2.6,-.1+(i*1.73)%11);}
        else leafDummy.position.set(tree.x+Math.sin(a)*.8+Math.sin(phase*5+a)*.28+phase*(windy?.8:.5),.08+(1-phase)*(tree.height+.75),tree.z+Math.cos(a)*.9+phase*(windy?.55:.38));
        leafDummy.rotation.set(Math.sin(phase*8+a)*.65,a+phase*(windy?2:3),Math.cos(phase*6+a)*.5);leafDummy.scale.setScalar((windy?.075:.075)+(i%4)*.018);leafDummy.updateMatrix();fallingLeaves.setMatrixAt(i,leafDummy.matrix);}fallingLeaves.instanceMatrix.needsUpdate=true;}
      if(leavesRef!==scene.leaves){for(const m of leafObjects)grounds.remove(m);leafObjects.length=0;leavesRef=scene.leaves;for(const l of scene.leaves){const p=pos(l.x,l.y);const m=group(grounds,p.x,.11,p.z);const leaf=new T.Mesh(mapleGeometry,mat(l.color));leaf.scale.setScalar(.26);leaf.receiveShadow=true;m.add(leaf);beam(m,V(0,.012,.10),V(0,.012,-.20),.009,'#81633b');m.rotation.y=l.angle;leafObjects.push(m);}}
      basket.visible=scene.sweeping||scene.leaves.length>0;const collected=scene.leaves.filter(l=>l.collected&&now-l.sweptAt>=1000).length;basketLeaves.children.forEach((m,i)=>m.visible=i<collected);
      leafObjects.forEach((m,i)=>{const l=scene.leaves[i],t=l.collected?Math.max(0,Math.min(1,(now-l.sweptAt-180)/820)):0;const origin=pos(l.x,l.y);m.visible=!l.collected||t<1;m.position.copy(origin).lerp(basket.position,t);m.position.y=.11+Math.sin(t*Math.PI)*.65+t*.53;m.rotation.y=l.angle+t*3;m.scale.setScalar(1-t*.25);});
      const sig=JSON.stringify(scene.lotuses.map(l=>[l.slot,l.stage,l.growth,l.color]));if(sig!==lotusSignature){lotusSignature=sig;for(const m of lotusObjects)lake.remove(m);lotusObjects.length=0;for(const l of scene.lotuses)lotusObjects.push(growingLotus(l,now));}
      const care=scene.lotusAction,t=care?Math.max(0,Math.min(1,(now-care.at)/care.duration)):0;careFx.visible=!!care;
      if(care){careFx.position.copy(lotusSlots[care.slot]);careRings.forEach((r,i)=>{const phase=(t*3+i/3)%1;r.material.color.set(care.kind==='sun'?'#e8c276':'#ecf4da');r.scale.setScalar(scene.reduced?2:1+phase*3);r.material.opacity=scene.reduced?.35:(1-phase)*.65;});careDrops.forEach((m,i)=>{m.visible=care.kind==='water';const phase=(t*3+i/7)%1;m.position.set(Math.sin(i*2.4)*.23,scene.reduced?.25:(1-phase)*1.15,Math.cos(i*2.4)*.23);});seedDrop.visible=care.kind==='seed';seedDrop.position.y=scene.reduced?.04:Math.max(.02,1.15*(1-Math.min(1,t*1.8))**2);}
      lotusFocus.visible=Number.isInteger(scene.lotusSelected);if(lotusFocus.visible){const s=lotusSlots[scene.lotusSelected];lotusFocus.position.set(s.x,.065,s.z);}
      lotusObjects.forEach(m=>{const d=m.userData,harvesting=care?.slot===d.slot&&care.kind==='harvest',lift=harvesting&&!scene.reduced?Math.sin(t*Math.PI/2)*.8:0;const opening=d.growth===4?1:care?.slot===d.slot&&care.kind==='bloom'?t:0;for(const {mesh:p,a,inner}of d.petals){const spread=.04+opening*(inner?.14:.26);p.position.set(Math.sin(a)*spread,.67+(1-opening)*.12+lift,Math.cos(a)*spread);p.rotation.set(Math.cos(a)*opening*1.2,0,-Math.sin(a)*opening*1.2);}if(d.center){d.center.visible=opening>.5;d.center.position.y=.67+lift;}if(d.growth>0&&!scene.reduced)m.rotation.z=Math.sin(now*.0012+d.slot)*.025;});
      koi.forEach((f,i)=>{const a=(scene.reduced?i:now*.00013+i*2.1),r=1.85+i*.14;f.position.set(Math.sin(a)*r,-.02,Math.cos(a)*r);f.rotation.y=a+Math.PI/2;});
      const bt=(now-scene.bellAt)/1000;bellSwing.rotation.x=bt>=0&&bt<5&&!scene.reduced?Math.sin(bt*10)*.055*Math.exp(-bt*.8):0;bellRoof.visible=scene.area!=='bell'&&!scene.bellReady;bellPosts.forEach(p=>p.mesh.visible=!p.front||bellRoof.visible);impactRings.children.forEach((r,i)=>{const t=bt-i*.18;r.visible=t>=0&&t<1&&!scene.reduced;r.scale.setScalar(1+Math.max(0,t)*4);r.material.opacity=Math.max(0,.65*(1-t));});
      if(scene.space==='hall'){
        const smokeTime=scene.reduced?0:now*.000085;
        for(const {cloud,positions,colors,layer}of smoke){for(let i=0;i<24;i++){const phase=(i/24+smokeTime+layer*.13)%1,j=i*3,height=phase*2.6,fade=Math.sin(phase*Math.PI);
          positions[j]=(i%3-1)*.24+Math.sin(phase*9+i*.8)*(.025+height*.085)+height*.08;positions[j+1]=1.59+height;positions[j+2]=Math.cos(phase*7+i)*(.035+height*.045);
          colors[j]=colors[j+1]=colors[j+2]=fade*(scene.activities.includes('incense')?1:.9);}
          cloud.geometry.attributes.position.needsUpdate=true;cloud.geometry.attributes.color.needsUpdate=true;}
        const ringTime=(now-(scene.hallBellAt??-1e5))/1000;hallBellSwing.rotation.x=ringTime>=0&&ringTime<5&&!scene.reduced?Math.sin(ringTime*10)*.06*Math.exp(-ringTime*.8):0;
        hallBellWaves.children.forEach((r,i)=>{const t=ringTime-i*.2;r.visible=t>=0&&t<1.3&&!scene.reduced;r.scale.setScalar(1+Math.max(0,t)*2.6);r.material.opacity=Math.max(0,.5*(1-t/1.3));});
      }
    }
    function resize(){const b=canvas.getBoundingClientRect();scene.width=Math.max(1,b.width);scene.height=Math.max(1,b.height);renderer.setSize(scene.width,scene.height,false);camera.aspect=scene.width/scene.height;camera.updateProjectionMatrix();}
    new ResizeObserver(resize).observe(canvas);resize();camera.position.copy(camGoal);camera.lookAt(aim);
    function courtyardView(){
      // Fit actual roofs and walkways, rather than an empty box above every corner.
      // Turn along the garden on portrait screens so all five destinations remain visible.
      const portrait=camera.aspect<.8,center=V(0,.7,1.5),direction=(portrait?V(.28,.96,.01):V(.06,.60,.80)).normalize(),right=V().crossVectors(Y(),direction).normalize(),up=V().crossVectors(direction,right).normalize(),tan=Math.tan(camera.fov*Math.PI/360);let distance=12;
      const points=[];for(const x of [-12.5,12.5])for(const z of [-8.4,11.5])points.push(V(x,0,z));
      for(const x of [-6.36,6.36])for(const z of [-8.83,-1.37])points.push(V(x,5.62,z));
      for(const x of [-5.46,5.46])for(const z of [-7.85,-2.35])points.push(V(x,8.77,z));
      for(const x of [-10.1,-5.8])for(const z of [-6,-2])points.push(V(x,4.4,z));
      for(const x of [-3,3])for(const z of [10.4,12.7])points.push(V(x,4.1,z));
      for(const p of points){const d=p.sub(center),depth=d.dot(direction);distance=Math.max(distance,depth+Math.abs(d.dot(right))/(tan*camera.aspect*.96),depth+Math.abs(d.dot(up))/(tan*(portrait?.76:.92)));}
      aimGoal.copy(center);camGoal.copy(center).addScaledVector(direction,distance);
    }
    function render(now,moving=false){
      const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;const inside=scene.playing&&scene.space==='hall',portrait=scene.width/scene.height<.8;
      hall.visible=inside;grounds.visible=!inside;warm.visible=inside;atmosphere(now,dt,inside);gate.visible=scene.area!=='yard'&&!scene.sweeping;guide.visible=gate.visible;
      const overview=scene.playing&&!inside&&!scene.sweeping&&!scene.area;world.fog.near=overview?100:36;world.fog.far=overview?190:75;const fov=overview?50:45;if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
      const ritual=inside&&(scene.bowReady||scene.pose==='bow');
      if(inside){camGoal.set(portrait?7.3:8.8,portrait?11:9.4,portrait?20.8:13.8);aimGoal.set(0,1.65,-.45);if(portrait&&!ritual){const player=pos(scene.player.x,scene.player.y);camGoal.x+=player.x*.85;aimGoal.x=player.x*.8;aimGoal.z+=Math.max(-2,Math.min(3,player.z))*.25;}if(ritual){camGoal.set(portrait?5.7:6.9,portrait?8.2:6.5,portrait?17.4:11.5);aimGoal.set(0,1.02,-.55);}}
      else if(scene.sweeping){const center=pos(640,625);aimGoal.copy(center).add(V(0,.3,0));camGoal.copy(center).add(V(portrait?2:4,portrait?15:11,portrait?17:12));}
      else if(overview){courtyardView();}
      else if(scene.playing&&scene.area){const p=pos(scene.player.x,scene.player.y);camGoal.copy(p).add(V(portrait?5:6,portrait?10:8,portrait?12:9));aimGoal.copy(p).add(V(0,.5,-1));}
      else {camGoal.set(portrait?25:18,portrait?35:23,portrait?35:25);aimGoal.set(0,0,0);}
      if(!inside&&scene.playing&&scene.area==='bell'&&scene.bellReady){camGoal.set(portrait?-12.2:-12.6,portrait?6:4.3,portrait?3:-.6);aimGoal.set(-7.98,1.1,-3.35);}
      if(!inside&&scene.playing&&scene.area==='pond'){aimGoal.set(8.0,0,portrait?2.2:1.1);camGoal.set(portrait?6:4.5,portrait?10.8:7.8,portrait?12.8:10.0);if(Number.isInteger(scene.lotusSelected)){aimGoal.set(portrait?7.4:9.0,.1,portrait?4.8:1.2);camGoal.set(portrait?3:4.2,portrait?14.5:6.0,portrait?18.5:8);}}
      if(overview&&scene.focusLanterns){aimGoal.set(5.5,1.35,7.1);camGoal.set(portrait?9.7:12.5,portrait?11:8.5,portrait?22:17.2);}
      if(overview&&scene.lanternHang?.stage==='walk'){const p=pos(scene.player.x,scene.player.y);aimGoal.copy(p).add(V(0,1.2,0));camGoal.copy(p).add(V(portrait?3:3.5,portrait?4.5:3.7,portrait?8:6));}
      if(overview&&(scene.lanternHang?.stage==='hang'||scene.lanternReveal)){const goal=scene.lanternHang?.goal||scene.lanternReveal.goal,p=pos(goal.x,goal.y);aimGoal.copy(p).add(V(0,1.3,-.35));camGoal.copy(p).add(V(portrait?6.5:4.8,portrait?4.3:3.4,portrait?-3.8:-2.8));}
      if(overview&&scene.tea){const p=scene.tea.stage==='walk'?pos(scene.player.x,scene.player.y):teaPoint;aimGoal.copy(p).add(V(0,.9,-.2));camGoal.copy(p).add(V(portrait?3.3:3.6,portrait?3.8:3.1,portrait?-6.3:-4.7));}
      if(prevArea!==scene.space+scene.area){const first=prevArea===null;prevArea=scene.space+scene.area;if(first){camera.position.copy(camGoal);aim.copy(aimGoal);}}
      if(inside&&scene.hallBellReady){camGoal.set(portrait?-1.7:-3.4,portrait?10.4:6.4,portrait?17.5:9.8);aimGoal.set(portrait?1.1:2.0,1.35,-1.85);}
      if(inside&&scene.ritualKind==='incense'){camGoal.set(portrait?4.4:5.0,portrait?7.1:5.2,portrait?11.5:6.3);aimGoal.set(0,1.4,-2.45);}if(inside&&scene.ritualKind==='flowers'){camGoal.set(portrait?-1.8:-1.1,portrait?7.3:5.3,portrait?8.7:4.15);aimGoal.set(-6.25,1.25,-1.7);}
      if(inside&&scene.meditating){camGoal.set(portrait?11.5:11,portrait?9.5:7.5,portrait?18:13);aimGoal.set(portrait?4.8:4.3,.9,2.5);}
      const blend=scene.reduced?1:1-Math.exp(-dt*3.2);camera.position.lerp(camGoal,blend);aim.lerp(aimGoal,blend);camera.lookAt(aim);camera.updateMatrixWorld();
      zoneLabels.forEach(({z,node})=>{node.hidden=!overview||!!scene.tea||!!scene.lanternHang||!!scene.lanternReveal;if(overview){const p=pos(z.x,z.y);if(z.id==='temple')p.set(0,9.15,-5.1);else p.y=z.id==='bell'?4.6:1.1;p.project(camera);node.style.left=Math.max(48,Math.min(scene.width-48,(p.x*.5+.5)*scene.width))+'px';node.style.top=Math.max(100,Math.min(scene.height-110,(-p.y*.5+.5)*scene.height))+'px';}});trail.forEach((m,i)=>{const point=scene.path[Math.min(scene.path.length-1,Math.floor(i*scene.path.length/40))];m.visible=overview&&!!point;if(m.visible){const p=pos(point.x,point.y);m.position.set(p.x,.1,p.z);}});
      actor.visible=scene.playing;animateActor(now,moving,dt);updateDecor(now);updateWishLanterns(now);updateWeather(now,dt,inside,overview);updateVisitors(now,dt);renderer.render(world,camera);canvas.setAttribute('data-view',overview?'courtyard':scene.bellReady?'bell':inside?'hall':'area');canvas.setAttribute('data-renderer','webgl');canvas.setAttribute('data-tea-stage',scene.tea?.stage||'idle');canvas.setAttribute('data-lantern-stage',scene.lanternHang?.stage||'idle');canvas.setAttribute('data-lantern-phase',String(scene.lanternHang?.phase||0));canvas.setAttribute('data-draw-calls',String(renderer.info.render.calls));
    }
    const ray=new T.Raycaster(),plane=new T.Plane(Y(),0);
    function fromScreen(x,y){const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,-(y-b.top)/b.height*2+1),camera);const p=V();if(!ray.ray.intersectPlane(plane,p))return {...scene.player};return {x:p.x*60+750,y:p.z*60+525};}
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();status.textContent='Đồ họa đang tạm dừng · tải lại trang để tiếp tục';});
    function pickLantern(x,y){if(!wishGarden.visible)return null;const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,-(y-b.top)/b.height*2+1),camera);return ray.intersectObjects(wishObjects.map(v=>v.body),false)[0]?.object.userData.lanternId||null;}
    return {scene,render,resize,fromScreen,pickLantern};
  };
})(window);
