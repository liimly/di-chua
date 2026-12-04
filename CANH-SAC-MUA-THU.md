# Cảnh sắc mùa thu trong khuôn viên

- Thêm 10 cây phong xen với hàng cây xanh ở rìa khuôn viên. Thân và cành riêng; tán ba tầng bằng lá phong nhiều thùy, phối cam, đỏ gạch và vàng.
- Thảm lá rụng dày hơn: 108 lá quanh mỗi gốc phong (tăng 50% từ 72), bố trí ngoài rìa để giữ lối đi và các điểm tương tác dễ nhìn.
- 64 lá rơi chậm quanh các cây phong trên desktop, 32 trên mobile. Thêm 12/6 lá trôi trong sân ở thời tiết thường, 24/12 khi chọn Gió thu. Hiệu ứng ẩn trong chính điện, khi quét sân và khi bật Giảm chuyển động. Cây cùng thảm lá tĩnh vẫn được giữ.
- Lá của hoạt động quét sân cũng có hình lá phong; vẫn thu gom và đếm theo cơ chế cũ. Lá rụng trang trí dưới cây không tính vào 12 chiếc lá nhiệm vụ.
- Cảnh 2D dự phòng thêm cây màu thu và lá phong vàng.

Hình cây, tán và lá được dựng bằng mã nguồn, không cần tải hình ảnh bên ngoài. Tán, thảm và lá bay dùng instanced mesh để gộp hiển thị. Không thêm vật cản hoặc thay đổi tài khoản/định dạng lưu.

Kiểm tra: cú pháp JavaScript đạt; 26/26 kiểm thử hành trình đạt. Kiểm tra trực tiếp ở desktop 1280×720 và màn hình dọc 390×844, bật/tắt giảm chuyển động và thu gom hai lá vào giỏ. Bản 3D không có lỗi JavaScript khi quan sát cảnh. Chưa đo FPS trên điện thoại vật lý.

Ảnh: `qa/autumn/desktop.jpg`, `mobile.jpg`, `reduced-motion.jpg`, `sweep.jpg`. Nhấn F5 để tải cảnh mới.
