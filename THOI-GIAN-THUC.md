# Cảnh sắc theo thời gian thực

Cập nhật 27/11/2026. Không cần cài thêm thư viện, backend hoặc kết nối Internet.

## Cách dùng

Mặc định cảnh tự theo giờ địa phương của thiết bị. Nút thời điểm góc trên có ký hiệu đồng hồ và mô tả giờ hiện tại khi dùng chế độ tự động. Bấm nút này → Theo giờ thực tế, hoặc chọn một trong bốn cảnh thủ công. Lựa chọn được lưu riêng theo tài khoản; khách lưu trên trình duyệt.

- 05:00–07:00: bình minh.
- 07:00–16:00: ban ngày.
- 16:00–19:00: chiều tà.
- 19:00–05:00: đêm đèn lồng.

Ánh sáng không chỉ đổi ở ranh giới: màu trời, màu nắng, hướng nắng, độ sáng và đèn được nội suy dần theo giờ. Các mốc đồ họa là 05h đêm, 06h bình minh, 07h ngày, 16h ngày, 17h30 chiều tà, 19h đêm. Đèn lồng tăng sáng dần khi chiều tối, dịu lại khi trời sáng. Trong chính điện vẫn giữ ánh sáng ấm để hành lễ rõ ràng.

Game đọc đồng hồ mỗi giây khi trang đang hiển thị, không ghi bản lưu mỗi giây. Quay lại tab hoặc mở game sẽ tính lại từ giờ hiện tại, không chạy bù thời gian vắng mặt. Không thay đổi thời gian thiền, chăm sen hoặc tiến độ hành lễ. Không dùng vị trí GPS, không gửi giờ thiết bị đi dịch vụ ngoài.

## Tương thích

Bản lưu chưa có timeMode được nâng sang tự động; vẫn giữ cảnh thủ công cũ trong timeOfDay để có thể chọn lại. Các lựa chọn mới lưu timeMode auto/manual cùng tiến độ. Backend dùng bộ sanitize chung nên cần đóng máy chủ bản cũ và mở lại khi cập nhật ZIP. Link game trên máy đã được khởi động lại bằng bản mới.

## Kiểm tra

80/80 kiểm thử đạt. Bao gồm ranh giới 05/07/16/19h, nửa đêm, mức trộn giữa các mốc, đồng hồ sai, tải bản lưu cũ, đổi giờ khi đang chơi, ẩn/hiện tab, chọn thủ công không bị tự đổi, quay về tự động, khôi phục sau tải lại và lưu lựa chọn thủ công theo tài khoản qua backend.

Đã kiểm tra trực tiếp cảnh 3D, chuyển tự động → đêm thủ công → tự động, tải lại và xác minh chế độ vẫn được giữ; không thấy lỗi console. Đã xem menu trên desktop và viewport 390×844. Các ranh giới giờ được kiểm tra bằng đồng hồ kiểm thử, không chờ đủ một ngày thực tế. Chưa kiểm tra trên điện thoại vật lý.

Ảnh: qa/realtime/realtime-desktop.jpg, time-picker.jpg, manual-night.jpg, time-picker-mobile.jpg.

## Giới hạn

Giờ lấy từ thiết bị, không phải thời gian máy chủ được xác thực. Lịch sáng/tối cố định để tạo cảnh, chưa tính giờ mặt trời mọc/lặn theo mùa hoặc vị trí địa lý. Hiệu ứng chuyển liên tục áp dụng renderer 3D; renderer 2D dự phòng đổi theo bốn khoảng thời gian.