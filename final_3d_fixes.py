from pathlib import Path
p=Path(__file__).parent
f=p/'dist/world3d.js';s=f.read_text(encoding='utf-8')
s=s.replace("for(const x of [-8.65,8.65])for(const z of [-4.9,1.8,5.3])", "for(const x of [-8.3,8.28])for(const z of [-1.883,2.95])")
s=s.replace("Math.abs(scene.player.x-750)<70&&Math.abs(scene.player.y-630)<100", "Math.abs(scene.player.x-750)<64&&scene.player.y>528&&scene.player.y<699")
s=s.replace("actor.localToWorld(V(0,2.8,0)).project(camera)", "actor.localToWorld(head.position.clone().add(V(0,.68,0))).project(camera)")
s=s.replace("||scene.pose==='bow';", ";")
s=s.replace("if(ritual){camGoal.set", "if(portrait&&!ritual){const player=pos(scene.player.x,scene.player.y);camGoal.x+=player.x*.85;aimGoal.x=player.x*.8;aimGoal.z+=Math.max(-2,Math.min(3,player.z))*.25;}if(ritual){camGoal.set")
# Expose a development-oriented, read-only rendering summary in the DOM for reproducible QA.
s=s.replace("renderer.render(world,camera);", "renderer.render(world,camera);canvas.setAttribute('data-renderer','webgl');canvas.setAttribute('data-draw-calls',String(renderer.info.render.calls));")
f.write_text(s,encoding='utf-8')
f=p/'dist/index.html';s=f.read_text(encoding='utf-8').replace('Bản đồ chùa 2D.','Không gian chùa 3D.');f.write_text(s,encoding='utf-8')
f=p/'tests/journey.test.cjs';s=f.read_text(encoding='utf-8');s+='''

test('Lạy 3D chỉ ghi nhận sau đủ 7,8 giây, đổi tab giữa lượt hủy an toàn',()=>{
  const h=harness();h.begin();h.navigate('Chính điện');h.option('Lạy Phật');h.click('1 lượt');h.click('Bắt đầu');h.click('Lạy Phật');h.advance(7799);assert.ok(h.body().textContent.includes('Đã lạy 0/1'));assert.equal(h.state().activities.includes('bow'),false);h.advance(1);assert.ok(h.body().textContent.includes('Đã lạy 1/1'));assert.equal(h.scene.pose,'prayer');assert.ok(h.state().activities.includes('bow'));
  const other=harness();other.begin();other.navigate('Chính điện');other.option('Lạy Phật');other.click('1 lượt');other.click('Bắt đầu');other.click('Lạy Phật');other.advance(3000);other.document.hidden=true;other.document.dispatch('visibilitychange');other.advance(10000);assert.equal(other.state().activities.includes('bow'),false);assert.equal(other.ids.get('modal-overlay').hidden,true);
});
''';f.write_text(s,encoding='utf-8')
