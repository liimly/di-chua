/* Shared rules keep registration validation identical in the browser and server. */
(function(root){
 const usernameHint='Nhập tên bất kỳ: có dấu, khoảng trắng, số, emoji hoặc ký tự đặc biệt. Không giới hạn độ dài; chỉ cần không để trống.';
 const passwordHint='Mật khẩu gồm 3–32 ký tự: chữ thường, số hoặc ký tự đặc biệt; viết liền, không có khoảng trắng và chữ hoa.';
 const normalizeUsername=value=>typeof value==='string'?value.normalize('NFC').trim().replace(/ +/g,' ').toLowerCase().normalize('NFC'):'';
 function usernameError(value){return normalizeUsername(value)?'':'Hãy nhập tên đăng nhập.';}
 function passwordError(value){return typeof value==='string'&&/^[\x21-\x7e]{3,32}$/.test(value)&&!/[A-Z]/.test(value)?'':passwordHint;}

 const rules={normalizeUsername,usernameError,passwordError,usernameHint,passwordHint};
 if(typeof module!=='undefined'&&module.exports)module.exports=rules;else root.TempleAccountRules=rules;
})(typeof window==='undefined'?globalThis:window);
