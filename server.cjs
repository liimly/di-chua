// Private loopback server with durable, separate saves for local accounts.
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
require('./dist/core.js');const C=globalThis.TempleCore;
const DATA_DIR=process.env.TEMPLE_DATA_DIR||path.join(process.env.LOCALAPPDATA||path.join(os.homedir(),'.local','share'),'DiChuaOnline');
function createServer({dataDir=DATA_DIR}={}){
 const base=path.join(__dirname,'dist'),savePath=path.join(dataDir,'save.json');let writing=Promise.resolve();
 function transact(fn){if(!fn)return writing.catch(()=>{});const job=writing.catch(()=>{}).then(fn);writing=job;return job;}
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
 async function readSave(target=savePath){let invalid=false;const valid=[];for(const file of [target,target+'.backup'])try{valid.push(C.sanitize(JSON.parse(await fs.readFile(file,'utf8'))));}catch(e){if(e.code!=='ENOENT')invalid=true;}valid.sort((a,b)=>b.saveRevision-a.saveRevision);if(valid.length)return valid[0];if(invalid)throw Error('invalid-save');return null;}
 const profilePath=id=>path.join(dataDir,'profiles',id+'.json');
 async function writeSave(target,state){const previous=await readSave(target);if(previous&&previous.saveRevision>state.saveRevision)return;await fs.mkdir(path.dirname(target),{recursive:true});if(previous)await fs.writeFile(target+'.backup',JSON.stringify(previous),'utf8');await fs.writeFile(target+'.tmp',JSON.stringify(state),'utf8');await fs.rename(target+'.tmp',target);}
 const auth=require('./auth.cjs').createAuth({dataDir,transact,readProfile:id=>readSave(profilePath(id)),writeProfile:(id,state)=>writeSave(profilePath(id),state),C});
 return http.createServer(async(req,res)=>{
  const host=req.headers.host,expected='127.0.0.1:'+req.socket.localPort;
  function json(status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value));}
  if(host!==expected&&host!=='localhost:'+req.socket.localPort)return json(403,{error:'host'});
  const url=new URL(req.url,'http://'+host);
  const validOrigin=()=>req.headers.origin==='http://'+host&&req.headers['x-temple-save']==='1'&&req.headers['content-type']?.startsWith('application/json');
  async function readBody(max=2000000){const chunks=[];let size=0;for await(const part of req){size+=part.length;if(size>max){const e=Error('Dữ liệu quá lớn.');e.status=413;throw e;}chunks.push(part);}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{const e=Error('Dữ liệu không hợp lệ.');e.status=400;throw e;}}
  if(await auth.handle(req,res,url,json,readBody,validOrigin))return;
  if(url.pathname==='/api/health'){const info={app:'di-chua-online',version:require('./package.json').version,multiAccount:true,courtyardPresence:true};try{await require('./storage-health.cjs').checkStorage(dataDir);return json(200,{...info,storageWritable:true});}catch(e){return json(503,{...info,storageWritable:false,error:require('./storage-health.cjs').storageMessage(e)||'Không ghi được dữ liệu game.'});}}
  if(url.pathname==='/api/save'){
   try{
    async function target(){const context=await auth.context(req);if(context.hasAccounts&&!context.user){const e=Error('Hãy đăng nhập để mở tiến độ tài khoản. Chế độ khách lưu riêng trong trình duyệt.');e.status=401;throw e;}const scope=req.headers['x-temple-account'];if(context.user&&((req.method==='PUT'&&scope!==context.user.id)||(scope&&scope!==context.user.id))){const e=Error('Tài khoản đã thay đổi. Hãy mở lại game.');e.status=409;throw e;}return context.user?profilePath(context.user.id):savePath;}
    if(req.method==='GET'){await transact();return json(200,await readSave(await target()));}
    if(req.method!=='PUT')return json(405,{error:'method'});
    if(!validOrigin())return json(403,{error:'origin'});
    const body=await readBody();let state;try{state=C.sanitize(body);}catch{return json(400,{error:'invalid-save'});}
    await transact(async()=>writeSave(await target(),state));return json(200,{saved:true,revision:state.saveRevision});
   }catch(e){const storageError=require('./storage-health.cjs').storageMessage(e);return json(e.status||(storageError?503:500),{error:e.status?e.message:storageError||'save-unavailable'});}
  }
  if(!['GET','HEAD'].includes(req.method))return json(405,{error:'method'});
  let file;try{file=path.resolve(base,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!file.startsWith(base+path.sep))return json(403,{error:'path'});}catch{return json(400,{error:'path'});}
  try{const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);}catch{return json(404,{error:'not-found'});}
 });
}
if(require.main===module){(async()=>{await require('./storage-health.cjs').checkStorage(DATA_DIR);const server=createServer();server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Cổng game đang được máy chủ khác sử dụng. Hãy đóng bản cũ rồi thử lại.':'Không khởi động được máy chủ game.');process.exitCode=1;});server.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log('Đi chùa online: http://127.0.0.1:'+server.address().port));})().catch(e=>{console.error(require('./storage-health.cjs').storageMessage(e)||'Không kiểm tra được nơi lưu dữ liệu. Hãy mở lại Choi-ngay.cmd.');process.exitCode=1;});}
module.exports={createServer,DATA_DIR};
