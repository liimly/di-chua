# Sân chung phủ rộng màn hình · 18/11/2026

- Cảnh luôn dùng toàn bộ viewport. Sidebar nổi lên trên cảnh; mở menu không còn làm hẹp canvas trên desktop.
- Camera sân chung gần hơn, góc thoáng hơn; tính khung hình theo mái chính điện, gác chuông, cổng và các lối đi thực tế. Bỏ khoảng trống lớn do khung bao cũ dư chiều cao.
- Nền vườn tiếp tục tới các mép màn hình, bỏ cảm giác khuôn viên là một tấm mô hình nhỏ có cạnh cắt.
- Trên màn hình dọc, xoay góc bao quát và nâng camera để nhìn thấy đủ các điểm đến. Nút đi đến thu gọn thành hai hàng, giữ joystick riêng phía trái.
- Giữ vị trí di chuyển, va chạm, các hoạt động và định dạng lưu dữ liệu hiện có. Phần mở rộng tới mép là cảnh nền; ranh giới đi bộ hiện có được giữ để tương thích tiến độ.

Kiểm tra: cú pháp JavaScript đạt; 26/26 kiểm thử hành trình đạt. Kiểm tra trực tiếp ở 1280×720 và 390×844, vào hồ rồi về sân, mở/đóng menu. Canvas vẫn rộng 1280px khi mở menu desktop; mobile không tràn ngang. Ảnh: `qa/courtyard-wide/desktop.jpg` và `mobile.jpg`.

Tải lại game bằng F5 để nhận thay đổi. Không cần tạo lại tài khoản hoặc bắt đầu hành trình mới.

## Cổng ra biên ngoài
Đưa cổng tam quan về mép trước khuôn viên (z=7,32), trả lại khoảng sân giữa. Điểm tương tác chuyển về y=946; vùng va chạm hai cột khớp vị trí mới. Cảnh 2D dự phòng và khung camera được chỉnh theo. 40/40 kiểm thử core/hành trình đạt; kiểm tra desktop và màn hình dọc. Ảnh: qa/gate-edge/.

