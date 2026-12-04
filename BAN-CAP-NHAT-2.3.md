# Bản 2.3 — Toàn cảnh sân chung và di chuyển tiếp sau đánh chuông

## Hoàn thành

- Mở rộng mặt sân lát từ khoảng 8×4 lên 14×6,5 đơn vị mô hình; thêm nền lát và lối nối tới gác chuông.
- Camera toàn cảnh căn theo biên khuôn viên và tỷ lệ màn hình, thấy các địa điểm chính. Màn hình dọc đổi hướng quan sát để tận dụng chiều cao. Điều chỉnh sương và khoảng nhìn xa để cảnh không bị mờ khi lùi camera.
- Thêm tên địa điểm có thể chạm, thanh Đi đến và đường chấm dẫn đường. Nhân vật đi bộ theo đường tìm được; phím/joystick vẫn có thể đổi hướng.
- Sau một lượt đánh chuông 4 giây, bảng thao tác tự đóng, cất dùi và camera chuyển mượt về sân chung. Giữ vị trí nhân vật gần gác chuông, đóng sidebar và mở lại điều khiển. Có thể đi tiếp tới khu khác ngay.
- Nút Về sân chung cho phép thoát sớm. Lượt chưa xong không được ghi nhận. Có thể ghé lại chuông để thực hiện lượt mới.
- Giữ dữ liệu hành trình, nhân vật, áo lam và các hoạt động đã có.

## Kiểm tra

40/40 kiểm thử tự động đạt. Thêm kiểm thử đánh chuông xong tự trở về, giữ vị trí, đi bộ tới chính điện; thoát sớm rồi điều khiển được nhân vật và không ghi nhận lượt hủy.

Đã kiểm tra trực tiếp WebGL desktop 1280×720 và viewport dọc 390×844: chuông → tự về toàn cảnh → chọn Chính điện → đi bộ và vào điện. Các nhãn địa điểm cũng dẫn đường. Ảnh ở qa/v2.3/index.html. Chưa kiểm tra điện thoại vật lý hoặc đo FPS tối thiểu.

Bản này thay luồng giữ bảng để đánh lại của bản 2.2 bằng tự trở về sân sau mỗi lượt, theo yêu cầu mới. Mở Choi-ngay.cmd để chơi.
