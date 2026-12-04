from pathlib import Path
import json
p=Path('.')
f=p/'package.json';v=json.loads(f.read_text(encoding='utf-8'));v['version']='2.2.0';f.write_text(json.dumps(v,ensure_ascii=False)+'\n',encoding='utf-8')
f=p/'README.md';s=f.read_text(encoding='utf-8').replace('— 2.1','— 2.2');s+='''\n## Mới trong 2.2: Đánh chuông 3D

Vào **Gác chuông → Hoạt động → Đánh chuông**. Nhân vật cầm dùi bằng hai tay, bước tới, lấy đà, đánh vào thân chuông rồi thu dùi và lùi về. Chuông rung và tiếng ngân bắt đầu ở mốc tiếp xúc; nếu tắt âm thanh, vẫn thấy động tác và hiệu ứng. Sau khoảng nghỉ có thể **Đánh chuông lần nữa** hoặc **Dạo tiếp**. Chỉ lưu hoàn thành sau khi thu dùi/trở về; rời trước đó hủy ghi nhận.

[Chuỗi ảnh đánh chuông](qa/v2.2/index.html) · [Báo cáo 2.2](BAN-CAP-NHAT-2.2.md). Trình xem `dist/animation.html` có thêm chế độ Đánh chuông.
''';f.write_text(s,encoding='utf-8')
(p/'BAN-CAP-NHAT-2.2.md').write_text('''# Bản 2.2 — Thao tác đánh chuông 3D

Bản trước chỉ làm chuông rung và phát âm khi bấm. Bản này bổ sung động tác thực tế trong khung cảnh.

- Dùi gỗ 3D có cán và đầu; hai tay bám cán, vai/khuỷu/cổ tay chuyển động, thân lấy đà.
- Bước lên vị trí đánh, đưa dùi ra sau, đánh vào thân chuông, thu tay và lùi về. Dùi tiếp xúc mặt trước thân chuông.
- Mốc chạm 1,45 giây: tiếng ngân và rung chuông bắt đầu, kèm vòng lan nhẹ. Không phát tiếng ngay khi bấm.
- Ghi nhận hành trình sau 2,8 giây khi động tác hoàn tất. Sau 4 giây mở lại nút đánh; chặn nhấn liên tục. Đóng/rời khu trước khi hoàn thành hủy timer và lượt chưa xong.
- Chuông có nắp cong, gờ và vành. Góc nhìn nghiêng thấy đủ nhân vật, dùi và chuông; mái/cột phía trước được ẩn trong cảnh riêng để tránh che thao tác. Rời gác chuông trả lại kiến trúc.
- Giữ điều khiển âm thanh, dữ liệu cũ, áo lam, quét lá và các hoạt động khác.
- Trình xem động tác có Đánh chuông với bảy mốc và nút phát; ảnh ở qa/v2.2/index.html.

Kiểm thử: 38/38 đạt, gồm thời điểm chạm/phát âm/rung, chưa chạm không ghi nhận, hủy hoạt động và tính liên tục của đường dùi. Đã kiểm tra WebGL trực tiếp desktop và viewport mobile 390×844, đánh lại và trở về khám phá. Âm thanh tổng hợp Web Audio; mức âm lượng tuân theo cài đặt người chơi. Chưa thử điện thoại vật lý. Mô hình và chuyển động thủ tục, không dùng mô phỏng va chạm vật lý toàn thân.
''',encoding='utf-8')
f=p/'KIEM-THU.md';s=f.read_text(encoding='utf-8')+'''\n## Bổ sung bản 2.2 — đánh chuông

38/38 kiểm thử đạt. Kiểm tra mới: trước mốc 1,45 giây chưa rung/chưa gọi tiếng ngân; mốc tiếp xúc mới kích hoạt; 2,8 giây mới ghi nhận; 4 giây mới đánh lại. Đóng trước tiếp xúc hủy timer và tiến độ. Kiểm tra đường dùi liên tục, vị trí tiếp xúc và quay về đúng tư thế.

QA WebGL thực: nhân vật cầm dùi, thực hiện động tác, có nút đánh lại sau khoảng nghỉ; camera desktop/mobile 390×844 thấy toàn thân và chuông. Có chuỗi ảnh cùng renderer/pose và ảnh trong game ở qa/v2.2. Chưa xác nhận âm lượng bằng thiết bị đo hoặc thử điện thoại vật lý.
''';f.write_text(s,encoding='utf-8')
q=p/'qa/v2.2'
html='''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Đánh chuông 3D · 2.2</title><style>body{max-width:1100px;margin:24px auto;padding:0 16px;background:#f4f0e5;color:#384335;font:16px system-ui}img{width:100%;max-height:85vh;object-fit:contain;border-radius:12px}figure{margin:28px 0}figcaption{margin:10px 0}</style><h1>Đánh chuông 3D · 2.2</h1><p>Gác chuông → Hoạt động → Đánh chuông. Cầm dùi, bước tới, lấy đà, chạm chuông và thu tay.</p><p><a href="../../dist/index.html">Chơi game</a> · <a href="../../dist/animation.html">Phát động tác</a></p>'''
for stem,label in [('bell-ready','Cầm dùi'),('bell-prepare','Lấy đà'),('bell-contact','Dùi chạm thân chuông'),('bell-retract','Thu dùi'),('bell-listen','Trở về, lắng nghe'),('bell-game','Hoạt động trong game'),('bell-mobile','Bố cục mobile')]:
 assert (q/(stem+'.jpg')).is_file(),stem
 html+=f'<figure><img loading="lazy" src="{stem}.jpg" alt="{label}"><figcaption>{label}</figcaption></figure>'
(q/'index.html').write_text(html+'</html>',encoding='utf-8')
f=p/'package_release.py';s=f.read_text(encoding='utf-8').replace("'BAN-CAP-NHAT-2.1.md','package.json'","'BAN-CAP-NHAT-2.1.md','BAN-CAP-NHAT-2.2.md','package.json'").replace("'qa/v2.1']","'qa/v2.1','qa/v2.2']").replace('di-chua-online-v2.1.zip','di-chua-online-v2.2.zip').replace("'qa/v2.1/index.html']","'qa/v2.1/index.html','qa/v2.2/bell-contact.jpg','qa/v2.2/index.html']");f.write_text(s,encoding='utf-8')
print('Prepared v2.2 documentation, gallery and package definition.')
