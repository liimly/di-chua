from pathlib import Path
import json
p=Path(__file__).resolve().parent
files={
'README.md':'''# Đi chùa online — 2.0

Game 3D tiếng Việt, chơi ngoại tuyến không cần tài khoản. Nhân vật nam/nữ mặc áo lam, chính điện có tượng Phật, bàn thờ, lư hương, hoa và đệm hành lễ.

## Chạy ngay

1. Giải nén toàn bộ gói.
2. Nhấp đúp `Choi-ngay.cmd` hoặc mở `dist/index.html` bằng trình duyệt hiện đại có WebGL.
3. Chọn Vào chùa/Tiếp tục. Đổi tên, giới tính và sắc áo lam trong Cài đặt.

Nếu trình duyệt hạn chế lưu từ tệp, dùng Node.js: chạy `npm start` rồi mở http://127.0.0.1:4173. Không cần npm install. Để chơi trên điện thoại, phục vụ toàn bộ `dist` qua hosting tĩnh HTTPS.

## Điều khiển và hoạt động

WASD/mũi tên, joystick hoặc chạm lối đi để di chuyển; E để tương tác. Menu/bảng chỉ đường đưa nhân vật tới các khu. Trong điện có thanh hoạt động phía dưới, âm thanh và nút về khuôn viên ở trên.

- Thắp hương: cầm, nâng, đưa tay, cắm xuống lư, buông và trở về. Hương ở lại trong lư khi hoàn tất.
- Dâng hoa: chọn sen/cúc/huệ; bó hoa xuất hiện trên tay, được nâng rồi đặt vào bình. Lưu loại hoa đã dâng.
- Lạy Phật: chọn số lượt, bắt đầu và thực hiện từng lượt. Chu kỳ 7,8 giây có chắp tay, quỳ, đặt tay, phủ phục và đứng dậy. Chỉ đếm khi hoàn tất; có nút Dừng.
- Giữ lời nguyện, sám hối, sổ hành trình, hồ sen, quét sân, chuông, tĩnh tâm và tiến độ cũ.

## Xem động tác và mã nguồn

[Thư viện ảnh](qa/v2.0/index.html) có toàn cảnh và chuỗi hành lễ. Mở [trình xem động tác](dist/animation.html) để phát liên tục hoặc chọn từng giai đoạn; trình xem không thay đổi tiến độ.

`dist/core.js`: trạng thái/lưu trữ; `app.js`: giao diện/hoạt động; `world3d.js`: mô hình/ánh sáng/camera; `poses.js`: hoạt ảnh và IK; `ui3d.css`: responsive. `world.js` là Canvas dự phòng khi thiếu WebGL.

Three.js 0.160.1 được đóng gói trong `dist/vendor`, kèm giấy phép MIT. Mô hình dựng bằng mã, không tải tài nguyên mạng. Chạy `npm test` để kiểm tra logic với Node.js hiện đại.

Tiến độ lưu trong trình duyệt, chưa có đồng bộ tài khoản. Xem [báo cáo cập nhật](BAN-CAP-NHAT-2.0.md) và [kiểm thử](KIEM-THU.md).
''',
'BAN-CAP-NHAT-2.0.md':'''# Bản cập nhật 2.0 — Không gian hành lễ 3D

## Hoàn thành

- Nhân vật 3D đầu/thân/tay/chân riêng, ánh sáng và bóng; giữ tên, nam/nữ, tóc và bốn lựa chọn ngoại hình.
- Tất cả áo chuyển thành các sắc áo lam, tay áo dài và quần đồng bộ. Bản lưu cũ giữ giới tính và chỉ số ngoại hình.
- Thắp hương 6,2 giây: cầm → nâng → đưa tới lư → hạ chân hương vào tro → buông → trở về. Nén hương còn trong lư khi hoàn tất.
- Dâng hoa 6,4 giây: bó năm bông xuất hiện trên tay, nâng, đưa tới bình và đặt xuống rồi buông. Hoa đã dâng và loại hoa được lưu.
- Chính điện 3D có tượng Phật, tòa sen, bàn thờ, đèn, hoa, lư hương, sàn lát, cột và đệm. Khuôn viên/các cảnh khám phá cũng dùng 3D.
- Lạy 7,8 giây chuyển động khớp và IK chân. Camera sau chếch bên, đủ rộng thấy cả người và tượng; chuyển góc nhẹ khi bắt đầu/kết thúc.
- UI toàn viewport, Menu ẩn/hiện, thanh hoạt động gọn, tên, âm thanh và nút trở về; bố cục dọc/ngang.
- Giữ điều hướng, lời nguyện, sám hối, sổ hành trình và tiến độ. Đóng hoạt động giữa chừng không ghi nhận hoàn tất.

## Bàn giao

Mở `Choi-ngay.cmd` để chơi. `dist/animation.html` dùng cùng renderer và chuyển động như game, có phát chu kỳ hoặc chọn từng mốc. [Ảnh minh họa](qa/v2.0/index.html) có toàn cảnh, đủ bảy mốc lạy, thao tác cắm hương/đặt hoa/buông tay và mobile. Bàn giao chuỗi ảnh thay cho video.

Dùng lại geometry/material, sàn instancing, pixel ratio tối đa 1,5, một bóng đổ 1024; Three.js nội bộ không cần CDN.

## Tham khảo và giới hạn

Tham khảo [Sansa](https://sansatemple.com/) về tỷ lệ đầu lớn dễ thương, góc nhìn người thứ ba và UI ít che cảnh. Đã xem và tương tác trang tham khảo; không sao chép mã hay tài nguyên.

Mô hình thủ tục tối giản, IK gần đúng, chưa có mô phỏng vải/ngón tay/va chạm toàn thân. Các loại hoa dùng chung cấu trúc bó và khác màu, chưa phải mô hình thực vật chính xác cho từng loài. Thiếu WebGL dùng Canvas với nhãn dự phòng rõ ràng. Chưa đo FPS trên điện thoại vật lý, chưa kiểm tra Safari/iOS thực. Đây là gói chạy cục bộ, chưa xuất bản hosting.

Xem [kiểm thử 33/33](KIEM-THU.md).
''',
'KIEM-THU.md':'''# Kiểm thử 2.0 — 13/11/2026

## Tự động

`npm test`: **33/33 đạt**, không bỏ qua. Bao gồm bản lưu cũ, tên/giới tính, ghi chú riêng, đường đi/va chạm, chuyển khu, joystick, hủy dâng lễ giữa chừng, thời điểm ghi nhận lượt lạy, chuyển động khớp/IK và vị trí hương/hoa khi đặt.

Controller dùng DOM/Canvas giả lập; kiểm thử logic không thay thế kiểm tra hình ảnh WebGL.

## Trực tiếp trong trình duyệt

- WebGL thực: thấy tượng, nhân vật, đệm và bóng đổ. Góc lạy giữ đủ toàn thân và tượng.
- Vào điện → đến chiếu → chọn lượt → lạy; dừng không cộng, đủ chu kỳ mới ghi nhận; tiếp tục khám phá, viết/lưu lời nguyện.
- Nhân vật nữ và tên từ bản lưu cũ được giữ. Áo chuyển sang lam.
- Chạy thắp hương hoàn tất: nâng, đưa và hạ vào lư; thông báo hoàn thành, hương còn trong lư.
- Chạy dâng hoa cúc hoàn tất: bó hoa trên tay, đưa xuống bình; hoa ở lại trên bàn. Tải lại và mở hoạt động vẫn chọn Hoa cúc.
- Trình xem động tác dùng cùng renderer/pose; chụp bảy giai đoạn lạy và các mốc cắm hương/đặt hoa.
- Desktop 1280×720; responsive dọc 390×844 và ngang 844×390 trong trình duyệt. Ảnh dọc mới có áo lam và hoa. Không có lỗi console trong lượt cuối.

## Giới hạn

Chưa đo FPS trên điện thoại vật lý hay thử Safari/iOS thực; không khẳng định FPS tối thiểu. Ảnh tĩnh là các mốc trong chu kỳ; mở `dist/animation.html` để xem liên tục. Mô hình/IK gần đúng, chưa có vải hoặc va chạm toàn thân. Canvas 2D là dự phòng khi không có WebGL.
'''
}
for name,content in files.items(): (p/name).write_text(content,encoding='utf-8')
q=p/'qa/v2.0'
shots=[('hall-overview','Toàn cảnh chính điện · áo lam'),('bow-01-clasp','1. Chắp tay'),('bow-02-kneel','2. Quỳ xuống'),('bow-03-hands','3. Đặt tay'),('bow-04-prostrate','4. Phủ phục'),('bow-05-rise','5. Nâng người'),('bow-06-stand','6. Đứng dậy'),('bow-07-complete','7. Hoàn tất'),('incense-insert','Cắm hương vào lư'),('incense-release','Hương ở lại sau khi buông'),('flowers-held','Bó hoa trên tay'),('flowers-place','Đặt hoa vào bình'),('flowers-release','Buông tay'),('flowers-game-complete','Hoa cúc đã dâng trong game'),('mobile-flowers','Mobile · áo lam và hoa')]
html='''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ảnh cập nhật 2.0</title><style>body{margin:24px auto;padding:0 18px;max-width:1100px;background:#f4f0e5;color:#384335;font:16px system-ui}img{width:100%;max-height:85vh;object-fit:contain;background:#e8e1cf;border-radius:14px}figure{margin:26px 0}figcaption{margin:10px 0}a{color:#485f46}</style><h1>Đi chùa online · 2.0</h1><p>Ảnh chụp WebGL thực. Chuỗi ảnh dùng cùng mô hình và hoạt ảnh như game.</p><p><a href="../../dist/index.html">Chơi game</a> · <a href="../../dist/animation.html">Phát động tác tương tác</a></p>'''
for stem,label in shots:
    assert (q/(stem+'.jpg')).is_file(),stem
    html+=f'<figure><img loading="lazy" src="{stem}.jpg" alt="{label}"><figcaption>{label}</figcaption></figure>'
(q/'index.html').write_text(html+'</html>',encoding='utf-8')
print('Updated README, release report, QA report and screenshot gallery.')
