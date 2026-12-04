# Thời tiết trong khuôn viên

Bản cập nhật 01/12/2026, game 3.1.0.

## Cách dùng

Trong game, chọn nút thời tiết trên thanh điều khiển, cạnh nút thời điểm. Trên điện thoại, nút thời tiết ở góc trái dưới hàng Menu. Có thể mở từ Menu → Cài đặt → Cảnh sắc khuôn viên → Chọn thời tiết.

- Trời quang: giữ cảnh sáng/tối hiện tại.
- Mưa nhẹ: mưa rơi 3D trong sân, gợn nước trên hồ sen và mặt sân, ánh sáng dịu lại. Bật âm thanh để nghe tiếng mưa.
- Sương sớm: sương mỏng trôi thấp, cảnh xa mờ nhẹ. Có thể chọn ở bất kỳ thời điểm nào.
- Gió thu: thưa lá vàng trôi chậm ngang sân, đèn lồng đung đưa nhẹ và tiếng gió khi bật âm thanh.

Thời tiết kết hợp với chế độ giờ thực tế hoặc bốn thời điểm thủ công. Ví dụ: chọn Đêm đèn lồng rồi Mưa nhẹ. Đây là thời tiết do người chơi chọn, không phải dự báo ngoài đời và không thu thập vị trí.

## Trải nghiệm

Mưa và sương chuyển dần trong vài giây. Vùng mưa rơi chừa các mái chính điện, gác chuông và cổng. Khi vào chính điện, mưa, sương và lá bay được ẩn; âm thanh mưa/gió nhỏ lại và lọc dịu hơn. Khi trở ra sân, thời tiết đã chọn xuất hiện lại.

Âm thanh mưa/gió được tổng hợp bằng Web Audio tại máy, dùng mức Âm thanh nền trong Cài đặt; nút tắt âm thanh áp dụng cho cả thời tiết. Đổi cảnh âm thanh chuyển dần; chuyển tab ẩn tạm ngưng âm thanh theo cơ chế hiện có. Không tải file âm thanh bên ngoài.

Thời tiết không thay đổi số lượt lạy, tiến độ sen, lịch sử thiền hoặc nội dung nhật ký.

## Lưu và tối ưu

settings.weather được kiểm tra và lưu cùng hồ sơ: clear/rain/mist/wind. Bản lưu cũ hoặc giá trị sai mặc định trời quang. Tài khoản lưu riêng qua backend cục bộ, khách lưu trong trình duyệt. Đăng nhập lại khôi phục lựa chọn. Không cần dịch vụ hoặc cấu hình mới.

Mưa dùng một bộ hạt được cấp phát trước: tối đa 420 hạt desktop, 180 hạt ở viewport nhỏ hơn 761px; gợn dùng instancing, tối đa 32/16 vòng. Lá gió thu tối đa 88/44 chiếc (desktop/mobile): 64/32 lá rơi quanh tán cây và 24/12 lá trôi ngang sân. Lớp lá rụng tĩnh dưới gốc có 108 lá/cây phong. Lá trôi chậm, ít xoay; đèn lồng đung đưa rất nhẹ và tiếng gió nhỏ hơn. Không tạo mới mô hình theo từng khung hình. Có nút Giảm hiệu ứng chuyển động trong menu thời tiết: tắt mưa rơi/lá bay, giữ gợn và sương tĩnh. Cảnh trong chính điện không vẽ hạt thời tiết.

Renderer 2D dự phòng có lớp mưa, sương và lá bay đơn giản; không có gợn 3D hoặc che mái chi tiết như WebGL.

## Kiểm tra

82/82 kiểm thử Node đạt: lựa chọn bốn thời tiết, bản lưu cũ/dữ liệu sai, khôi phục sau tải lại, giảm chuyển động, giữ nguyên giờ và tiến độ, lưu thời tiết qua backend rồi đăng xuất/đăng nhập lại. Các kiểm thử trò chơi trước đây tiếp tục đạt.

Đã kiểm tra trực tiếp trên desktop 1280×720 và viewport 390×844:

1. Chọn mưa và quan sát sân/hồ sen, bật âm thanh không phát sinh lỗi khởi tạo Web Audio.
2. Chuyển sương → gió thu → mưa đêm đèn lồng.
3. Mobile hiển thị 180 hạt; giảm chuyển động về 0 hạt chuyển động.
4. Vào chính điện: không còn hạt ngoài trời (0), cảnh hành lễ giữ ánh sáng ấm.
5. Tải lại: lựa chọn Mưa nhẹ vẫn được khôi phục.
6. Không thấy lỗi console trong các luồng trên.

Ảnh tại qa/weather: rain-courtyard.jpg, rain-pond.jpg, mist-courtyard.jpg, wind-courtyard.jpg, rain-lantern-night.jpg, rain-mobile.jpg, weather-menu-mobile.jpg, rain-sheltered-hall.jpg.

## Giới hạn

Chưa có dự báo thời tiết thực tế hoặc tự đổi thời tiết theo lịch. Sương và giọt mưa là hiệu ứng nhẹ, chưa có mô phỏng nước vật lý, vũng nước hoặc phản chiếu mặt sân. Âm thanh là tổng hợp, chưa dùng bản thu mưa/gió thực địa. Chưa đo FPS hoặc kiểm tra chất lượng âm thanh trên điện thoại vật lý; kiểm tra mobile dùng viewport trình duyệt.