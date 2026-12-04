from pathlib import Path
p=Path('dist/core.js');s=p.read_text(encoding='utf-8').replace("return {version:1,profile:","return {version:1,saveRevision:0,profile:").replace("    s.started=raw.started===true;","    s.saveRevision=Number.isSafeInteger(raw.saveRevision)&&raw.saveRevision>=0?raw.saveRevision:0;\n    s.started=raw.started===true;")
a=s.index('  function load(storage)');b=s.index('  function walkable(',a)
s=s[:a]+'''  function load(storage){
    const valid=[];let failed=false;for(const key of [KEY,KEY+'-backup'])try{const data=storage.getItem(key);if(data)valid.push({state:sanitize(JSON.parse(data)),key});}catch{failed=true;}
    valid.sort((a,b)=>b.state.saveRevision-a.state.saveRevision);if(valid.length)return {state:valid[0].state,existing:true,warning:valid[0].key!==KEY?'Đã khôi phục hồ sơ từ bản lưu dự phòng.':''};
    return {state:fresh(),existing:false,warning:failed?'Không đọc được bản lưu. Bạn có thể khôi phục tệp sao lưu trong Cài đặt.':''};
  }
  function save(storage,state){state.saveRevision=Math.max(Date.now(),(state.saveRevision||0)+1);const data=JSON.stringify(state);let saved=false;for(const key of [KEY,KEY+'-backup'])try{storage.setItem(key,data);saved=true;}catch{}return saved;}
''' +s[b:];p.write_text(s,encoding='utf-8')
p=Path('dist/app.js');s=p.read_text(encoding='utf-8').replace('storage=window.localStorage;', 'storage=window.TempleStorage?.store||window.localStorage;')
s=s.replace("state.profile.name=C.cleanName(name);chooseAvatar();", "state.profile.name=C.cleanName(name);persist();chooseAvatar();")
s=s.replace("window.addEventListener('pagehide',persist);", "window.addEventListener('pagehide',persist);window.addEventListener('beforeunload',persist);")
s=s.replace("    body.append(el('h3','','Bắt đầu lại')", '''    body.append(el('h3','','Lưu & khôi phục'),p('Hồ sơ và tiến độ tự lưu sau mỗi thay đổi và khi rời game. Khi mở bằng Choi-ngay.cmd, game còn giữ bản lưu trên máy.'));
    body.append(btn('Tải bản sao lưu',()=>{persist();const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='an-nhien-backup.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'button'));
    const restore=el('input');restore.type='file';restore.accept='.json,application/json';restore.setAttribute('aria-label','Chọn tệp sao lưu');restore.addEventListener('change',async()=>{const file=restore.files?.[0];if(!file)return;try{if(file.size>2000000)throw Error('large');const imported=C.sanitize(JSON.parse(await file.text()));confirmDelete('Khôi phục hồ sơ “'+imported.profile.name+'” sẽ thay thế tiến độ hiện tại. Bạn có thể tải bản sao lưu trước khi tiếp tục.',()=>{state=imported;summaryAt=0;stopSweep();sync();persist();closeModal();home();toast('Đã khôi phục hồ sơ. Bấm Tiếp tục để vào game.');},'Khôi phục');}catch{toast('Tệp sao lưu không hợp lệ. Hãy chọn tệp JSON được xuất từ game.');}restore.value='';});body.append(restore);
    body.append(el('h3','','Bắt đầu lại')''')
p.write_text(s,encoding='utf-8')
p=Path('dist/index.html');s=p.read_text(encoding='utf-8').replace('<script src="app.js"></script>','<script src="storage.js"></script><script src="boot.js"></script>').replace('<div id="toast"','<div id="save-status" class="save-status" role="status"></div>\n  <div id="toast"');p.write_text(s,encoding='utf-8')
Path('dist/boot.js').write_text("(async()=>{await TempleStorage.prepare();const s=document.createElement('script');s.src='app.js';document.body.append(s);})();\n",encoding='utf-8')
Path('dist/storage.js').write_text('''/* Local mirror plus the private loopback server's durable save. No external service. */
(function(root){
 const C=root.TempleCore,memory=new Map();let local=null,localOK=false,disk=false,diskError=false,pending=0,queue=Promise.resolve();
 try{local=root.localStorage;const key=C.KEY+'-probe';local.setItem(key,'1');local.removeItem(key);localOK=true;}catch{}
 function paint(){const el=document.getElementById('save-status');if(el)el.textContent=diskError?'Chưa lưu được trên máy · hãy tải bản sao lưu':pending?'Đang lưu…':disk?'Đã lưu trên máy':localOK?'Tự lưu trong trình duyệt':'Không lưu được · hãy tải bản sao lưu';}
 async function send(data){const res=await fetch('/api/save',{method:'PUT',headers:{'Content-Type':'application/json','X-Temple-Save':'1'},body:data,keepalive:true});if(!res.ok)throw Error('save');}
 const store={getItem(key){try{const value=local?.getItem(key);if(value!==null&&value!==undefined)return value;}catch{}return memory.get(key)||null;},setItem(key,value){memory.set(key,value);let wrote=false;try{if(local){local.setItem(key,value);wrote=true;}}catch{localOK=false;}if(key===C.KEY&&disk){pending++;paint();queue=queue.catch(()=>{}).then(()=>send(value)).then(()=>{diskError=false;},()=>{diskError=true;}).finally(()=>{pending--;paint();});}paint();if(!wrote&&!disk)throw Error('storage-unavailable');}};
 async function prepare(){
  if(root.location.protocol!=='file:')try{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3000);let res;try{res=await fetch('/api/save',{signal:controller.signal,cache:'no-store'});}finally{clearTimeout(timer);}if(res.ok){const raw=await res.json();disk=true;if(raw){const remote=C.sanitize(raw),browser=C.load(store);if(!browser.existing||remote.saveRevision>=browser.state.saveRevision){for(const k of [C.KEY,C.KEY+'-backup']){memory.set(k,JSON.stringify(remote));try{local?.setItem(k,JSON.stringify(remote));}catch{}}}}}else if(res.status!==404)diskError=true;
  }catch{diskError=true;}
  paint();
 }
 root.TempleStorage={store,prepare,flush:()=>queue};
})(window);
''',encoding='utf-8')
p=Path('dist/ui3d.css');p.write_text(p.read_text(encoding='utf-8')+'\n.save-status{position:fixed;right:16px;bottom:6px;z-index:9;font-size:10px;color:#65745c;background:#faf7eed9;padding:4px 8px;border-radius:7px;max-width:320px;pointer-events:none}@media(max-width:760px){.save-status{top:64px;bottom:auto;right:8px;max-width:190px;font-size:9px}}\n',encoding='utf-8')
