# Đi chùa online — Bản 1.3

## Chạy game

Giải nén, nhấp đúp `Choi-ngay.cmd` hoặc mở `dist/index.html`. Không cần cài thư viện hay Internet. Nếu muốn lưu trên địa chỉ ổn định: chạy `node server.cjs`, mở `http://127.0.0.1:4173`, Ctrl+C để dừng. Máy chủ chỉ lắng nghe trên máy hiện tại.

## Thay đổi

- Cảnh chơi lấp đầy viewport trình duyệt; bản đồ tổng thể và năm cảnh cận riêng: cổng, sân, chính điện, hồ sen, gác chuông. Đồ họa giữ đúng tỷ lệ, tọa độ tương tác đổi cùng camera.
- Chọn khu trong Menu/bảng chỉ đường, hoặc đến điểm đánh dấu trên bản đồ rồi nhấn E/Ghé thăm. Trong cảnh, nút Hoạt động mở những việc phù hợp. Về khuôn viên đưa nhân vật về lối vào khu vừa rời.
- Menu đóng/mở trong 250 ms; desktop nhớ lựa chọn. Điện thoại mặc định đóng, mở thành ngăn kéo có nền mờ. Chọn khu sẽ đóng menu. Có nút đóng, phím Escape, aria-expanded và nút Menu luôn hiện.
- Fade cảnh 450 ms. Canvas được cập nhật bằng ResizeObserver khi đổi kích thước hoặc đóng/mở menu. Góc nhìn theo nhân vật trong cảnh cận; chính điện có góc toàn phòng trên desktop, tiến gần nhân vật khi hành lễ.
- Giữ tất cả hoạt động, tên, Nam/Nữ, bốn màu áo, lời nguyện, sám hối, sen biết ơn, âm lượng và tiến độ. Bản lưu vẫn dùng khóa `an-nhien-journey-v1`, bổ sung trường cảnh/sidebar và giá trị mặc định tương thích bản cũ.
- Dâng hoa, thắp hương và lạy dùng nhân vật Canvas tại chỗ; bảng thao tác nhỏ nằm dưới cảnh. Có bó hoa/nén hương trên tay, động tác cúi chào và chu kỳ lạy 2,2 giây. Sám hối/ngồi yên dùng bảng gọn; không che mờ toàn cảnh.
- Đổi cảnh hủy timer hoạt động và âm thanh hiệu ứng cũ; mở Menu hủy lượt lạy đang làm. Chỉ tính lượt hoàn tất, giữ nút Dừng và số lượt 1/3/9 hoặc tự chọn 1–108. Tôn trọng giảm chuyển động và âm lượng.

## Tham khảo trực tiếp Sansa

Đã mở và vào được trải nghiệm tương tác tại [sansatemple.com](https://sansatemple.com/) ngày 12/11/2026. Quan sát được sân chùa 3D với nhân vật ở tiền cảnh, kiến trúc ở phía xa, cây mùa thu, lối đá/đèn, mặt hồ; cụm nút hệ thống ở mép trên và thanh hoạt động phía dưới. Hướng dẫn trên màn hình có bấm mặt đất để đi, kéo để xoay và cuộn để đổi khoảng cách. Thử nút chắp tay thấy nút chuyển sang trạng thái đang thực hiện và bị khóa tạm thời.

Áp dụng phù hợp: ưu tiên diện tích cảnh, nhân vật hiện diện khi hành lễ, gom nút ở mép màn hình, khóa thao tác đang diễn ra và nhịp chuyển cảnh chậm. **Đây là các quyết định thiết kế riêng:** bản đồ hai cấp, menu lưu trạng thái, năm cảnh Canvas, bảng nghi thức gọn và cơ chế lưu ngoại tuyến. Không khẳng định đây là tính năng của Sansa.

Chưa kiểm chứng đầy đủ hoạt ảnh ngồi/lạy và âm thanh thực tế của Sansa; không suy diễn cấu trúc mã hoặc hệ thống lưu của trang đó. Game này giữ bối cảnh chùa Việt, tiếng Việt và đồ họa/âm thanh do mã nguồn tự tạo; không sử dụng tài nguyên của Sansa.

## Kiểm tra và giới hạn

27/27 kiểm thử Node đạt; kiểm tra trực tiếp bằng trình duyệt ở desktop 1280×720, điện thoại mô phỏng 390×844 và 844×390, tablet 768×1024. Chi tiết ở `KIEM-THU.md`; ảnh ở `qa/v1.3` và trang ảnh bên dưới.

Game vẫn là 2D Canvas, các cảnh ngoài trời dùng những vùng cận của bản đồ chung; chính điện có phòng riêng. Không có xoay camera 3D, chơi nhiều người, đồng bộ tài khoản hoặc máy chủ dữ liệu. Chưa kiểm thử trên thiết bị iOS/Android thật và chưa đo FPS chuẩn trên máy cấu hình yếu. Âm thanh cần người chơi bật; phiên kiểm tra giao diện chủ yếu dùng chế độ im lặng, không đánh giá chất lượng nghe trên thiết bị thật. Toàn màn hình ở đây là viewport, không dùng Fullscreen API.

Để giữ dữ liệu cũ, tiếp tục mở game bằng cùng trình duyệt và cùng địa chỉ (hoặc đường dẫn file). Chuyển địa chỉ/cổng/trình duyệt có thể tạo vùng localStorage khác.

## Ảnh bản đồ và năm cảnh

![Khuôn viên](qa/v1.3/overview.jpg)
![Cổng chùa](qa/v1.3/gate.jpg)
![Sân chùa](qa/v1.3/yard.jpg)
![Chính điện](qa/v1.3/hall.jpg)
![Hồ sen](qa/v1.3/pond.jpg)
![Gác chuông](qa/v1.3/bell.jpg)
![Chính điện trên điện thoại](qa/v1.3/mobile-hall.jpg)
![Menu điện thoại](qa/v1.3/mobile-menu.jpg)
![Điện thoại ngang](qa/v1.3/mobile-landscape.jpg)
![Tablet](qa/v1.3/tablet.jpg)
