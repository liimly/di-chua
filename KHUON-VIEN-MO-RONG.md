# Khuôn viên mở rộng — 26/11/2026

- Mặt sân chính rộng 22 thay vì 14 đơn vị, sâu 10,5 thay vì 6,5; tăng số ô lát từ 96 lên 192.
- Đưa hai hàng cây từ khoảng ±11,6 ra ±14 đơn vị; kéo dài hàng cây tới cuối lối vào và lùi hàng cây sau điện. Trên desktop, cây tiền cảnh tạo viền sát hai cạnh màn hình.
- Đưa cổng từ z = 7,32 ra z = 11,5. Kéo dài lối vào và vùng đi lại phía trước. Tăng chiều sâu bản đồ từ 1050 lên 1325; người chơi mới đứng ở phía trong cổng mới.
- Chính điện rộng hơn 20%, cao và sâu hơn 8%; giữ hai tầng mái, hiên và tam cấp. Dịch gác chuông sang trái để tách nền và cột khỏi chính điện lớn hơn; điều chỉnh vị trí nhân vật, camera đánh chuông và vùng va chạm tương ứng.
- Camera toàn sân tính theo mái điện, gác chuông và cổng mới. Trên desktop, thanh địa điểm và nút tương tác chuyển sang góc dưới phải để lối vào không bị che. Màn hình dọc giữ bố cục nút và góc nhìn riêng.
- Giữ tài khoản, các cảnh thời điểm, giỏ sen, tiến độ và hoạt động. Các vị trí hợp lệ trong bản lưu cũ vẫn được dùng; vị trí nằm trong vật cản mới được cơ chế tải bản lưu đưa về điểm khởi đầu an toàn.

## Kiểm tra

75/75 kiểm thử đạt, gồm đường đi giữa mọi địa điểm, cổng mới, gác chuông, hoạt động trong điện, giỏ sen và tài khoản. Đã kiểm tra trực tiếp toàn cảnh desktop 1280 × 720, viewport dọc 390 × 844, đánh chuông tại vị trí mới và tự trở về sân. Không ghi nhận lỗi console. Ảnh tại `qa/grounds-expanded/desktop.jpg` và `mobile.jpg`.

Cây tiền cảnh có thể bị cắt một phần tại mép màn hình để tạo cảm giác sân phủ rộng; công trình và nút điều hướng chính vẫn nằm trong khung. Chưa đo hiệu năng trên điện thoại vật lý. Bản 2D dự phòng được điều chỉnh kích thước và vị trí nhưng chưa kiểm tra trực tiếp trên thiết bị không có WebGL.

Chạy lại máy chủ bằng `Choi-ngay.cmd` trong bản mới nếu đang dùng một tiến trình cũ, rồi F5 trang game. Giữ nguyên thư mục dữ liệu `%LOCALAPPDATA%\DiChuaOnline`.
