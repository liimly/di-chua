# 3.1 · Khu vườn hồ sen

Vào **Hồ sen → Hoạt động → Trồng sen**. Chọn một trong sáu khoảng nước, chọn sen hồng, trắng hoặc vàng và gửi kèm điều biết ơn (không bắt buộc).

## Đã triển khai

- Gieo hạt có hoạt ảnh hạt rơi và vòng nước. Hạt chỉ được thêm vào vườn khi thao tác hoàn tất.
- Bốn bước chăm: tưới để nhú mầm, chăm mầm thành lá, đón nắng tạo nụ, ngắm nụ mở thành hoa. Ba bước đầu kéo dài 3,2 giây; sen hé nở trong 5 giây.
- Cây 3D có hạt, thân, lá và cánh hoa riêng. Cánh hoa mở dần; tưới có giọt nước và gợn hồ, đón nắng có gợn sáng vàng. Cá bơi quanh hồ.
- Bảng tiến độ Hạt / Mầm / Lá / Nụ / Hoa, sáu ô có hình minh họa đúng giai đoạn. Cây đang chăm được khoanh trên hồ.
- Có thể dừng/đóng giữa bước; giữ nguyên giai đoạn đã hoàn tất. Chỉ ghi nhận hoạt động trồng sen khi hoa nở xong.
- Sửa/lưu điều biết ơn, xóa từng cây có xác nhận, gieo lại ô đã xóa. Nút dạo quanh hồ trả lại điều khiển di chuyển; có thể về khuôn viên để ghé nơi khác.
- Bố cục bảng cạnh dưới bên phải trên desktop, bảng cuộn dưới trên mobile; camera riêng giúp nhìn thấy hồ và nhân vật. Hỗ trợ chế độ giảm chuyển động.

## Lưu và tương thích

Mỗi cây lưu `slot`, `text`, `growth` (0–4), `color` và `stage` tương thích cũ. Sen cũ đã nở được giữ nguyên và gán màu hồng; hạt cũ bắt đầu ở bước hạt. Giữ nguyên khóa lưu và phiên bản dữ liệu để không mất tài khoản/tiến độ cũ.

Khách lưu theo cơ chế khách sẵn có trên trình duyệt. Tài khoản dùng cơ chế đồng bộ hồ sơ lên ổ đĩa của máy chủ hiện có, kèm bản dự phòng. Không có dịch vụ đồng bộ đám mây. Không đổi dữ liệu tài khoản thật trong quá trình QA.

**Cần dùng máy chủ mới cùng mã nguồn:** đóng máy chủ bản cũ rồi chạy `Choi-ngay.cmd` trong thư mục đã giải nén đầy đủ. Máy chủ cũ có thể lọc mất trường giai đoạn/màu mới khi lưu.

## Kiểm tra ngày 17/11/2026

- 60/60 kiểm thử đạt với Node 24: `node --test --test-isolation=none tests/core.test.cjs tests/journey.test.cjs tests/poses.test.cjs tests/offerings.test.cjs tests/persistence.test.cjs tests/auth.test.cjs`.
- Kiểm tra đăng ký/đăng nhập, các nghi thức hiện có, lưu hồ sơ sau mở lại máy chủ, tương thích sen cũ, màu/giai đoạn mới, hủy gieo/chăm, đủ sáu ô, xóa và gieo lại.
- Kiểm tra trình duyệt trực tiếp ở 1280×720 và 390×844: vào hồ, gieo, chăm đủ các bước, hoa mở, tải lại giữ cây/nội dung, trồng thêm các màu, dạo tiếp. Không tràn ngang ở 390px; bảng dài cuộn được.
- Ảnh chuỗi thao tác: `qa/lotus/index.html`.

## Giới hạn

Đây là chuỗi chăm sóc thư giãn do người chơi chủ động bấm; không mô phỏng sinh trưởng theo ngày thực, không phạt héo cây, chưa có thu hoạch/hạt giống trao đổi. Hiệu ứng gieo/tưới diễn ra tại cây trên hồ; nhân vật đứng ở bến, chưa có hoạt ảnh cầm bình tưới. Chưa đo FPS trên điện thoại vật lý. Cảnh 2D dự phòng hiển thị các giai đoạn và màu; hiệu ứng mở cánh liên tục dành cho WebGL.
