// Check the actual data directory before announcing that the local game is ready.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto');
function storageMessage(error){
 if(['EACCES','EPERM','EROFS'].includes(error?.code))return 'Máy chủ không có quyền ghi dữ liệu nên chưa lưu được phiên đăng nhập. Hãy đóng máy chủ hiện tại rồi mở lại bằng Choi-ngay.cmd.';
 if(['ENOSPC','EDQUOT'].includes(error?.code))return 'Ổ đĩa lưu game đã hết dung lượng. Hãy giải phóng dung lượng rồi thử lại. Tài khoản và tiến độ cũ vẫn được giữ.';
 return null;
}
async function checkStorage(dataDir){
 await fs.mkdir(dataDir,{recursive:true});const probe=path.join(dataDir,'.write-check-'+crypto.randomUUID());let handle;
 try{handle=await fs.open(probe,'wx',0o600);await handle.writeFile('ready');await handle.close();handle=null;await fs.unlink(probe);}finally{if(handle)await handle.close().catch(()=>{});await fs.unlink(probe).catch(e=>{if(e.code!=='ENOENT')throw e;});}
}
module.exports={checkStorage,storageMessage};
