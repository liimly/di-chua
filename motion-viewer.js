(function(){
 const engine=TempleWorld.makeWorld(document.getElementById('world')),s=engine.scene;
 Object.assign(s,{playing:true,space:'hall',area:'temple',player:{x:750,y:630},gender:'female',avatar:1,name:'An Nhiên',pose:'bow',bowReady:true,demoPhase:0});
 let playing=false,start=0,mode='bow';
 const stages={bow:[['1 · Chắp tay',.06],['2 · Quỳ xuống',.32],['3 · Đặt tay',.46],['4 · Phủ phục',.59],['5 · Nâng người',.77],['6 · Đứng dậy',.90],['7 · Hoàn tất',1]],incense:[['1 · Cầm hương',0],['2 · Nâng hương',.34],['3 · Đưa tay',.50],['4 · Cắm hương',.68],['5 · Buông tay',.76],['6 · Trở về',1]],bell:[['1 · Cầm dùi',0],['2 · Bước tới',.16],['3 · Lấy đà',.2875],['4 · Chạm chuông',.3625],['5 · Thu dùi',.52],['6 · Trở về',.70],['7 · Lắng nghe',.95]],flowers:[['1 · Cầm hoa',0],['2 · Nâng hoa',.36],['3 · Đưa hoa',.54],['4 · Đặt hoa',.68],['5 · Buông tay',.76],['6 · Trở về',1]]};
 const nav=document.querySelector('nav'),modes=document.getElementById('motion-modes');
 function phase(t){if(mode==='bow')s.demoPhase=t;else if(mode==='bell'){s.demoBellTime=t*4000;s.bellAt=performance.now()-(t*4000-1450);}else s.demoRitePhase=t;}
 function setMode(value){document.getElementById('viewer-location').textContent=value==='bell'?'Gác chuông An Nhiên':'Chánh điện An Nhiên';mode=value;playing=false;delete s.demoPhase;delete s.demoRitePhase;delete s.demoBellTime;s.bellReady=value==='bell';s.space=value==='bell'?'grounds':'hall';s.area=value==='bell'?'bell':'temple';s.ritualKind=value==='bow'||value==='bell'?null:value;s.pose=value==='bow'?'bow':'prayer';s.bowReady=value==='bow';s.riteRunning=value!=='bow';s.flowerType='sen';s.activities=[];s.player=value==='bell'?{x:355,y:380}:value==='flowers'?{x:425,y:455}:value==='incense'?{x:750,y:455}:{x:750,y:630};phase(0);nav.replaceChildren();
  const play=document.createElement('button');play.textContent='▶ Phát động tác';play.onclick=()=>{playing=true;start=performance.now();phase(0);};nav.append(play);
  for(const [label,t]of stages[value]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{playing=false;phase(t);nav.querySelectorAll('button').forEach(n=>n.classList.toggle('selected',n===b));};nav.append(b);}
  modes.querySelectorAll('button').forEach(n=>n.classList.toggle('selected',n.dataset.mode===value));
 }
 for(const [id,label]of [['bow','Lạy Phật'],['incense','Thắp hương'],['flowers','Dâng hoa'],['bell','Đánh chuông']]){const b=document.createElement('button');b.dataset.mode=id;b.textContent=label;b.onclick=()=>setMode(id);modes.append(b);}
 setMode('bow');function loop(now){if(playing){const t=Math.min(1,(now-start)/(mode==='bow'?TemplePoses.DURATION:TemplePoses.RITE_DURATION[mode]));phase(t);if(t===1)playing=false;}engine.render(now,false);requestAnimationFrame(loop);}requestAnimationFrame(loop);
})();
