# Chính điện · kiến trúc và giao diện mới

Cập nhật ngày 18/11/2026. Tham khảo trực tiếp phong cách không gian tại [Sansa](https://sansatemple.com/): mái ngói cong màu trầm, hàng cột gỗ, cửa ô và các điều khiển gọn ở mép màn hình. Mô hình trong game được dựng bằng mã nguồn hiện có; không sao chép tài nguyên của trang tham khảo.

## Đã cập nhật

- Mặt tiền chính điện trong sân: mái ngói cong với hàng ngói, sống mái và diềm; cột gỗ, bậc tam cấp, cửa chính, cửa ô và biển An Nhiên Tự.
- Nội thất: mái phía sau, xà và đầu cột xanh trầm, viền gỗ/vàng dịu, cửa ô hai bên, nền bệ và lối vào. Phía trước mở để quan sát được hoạt động bên trong.
- Khu thờ trung tâm: nền khám thờ xanh, quầng sáng vừa với tượng Phật, biển chính điện rõ ràng; giữ bàn thờ, đèn, hoa và lư hương.
- Ánh sáng riêng bên trong dịu hơn sân, giữ sắc gỗ và tượng Phật ấm.
- Nút nghi thức có biểu tượng và nhãn; điện thoại có vùng chạm cao 49px. Giữ menu, điều khiển âm thanh, trở về sân và tên người chơi.
- Gộp các thanh ô cửa thành instanced mesh; khung nội thất kiểm tra khoảng 383 draw calls, giảm từ 501 trước bước gộp. Đây không phải kết quả đo FPS trên thiết bị vật lý.

## Kiểm tra

- Cú pháp `dist/world3d.js`, `dist/app.js` đạt.
- 31/31 kiểm thử hành trình, hoạt ảnh và dâng lễ đạt: `node --test --test-isolation=none tests/journey.test.cjs tests/poses.test.cjs tests/offerings.test.cjs`.
- Trình duyệt trực tiếp 1280×720 và 390×844: sân → vào chính điện → tới chiếu → lạy đủ một lượt → trở ra sân. Điện thoại không tràn ngang; camera thấy đồng thời nhân vật và tượng Phật trong tư thế cúi lạy.
- Ảnh tại `qa/temple-design/`: mặt ngoài, nội thất desktop/mobile và góc hành lễ.
- Không thay đổi tài khoản, định dạng lưu, vị trí va chạm hoặc các hoạt động có sẵn. Không dùng tài khoản thật cho kiểm thử nghi thức.

## Giới hạn

Nội thất dùng kiến trúc mở phía trước và mở phần mái gần camera để giữ tầm nhìn hành lễ. Không phải mô hình kiến trúc lịch sử chính xác hay bản sao Sansa. Cảnh 2D dự phòng giữ cách thể hiện cũ; kiến trúc mới áp dụng cho WebGL 3D. Chưa đo hiệu năng trên điện thoại vật lý.

Nhấn F5 khi mở game để nhận bản cập nhật; không cần tạo lại tài khoản.
