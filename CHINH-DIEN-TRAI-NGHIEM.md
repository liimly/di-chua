# Chính điện: hương trầm và tiếng chuông

Cập nhật ngày 19/11/2026. Mở game và tải lại trang, vào Chính điện.

- Khói hương mềm gồm 72 hạt trong ba lớp dùng chung một texture tạo tại máy. Bay lên, uốn nhẹ và tan dần; rõ hơn sau khi thắp hương. Không tải tài nguyên ngoài. Giảm chuyển động giữ khói đứng yên và tắt rung chuông/vòng ngân.
- Chuông đồng trên giá gỗ bên phải bàn thờ, có vùng chặn đi xuyên. Chọn Thỉnh chuông để nhân vật đi đến trạm, chọn Đánh chuông để nâng dùi, đánh và thu dùi. Âm thanh/rung bắt đầu ở mốc tiếp xúc 1.450 ms; hoàn thành ghi nhận ở 2.800 ms; kết thúc ở 4.000 ms.
- Đóng trước khi hoàn thành hủy lượt; đóng trước tiếp xúc không tạo tiếng ngân. Kết thúc vẫn ở trong điện. Hoạt động mới lưu dưới hallBell, độc lập gác chuông ngoài sân. Khôi phục tiến độ cũ giữ nguyên.
- Camera riêng cho chuông, điều chỉnh tránh đèn treo và giữ tượng Phật cùng nhân vật. Thanh hoạt động có bảy mục, chữ dễ đọc, focus bàn phím; trên mobile chia hai hàng và tách cần di chuyển khỏi thanh nút.
- Cảnh 2D dự phòng có khói và chuông minh họa; mức chi tiết hoạt ảnh thấp hơn WebGL.

## Kiểm tra
64/64 kiểm thử đạt: các luồng cũ, đường đi, lưu/khôi phục và xác thực; thêm kiểm thử chuông trong điện hoàn thành/khôi phục, dừng sớm rồi thắp hương tiếp. Trình duyệt kiểm tra WebGL ở 1280×720 và 390×844, tới chuông, đánh, tự đóng bảng, ở lại trong điện và khôi phục dấu hoàn thành sau tải lại. Không phát hiện console error trong lượt kiểm tra. Ảnh tại qa/hall-atmosphere/.

## Giới hạn
Khói là hiệu ứng hạt cách điệu, không mô phỏng thể tích hoặc tương tác gió vật lý. Chuông dùng âm thanh tổng hợp Web Audio, cần bật âm thanh; chưa đánh giá cảm nhận âm thanh bằng loa thật. Mobile được kiểm tra bằng viewport trình duyệt, chưa đo FPS trên điện thoại vật lý. Không thay đổi backend hoặc dữ liệu tài khoản.
