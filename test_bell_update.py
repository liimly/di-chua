from pathlib import Path
p=Path('dist/poses.js');s=p.read_text(encoding='utf-8').replace('flowers:6400','flowers:6400,bell:4000').replace('[1450,.22,1.65,-.83,.13],[1580,.22,1.65,-.83,.13]','[1450,.22,1.65,-.72,.13],[1580,.22,1.65,-.72,.13]');p.write_text(s,encoding='utf-8')
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace("const base=scene.space==='hall'", "const base=bellPose?.09+bellPose.move*.63636:scene.space==='hall'");p.write_text(s,encoding='utf-8')
p=Path('dist/motion-viewer.js');s=p.read_text(encoding='utf-8').replace("flowers:[['1 · Cầm hoa'", "bell:[['1 · Cầm dùi',0],['2 · Bước tới',.16],['3 · Lấy đà',.2875],['4 · Chạm chuông',.3625],['5 · Thu dùi',.52],['6 · Trở về',.70],['7 · Lắng nghe',.95]],flowers:[['1 · Cầm hoa'")
s=s.replace("if(mode==='bow')s.demoPhase=t;else s.demoRitePhase=t;", "if(mode==='bow')s.demoPhase=t;else if(mode==='bell'){s.demoBellTime=t*4000;s.bellAt=performance.now()-(t*4000-1450);}else s.demoRitePhase=t;")
s=s.replace("delete s.demoRitePhase;s.ritualKind=value==='bow'?null:value;", "delete s.demoRitePhase;delete s.demoBellTime;s.bellReady=value==='bell';s.space=value==='bell'?'grounds':'hall';s.area=value==='bell'?'bell':'temple';s.ritualKind=value==='bow'||value==='bell'?null:value;")
s=s.replace("s.player=value==='flowers'?", "s.player=value==='bell'?{x:355,y:380}:value==='flowers'?")
s=s.replace("['flowers','Dâng hoa']]", "['flowers','Dâng hoa'],['bell','Đánh chuông']]")
p.write_text(s,encoding='utf-8')
p=Path('tests/journey.test.cjs');s=p.read_text(encoding='utf-8').replace("h.click('Đánh chuông');assert.equal(h.button('Đang ngân…').disabled,true);h.advance(3900)","h.click('Đánh chuông');assert.equal(h.button('Đang đánh chuông…').disabled,true);h.advance(3900)")
s+='''\ntest('Đánh chuông: âm thanh và rung chờ đúng lúc chạm, chỉ ghi nhận sau khi thu dùi',()=>{
 const h=harness();h.begin();h.navigate('Gác chuông');assert.equal(h.scene.bellReady,true);h.click('Đánh chuông');assert.equal(h.scene.bellRunning,true);assert.equal(h.state().activities.includes('bell'),false);h.advance(1449);assert.equal(h.scene.bellAt,undefined);h.advance(1);assert.ok(Number.isFinite(h.scene.bellAt));assert.equal(h.button('Đang ngân…').disabled,true);assert.equal(h.state().activities.includes('bell'),false);h.advance(1350);assert.ok(h.state().activities.includes('bell'));h.advance(1200);assert.equal(h.scene.bellRunning,false);assert.equal(h.button('Đánh chuông lần nữa').disabled,false);
});
test('Rời gác chuông trước lúc đánh hủy động tác, không ngân và không ghi nhận',()=>{
 const h=harness();h.begin();h.navigate('Gác chuông');h.click('Đánh chuông');h.advance(1000);h.ids.get('close-modal').click();h.advance(6000);assert.equal(h.scene.bellReady,false);assert.equal(h.scene.bellRunning,false);assert.equal(h.scene.bellAt,undefined);assert.equal(h.state().activities.includes('bell'),false);
});
''';p.write_text(s,encoding='utf-8')
p=Path('tests/poses.test.cjs');s=p.read_text(encoding='utf-8');s+='''\ntest('Đường đánh chuông liên tục, đầu dùi tiếp xúc thân chuông và trở về đúng chỗ',()=>{
 const start=P.bell(0),end=P.bell(4000);for(const k of ['move','headY','headZ','lean'])assert.equal(start[k],end[k]);let prev=start;for(let t=10;t<=4000;t+=10){const v=P.bell(t);for(const k of ['move','headY','headZ','lean'])assert.ok(Math.abs(v[k]-prev[k])<.05);prev=v;}
 const strike=P.bell(P.BELL_TIMING.impact),headZ=(380-525)/60-strike.move+strike.headZ;assert.ok(Math.abs((headZ-.10)-(-4+.55))<.03);assert.ok(strike.headZ<P.bell(1150).headZ-.4);assert.ok(P.BELL_TIMING.impact<P.BELL_TIMING.complete);
});
''';p.write_text(s,encoding='utf-8')
