from pathlib import Path
p=Path('tests/journey.test.cjs');s=p.read_text(encoding='utf-8').replace("h.advance(2600);h.ids.get('sweep').click();}","h.advance(2600);h.ids.get('sweep').click();h.advance(1100);}")
s+='''\ntest('Quét 3D: dẫn tới lá gần nhất, chờ hoạt ảnh, chống bấm lặp và dừng không ghi nhận',()=>{
 const h=harness();h.begin();h.navigate('Sân chùa');h.click('Cầm chổi quét lá');assert.equal(h.scene.sweeping,true);
 h.ids.get('next-leaf').click();h.advance(3000);h.ids.get('sweep').click();assert.equal(h.scene.sweepPending,true);assert.equal(h.ids.get('sweep').disabled,true);assert.equal(h.ids.get('sweep-count').textContent,'0 / 12 chiếc lá');const count=h.scene.leaves.filter(l=>l.collected).length;h.ids.get('sweep').click();assert.equal(h.scene.leaves.filter(l=>l.collected).length,count);
 h.advance(1099);assert.equal(h.ids.get('sweep-count').textContent,'0 / 12 chiếc lá');h.advance(1);assert.equal(h.ids.get('sweep-count').textContent,`${count} / 12 chiếc lá`);h.ids.get('next-leaf').click();h.advance(3000);h.ids.get('sweep').click();h.ids.get('stop-sweep').click();h.advance(2000);assert.equal(h.scene.sweeping,false);assert.equal(h.scene.sweepPending,false);assert.equal(h.state().activities.includes('sweep'),false);assert.equal(h.scene.leaves.length,0);
});
test('Có thể hoàn tất quét sân bằng nút dẫn đến lá gần nhất và chơi lại từ đầu',()=>{
 const h=harness();h.begin();h.navigate('Sân chùa');h.click('Cầm chổi quét lá');for(let i=0;i<12&&!h.state().activities.includes('sweep');i++){h.ids.get('next-leaf').click();h.advance(4000);h.ids.get('sweep').click();h.advance(1100);}assert.ok(h.state().activities.includes('sweep'));assert.equal(h.scene.sweeping,false);h.click('Quét thêm lần nữa');assert.equal(h.scene.leaves.filter(l=>l.collected).length,0);assert.equal(h.ids.get('sweep-count').textContent,'0 / 12 chiếc lá');
});
''';p.write_text(s,encoding='utf-8')
