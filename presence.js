/* Local companion simulation. Presentation only: no account progress is written. */
(function(root){
 const C=root.TempleCore;
 function layout(characters,activeId,player,limit=12){
  const seen=new Set(),slots=[];for(const y of [570,700,815,890])for(const x of [440,650,870,1010])if(C.walkable(x,y)&&Math.hypot(x-player.x,y-player.y)>75)slots.push({x,y});
  return (Array.isArray(characters)?characters:[]).filter(v=>v&&typeof v.id==='string'&&v.id!==activeId&&!seen.has(v.id)&&seen.add(v.id)).sort((a,b)=>a.id.localeCompare(b.id)).slice(0,Math.min(limit,slots.length)).map((v,i)=>({id:v.id,name:C.cleanName(v.name),avatar:C.clamp(Math.trunc(Number(v.avatar)||0),0,3),gender:v.gender==='female'?'female':'male',...slots[i]}));
 }
 const residents=[{id:'resident:an',name:'Bạn An',avatar:1,gender:'male',resident:true},{id:'resident:sen',name:'Bạn Sen',avatar:2,gender:'female',resident:true}];
 const actionNames={idle:'Nghỉ chân',walk:'Đi dạo',sit:'Ngồi tĩnh tâm',sweep:'Quét lá',greet:'Chắp tay chào',prayer:'Chắp tay hành lễ',incense:'Thắp hương',bow:'Lạy Phật'};
 const targets=[];for(const y of [550,650,760,875])for(const x of [450,620,860,1000])if(C.walkable(x,y))targets.push({x,y});
 function create(){
  let people=[],signature='';
  function sync(raw,activeId,player){
   const accountList=layout(raw,activeId,player),room=Math.max(0,12-accountList.length),sources=[...accountList,...residents.slice(0,room)],nextSignature=JSON.stringify(sources.map(v=>[v.id,v.name,v.avatar,v.gender]));
   if(signature===nextSignature)return people;signature=nextSignature;
   const old=new Map(people.map(v=>[v.id,v])),positions=layout(sources,null,player);people=positions.map((v,index)=>{const previous=old.get(v.id),resident=sources.find(n=>n.id===v.id)?.resident===true;return previous?Object.assign(previous,{name:v.name,avatar:v.avatar,gender:v.gender,resident}):{...v,resident,index,activity:resident?(index%2?'sit':'sweep'):'idle',action:resident?(index%2?'sit':'sweep'):'idle',remaining:6+index*.7,route:[],heading:Math.PI,gait:0,round:index,blocked:0,greeting:0};});return people;
  }
  function choose(v){
   const options=['walk','sit','walk','sweep','idle'];v.activity=options[v.round++%options.length];v.remaining=6+(v.index%4)*1.5;v.route=[];
   if(v.activity==='walk'){
    for(let i=0;i<targets.length;i++){const goal=targets[(v.round*5+v.index*3+i)%targets.length];if(Math.hypot(goal.x-v.x,goal.y-v.y)<90||people.some(n=>n!==v&&Math.hypot(n.x-goal.x,n.y-goal.y)<65))continue;const route=C.route(v,goal);if(route.length){v.route=route;break;}}
    if(!v.route.length){v.activity='idle';v.remaining=2;}
   }
  }
  function step(seconds,player,{paused=false,reduced=false,resting=false}={}){
   const dt=Math.max(0,Math.min(.1,Number(seconds)||0));
   if(paused)return people;
   for(const v of people){
    if(reduced){v.action='idle';continue;}
    v.gait+=dt;
    if(v.greeting>0){v.greeting=Math.max(0,v.greeting-dt);v.action='greet';v.heading=Math.atan2(player.x-v.x,player.y-v.y)+Math.PI;continue;}
    if(resting){v.action='idle';continue;}
    if(v.activity==='walk'&&v.route.length){
     while(v.route.length&&Math.hypot(v.route[0].x-v.x,v.route[0].y-v.y)<.5)v.route.shift();const next=v.route[0];if(!next){v.activity='idle';v.remaining=1.5;v.action='idle';continue;}const distance=Math.hypot(next.x-v.x,next.y-v.y);
     const amount=Math.min(distance,dt*34),x=v.x+(next.x-v.x)/distance*amount,y=v.y+(next.y-v.y)/distance*amount;
     const blocked=!C.walkable(x,y)||Math.hypot(x-player.x,y-player.y)<72||people.some(n=>n!==v&&Math.hypot(x-n.x,y-n.y)<49);
     if(blocked){v.blocked+=dt;v.action='idle';if(v.blocked>2){v.activity='idle';v.remaining=1+v.index*.1;v.route=[];v.blocked=0;}continue;}
     v.heading=Math.atan2(v.x-x,v.y-y);v.x=x;v.y=y;v.blocked=0;v.action='walk';
    }else{v.remaining-=dt;if(v.remaining<=0)choose(v);v.action=v.activity;}
   }return people;
  }
  function greet(id){let count=0;for(const v of people)if(!id||v.id===id){v.greeting=3.6;v.action='greet';count++;}return count;}
  return {sync,step,greet,get people(){return people;}};
 }
 // A shared ceremonial turn keeps the burner and central cushion free of overlapping residents.
 const hallResidents=[
  {id:'hall:truc',name:'Bạn Trúc',avatar:3,gender:'female',x:485,y:600},
  {id:'hall:lien',name:'Bạn Liên',avatar:2,gender:'female',x:1040,y:690},
  {id:'hall:tam',name:'Bạn Tâm',avatar:1,gender:'male',x:485,y:830}
 ];
 function createHall(){
  const people=hallResidents.map((v,index)=>({...v,home:{x:v.x,y:v.y},index,resident:true,space:'hall',action:['sit','prayer','idle'][index],remaining:2+index*3,route:[],stage:'rest',elapsed:0,ritualPhase:0,gait:0,heading:0,greeting:0,blocked:0,incensePlaced:false,completed:{incense:0,bow:0}}));
  const stations={incense:C.hall.stations.find(s=>s.id==='incense'),bow:C.hall.stations.find(s=>s.id==='bow')};
  let active=null,turn=0;
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  // Re-plan around bodies as well as furniture; use a bounded 25px grid, with no corner cutting.
  function route(v,goal,player){
   const size=25,cols=60,key=(x,y)=>y*cols+x,start={x:Math.round(v.x/size),y:Math.round(v.y/size)},end={x:Math.round(goal.x/size),y:Math.round(goal.y/size)};
   const first=key(start.x,start.y),last=key(end.x,end.y),queue=[first],prev=new Map([[first,null]]);
   const free=(x,y)=>C.walkable(x,y,18,'hall')&&(distance({x,y},player)>64||(distance(v,player)<64&&distance({x,y},player)>distance(v,player)+1))&&!people.some(n=>n!==v&&distance({x,y},n)<54);
   if(!C.walkable(goal.x,goal.y,18,'hall'))return [];
   for(let i=0;i<queue.length;i++){const k=queue[i];if(k===last)break;const x=k%cols,y=Math.floor(k/cols);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,nk=key(nx,ny);if(nx<0||nx>=60||ny<0||ny>=53||prev.has(nk)||!free(nx*size,ny*size))continue;prev.set(nk,k);queue.push(nk);}}
   if(!prev.has(last))return [];const result=[];let k=last;while(k!==first){result.push({x:k%cols*size,y:Math.floor(k/cols)*size});k=prev.get(k);}result.reverse();result.push({x:goal.x,y:goal.y});return result;
  }
  function travel(v,destination,player){v.stage='to-'+destination;v.destination=destination;v.goal=destination==='home'?v.home:stations[destination];v.route=route(v,v.goal,player);v.blocked=0;v.elapsed=0;v.ritualPhase=0;}
  function finish(v){v.stage='rest';v.action='prayer';v.heading=0;v.remaining=8;v.route=[];v.ritualPhase=0;active=null;turn=(v.index+1)%people.length;}
  function step(seconds,player,{paused=false,reduced=false,resting=false,reserved=false,quiet=false}={}){
   if(paused)return people;const dt=Math.max(0,Math.min(.1,Number(seconds)||0));
   const blockedStation=Object.values(stations).some(s=>distance(player,s)<125);
   if(active&&(reserved||blockedStation||resting||reduced)&&active.destination!=='home')travel(active,'home',player);
   for(const v of people){
    if(reduced){v.action='idle';continue;}
    if(quiet&&!(reserved&&v===active&&v.destination==='home'))continue;
    v.gait+=dt;
    // Complete a rite before answering a greeting; held props and contact poses stay consistent.
    if(v.greeting>0&&!['incense','bow'].includes(v.stage)){v.greeting=Math.max(0,v.greeting-dt);v.action='greet';v.heading=Math.atan2(player.x-v.x,player.y-v.y)+Math.PI;continue;}
    if(resting){v.action='idle';continue;}
    if(v.stage.startsWith('to-')){
     while(v.route.length&&distance(v,v.route[0])<.5)v.route.shift();
     if(!v.route.length){
      if(distance(v,v.goal)<1){if(v.destination==='home'){finish(v);continue;}v.stage=v.destination;v.action=v.stage;v.elapsed=0;v.ritualPhase=0;v.heading=0;continue;}
      v.blocked-=dt;v.action='idle';if(v.blocked<=0){v.route=route(v,v.goal,player);v.blocked=1;}continue;
     }
     const next=v.route[0],d=distance(v,next),amount=Math.min(d,dt*38),point={x:v.x+(next.x-v.x)/d*amount,y:v.y+(next.y-v.y)/d*amount};
     if(!C.walkable(point.x,point.y,18,'hall')||(distance(point,player)<64&&distance(point,player)<=distance(v,player))||people.some(n=>n!==v&&distance(point,n)<50)){v.action='idle';v.blocked+=dt;if(v.blocked>1){v.route=route(v,v.goal,player);v.blocked=0;}continue;}
     v.blocked=0;v.heading=Math.atan2(v.x-point.x,v.y-point.y);v.x=point.x;v.y=point.y;v.action='walk';continue;
    }
    if(v.stage==='incense'||v.stage==='bow'){
     v.action=v.stage;v.heading=0;v.elapsed+=dt;const duration=v.stage==='incense'?6.2:7.8;v.ritualPhase=Math.min(1,v.elapsed/duration);
     if(v.stage==='incense'&&v.ritualPhase>=.71)v.incensePlaced=true;
     if(v.elapsed+1e-8>=duration){v.completed[v.stage]++;travel(v,v.stage==='incense'?'bow':'home',player);v.action='prayer';}continue;
    }
    v.heading=0;v.remaining-=dt;v.action=['sit','prayer','idle'][Math.floor(v.gait/9+v.index)%3];
   }
   const next=people[turn];if(!active&&!reserved&&!quiet&&!blockedStation&&!reduced&&!resting&&next.remaining<=0&&next.greeting<=0){active=next;travel(next,'incense',player);}
   return people;
  }
  function greet(id){let count=0;for(const v of people)if(!id||v.id===id){v.greeting=3.6;if(!['incense','bow'].includes(v.stage))v.action='greet';count++;}return count;}
  return {step,greet,get people(){return people;}};
 }
 root.TemplePresence={layout,create,createHall,actionNames};if(typeof module!=='undefined')module.exports=root.TemplePresence;
})(typeof window!=='undefined'?window:globalThis);
