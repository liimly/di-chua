// Loopback-only accounts; passwords are scrypt hashes, sessions contain token digests.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),{promisify}=require('node:util');
const scrypt=promisify(crypto.scrypt),digest=value=>crypto.createHash('sha256').update(value).digest('hex'),rules=require('./dist/account-rules.js');
function fail(status,message,field){const e=Error(message);e.status=status;e.field=field;throw e;}
function createAuth({dataDir,transact,writeProfile,readProfile,C}){
 const file=path.join(dataDir,'accounts.json'),attempts=new Map();
 async function read(){let broken=false;for(const name of [file,file+'.backup'])try{const db=JSON.parse(await fs.readFile(name,'utf8'));if(db.version!==1||!Array.isArray(db.users)||!Array.isArray(db.sessions))throw Error('format');if(name!==file){db.sessions=[];db.devices=[];}return db;}catch(e){if(e.code!=='ENOENT')broken=true;}if(broken)fail(503,'Không đọc được tài khoản. Hãy giữ lại thư mục dữ liệu và thử mở lại game.');return {version:1,users:[],sessions:[]};}
 async function write(db){await fs.mkdir(dataDir,{recursive:true});const data=JSON.stringify(db);for(const suffix of ['', '.backup']){await fs.writeFile(file+suffix+'.tmp',data,{mode:0o600});await fs.rename(file+suffix+'.tmp',file+suffix);}}
 function token(req){return /(?:^|;\s*)temple_session=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1];}
 function identify(db,req){const raw=token(req),session=raw&&db.sessions.find(s=>s.token===digest(raw)&&s.expires>Date.now());return session&&db.users.find(u=>u.id===session.userId)||null;}
 const publicUser=u=>u?{id:u.id,displayName:u.displayName||u.username,username:u.username}:null;
 function deviceToken(req){return /(?:^|;\s*)temple_accounts=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1];}
 function device(db,req){const raw=deviceToken(req);return raw&&(db.devices||[]).find(d=>d.token===digest(raw)&&d.expires>Date.now());}
 function members(db,d){return (d?.accounts||[]).filter(a=>a.expires>Date.now()&&db.users.some(u=>u.id===a.userId));}
 function cookie(res,name,raw,maxAge){const value=name+'='+raw+'; HttpOnly; SameSite=Strict; Path=/'+(maxAge!==undefined?'; Max-Age='+maxAge:'');const current=res.getHeader('Set-Cookie');res.setHeader('Set-Cookie',[...(Array.isArray(current)?current:current?[current]:[]),value]);}
 function deviceCookie(res,raw,d){const persistent=d.accounts.filter(a=>a.remember);cookie(res,'temple_accounts',raw,persistent.length?Math.max(0,Math.ceil((Math.max(...persistent.map(a=>a.expires))-Date.now())/1000)):undefined);}
 async function context(req){const db=await read(),active=identify(db,req),ids=new Set(members(db,device(db,req)).map(a=>a.userId));if(active)ids.add(active.id);return {user:publicUser(active),accounts:[...ids].map(id=>publicUser(db.users.find(u=>u.id===id))),required:false,canMigrate:db.users.length===0,hasAccounts:db.users.length>0};}
 function session(db,user,req,res,remember,expires=Date.now()+(remember?7*86400000:12*3600000),deviceId){const old=token(req),raw=crypto.randomBytes(32).toString('hex');db.sessions=db.sessions.filter(s=>s.expires>Date.now()&&s.token!==(old&&digest(old))).slice(-99);db.sessions.push({token:digest(raw),userId:user.id,expires,...(deviceId?{device:deviceId}:{})});cookie(res,'temple_session',raw,remember?Math.max(0,Math.ceil((expires-Date.now())/1000)):undefined);}
 function addAccount(db,user,req,res,remember){
  let raw=deviceToken(req),d=device(db,req);db.devices=(db.devices||[]).filter(v=>v.expires>Date.now()).slice(-99);
  if(!d){raw=crypto.randomBytes(32).toString('hex');d={token:digest(raw),accounts:[]};db.devices.push(d);}
  if(!db.devices.includes(d))db.devices.push(d);
  d.accounts=members(db,d);const old=token(req),previous=db.sessions.find(s=>s.token===(old&&digest(old))&&s.expires>Date.now());
  if(previous&&!d.accounts.some(a=>a.userId===previous.userId))d.accounts.push({userId:previous.userId,expires:previous.expires,remember:previous.remember===true});
  const expires=Date.now()+(remember?7*86400000:12*3600000);d.accounts=d.accounts.filter(a=>a.userId!==user.id);d.accounts.push({userId:user.id,expires,remember});d.expires=Math.max(...d.accounts.map(a=>a.expires));
  session(db,user,req,res,remember,expires,d.token);deviceCookie(res,raw,d);
 }
 async function verify(user,password){const candidate=await scrypt(password,user?.salt||'00000000000000000000000000000000',64);return !!user&&crypto.timingSafeEqual(candidate,Buffer.from(user.hash,'hex'));}
 function guestProgress(body){if(body.confirmGuest!==true)fail(409,'Hãy xác nhận hành trình khách sẽ thay thế những gì trước khi tiếp tục.','progress');try{return C.sanitize(body.state);}catch{fail(400,'Tiến độ khách không hợp lệ.','progress');}}
 async function handle(req,res,url,json,readBody,validOrigin){
  if(!url.pathname.startsWith('/api/auth/'))return false;
  try{
   if(url.pathname==='/api/auth/presence'&&req.method==='GET'){
    await transact();const ctx=await context(req);
    if(!ctx.user)fail(401,'Hãy đăng nhập để xem các nhân vật cùng sân.');
    if(req.headers['x-temple-account']!==ctx.user.id)fail(409,'Tài khoản đã thay đổi. Hãy mở lại game.');
    const characters=await Promise.all(ctx.accounts.map(async user=>{const saved=await readProfile(user.id),profile=saved?.profile;return {id:user.id,name:profile?.name||user.displayName,avatar:profile?.avatar||0,gender:profile?.gender==='female'?'female':'male'};}));
    json(200,{activeId:ctx.user.id,accounts:ctx.accounts,characters});return true;
   }
   if(url.pathname==='/api/auth/session'&&req.method==='GET'){await transact();json(200,{available:true,...await context(req)});return true;}
   if(req.method!=='POST')fail(405,'Phương thức không hỗ trợ.');
   if(!validOrigin())fail(403,'Nguồn yêu cầu không hợp lệ.');
   const body=await readBody(2000000);if(!body||typeof body!=='object'||Array.isArray(body))fail(400,'Dữ liệu không hợp lệ.');
   const result=await transact(async()=>{
    const db=await read();
    if(['/api/auth/logout','/api/auth/logout-all'].includes(url.pathname)){
     const raw=token(req),d=device(db,req),active=identify(db,req),all=url.pathname.endsWith('/logout-all');
     db.sessions=db.sessions.filter(s=>s.token!==(raw&&digest(raw))&&!(d&&s.device===d.token&&(all||s.userId===active?.id)));
     cookie(res,'temple_session','',0);
     if(d){d.accounts=all?[]:members(db,d).filter(a=>a.userId!==active?.id);if(d.accounts.length){d.expires=Math.max(...d.accounts.map(a=>a.expires));deviceCookie(res,deviceToken(req),d);}else{db.devices=(db.devices||[]).filter(v=>v!==d);cookie(res,'temple_accounts','',0);}}
     await write(db);return {ok:true};
    }
    if(url.pathname==='/api/auth/switch'){
     const d=device(db,req),member=members(db,d).find(a=>a.userId===body.userId),user=member&&db.users.find(u=>u.id===member.userId);
     if(!user)fail(401,'Tài khoản này chưa đăng nhập trên thiết bị hoặc phiên đã hết hạn. Hãy nhập lại mật khẩu.');
     session(db,user,req,res,member.remember,member.expires,d.token);await write(db);return {user:publicUser(user)};
    }
    if(!['/api/auth/register','/api/auth/login'].includes(url.pathname))fail(404,'Không tìm thấy chức năng.');
    const key=req.socket.remoteAddress||'local',now=Date.now();let limit=attempts.get(key);if(!limit||limit.until<now){limit={count:0,until:now+60000};attempts.set(key,limit);}if(++limit.count>15)fail(429,'Bạn đã thử nhiều lần. Vui lòng chờ một phút rồi thử lại.');
    const registering=url.pathname.endsWith('/register'),username=rules.normalizeUsername(body.username),password=typeof body.password==='string'?body.password:'';
    if(rules.usernameError(username))fail(400,rules.usernameError(username),'username');
    if(registering){if(rules.passwordError(password))fail(400,rules.passwordHint,'password');if(body.passwordConfirmation!==password)fail(400,'Hai mật khẩu chưa khớp.','passwordConfirmation');}
    else if(!password.length||password.length>128)fail(401,'Tên đăng nhập hoặc mật khẩu chưa đúng.','credentials');
    let user;
    if(registering){
     if(db.users.some(u=>rules.normalizeUsername(u.username)===username))fail(409,'Tên đăng nhập này đã được sử dụng.','username');
     if(db.users.length>=100)fail(409,'Máy này đã đủ 100 tài khoản.');
     if(!['new','guest'].includes(body.progress))fail(400,'Hãy chọn cách giữ hành trình.','progress');
     const state=body.progress==='guest'?guestProgress(body):C.fresh(),displayName=C.cleanName(body.username);
     state.profile.name=displayName;state.started=true;state.saveRevision=Math.max(Date.now(),state.saveRevision+1);
     const salt=crypto.randomBytes(16).toString('hex'),hash=(await scrypt(password,salt,64)).toString('hex');
     user={id:crypto.randomUUID(),username,displayName,salt,hash};await writeProfile(user.id,state);db.users.push(user);
    }else{
     user=db.users.find(u=>rules.normalizeUsername(u.username)===username);
     if(!await verify(user,password))fail(401,'Tên đăng nhập hoặc mật khẩu chưa đúng.','credentials');
     if(body.progress==='guest'){
      const state=guestProgress(body),previous=await readProfile(user.id);state.profile.name=previous?.profile.name||user.displayName||user.username;state.started=true;state.saveRevision=Math.max(Date.now(),state.saveRevision+1,(previous?.saveRevision||0)+1);await writeProfile(user.id,state);
     }else if(body.progress!==undefined&&body.progress!=='account')fail(400,'Lựa chọn hành trình không hợp lệ.','progress');
    }
    addAccount(db,user,req,res,body.remember===true);await write(db);return {user:publicUser(user)};
   });json(200,result);
  }catch(e){res.removeHeader('Set-Cookie');const storageError=require('./storage-health.cjs').storageMessage(e);json(e.status||(storageError?503:500),{error:e.status?e.message:storageError||'Chưa thực hiện được. Vui lòng thử lại.',...(e.field?{field:e.field}:{})});}
  return true;
 }
 return {context,handle};
}
module.exports={createAuth};
