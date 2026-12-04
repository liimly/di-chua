# Kiểm thử 2.0 — 13/11/2026

## Tự động

`npm test`: **33/33 đạt**, không bỏ qua. Bao gồm bản lưu cũ, tên/giới tính, ghi chú riêng, đường đi/va chạm, chuyển khu, joystick, hủy dâng lễ giữa chừng, thời điểm ghi nhận lượt lạy, chuyển động khớp/IK và vị trí hương/hoa khi đặt.

Controller dùng DOM/Canvas giả lập; kiểm thử logic không thay thế kiểm tra hình ảnh WebGL.

## Trực tiếp trong trình duyệt

- WebGL thực: thấy tượng, nhân vật, đệm và bóng đổ. Góc lạy giữ đủ toàn thân và tượng.
- Vào điện → đến chiếu → chọn lượt → lạy; dừng không cộng, đủ chu kỳ mới ghi nhận; tiếp tục khám phá, viết/lưu lời nguyện.
- Nhân vật nữ và tên từ bản lưu cũ được giữ. Áo chuyển sang lam.
- Chạy thắp hương hoàn tất: nâng, đưa và hạ vào lư; thông báo hoàn thành, hương còn trong lư.
- Chạy dâng hoa cúc hoàn tất: bó hoa trên tay, đưa xuống bình; hoa ở lại trên bàn. Tải lại và mở hoạt động vẫn chọn Hoa cúc.
- Trình xem động tác dùng cùng renderer/pose; chụp bảy giai đoạn lạy và các mốc cắm hương/đặt hoa.
- Desktop 1280×720; responsive dọc 390×844 và ngang 844×390 trong trình duyệt. Ảnh dọc mới có áo lam và hoa. Không có lỗi console trong lượt cuối.

## Giới hạn

Chưa đo FPS trên điện thoại vật lý hay thử Safari/iOS thực; không khẳng định FPS tối thiểu. Ảnh tĩnh là các mốc trong chu kỳ; mở `dist/animation.html` để xem liên tục. Mô hình/IK gần đúng, chưa có vải hoặc va chạm toàn thân. Canvas 2D là dự phòng khi không có WebGL.

## Bổ sung bản 2.1 — quét lá

35/35 kiểm thử đạt. Hai kiểm thử mới xác nhận dẫn đến lá gần nhất, khóa quét lặp, bộ đếm chỉ tăng sau hoạt ảnh, dừng không ghi nhận hoàn tất và có thể gom đủ 12 lá rồi chơi lại. Kiểm thử cũ đã cập nhật để chờ động tác hoàn tất.

QA WebGL thực: chổi và lá/giỏ nhìn rõ; bộ đếm tăng theo nhóm lá sau mỗi động tác; viewport 390×844 có đủ nút và joystick. Ảnh mới ở qa/v2.1. Kết quả 33/33 phía trên là lịch sử bản 2.0.

## Bổ sung bản 2.2 — đánh chuông

38/38 kiểm thử đạt. Kiểm tra mới: trước mốc 1,45 giây chưa rung/chưa gọi tiếng ngân; mốc tiếp xúc mới kích hoạt; 2,8 giây mới ghi nhận; 4 giây mới đánh lại. Đóng trước tiếp xúc hủy timer và tiến độ. Kiểm tra đường dùi liên tục, vị trí tiếp xúc và quay về đúng tư thế.

QA WebGL thực: nhân vật cầm dùi, thực hiện động tác, có nút đánh lại sau khoảng nghỉ; camera desktop/mobile 390×844 thấy toàn thân và chuông. Có chuỗi ảnh cùng renderer/pose và ảnh trong game ở qa/v2.2. Chưa xác nhận âm lượng bằng thiết bị đo hoặc thử điện thoại vật lý.

## Bổ sung bản 2.3 — sân chung

40/40 kiểm thử đạt. Luồng mới: hoàn tất chuông tự đóng modal/về sân, giữ tọa độ gần chuông, thanh địa điểm xuất hiện và đi theo đường tới chính điện. Kiểm thử thoát sớm xác nhận có thể di chuyển bằng phím, không ghi nhận lượt hủy. Các kiểm thử cũ đã cập nhật theo luồng tự trở về thay nút đánh lại.

QA trình duyệt: đã đi hết chuông → toàn cảnh sân → chính điện. Kiểm tra desktop và 390×844; sửa sương gây mờ ở góc rộng mobile; tên khu và thanh chỉ đường rõ, joystick có vùng riêng. Chưa kiểm tra thiết bị điện thoại vật lý.

## Bổ sung 2.4 — lưu hồ sơ · 16/11/2026

45/45 đạt. Kiểm thử HTTP với thư mục tạm: tắt/mở lại máy chủ, nạp hồ sơ khi browser store trống; browser store chặn ghi vẫn lưu đĩa; bản dự phòng; thứ tự bản lưu; từ chối nguồn lạ/dữ liệu sai. Giữ tên nếu thoát ngay sau nhập tên. Tất cả kiểm thử các hoạt động cũ tiếp tục đạt.

QA trực tiếp: đóng tab và máy chủ, khởi động lại, hồ sơ An Nhiên/nữ/áo lam khói được giữ; trạng thái Đã lưu trên máy; tải JSON thành công. Dữ liệu kiểm tra được giữ ngoài thư mục đóng gói; ảnh ở qa/v2.4. Chưa thử tắt nguồn đột ngột hoặc hỏng ổ đĩa; bản sao lưu riêng vẫn cần cho chuyển máy/mất toàn bộ dữ liệu.
