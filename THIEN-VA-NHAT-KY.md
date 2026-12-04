# Thiền có hướng dẫn và nhật ký bình an

Bản cập nhật ngày 26/11/2026, game 3.1.0.

## Cách chơi

Mở Menu → Thiền có hướng dẫn. Nhân vật đi đến góc tĩnh tâm trong chính điện. Chọn Thiền có hướng dẫn rồi buổi 1, 3 hoặc 5 phút. Vòng tròn và chữ gợi ý nhịp 4 giây hít vào, 6 giây thở ra; người chơi có thể thở tự nhiên, không cần cố theo nhịp. Có khoảng thả lỏng đầu buổi và trở về cuối buổi.

Có nút Tạm dừng/Tiếp tục thiền, Dừng buổi thiền và đóng. Chuyển tab tự tạm dừng, phải chọn tiếp tục khi quay lại. Chỉ ghi nhận sau khi đủ thời gian; dừng hoặc đóng sớm không ghi lịch sử. Nhân vật ngồi trong chính điện, camera riêng, bố cục desktop/mobile. Tùy chọn giảm chuyển động giữ vòng tròn tĩnh. Bật âm thanh để nghe tiếng chuông nhẹ đầu và cuối buổi.

Sau khi hoàn tất, chọn Ghi lại cảm xúc hoặc tiếp tục khám phá. Cách ngồi yên tự do cũ vẫn có tại góc tĩnh tâm.

## Nhật ký

Menu → Nhật ký bình an, hoặc mở từ Sổ hành trình. Mỗi trang có ngày, một trong năm cảm xúc, điều biết ơn và vài dòng cho mình. Cần điền ít nhất một ô nội dung; tối đa 1.200 ký tự mỗi ô. Chỉ lưu khi bấm Lưu trang nhật ký; Hủy không lưu bản nháp. Có sửa, xóa kèm xác nhận, và đọc lại theo ngày mới nhất.

Tối đa 100 trang; khi đầy, cần sửa hoặc chủ động xóa trước khi thêm, không tự thay trang cũ. Lưu tối đa 100 buổi thiền hoàn tất gần nhất, hiển thị bảy buổi gần đây. Không có điểm số, chuỗi ngày hay yêu cầu phải thiền mỗi ngày.

## Lưu dữ liệu và quyền riêng tư

Dùng kiến trúc lưu hiện có, không cần dịch vụ mới hoặc cấu hình thêm. Khách lưu trong localStorage; tài khoản lưu vào hồ sơ trên backend Node cục bộ, có bản dự phòng và mirror theo đúng ID. Đăng xuất không xóa tiến độ đã lưu; đăng nhập lại khôi phục nhật ký và lịch sử. Khi chuyển từ khách sang tài khoản, tiếp tục dùng lựa chọn giữ/thay hành trình hiện có, không âm thầm gộp dữ liệu.

Đây là dữ liệu riêng theo tài khoản trong ứng dụng trên máy này, chưa đồng bộ đám mây. Tệp hồ sơ và bản xuất sao lưu không được mã hóa; người có quyền truy cập tệp máy vẫn có thể đọc. Bắt đầu hành trình mới xóa cả nhật ký và lịch sử thiền sau xác nhận.

## Kiểm tra

78/78 kiểm thử Node đạt: thời lượng 1/3/5 phút, hoàn tất chỉ một lần, tạm dừng, chuyển tab, dừng sớm, nhật ký trống/ngày sai, tạo/sửa/xóa, bản lưu cũ, lưu qua khởi động lại máy chủ, đăng xuất/đăng nhập và dữ liệu tách biệt giữa tài khoản.

Đã kiểm tra giao diện thực tế: vào góc thiền → buổi 1 phút → tạm dừng → tiếp tục → hoàn tất → ghi cảm xúc → lưu → tải lại → mở nhật ký và xác minh nội dung cùng lịch sử vẫn còn. Đã xem desktop 1280×720 và viewport điện thoại 390×844, không ghi nhận lỗi console trong luồng này.

Ảnh tại qa/meditation-journal/: meditation-desktop.jpg, meditation-mobile.jpg, journal-desktop.jpg, journal-mobile.jpg.

## Giới hạn

Hướng dẫn bằng chữ và vòng tròn, chưa có giọng đọc. Buổi thiền đang chạy không khôi phục sau khi đóng trang; các buổi đã hoàn tất và trang nhật ký đã lưu vẫn được giữ. Chưa đo hiệu năng trên điện thoại vật lý. Không có nhắc lịch hoặc thông báo ngoài game.