from pathlib import Path
p=Path(__file__).parent
f=p/'README.md';s=f.read_text(encoding='utf-8');a=s.index('## Chính điện');b=s.index('## Chạy ngay',a)
s=s[:a]+'''## Bản nâng cấp 1.3

Cảnh chơi chiếm toàn cửa sổ, có bản đồ tổng thể và năm cảnh cận. Menu có thể đóng/mở, nhớ lựa chọn trên desktop; điện thoại dùng ngăn kéo mặc định đóng. Chọn khu trong Menu/bảng chỉ đường hoặc nhấn E ở lối vào để chuyển cảnh. Nút **Về khuôn viên** trở về lối vào khu vừa rời, giữ tiến độ.

**Chính điện là khu trung tâm:** phòng đi lại thật với bàn thờ Phật, lư hương, bàn hoa, bàn viết lời nguyện, góc nhìn lại, chiếu lạy và góc tĩnh tâm. Chọn **Hoạt động** hoặc một góc trong Menu để nhân vật đi tới vị trí đó; cũng có thể tự đi bằng WASD/mũi tên/joystick rồi nhấn E. Dâng hoa, thắp hương và lạy dùng nhân vật ngay trong cảnh với bảng thao tác gọn. Chuyển khu hoặc mở Menu hủy lượt đang làm, không cộng sai số lượt.

Giữ tương thích bản lưu cũ, nhân vật nữ và mọi ghi chú. Xem **[báo cáo nâng cấp, tham khảo Sansa, giới hạn và ảnh cả năm khu](BAN-CAP-NHAT-1.3.md)**.

'''+s[b:]
s=s.replace('Nhân vật tự đi theo lối mòn; dùng phím/cần điều khiển để đổi hướng.','Khu được mở thành cảnh cận và Menu tự đóng. Trong chính điện, chọn góc hoạt động để nhân vật tự đi đến đó.')
f.write_text(s,encoding='utf-8')
f=p/'KIEM-THU.md';f.write_text('''# Kết quả kiểm tra bản 1.3 — 12/11/2026

## Tự động

Lệnh: `node --test tests/core.test.cjs tests/journey.test.cjs` — **27/27 đạt**.

Chạy bộ logic và controller thật trong harness DOM/Canvas/Audio giả lập; timer tiến có kiểm soát. Các bài này kiểm tra trạng thái và quy tắc, không thay thế kiểm tra hình ảnh hay âm thanh trên thiết bị thật.

- Tên tiếng Việt, Unicode, Nam/Nữ và bốn màu áo; thay hồ sơ giữ nội dung.
- Bản lưu cũ, dữ liệu lỗi/storage bị chặn, refresh giữ vị trí, phòng, khu, lời nguyện và tiến độ.
- Va chạm và đường đi mọi cặp khu ngoài sân/mọi góc trong điện; WASD, mũi tên, joystick, dừng khi thả; đi tự động ở 4 khung/giây.
- Dâng hoa, thắp hương, lời nguyện, sám hối có/không lưu và mục riêng.
- Lạy chỉ tính lượt đủ 2,2 giây; chống lặp, dừng/hủy giữa lượt, số lượt tùy chọn.
- Sen biết ơn: gieo, tưới, nở, sửa/xóa; thở 30/60 giây, dừng giữa chừng.
- Quét đủ 12 lá bằng di chuyển; chơi lại/dừng; chuông nghỉ 4 giây; tổng kết năm nơi.
- Menu desktop bật/tắt liên tục và nhớ lựa chọn; mobile mặc định đóng, nền mờ đóng menu và giữ tùy chọn desktop.
- Cả năm cảnh tự đóng menu, về đúng lối vào; refresh khôi phục khu đang ở.
- Menu/chuyển cảnh giữa lượt lạy hủy timer, không cộng nhầm hoạt động.

## Kiểm tra trực tiếp trong trình duyệt

| Kích thước viewport | Quan sát/kết quả |
| --- | --- |
| Desktop 1280×720 | Tạo nhân vật nữ, đi qua cả năm khu bằng Menu, toàn cảnh chính điện và bàn thờ; sidebar thu/mở; trở về bản đồ; từ điểm Hồ sen bấm Ghé thăm mở lại cảnh Hồ sen. Đạt. |
| Desktop 1280×720 | Đi tới chiếu lạy, hoàn tất một lượt: bộ đếm 0/1 → 1/1 và chỉ sau đó bật Hoàn tất. Đi tới bàn hoa, bảng gọn hiển thị cùng nhân vật; dâng hoa nhận trạng thái đã hoàn tất. Đạt. |
| Refresh | Giữ nhân vật nữ, khu đang ở, vị trí bàn hoa/chiếu lạy và tiến độ. Đạt. |
| Điện thoại mô phỏng 390×844 | Menu mặc định đóng, mở ngăn kéo có nền mờ, đóng bằng nền mờ không chọn nhầm địa điểm; nút âm thanh cùng hàng; chuyển Hồ sen tự đóng menu; joystick và tương tác hiển thị. Đạt. |
| Điện thoại ngang 844×390 | Cảnh co giãn đúng tỷ lệ, Menu/hoạt động/về khuôn viên truy cập được. Đạt. |
| Tablet 768×1024 | Canvas cập nhật đúng kích thước, nhân vật và thanh thao tác hiển thị. Đạt. |
| Console | Không có cảnh báo/lỗi JavaScript ghi nhận trong phiên kiểm tra cuối. |

Đã phát hiện và sửa khi kiểm tra: icon hoa quá lớn trong panel; âm thanh xuống dòng khi menu mở; vùng bấm nền mờ chồng lên drawer. Đã kiểm tra lại giao diện sau sửa.

Ảnh mới nằm tại `qa/v1.3`: overview, gate, yard, hall, pond, bell, ritual, mobile-hall, mobile-menu, mobile-landscape, tablet. Các ảnh QA ở thư mục khác thuộc những bản trước.

## Giới hạn

Responsive được kiểm tra bằng thay đổi viewport, chưa dùng điện thoại vật lý/iOS Safari. Chưa đo FPS chuẩn hay đánh giá nghe bằng loa thiết bị thật. Phiên UI dùng im lặng; logic khóa chuông và hủy timer được kiểm thử tự động. Canvas/Audio giả lập trong Node không kiểm chứng chất lượng render/âm thanh. Không có multiplayer, backend hay đồng bộ; chưa có URL publish do Sites chưa được bật. Sansa đã vào được cảnh tương tác và thử chắp tay, chưa xác nhận đầy đủ ngồi/lạy/âm thanh; xem phân biệt quan sát và đề xuất trong `BAN-CAP-NHAT-1.3.md`.
''',encoding='utf-8')
# A browser-openable gallery accompanies the Markdown report.
cards=[('overview','Khuôn viên'),('gate','Cổng chùa'),('yard','Sân chùa'),('hall','Chính điện'),('pond','Hồ sen'),('bell','Gác chuông'),('ritual','Bảng dâng hoa'),('mobile-hall','Chính điện trên điện thoại'),('mobile-menu','Menu điện thoại'),('mobile-landscape','Điện thoại ngang'),('tablet','Tablet')]
html='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ảnh game 1.3</title><style>body{margin:30px;background:#f5f3ea;color:#354333;font:16px Segoe UI}main{max-width:1280px;margin:auto}img{max-width:100%;max-height:850px;object-fit:contain;border-radius:12px}figure{margin:30px 0}figcaption{margin:12px 0;font-size:22px}</style><main><h1>Đi chùa online — Bản 1.3</h1><p>Ảnh kiểm tra giao diện desktop, điện thoại mô phỏng và tablet ngày 12/11/2026.</p>'
for name,label in cards:html+=f'<figure><figcaption>{label}</figcaption><img loading="lazy" src="{name}.jpg" alt="{label}"></figure>'
(p/'qa/v1.3/index.html').write_text(html+'</main></html>',encoding='utf-8')
