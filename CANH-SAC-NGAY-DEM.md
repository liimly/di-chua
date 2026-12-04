Cập nhật 27/11/2026: đã bổ sung chế độ theo giờ thực tế, mặc định tự động. Xem THOI-GIAN-THUC.md; phần bên dưới mô tả bản chọn cảnh thủ công trước đây.

# Bình minh, chiều tà và đêm đèn lồng — 26/11/2026

## Sử dụng

Trong game, bấm nút thời điểm ở góc trên (Nắng / Bình minh / Chiều tà / Đêm đèn). Chọn một cảnh để tiếp tục dạo bước. Cũng có thể mở từ Cài đặt → Đổi thời điểm trong ngày.

- **Nắng ban ngày:** giữ ánh sáng ban ngày quen thuộc.
- **Bình minh:** ánh hồng nhẹ và nguồn sáng thấp ở phía đối diện chiều tà.
- **Chiều tà:** nắng vàng cam, bóng dài; đèn lồng bắt đầu sáng nhẹ.
- **Đêm đèn lồng:** ánh xanh như trăng, đèn lồng giấy ở hiên và hai dây đèn trên sân, vùng sáng ấm trên lối đi và các đốm sáng trang trí.

Ánh sáng, màu môi trường, bóng đổ và cường độ đèn chuyển dần, không đổi ngay thành một khung hình khác. Đèn đung đưa nhẹ. Chế độ giảm chuyển động giữ đèn/đốm sáng đứng yên và đổi ánh sáng ngay. Ban đêm không phát tiếng chim ban ngày. Chính điện vẫn giữ ánh sáng hành lễ ấm; trở ra sân khôi phục cảnh đã chọn.

## Lưu dữ liệu và tương thích

Lựa chọn nằm trong `settings.timeOfDay` của bản lưu hiện có, độc lập cho từng tài khoản; khách lưu trên trình duyệt. Bản lưu cũ hoặc giá trị không hợp lệ dùng ban ngày. Giỏ sen, lịch sử dâng hoa và các hoạt động không thay đổi. Máy chủ cần chạy mã core mới để giữ trường bổ sung; giữ nguyên thư mục dữ liệu tài khoản khi cập nhật.

Đây là cảnh người chơi chủ động chọn, chưa tự đổi theo đồng hồ thực hoặc chu kỳ ngày đêm. Không làm sen lớn nhanh hoặc thay thời gian của hoạt động.

## Kiểm tra và giới hạn

- 75/75 kiểm thử đạt, gồm đổi qua cả bốn cảnh, giữ tiến độ, khôi phục sau tải lại, khởi động lại máy chủ và đăng xuất/đăng nhập.
- Đã kiểm tra trực tiếp bình minh, chiều tà và đêm ở desktop; kiểm tra đêm ở viewport 390 × 844, tải lại vẫn giữ cảnh, vào điện rồi trở ra sân. Không ghi nhận lỗi console.
- Ảnh tại `qa/daylight/`: `dawn.jpg`, `sunset.jpg`, `night.jpg`, `night-mobile.jpg`.
- Dùng vật liệu chung và bốn đèn cục bộ không tạo thêm bản đồ bóng đổ. Bản 2D dự phòng có lớp màu thời điểm và dây đèn đơn giản; chưa kiểm tra trực tiếp trên thiết bị không hỗ trợ WebGL hoặc đo FPS trên điện thoại vật lý.
