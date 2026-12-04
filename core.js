/* State and navigation are DOM-independent so saving and game rules can be checked in Node. */
(function (root) {
  'use strict';
  const KEY = 'an-nhien-journey-v1';
  const W = 1500, H = 1325;
  const avatars = [{name:'Áo lam dịu',color:'#8e9b9e',hair:'#3d302b'}, {name:'Áo lam khói',color:'#7d898c',hair:'#292b29'}, {name:'Áo lam bạc',color:'#a6b0b0',hair:'#533a2b'}, {name:'Áo lam xanh',color:'#879ca4',hair:'#292c33'}];
  const zones = [
    {id:'gate', name:'Cổng tam quan', sub:'Bắt đầu bằng một lời chào', x:750,y:1206, symbol:'gate'},
    {id:'yard', name:'Sân chùa', sub:'Quét lá, để lòng nhẹ hơn',x:475,y:650,symbol:'leaf'},
    {id:'temple',name:'Chính điện',sub:'Gửi gắm những điều trong lòng',x:750,y:416,symbol:'lotus'},
    {id:'pond',name:'Hồ sen',sub:'Gieo một hạt biết ơn',x:1035,y:675,symbol:'water'},
    {id:'bell',name:'Gác chuông',sub:'Lắng nghe một tiếng ngân',x:271,y:380,symbol:'bell'}
  ];
  const obstacles = [
    {x:433,y:70,w:634,h:300}, {x:161,y:190,w:225,h:148},
    {x:1071,y:431,w:336,h:320,ellipse:true},
    {x:608,y:1205,w:20,h:20}, {x:872,y:1205,w:20,h:20},
    {x:184,y:486,w:84,h:84,ellipse:true}, {x:920,y:196,w:68,h:68,ellipse:true},
    {x:1250,y:210,w:72,h:72,ellipse:true}, {x:255,y:745,w:70,h:70,ellipse:true}, {x:358,y:956,w:94,h:51}
  ];
  const hall={name:'Chính điện',spawn:{x:750,y:825},bounds:{left:140,top:165,right:1360,bottom:970},obstacles:[
    {x:475,y:175,w:550,h:165},{x:690,y:350,w:120,h:55},
    {x:225,y:365,w:145,h:70},{x:1130,y:475,w:155,h:88},
    {x:270,y:615,w:150,h:65},{x:1130,y:725,w:150,h:48},{x:952,y:351,w:76,h:52},
    ...[390,680].flatMap(y=>[230,1225].map(x=>({x,y,w:44,h:44,ellipse:true})))
  ],stations:[
    {id:'incense',name:'Trước bàn thờ Phật',label:'Thắp hương',sub:'Một nén hương, một thiện ý',symbol:'incense',x:750,y:455},
    {id:'flowers',name:'Bàn dâng hoa',label:'Dâng hoa',sub:'Gửi một chút hương sắc',symbol:'flower',x:425,y:455},
    {id:'wish',name:'Bàn viết lời nguyện',label:'Viết lời nguyện',sub:'Gửi gắm những điều trong lòng',symbol:'pen',x:1060,y:575},
    {id:'reflection',name:'Góc nhìn lại',label:'Sám hối',sub:'Nhìn lại với lòng bao dung',symbol:'heart',x:365,y:730},
    {id:'bow',name:'Chiếu lạy Phật',label:'Lạy Phật',sub:'Chắp tay cùng một tâm ý lành',symbol:'bow',x:750,y:630},
    {id:'quiet',name:'Góc tĩnh tâm',label:'Ngồi tĩnh tâm',sub:'Ở lại cùng ánh nến',symbol:'lotus',x:1070,y:815},
    {id:'hallBell',name:'Chuông trong điện',label:'Thỉnh chuông',sub:'Một tiếng ngân giữa hương trầm',symbol:'bell',x:990,y:465},
    {id:'exit',name:'Lối ra sân chùa',label:'Ra sân chùa',sub:'Trở về với nắng và cây',symbol:'gate',x:750,y:935}
  ]};
  const activityNames = {tea:'Nghỉ bên chén trà',meditation:'Thiền có hướng dẫn',hallBell:'Thỉnh chuông trong chính điện',welcome:'Lời chào ở cổng',sweep:'Quét lá sân chùa',flowers:'Dâng hoa',incense:'Thắp hương',wish:'Viết lời nguyện',reflection:'Khoảng lặng sửa mình',bow:'Lạy Phật',quiet:'Ngồi tĩnh tâm trong chính điện',lotus:'Trồng sen biết ơn',breath:'Thở chậm',bell:'Lắng nghe tiếng chuông'};
  const cleanText = (v,n=1200)=> typeof v==='string'?Array.from(v.trim()).slice(0,n).join(''):'';
  const cleanName = v=>cleanText(typeof v==='string'?v.replace(/\s+/gu,' '):'',24)||'Khách ghé chùa';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const lanternColors={gold:{name:'Vàng ấm',color:'#e8bd72'},rose:{name:'Hồng dịu',color:'#d89b9b'},jade:{name:'Xanh an lành',color:'#9bbba5'}};
  const lanternGarden={x:1080,y:1075};
  const lanternSlot=slot=>({x:930+(slot%6)*60,y:900+Math.floor(slot/6)*110});
  function fresh(){return {version:1,saveRevision:0,profile:{name:'Khách ghé chùa',avatar:0,gender:'male'},started:false,visits:[],activities:[],mood:'',wishLanterns:[],lanternDraft:null,wishes:[],lotuses:[],lotusBasket:[],lotusOfferings:[],offeringColor:null,reflections:[],peaceEntries:[],meditations:[],settings:{muted:true,music:.35,effects:.65,reduced:false,sidebar:true,companionsAuto:true,timeMode:'auto',timeOfDay:'day',weather:'clear'},offering:'sen',area:null,space:'grounds',player:{x:750,y:1175},groundsPlayer:{x:750,y:1175},summarySeen:false};}
  function sanitize(raw){
    if(!raw||typeof raw!=='object'||raw.version!==1) throw new Error('invalid-save');
    const s=fresh();
    s.profile={name:cleanName(raw.profile?.name),avatar:clamp(Math.trunc(Number(raw.profile?.avatar)||0),0,3),gender:raw.profile?.gender==='female'?'female':'male'};
    s.saveRevision=Number.isSafeInteger(raw.saveRevision)&&raw.saveRevision>=0?raw.saveRevision:0;
    s.started=raw.started===true;
    s.visits=[...new Set(Array.isArray(raw.visits)?raw.visits.filter(v=>zones.some(z=>z.id===v)):[])];
    s.activities=[...new Set(Array.isArray(raw.activities)?raw.activities.filter(v=>Object.hasOwn(activityNames,v)):[])];
    s.mood=cleanText(raw.mood,40);s.summarySeen=raw.summarySeen===true;
    s.lanternDraft=raw.lanternDraft&&cleanText(raw.lanternDraft.text,500)?{text:cleanText(raw.lanternDraft.text,500),color:Object.hasOwn(lanternColors,raw.lanternDraft.color)?raw.lanternDraft.color:'gold'}:null;
    s.wishLanterns=(Array.isArray(raw.wishLanterns)?raw.wishLanterns:[]).filter(v=>v&&cleanText(v.id,80)&&cleanText(v.text,500)&&Number.isInteger(v.slot)&&v.slot>=0&&v.slot<12).slice(0,12).map(v=>({id:cleanText(v.id,80),text:cleanText(v.text,500),slot:v.slot,color:Object.hasOwn(lanternColors,v.color)?v.color:'gold',at:Number.isFinite(Date.parse(v.at))?cleanText(v.at,40):'',visibility:'private'})).filter((v,i,a)=>a.findIndex(n=>n.id===v.id||n.slot===v.slot)===i);
    for(const k of ['wishes','reflections']) s[k]=(Array.isArray(raw[k])?raw[k]:[]).filter(v=>v&&typeof v==='object'&&cleanText(v.text)).slice(-100).map((v,i)=>({id:cleanText(v.id,80)||'restored-'+i,text:cleanText(v.text),at:cleanText(v.at,40)}));
    s.lotuses=(Array.isArray(raw.lotuses)?raw.lotuses:[]).filter(v=>v&&Number.isInteger(v.slot)&&v.slot>=0&&v.slot<6).slice(0,6).map(v=>{const growth=Number.isInteger(v.growth)?clamp(v.growth,0,4):(v.stage===2?4:0);return {id:cleanText(v.id,80),slot:v.slot,text:cleanText(v.text),stage:growth===4?2:1,growth,color:['pink','white','gold'].includes(v.color)?v.color:'pink'};}).filter((v,i,a)=>a.findIndex(t=>t.slot===v.slot)===i);
    const flowers=items=>(Array.isArray(items)?items:[]).filter(v=>v&&cleanText(v.id,80)&&['pink','white','gold'].includes(v.color)).slice(-100).map(v=>({id:cleanText(v.id,80),color:v.color,text:cleanText(v.text),slot:clamp(Math.trunc(Number(v.slot)||0),0,5),at:cleanText(v.at,40),offeredAt:cleanText(v.offeredAt,40)})).filter((v,i,a)=>a.findIndex(t=>t.id===v.id)===i);
    s.lotusOfferings=flowers(raw.lotusOfferings);s.lotusBasket=flowers(raw.lotusBasket).filter(v=>!s.lotusOfferings.some(n=>n.id===v.id));
    s.offeringColor=['pink','white','gold'].includes(raw.offeringColor)?raw.offeringColor:null;
    s.peaceEntries=(Array.isArray(raw.peaceEntries)?raw.peaceEntries:[]).filter(v=>v&&cleanText(v.id,80)&&validDiaryDate(v.date)).slice(-100).map(v=>({id:cleanText(v.id,80),date:v.date,mood:['calm','okay','tired','busy','sad'].includes(v.mood)?v.mood:'okay',gratitude:cleanText(v.gratitude),text:cleanText(v.text),at:cleanText(v.at,40)})).filter((v,i,a)=>(v.gratitude||v.text)&&a.findIndex(t=>t.id===v.id)===i);
    s.meditations=(Array.isArray(raw.meditations)?raw.meditations:[]).filter(v=>v&&cleanText(v.id,80)&&[60,180,300].includes(v.seconds)&&Number.isFinite(Date.parse(v.at))).slice(-100).map(v=>({id:cleanText(v.id,80),seconds:v.seconds,at:cleanText(v.at,40)})).filter((v,i,a)=>a.findIndex(t=>t.id===v.id)===i);
    const st=raw.settings||{};s.settings={muted:st.muted!==false,music:clamp(Number.isFinite(st.music)?st.music:.35,0,1),effects:clamp(Number.isFinite(st.effects)?st.effects:.65,0,1),reduced:st.reduced===true,sidebar:st.sidebar!==false,companionsAuto:st.companionsAuto!==false,weather:['clear','rain','mist','wind'].includes(st.weather)?st.weather:'clear',timeMode:st.timeMode==='manual'?'manual':'auto',timeOfDay:['day','dawn','sunset','night'].includes(st.timeOfDay)?st.timeOfDay:'day'};
    s.offering=['sen','cúc','huệ'].includes(raw.offering)?raw.offering:'sen';
    s.area=zones.some(z=>z.id===raw.area)?raw.area:null;
    s.space=raw.space==='hall'?'hall':'grounds';
    if(s.space==='hall'){s.player={...hall.spawn};s.groundsPlayer={x:750,y:430};}
    if(Number.isFinite(raw.player?.x)&&Number.isFinite(raw.player?.y)&&walkable(raw.player.x,raw.player.y,14,s.space)) s.player={x:raw.player.x,y:raw.player.y};
    if(Number.isFinite(raw.groundsPlayer?.x)&&Number.isFinite(raw.groundsPlayer?.y)&&walkable(raw.groundsPlayer.x,raw.groundsPlayer.y))s.groundsPlayer={x:raw.groundsPlayer.x,y:raw.groundsPlayer.y};
    return s;
  }
  function load(storage){
    const valid=[];let failed=false;for(const key of [KEY,KEY+'-backup'])try{const data=storage.getItem(key);if(data)valid.push({state:sanitize(JSON.parse(data)),key});}catch{failed=true;}
    valid.sort((a,b)=>b.state.saveRevision-a.state.saveRevision);if(valid.length)return {state:valid[0].state,existing:true,warning:valid[0].key!==KEY?'Đã khôi phục hồ sơ từ bản lưu dự phòng.':''};
    return {state:fresh(),existing:false,warning:failed?'Không đọc được bản lưu. Bạn có thể khôi phục tệp sao lưu trong Cài đặt.':''};
  }
  function save(storage,state){state.saveRevision=Math.max(Date.now(),(state.saveRevision||0)+1);const data=JSON.stringify(state);let saved=false;for(const key of [KEY,KEY+'-backup'])try{storage.setItem(key,data);saved=true;}catch{}return saved;}
  function walkable(x,y,r=14,space='grounds'){
    const b=space==='hall'?hall.bounds:{left:65,top:95,right:W-65,bottom:H-55};
    if(x<b.left+r||x>b.right-r||y<b.top+r||y>b.bottom-r) return false;
    return !(space==='hall'?hall.obstacles:obstacles).some(o=>o.ellipse?Math.pow((x-o.x-o.w/2)/(o.w/2+r),2)+Math.pow((y-o.y-o.h/2)/(o.h/2+r),2)<1:x>o.x-r&&x<o.x+o.w+r&&y>o.y-r&&y<o.y+o.h+r);
  }
  function move(p,dx,dy,space='grounds'){let x=p.x,y=p.y;if(walkable(x+dx,y,14,space))x+=dx;if(walkable(x,y+dy,14,space))y+=dy;return {x,y};}
  // Breadth-first grid navigation, with no diagonal corner-cutting.
  function route(start,goal,space='grounds'){
    const size=25, cols=W/size, rows=H/size;
    const cell=p=>({x:clamp(Math.round(p.x/size),0,cols-1),y:clamp(Math.round(p.y/size),0,rows-1)});
    const a=cell(start), b=cell(goal); if(!walkable(goal.x,goal.y,14,space))return [];
    const key=(x,y)=>y*cols+x, first=key(a.x,a.y), last=key(b.x,b.y), queue=[first], prev=new Map([[first,null]]);
    for(let i=0;i<queue.length;i++){const k=queue[i];if(k===last)break;const x=k%cols,y=Math.floor(k/cols);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,nk=key(nx,ny);if(nx<0||ny<0||nx>=cols||ny>=rows||prev.has(nk)||!walkable(nx*size,ny*size,14,space))continue;prev.set(nk,k);queue.push(nk);}}
    if(!prev.has(last))return [];
    const path=[];let k=last;while(k!==first){path.push({x:k%cols*size,y:Math.floor(k/cols)*size});k=prev.get(k);}path.reverse();path.push({x:goal.x,y:goal.y});return path;
  }
  function complete(s,id){if(!s.activities.includes(id))s.activities.push(id);}
  function hangLantern(s,text,color,id,at){
    if(typeof text!=='string'||!text.trim()||Array.from(text.trim()).length>500||!cleanText(id,80)||!Object.hasOwn(lanternColors,color)||s.wishLanterns.length>=12||s.wishLanterns.some(v=>v.id===id))return false;
    const slot=Array.from({length:12},(_,i)=>i).find(i=>!s.wishLanterns.some(v=>v.slot===i));
    s.wishLanterns.push({id:cleanText(id,80),text:text.trim(),color,slot,at,visibility:'private'});return true;
  }
  function visit(s,id){if(!s.visits.includes(id))s.visits.push(id);return s.visits.length===5;}
  function bowSession(target){return {target:clamp(Math.floor(Number(target)||1),1,108),count:0,busy:false,stopped:false};}
  function beginBow(b){if(b.busy||b.stopped||b.count>=b.target)return false;b.busy=true;return true;}
  function finishBow(b){if(!b.busy||b.stopped)return false;b.busy=false;b.count++;return true;}
  function stopBow(b){b.stopped=true;b.busy=false;}
  // Inventory changes happen only at the completion of an interruptible activity.
  function harvestLotus(s,plantId,id,at){const l=s.lotuses.find(n=>n.id===plantId);if(!l||l.growth!==4||!id||s.lotusBasket.length>=100||[...s.lotusBasket,...s.lotusOfferings].some(n=>n.id===id))return false;s.lotusBasket.push({id,color:l.color||'pink',text:l.text,slot:l.slot,at});l.growth=2;l.stage=1;return true;}
  function offerLotus(s,id,at){const i=s.lotusBasket.findIndex(n=>n.id===id);if(i<0)return false;const [flower]=s.lotusBasket.splice(i,1);s.lotusOfferings.push({...flower,offeredAt:at});s.lotusOfferings=s.lotusOfferings.slice(-100);s.offering='sen';s.offeringColor=flower.color;complete(s,'flowers');return true;}
  function validDiaryDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T12:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;}
  function meditationSession(seconds){return {seconds:[60,180,300].includes(seconds)?seconds:60,elapsed:0,paused:false,finished:false};}
  function advanceMeditation(m,ms){if(m.paused||m.finished||!Number.isFinite(ms)||ms<0)return false;m.elapsed=Math.min(m.seconds*1000,m.elapsed+ms);if(m.elapsed>=m.seconds*1000){m.finished=true;return true;}return false;}
  // Device local time; fixed seasonal bands, independent of progress timers.
  function daylightAt(date=new Date()){
    let hour=date.getHours()+date.getMinutes()/60+date.getSeconds()/3600;
    if(!Number.isFinite(hour))hour=12;
    const points=[[0,'night'],[5,'night'],[6,'dawn'],[7,'day'],[16,'day'],[17.5,'sunset'],[19,'night'],[24,'night']];
    let i=0;while(i<points.length-2&&hour>=points[i+1][0])i++;
    const a=points[i],b=points[i+1],mix=(hour-a[0])/(b[0]-a[0]);
    return {from:a[1],to:b[1],mix,timeOfDay:hour<5||hour>=19?'night':hour<7?'dawn':hour<16?'day':'sunset'};
  }
  root.TempleCore={lanternColors,lanternGarden,lanternSlot,hangLantern,KEY,W,H,avatars,zones,obstacles,hall,activityNames,fresh,sanitize,load,save,cleanName,cleanText,clamp,walkable,move,route,complete,visit,bowSession,beginBow,finishBow,stopBow,harvestLotus,offerLotus,validDiaryDate,meditationSession,advanceMeditation,daylightAt};
})(typeof window!=='undefined'?window:globalThis);
