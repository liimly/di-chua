from pathlib import Path
p=Path(__file__).parent
f=p/'dist/world3d.js';s=f.read_text(encoding='utf-8')
s=s.replace("for(const z of [-4.9,1.8])box(hall,18.1,.35,.4,'#79543c',0,5.2,z);", "for(const z of [-4.9,1.8])for(const x of [-7.4,7.4])box(hall,3.2,.35,.4,'#79543c',x,5.2,z);")
old="for(let z=-6.6,row=0;z<7;z+=.72,row++)for(let x=-9.9;x<10;x+=1.1)box(hall,1.075,.025,.695,(row+Math.round(x*2))%3===0?'#d4c3a4':'#e1cfaf',x+.52,.047,z+.34);"
new="const tiles=new T.InstancedMesh(geo('BoxGeometry',[1.075,.025,.695]),mat('#e1cfaf'),380),tileMatrix=new T.Matrix4();let tileIndex=0;for(let z=-6.6;z<7;z+=.72)for(let x=-9.9;x<10;x+=1.1){tileMatrix.makeTranslation(x+.52,.047,z+.34);tiles.setMatrixAt(tileIndex++,tileMatrix);}tiles.count=tileIndex;tiles.receiveShadow=true;hall.add(tiles);"
s=s.replace(old,new)
s=s.replace("aimGoal.set(0,1.35,-.55)","aimGoal.set(0,1.02,-.55)")
s=s.replace("let last=0,lastX=scene.player.x,lastY=scene.player.y,yaw=0,lastPose=null,poseBlend=0,oldPose=P.sample(0),prevArea=null;", "let last=0,lastX=scene.player.x,lastY=scene.player.y,yaw=0,prevArea=null;")
f.write_text(s,encoding='utf-8')
f=p/'dist/app.js';s=f.read_text(encoding='utf-8').replace('Số lượt chỉ là tùy chọn cho trải nghiệm trong game. Hãy chọn mức phù hợp và dừng khi bạn muốn.','Chọn số lượt theo nhịp riêng. Bạn có thể dừng bất cứ lúc nào.').replace('Tự chọn từ 1 đến 108 lượt. Mỗi hoạt ảnh hoàn thành mới được tính một lượt.','Tự chọn 1–108 lượt · Chỉ tính khi hoàn tất chu kỳ đứng dậy.')
s=s.replace("Bản đồ chùa 2D. Dùng WASD", "Không gian chùa 3D. Dùng WASD")
f.write_text(s,encoding='utf-8')
f=p/'tests/journey.test.cjs';s=f.read_text(encoding='utf-8').replace("h.advance(7800);assert.ok(h.state().activities.includes('incense'))","h.advance(2200);assert.ok(h.state().activities.includes('incense'))")
f.write_text(s,encoding='utf-8')
