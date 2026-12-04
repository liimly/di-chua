(function(root){
 const S=root.TempleStorage,R=root.TempleAccountRules,$=id=>document.getElementById(id);let busy=false,focusBefore=null;
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,fn,style='button')=>{const b=node('button',text,style);b.type='button';b.onclick=()=>{if(!busy)fn();};return b;};
 function announce(text){$('auth-message').textContent=text;}
 function working(value){busy=value;for(const n of $('auth-content').querySelectorAll('button,input,select'))n.disabled=value;$('auth-close').disabled=value;}
 async function request(action,body){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{const r=await fetch('/api/auth/'+action,{method:'POST',headers:{'Content-Type':'application/json','X-Temple-Save':'1'},body:JSON.stringify(body),signal:controller.signal});let data;try{data=await r.json();}catch{throw Error('Máy chủ chưa trả lời đúng. Hãy thử lại.');}
   if(!r.ok){const error=Error(data.error||'Chưa thực hiện được.');error.field=data.field;throw error;}return data;
  }catch(e){if(e.name==='AbortError')throw Error('Yêu cầu quá lâu. Hãy kiểm tra kết nối; nếu vừa đăng ký, thử đăng nhập trước khi tạo lại.');if(e instanceof TypeError)throw Error('Mất kết nối với máy chủ. Dữ liệu đã lưu vẫn được giữ. Hãy mở Choi-ngay.cmd rồi thử lại.');throw e;}finally{clearTimeout(timer);}
 }
 function close(){if(busy)return;$('auth-overlay').hidden=true;document.body.classList.remove('auth-open');for(const id of ['app','scene-toolbar'])if($(id))$(id).inert=false;document.querySelector('.site-header').inert=false;(focusBefore?.isConnected?focusBefore:$('account'))?.focus();}
 function openShell(title){
  if($('auth-overlay').hidden)focusBefore=document.activeElement;
  $('auth-content').replaceChildren();$('auth-overlay').hidden=false;document.body.classList.add('auth-open');$('auth-title').textContent=title;$('auth-title').tabIndex=-1;document.querySelector('.auth-card').scrollTop=0;
  for(const id of ['app','scene-toolbar'])if($(id))$(id).inert=true;document.querySelector('.site-header').inert=true;$('auth-close').hidden=false;$('auth-close').onclick=close;announce('');$('auth-title').focus();return $('auth-content');
 }
 function field(parent,key,label,{type='text',autocomplete='',max=null,hint='',validate=()=>''}={}){
  const wrap=node('div',null,'auth-field'),lab=node('label',label),line=node('div',null,'auth-input-line'),input=node('input'),error=node('span',null,'auth-field-error'),help=node('small',hint);let touched=false;
  input.id='auth-'+key;input.type=type;input.required=true;if(max!==null)input.maxLength=max;input.autocomplete=autocomplete;input.autocapitalize='none';input.spellcheck=false;lab.htmlFor=input.id;error.id=input.id+'-error';help.id=input.id+'-hint';input.setAttribute('aria-describedby',help.id+' '+error.id);line.append(input);
  if(type==='password'){const toggle=button(key==='passwordConfirmation'?'Hiện xác nhận mật khẩu':'Hiện mật khẩu',()=>{const visible=input.type==='password';input.type=visible?'text':'password';toggle.textContent=visible?'Ẩn':'Hiện';toggle.setAttribute('aria-label',(visible?'Ẩn':'Hiện')+(key==='passwordConfirmation'?' xác nhận mật khẩu':' mật khẩu'));toggle.setAttribute('aria-pressed',String(visible));},'auth-reveal');toggle.textContent='Hiện';toggle.setAttribute('aria-label',key==='passwordConfirmation'?'Hiện xác nhận mật khẩu':'Hiện mật khẩu');toggle.setAttribute('aria-pressed','false');line.append(toggle);}
  wrap.append(lab,line,help,error);parent.append(wrap);
  function check(){const message=validate(input.value);error.textContent=message;input.setAttribute('aria-invalid',String(!!message));return !message;}
  input.addEventListener('blur',()=>{touched=true;check();});input.addEventListener('input',()=>{if(touched)check();announce('');});
  return {input,error,check,touch(){touched=true;return check();},show(message){error.textContent=message;input.setAttribute('aria-invalid','true');input.focus();}};
 }
 function footer(parent){
  const actions=node('div',null,'auth-footer-actions');
  if(!S.auth.user)actions.append(button('Chơi với tư cách khách',()=>{if(S.auth.error)S.useGuest();close();if(root.TempleGame)root.TempleGame.enterGuest();else root.TempleBoot.load('guest');},'button'));
  actions.append(button('← Về màn hình chính',()=>{if(S.auth.error&&!S.auth.user)S.useGuest();close();if(root.TempleGame)root.TempleGame.home();else root.TempleBoot?.load();},'text-button'));parent.append(actions);
 }
 function beginGame(){announce('Thành công. Mời bạn ghé chùa…');root.location.hash='#tiep-tuc';root.location.reload();}
 function progressChoice(parent,register){
  const guest=S.guestSnapshot(),has=S.hasProgress(guest);
  if(!has)return {value:()=>register?'new':'account',guest};
  const box=node('section',null,'auth-progress'),label=node('label','Hành trình sẽ tiếp tục'),select=node('select'),description=node('p'),ack=node('label',null,'check-row'),check=node('input'),error=node('span',null,'auth-field-error');
  label.htmlFor='auth-progress';select.id='auth-progress';select.append(new Option(register?'Tạo hành trình mới, giữ bản khách riêng':'Giữ hành trình đã lưu trong tài khoản',register?'new':'account'),new Option('Dùng tiến độ khách cho tài khoản','guest'));check.type='checkbox';ack.append(check,document.createTextNode(register?'Tôi đồng ý đưa tiến độ khách vào tài khoản mới.':'Tôi đồng ý thay tiến độ tài khoản bằng tiến độ khách.'));error.id='auth-progress-error';select.setAttribute('aria-describedby',error.id);
  const update=()=>{const chosen=select.value==='guest';ack.hidden=!chosen;description.textContent=chosen?(register?'Giữ ngoại hình, vị trí, hoạt động, đèn lời chúc, lời nguyện và ghi chú của khách. Tên nhân vật lấy từ tên đăng nhập; có thể đổi riêng trong Cài đặt. Bản khách vẫn được giữ riêng.':'Ngoại hình, vị trí, hoạt động, đèn lời chúc, lời nguyện và ghi chú trong tài khoản sẽ được thay bằng bản khách. Giữ tên nhân vật của tài khoản; lưu bản tài khoản trước đó làm dự phòng trên máy. Đây là thay thế, không gộp hai hành trình.'):'Hành trình khách vẫn được giữ riêng trong trình duyệt này; không tự chuyển hoặc ghi đè dữ liệu.';error.textContent='';};select.onchange=update;check.onchange=()=>error.textContent='';update();box.append(label,select,description,ack,error);parent.append(box);
  return {guest,value:()=>select.value,valid(){if(select.value==='guest'&&!check.checked){error.textContent='Hãy xác nhận cách chuyển tiến độ trước khi tiếp tục.';check.focus();return false;}return true;}};
 }
 function downloadBackup(){const blob=new Blob([JSON.stringify(root.TempleGame?.snapshot()||S.snapshot(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='an-nhien-backup.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 async function logout(all=false){
  working(true);announce('Đang lưu hành trình…');
  try{root.TempleGame?.persist();await S.freeze();await request(all?'logout-all':'logout',{});S.clearAccount();root.location.hash='#dang-nhap';root.location.reload();}
  catch(e){S.resume();working(false);announce(e.message);}
 }
 async function switchAccount(user){
  if(busy)return;working(true);announce('Đang lưu hành trình và chuyển tài khoản…');
  try{root.TempleGame?.persist();await S.freeze();await request('switch',{userId:user.id});beginGame();}
  catch(e){S.resume();working(false);announce(e.message);}
 }
 function accountList(parent){
  const accounts=S.auth.accounts||[];if(!accounts.length)return;
  const section=node('section',null,'auth-account-list');section.append(node('h3','Tài khoản trên thiết bị này'),node('p','Chỉ hiện tài khoản đã đăng nhập trong trình duyệt này. Mỗi tài khoản giữ một hành trình riêng.'));
  for(const user of accounts){const current=user.id===S.auth.user?.id,item=node('div',null,'auth-account-item'),label=node('div');label.append(node('strong',user.displayName||user.username),node('small',user.username));item.append(label,current?node('span','Đang dùng','auth-account-current'):button('Chuyển tài khoản',()=>switchAccount(user)));section.append(item);}
  parent.append(section);
 }
 function manager(){
  const content=openShell('Hành trình của bạn.'),user=S.auth.user,state=root.TempleGame?.snapshot()||S.snapshot();
  content.append(node('p',state.profile.name,'auth-profile-name'),node('p','Tên đăng nhập: '+user.username),node('p','Tiến độ được giữ trong tài khoản trên máy này. Đăng xuất không xóa hành trình đã lưu.'));
  const leave=button('Đăng xuất',()=>{
   const status=S.status();if(status.pending||status.failed){
    const review=node('section',null,'auth-progress');review.append(node('h3','Lưu trước khi rời chùa?'),node('p',status.failed?'Có tiến độ chưa đồng bộ. Game sẽ thử lưu lại trước khi kết thúc phiên; nếu không lưu được, phiên sẽ được giữ để bạn thử lại hoặc tải bản sao lưu.':'Tiến độ đang được đồng bộ. Game sẽ chờ lưu xong trước khi kết thúc phiên.'),button('Lưu xong rồi đăng xuất',logout,'button primary'),button('Ở lại',()=>manager()));content.replaceChildren(review);content.append(button('Tải bản sao lưu',downloadBackup));footer(content);
   }else logout();
  },'button primary');
  accountList(content);content.append(button('Thêm tài khoản',()=>show('login',true),'button primary'),button('Đăng xuất tất cả trên thiết bị',()=>{content.replaceChildren(node('p','Game sẽ lưu hành trình hiện tại rồi kết thúc các phiên đã thêm trong trình duyệt này. Tiến độ của mọi tài khoản vẫn được giữ.'),button('Lưu và đăng xuất tất cả',()=>logout(true),'button primary'),button('Ở lại',manager));}));
  content.append(leave,button('Tải bản sao lưu',downloadBackup),button('← Quay lại game',close));

 }
 function show(mode='login',adding=false){
  if(busy)return;
  if(S.auth.user&&!S.auth.error&&!adding){manager();return;}
  const register=mode==='register',content=openShell(adding?(register?'Tạo thêm tài khoản.':'Thêm tài khoản khác.'):(register?'Một hành trình của riêng bạn.':'Mừng bạn trở lại.'));
  if(S.auth.error){$('auth-close').hidden=true;content.append(node('p',S.auth.error),button('Thử kết nối lại',()=>root.location.reload(),'button primary'));if(!S.auth.user)footer(content);return;}
  if(!S.auth.available){content.append(node('p','Tài khoản cần máy chủ đi kèm. Hãy mở Choi-ngay.cmd. Bản HTML/hosting tĩnh chỉ hỗ trợ chơi khách; không lưu mật khẩu trong trình duyệt.'));footer(content);return;}
  if(adding)content.append(node('p','Hành trình hiện tại được lưu trước khi mở tài khoản khác. Thêm tài khoản không gộp hoặc thay thế tiến độ của tài khoản đang dùng.'),button('Quay lại hồ sơ',manager));else accountList(content);
  content.append(node('p',register?'Một cái tên để được chào đón, một nơi để giữ hành trình.':'Đăng nhập để trở lại với nhân vật và hành trình của bạn.'));
  content.append(button(register?'Đã có tài khoản? Đăng nhập':'Chưa có tài khoản? Đăng ký',()=>show(register?'login':'register',adding),'text-button'));
  const form=node('form');form.noValidate=true;content.append(form);const fields={};
  fields.username=field(form,'username','Tên đăng nhập',{autocomplete:'username',hint:R.usernameHint,validate:R.usernameError});
  fields.password=field(form,'password','Mật khẩu',{type:'password',autocomplete:register?'new-password':'current-password',max:register?32:128,hint:register?R.passwordHint:'Nhập mật khẩu đã đăng ký; tài khoản cũ giữ định dạng mật khẩu trước đây.',validate:register?v=>v?R.passwordError(v):'Hãy nhập mật khẩu.':v=>v?'':'Hãy nhập mật khẩu.'});
  if(register)fields.passwordConfirmation=field(form,'passwordConfirmation','Xác nhận mật khẩu',{type:'password',autocomplete:'new-password',max:32,validate:v=>!v?'Hãy xác nhận mật khẩu.':v!==fields.password.input.value?'Hai mật khẩu chưa khớp.':''});
  const remember=node('input');remember.type='checkbox';const rememberLabel=node('label',null,'check-row');rememberLabel.append(remember,document.createTextNode('Ghi nhớ đăng nhập trên máy này (7 ngày)'));form.append(rememberLabel);
  const progress=progressChoice(form,register);
  const submit=node('button',register?'Đăng ký và vào chùa':'Đăng nhập và tiếp tục','button primary');submit.type='submit';form.append(submit);
  form.onsubmit=async e=>{
   e.preventDefault();if(busy)return;const checks=Object.values(fields).map(f=>f.touch());if(checks.includes(false)){Object.values(fields).find(f=>f.error.textContent)?.input.focus();return;}if(progress.valid&&!progress.valid())return;
   working(true);announce(register?'Đang tạo tài khoản…':'Đang mở hành trình…');
   try{
    root.TempleGame?.persist();await S.flush();const value=progress.value();const data={password:fields.password.input.value,remember:remember.checked,progress:value,username:fields.username.input.value};
    if(register)data.passwordConfirmation=fields.passwordConfirmation.input.value;
    if(value==='guest'){data.state=S.guestSnapshot();data.confirmGuest=true;}
    // Freeze lifecycle saves so an old guest/account cannot write through a newly issued cookie.
    await S.freeze();await request(register?'register':'login',data);
    fields.password.input.value='';if(fields.passwordConfirmation)fields.passwordConfirmation.input.value='';beginGame();
   }catch(error){S.resume();working(false);if(fields[error.field])fields[error.field].show(error.message);else if(error.field==='credentials')fields.password.show(error.message);else announce(error.message);}
  };
  content.append(node('small','Chưa hỗ trợ khôi phục mật khẩu tự động. Tài khoản được lưu trên máy này, chưa đồng bộ thiết bị.'));
  footer(content);Object.values(fields)[0].input.focus();
 }
 function init(){
  const user=S.auth.user,label=user?'Hồ sơ · '+(user.displayName||user.username):'Đăng nhập / Đăng ký';
  for(const id of ['account','sidebar-account','welcome-account']){const b=$(id);if(b){b.textContent=label;b.onclick=()=>show();}}
  if(S.auth.error){show();return false;}
  if(root.location.hash==='#dang-nhap'&&!user)show();
  return true;
 }
 $('auth-overlay').addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('auth-close').hidden&&!busy){e.preventDefault();close();}
  if(e.key==='Tab'){const items=[...$('auth-overlay').querySelectorAll('button,input,select,a')].filter(n=>!n.hidden&&!n.disabled&&n.getClientRects().length);const first=items[0],last=items.at(-1);if(e.shiftKey&&(document.activeElement===first||document.activeElement===$('auth-title'))){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}
 });
 root.TempleAuth={init,show,close,switchTo(id){const user=(S.auth.accounts||[]).find(u=>u.id===id);if(!user||user.id===S.auth.user?.id||busy)return;openShell('Chuyển người đồng hành.');switchAccount(user);}};
})(window);
