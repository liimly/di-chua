from pathlib import Path
p=Path('tests/journey.test.cjs');s=p.read_text(encoding='utf-8')
s=s.replace("h.advance(100);assert.equal(h.button('Đánh chuông lần nữa').disabled,false);", "h.advance(100);assert.equal(h.ids.get('modal-overlay').hidden,true);assert.equal(h.scene.area,null);")
s=s.replace("h.advance(1200);assert.equal(h.scene.bellRunning,false);assert.equal(h.button('Đánh chuông lần nữa').disabled,false);", "h.advance(1200);assert.equal(h.scene.bellRunning,false);assert.equal(h.scene.area,null);assert.equal(h.ids.get('modal-overlay').hidden,true);")
s+='''\ntest('Đánh chuông xong tự trở về sân chung, giữ vị trí rồi đi bộ tới chính điện',()=>{
 const h=harness();h.begin();h.navigate('Gác chuông');h.click('Đánh chuông');h.advance(4000);assert.equal(h.scene.area,null);assert.equal(h.scene.space,'grounds');assert.equal(h.scene.bellReady,false);assert.equal(h.ids.get('modal-overlay').hidden,true);assert.equal(h.ids.get('grounds-actions').hidden,false);assert.equal(h.scene.player.x,355);assert.equal(h.scene.player.y,380);assert.ok(h.state().activities.includes('bell'));
 const start={...h.scene.player};const destination=h.ids.get('grounds-actions').querySelectorAll('button').find(n=>n.textContent==='Chính điện');destination.click();assert.equal(h.scene.area,null);assert.equal(h.scene.player.x,start.x);assert.ok(h.scene.path.length>0);h.advance(30000);assert.equal(h.scene.space,'hall');assert.equal(h.scene.area,'temple');
});
test('Thoát đánh chuông sớm về sân chung và có thể di chuyển, không ghi nhận lượt hủy',()=>{
 const h=harness();h.begin();h.navigate('Gác chuông');h.click('Đánh chuông');h.advance(800);h.click('Về sân chung');assert.equal(h.scene.area,null);assert.equal(h.scene.bellReady,false);h.document.dispatch('keydown',{key:'s'});const y=h.scene.player.y;h.advance(300);h.document.dispatch('keyup',{key:'s'});assert.ok(h.scene.player.y>y);h.advance(5000);assert.equal(h.state().activities.includes('bell'),false);
});
''';# harness exposes document? inspect separately
p.write_text(s,encoding='utf-8')
