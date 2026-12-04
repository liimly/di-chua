from pathlib import Path
import json
p=Path('.')
f=p/'package.json';v=json.loads(f.read_text(encoding='utf-8'));v['version']='2.1.0';f.write_text(json.dumps(v,ensure_ascii=False)+'\n',encoding='utf-8')
f=p/'README.md';s=f.read_text(encoding='utf-8').replace('— 2.0','— 2.1');s+='''\n## Mới trong 2.1: Quét lá 3D

Vào **Sân chùa → Hoạt động → Cầm chổi quét lá**. Nhân vật cầm chổi, sân xuất hiện 12 lá và giỏ. Bấm **Đến lá gần nhất**, chờ nhân vật tới nơi, rồi **Quét lá** hoặc E. Có thể tự đi bằng phím/joystick/chạm sân. Tay và thân chuyển động theo chổi, lá được gom vào giỏ; bộ đếm tăng sau động tác. Gom đủ 12 lá để hoàn tất và lưu vào sổ hành trình. Có Dừng và Quét thêm lần nữa.

[Ảnh quét sân desktop/mobile](qa/v2.1/index.html) · [Báo cáo 2.1](BAN-CAP-NHAT-2.1.md).
''';f.write_text(s,encoding='utf-8')
(p/'BAN-CAP-NHAT-2.1.md').write_text('''# Bản 2.1 — Quét lá 3D

Bản trước có logic đếm lá nhưng renderer 3D chưa thể hiện chổi và động tác. Bản này bổ sung hoạt động quét sân có thể chơi thực tế.

- Chổi cán gỗ, đầu chổi nan; hai bàn tay bám cán, khuỷu tay giải IK, thân nghiêng khi quét.
- 12 lá 3D có gân, màu và hướng khác nhau. Lá chuyển về giỏ trong mỗi lượt; giỏ đầy dần.
- Camera riêng cho hoạt động, cổng tiền cảnh được ẩn ở cảnh sân để không che lá.
- Nút Đến lá gần nhất tự tìm đường; vẫn dùng phím, joystick và chạm sân bình thường.
- Chu kỳ 1,1 giây: khóa quét lặp và di chuyển trong động tác, đếm sau khi kết thúc. Gom đủ 12 lá mới lưu hoàn tất. Dừng/rời khu cất chổi và hủy lượt hiện tại. Có chơi lại.
- Giữ nguyên áo lam, thắp hương, dâng hoa, lạy, ghi chú và dữ liệu đã lưu.

Cách chơi: Sân chùa → Hoạt động → Cầm chổi quét lá → Đến lá gần nhất → Quét lá/E; lặp lại đến đủ 12 lá.

Kiểm thử tự động: 35/35 đạt. Kiểm tra trực tiếp WebGL desktop và viewport mobile 390×844, gồm gom đủ lá, chơi lại và dừng. Xem ảnh ở qa/v2.1/index.html. Chưa kiểm tra điện thoại vật lý. Hoạt ảnh gom lá mang tính minh họa, không mô phỏng vật lý va chạm của từng nan chổi.
''',encoding='utf-8')
f=p/'KIEM-THU.md';s=f.read_text(encoding='utf-8');s+='''\n## Bổ sung bản 2.1 — quét lá

35/35 kiểm thử đạt. Hai kiểm thử mới xác nhận dẫn đến lá gần nhất, khóa quét lặp, bộ đếm chỉ tăng sau hoạt ảnh, dừng không ghi nhận hoàn tất và có thể gom đủ 12 lá rồi chơi lại. Kiểm thử cũ đã cập nhật để chờ động tác hoàn tất.

QA WebGL thực: chổi và lá/giỏ nhìn rõ; bộ đếm tăng theo nhóm lá sau mỗi động tác; viewport 390×844 có đủ nút và joystick. Ảnh mới ở qa/v2.1. Kết quả 33/33 phía trên là lịch sử bản 2.0.
''';f.write_text(s,encoding='utf-8')
q=p/'qa/v2.1';q.mkdir(exist_ok=True,parents=True)
html='''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quét sân 3D · 2.1</title><style>body{max-width:1100px;margin:24px auto;padding:0 16px;background:#f4f0e5;color:#384335;font:16px system-ui}img{width:100%;max-height:85vh;object-fit:contain;border-radius:12px}figure{margin:28px 0}figcaption{margin:10px 0}</style><h1>Quét sân 3D · 2.1</h1><p>Vào Sân chùa → Hoạt động → Cầm chổi quét lá. Đến gần lá rồi nhấn Quét lá hoặc E.</p><a href="../../dist/index.html">Chơi game</a>'''
for stem,label in [('sweep-desktop','Chổi, lá, giỏ và tiến độ'),('sweep-motion','Động tác quét lá'),('sweep-mobile','Bố cục mobile'),('sweep-complete','Gom đủ 12 lá')]:html+=f'<figure><img src="{stem}.jpg" alt="{label}"><figcaption>{label}</figcaption></figure>'
(q/'index.html').write_text(html+'</html>',encoding='utf-8')
f=p/'package_release.py';s=f.read_text(encoding='utf-8').replace("'BAN-CAP-NHAT-2.0.md','package.json'","'BAN-CAP-NHAT-2.0.md','BAN-CAP-NHAT-2.1.md','package.json'").replace("['dist','tests','qa/v2.0']","['dist','tests','qa/v2.0','qa/v2.1']").replace("di-chua-online-v2.0.zip","di-chua-online-v2.1.zip").replace("'qa/v2.0/flowers-place.jpg']","'qa/v2.0/flowers-place.jpg','qa/v2.1/sweep-complete.jpg','qa/v2.1/index.html']");f.write_text(s,encoding='utf-8')
print('Prepared v2.1 documentation and release package definition')
