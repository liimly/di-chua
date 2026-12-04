from pathlib import Path
import json
p=Path('.')
f=p/'package.json';v=json.loads(f.read_text(encoding='utf-8'));v['version']='2.3.0';f.write_text(json.dumps(v,ensure_ascii=False)+'\n',encoding='utf-8')
f=p/'README.md';s=f.read_text(encoding='utf-8').replace('— 2.2','— 2.3').replace('Sau khoảng nghỉ có thể **Đánh chuông lần nữa** hoặc **Dạo tiếp**.','Sau 4 giây, bảng thao tác tự đóng và camera trở về sân chung để bạn đi tiếp. Có thể quay lại gác chuông để đánh thêm.');s+='''\n## Mới trong 2.3: Sân chung rộng và trở về sau đánh chuông

- Mở rộng nền lát sân, góc nhìn bao quát các địa điểm; khung hình tự căn theo màn hình ngang/dọc.
- Thanh **Đi đến** và tên địa điểm trên cảnh đều có thể bấm. Nhân vật tìm đường đi thực tế, không chuyển ngay từ sân tới đích. Có đường chấm chỉ dẫn; vẫn điều khiển bằng phím/joystick/chạm sân.
- Đánh chuông xong sau 4 giây: tự đóng bảng, cất dùi, chuyển mượt về toàn cảnh sân, giữ vị trí gần gác chuông và mở lại di chuyển. **Về sân chung** cho phép rời sớm, hủy lượt chưa hoàn tất.
- Menu tự thu gọn khi về sân để dành chỗ cho cảnh; mở lại bằng nút Menu.

[Ảnh sân chung desktop/mobile](qa/v2.3/index.html) · [Báo cáo 2.3](BAN-CAP-NHAT-2.3.md).
''';f.write_text(s,encoding='utf-8')
(p/'BAN-CAP-NHAT-2.3.md').write_text('''# Bản 2.3 — Toàn cảnh sân chung và di chuyển tiếp sau đánh chuông

## Hoàn thành

- Mở rộng mặt sân lát từ khoảng 8×4 lên 14×6,5 đơn vị mô hình; thêm nền lát và lối nối tới gác chuông.
- Camera toàn cảnh căn theo biên khuôn viên và tỷ lệ màn hình, thấy các địa điểm chính. Màn hình dọc đổi hướng quan sát để tận dụng chiều cao. Điều chỉnh sương và khoảng nhìn xa để cảnh không bị mờ khi lùi camera.
- Thêm tên địa điểm có thể chạm, thanh Đi đến và đường chấm dẫn đường. Nhân vật đi bộ theo đường tìm được; phím/joystick vẫn có thể đổi hướng.
- Sau một lượt đánh chuông 4 giây, bảng thao tác tự đóng, cất dùi và camera chuyển mượt về sân chung. Giữ vị trí nhân vật gần gác chuông, đóng sidebar và mở lại điều khiển. Có thể đi tiếp tới khu khác ngay.
- Nút Về sân chung cho phép thoát sớm. Lượt chưa xong không được ghi nhận. Có thể ghé lại chuông để thực hiện lượt mới.
- Giữ dữ liệu hành trình, nhân vật, áo lam và các hoạt động đã có.

## Kiểm tra

40/40 kiểm thử tự động đạt. Thêm kiểm thử đánh chuông xong tự trở về, giữ vị trí, đi bộ tới chính điện; thoát sớm rồi điều khiển được nhân vật và không ghi nhận lượt hủy.

Đã kiểm tra trực tiếp WebGL desktop 1280×720 và viewport dọc 390×844: chuông → tự về toàn cảnh → chọn Chính điện → đi bộ và vào điện. Các nhãn địa điểm cũng dẫn đường. Ảnh ở qa/v2.3/index.html. Chưa kiểm tra điện thoại vật lý hoặc đo FPS tối thiểu.

Bản này thay luồng giữ bảng để đánh lại của bản 2.2 bằng tự trở về sân sau mỗi lượt, theo yêu cầu mới. Mở Choi-ngay.cmd để chơi.
''',encoding='utf-8')
f=p/'KIEM-THU.md';s=f.read_text(encoding='utf-8')+'''\n## Bổ sung bản 2.3 — sân chung

40/40 kiểm thử đạt. Luồng mới: hoàn tất chuông tự đóng modal/về sân, giữ tọa độ gần chuông, thanh địa điểm xuất hiện và đi theo đường tới chính điện. Kiểm thử thoát sớm xác nhận có thể di chuyển bằng phím, không ghi nhận lượt hủy. Các kiểm thử cũ đã cập nhật theo luồng tự trở về thay nút đánh lại.

QA trình duyệt: đã đi hết chuông → toàn cảnh sân → chính điện. Kiểm tra desktop và 390×844; sửa sương gây mờ ở góc rộng mobile; tên khu và thanh chỉ đường rõ, joystick có vùng riêng. Chưa kiểm tra thiết bị điện thoại vật lý.
''';f.write_text(s,encoding='utf-8')
q=p/'qa/v2.3';q.mkdir(exist_ok=True,parents=True)
html='''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sân chung · 2.3</title><style>body{max-width:1100px;margin:24px auto;padding:0 16px;background:#f4f0e5;color:#384335;font:16px system-ui}img{width:100%;max-height:85vh;object-fit:contain;border-radius:12px}figure{margin:28px 0}figcaption{margin:10px 0}</style><h1>Sân chung rộng · 2.3</h1><p>Đánh chuông xong tự trở về sân chung. Chạm tên địa điểm hoặc chọn ở thanh Đi đến để đi tiếp.</p><a href="../../dist/index.html">Chơi game</a>'''
for stem,label in [('courtyard-after-bell','Toàn cảnh sân sau lượt đánh chuông'),('courtyard-mobile','Sân chung và điều hướng trên màn hình dọc'),('next-area','Tiếp tục đi tới chính điện')]:html+=f'<figure><img src="{stem}.jpg" alt="{label}"><figcaption>{label}</figcaption></figure>'
(q/'index.html').write_text(html+'</html>',encoding='utf-8')
f=p/'package_release.py';s=f.read_text(encoding='utf-8').replace("'BAN-CAP-NHAT-2.2.md','package.json'","'BAN-CAP-NHAT-2.2.md','BAN-CAP-NHAT-2.3.md','package.json'").replace("'qa/v2.2']","'qa/v2.2','qa/v2.3']").replace('di-chua-online-v2.2.zip','di-chua-online-v2.3.zip').replace("'qa/v2.2/index.html']","'qa/v2.2/index.html','qa/v2.3/courtyard-after-bell.jpg','qa/v2.3/courtyard-mobile.jpg','qa/v2.3/next-area.jpg','qa/v2.3/index.html']");f.write_text(s,encoding='utf-8')
print('Prepared v2.3 release documentation.')
