/* Account saves use the local backend; guest saves remain separate in this browser. */
(function(root){
 const C=root.TempleCore,memory=new Map();let local=null,localOK=false,disk=false,diskError=false,pending=0,queue=Promise.resolve(),frozen=false,failed=false,latest='';
 const auth={available:false,user:null,accounts:[],required:false,canMigrate:false,hasAccounts:false,error:null};
 const keyFor=key=>auth.user?key+'-account-'+auth.user.id:key;
 try{local=root.localStorage;const key=C.KEY+'-probe';local.setItem(key,'1');local.removeItem(key);localOK=true;}catch{}
 function paint(){const el=document.getElementById('save-status');if(el)el.textContent=diskError?'Chưa đồng bộ · giữ bản trên trình duyệt':pending?'Đang lưu…':disk?'Đã lưu trên máy':localOK?'Khách · lưu trên trình duyệt':'Không lưu được · hãy tải bản sao lưu';}
 function lock(){frozen=true;root.location.hash='#dang-nhap';root.location.reload();}
 async function send(data){const res=await fetch('/api/save',{method:'PUT',headers:{'Content-Type':'application/json','X-Temple-Save':'1','X-Temple-Account':auth.user?.id||'guest'},body:data,keepalive:new TextEncoder().encode(data).byteLength<60000});if(res.status===401||res.status===409)lock();if(!res.ok)throw Error('save');}
 const store={
  getItem(key){if(memory.has(key))return memory.get(key);try{return local?.getItem(keyFor(key))||null;}catch{return null;}},
  setItem(key,value){if(frozen||auth.error)return;memory.set(key,value);let wrote=false;try{if(local){local.setItem(keyFor(key),value);wrote=true;}}catch{localOK=false;}
   if(key===C.KEY&&disk){latest=value;pending++;paint();const job=send(value).then(()=>{if(latest===value){diskError=false;failed=false;}},()=>{if(latest===value){diskError=true;failed=true;}}).finally(()=>{pending--;paint();});queue=Promise.allSettled([queue,job]).then(()=>{});}
   paint();if(!wrote&&!disk)throw Error('storage-unavailable');
  }
 };
 function mirror(state){const data=JSON.stringify(state);for(const key of [C.KEY,C.KEY+'-backup']){memory.set(key,data);try{local?.setItem(keyFor(key),data);}catch{}}}
 async function prepare(){
  if(root.location.protocol!=='file:')try{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);let res;
   try{
    const session=await fetch('/api/auth/session',{signal:controller.signal,cache:'no-store'});
    if(session.ok)Object.assign(auth,await session.json());else if(session.status!==404)throw Error('auth');
    // Once accounts exist, the shared legacy disk save is private. Guests use their own browser.
    if(auth.available&&!auth.user&&!auth.canMigrate){paint();return;}
    res=await fetch('/api/save',{signal:controller.signal,cache:'no-store',headers:auth.user?{'X-Temple-Account':auth.user.id}:{}});
   }finally{clearTimeout(timer);}
   if(res.ok){
    const raw=await res.json();disk=true;const browser=C.load(store);
    if(raw){const remote=C.sanitize(raw);if(!browser.existing||remote.saveRevision>=browser.state.saveRevision)mirror(remote);
     else if(auth.user){mirror(browser.state);C.save(store,browser.state);}
    }else if(auth.user&&!browser.existing)mirror(C.fresh());
   }else if(res.status!==404)throw Error('save');
  }catch{diskError=true;auth.error='Chưa kết nối được máy chủ. Hãy kiểm tra Choi-ngay.cmd rồi thử lại; tài khoản và tiến độ đã lưu vẫn được giữ.';}
  paint();
 }
 function snapshot(){return C.load(store).state;}
 function guestSnapshot(){if(!auth.user)return snapshot();try{const primary=local?.getItem(C.KEY),backup=local?.getItem(C.KEY+'-backup');return C.load({getItem:key=>key===C.KEY?primary:backup}).state;}catch{return C.fresh();}}
 function hasProgress(s){return !!s&&(s.started||s.profile.name!=='Khách ghé chùa'||s.activities.length||s.visits.length||s.lanternDraft?.text||s.wishLanterns?.length||s.wishes.length||s.reflections.length||s.lotuses.length||s.peaceEntries?.length||s.meditations?.length);}
 function clearAccount(){if(auth.user)for(const key of [C.KEY,C.KEY+'-backup'])try{local?.removeItem(keyFor(key));}catch{}memory.clear();}
 root.TempleStorage={store,prepare,auth,snapshot,guestSnapshot,hasProgress,lock,flush:()=>queue,
  status:()=>({pending,failed:failed||diskError,disk,guest:!auth.user}),
  async freeze(){frozen=true;await queue;if(failed||diskError){frozen=false;throw Error('Chưa đồng bộ được tiến độ. Phiên vẫn được giữ. Hãy thử lưu lại hoặc tải bản sao lưu trước khi đăng xuất.');}},
  resume(){frozen=false;},clearAccount,
  useGuest(){auth.user=null;auth.error=null;disk=false;diskError=false;failed=false;frozen=false;memory.clear();paint();},
  clearGuest(){if(!auth.user)memory.clear();for(const key of [C.KEY,C.KEY+'-backup'])try{local?.removeItem(key);}catch{}}
 };
})(window);
