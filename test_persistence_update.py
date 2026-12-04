from pathlib import Path
p=Path('server.cjs');s=p.read_text(encoding='utf-8').replace("let body='',size=0;for await(const part of req){size+=part.length;if(size>2000000)return json(413,{error:'too-large'});body+=part.toString('utf8');}","const chunks=[];let size=0;for await(const part of req){size+=part.length;if(size>2000000)return json(413,{error:'too-large'});chunks.push(part);}const body=Buffer.concat(chunks).toString('utf8');");p.write_text(s,encoding='utf-8')
p=Path('dist/storage.js');s=p.read_text(encoding='utf-8').replace('const store={getItem(key){try{','const store={getItem(key){if(memory.has(key))return memory.get(key);try{');p.write_text(s,encoding='utf-8')
p=Path('tests/journey.test.cjs');s=p.read_text(encoding='utf-8');s+='''\ntest('Đóng game sau bước đặt tên vẫn giữ hồ sơ ở lần mở sau',()=>{
 const h=harness();h.ids.get('enter').click();h.body().querySelector('input').value='Ngọc An';h.click('Tiếp tục →');const restored=harness({initial:JSON.stringify(h.state())});assert.equal(restored.state().profile.name,'Ngọc An');restored.ids.get('enter').click();assert.equal(restored.body().querySelector('input').value,'Ngọc An');
});
''';p.write_text(s,encoding='utf-8')
p=Path('tests/core.test.cjs');s=p.read_text(encoding='utf-8');s+='''\ntest('Bản lưu dự phòng khôi phục hồ sơ khi bản chính hỏng hoặc bị thiếu',()=>{
 const data=new Map(),store={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};const state=C.fresh();state.profile.name='Linh Lam';state.started=true;C.save(store,state);data.set(C.KEY,'{broken');assert.equal(C.load(store).state.profile.name,'Linh Lam');assert.equal(C.load(store).existing,true);data.delete(C.KEY);assert.equal(C.load(store).state.profile.name,'Linh Lam');
});
test('Chọn bản mới nhất và vẫn lưu được nếu một vùng lưu trữ thất bại',()=>{
 const older=C.fresh(),newer=C.fresh();older.saveRevision=10;newer.saveRevision=11;newer.profile.name='Hồ sơ mới';const data=new Map([[C.KEY,JSON.stringify(older)],[C.KEY+'-backup',JSON.stringify(newer)]]);assert.equal(C.load({getItem:k=>data.get(k)}).state.profile.name,'Hồ sơ mới');let backup;assert.equal(C.save({setItem(k,v){if(k===C.KEY)throw Error('quota');backup=v;}},newer),true);assert.equal(JSON.parse(backup).profile.name,'Hồ sơ mới');
});
''';p.write_text(s,encoding='utf-8')
