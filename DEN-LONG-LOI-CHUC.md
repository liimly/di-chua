# Đèn lồng gửi lời chúc

Cập nhật ngày 02/12/2026, game 3.1.0.

## Cách chơi

Menu → Đèn lồng gửi lời chúc, hoặc nút Đèn lời chúc trong sân → Viết lời chúc → chọn Vàng ấm, Hồng dịu hoặc Xanh an lành → Treo đèn trong sân. Nhân vật cầm chiếc đèn đúng màu, tự đi tới chỗ trống trên giàn, nâng hai tay, móc quai lên dây, buông và hạ tay. Camera chuyển sang góc chéo phía trước để thấy tay và đèn. Chọn Tới giàn đèn khi muốn trở lại ngắm đèn đã treo. Bấm thân một chiếc đèn 3D để đọc, hoặc dùng Đọc lại trong danh sách. Có Sửa lời chúc, Gỡ đèn với xác nhận và nút Toàn cảnh sân để trở lại khám phá.

Mỗi lời chúc tối đa 500 ký tự Unicode, bắt buộc có nội dung. Giàn có 12 chỗ; khi đầy phải gỡ một đèn trước khi thêm. Mỗi đèn giữ màu, ngày treo và lời chúc; sửa lời chúc giữ nguyên vị trí/ngày treo. Hủy biểu mẫu không thay đổi dữ liệu. Ban đêm giấy đèn sáng ấm hơn, ban ngày vẫn có màu và ánh sáng nhẹ. Có đung đưa nhẹ; Giảm chuyển động dừng đung đưa. Không dùng thêm đèn chiếu sáng động cho từng chiếc.

## Quyền riêng tư và lưu trữ

Tất cả đèn có visibility=private; chưa có chức năng công khai hoặc chia sẻ với người khác. Renderer chỉ lấy đèn từ bản lưu đang điều khiển. Danh sách đồng hành chỉ nhận tên/ngoại hình, không nhận đèn hoặc lời chúc. Nội dung hiển thị bằng textContent, không thực thi HTML người chơi nhập.

Đèn nằm trong wishLanterns của bản lưu, được kiểm tra dữ liệu ở cả trình duyệt và máy chủ. Tài khoản lưu qua cơ chế phiên HttpOnly hiện có vào profiles/<id>.json, kèm bản dự phòng, tại %LOCALAPPDATA%\DiChuaOnline. Đăng xuất/đăng nhập và khởi động lại máy chủ giữ lời chúc. Tiến độ khách lưu riêng trong trình duyệt. Chuyển tiến độ khách vào tài khoản vẫn cần lựa chọn/xác nhận; lời chúc đi cùng toàn bộ bản khách, không tự gộp hoặc ghi đè.

Quyền riêng tư áp dụng giữa các tài khoản trong ứng dụng; tệp tiến độ và bản xuất sao lưu trên máy chưa mã hóa. Không đồng bộ qua nhiều thiết bị. Nếu trình duyệt chặn lưu, game thông báo đèn chỉ có trong phiên. Lỗi đồng bộ tài khoản dùng trạng thái/chặn đăng xuất hiện có. Bắt đầu hành trình mới xóa cả đèn lời chúc; thay tên/ngoại hình giữ đèn.

Không cần dịch vụ hoặc cấu hình mới. Máy chủ cục bộ đã khởi động lại với bộ kiểm tra dữ liệu mới. Khi dùng ZIP, giải nén toàn bộ, giữ nguyên thư mục dữ liệu và đóng máy chủ bản cũ trước khi mở Choi-ngay.cmd. Bản lưu cũ không có wishLanterns được khởi tạo thành danh sách rỗng.

## Kiểm tra

98/98 kiểm thử Node đạt. Bao gồm trường trống/quá dài, 500 emoji, 12 chỗ và tái sử dụng chỗ đã gỡ, lọc dữ liệu lỗi, bắt buộc riêng tư kể cả khi gửi visibility=public, tạo/sửa/đọc/gỡ/hủy gỡ và khôi phục qua tải lại, điều hướng tới giàn, hai tài khoản tách biệt, presence không lộ nội dung và phục hồi sau đăng xuất/mở lại máy chủ. Các kiểm thử game và đăng nhập trước đây vẫn đạt.

Đã kiểm tra giao diện thực tế bằng khách ở desktop 1280×720 và viewport 390×844: viết/chọn màu/treo, bấm chiếc đèn 3D để đọc, tải lại trang và đọc lại, biểu mẫu và các nút trên điện thoại. Không thấy lỗi console. Ảnh trong qa/wish-lanterns và kết quả tests.txt. Chưa đo FPS trên điện thoại vật lý; renderer 2D có mô phỏng đơn giản và chưa kiểm tra trực tiếp bằng trình duyệt trong lượt này.

## Hoạt cảnh tự tay treo đèn

Động tác tại giàn kéo dài 6,4 giây sau khi nhân vật tới nơi. Tay/chân dùng mô hình hiện có và khớp IK, có nâng người nhẹ để với tới dây. Độ cao giàn được hạ xuống 2,6 m cho phù hợp tầm với; chân đứng trên sàn. Mốc 68% chuyển chiếc đèn từ tay lên dây, cùng vị trí quai, không tạo hai đèn cùng lúc. Chỉ khi hạ tay xong mới thêm đèn vào danh sách lưu; thời gian đi bộ không tính là hoàn tất.

Có nút Dừng · giữ lời chúc. Di chuyển thủ công, mở menu/hộp thoại, đổi khu hoặc rời tab hủy lượt đang làm; không ghi đèn dở dang. Lời chúc và màu được giữ ở lanternDraft, riêng theo tài khoản hoặc bản khách, kể cả tải lại trang. Mở Viết lời chúc để thử lại. Chỉ giữ một bản nháp mới nhất. Hoạt cảnh khởi động lại từ đầu khi tiếp tục; không khôi phục tư thế đang treo. Bản lưu cũ mặc định không có nháp. Lời chúc của đèn đã treo vẫn sửa trực tiếp trong danh sách.

98/98 kiểm thử đạt; bổ sung kiểm tra dừng/khôi phục bản nháp, mốc buông nhưng chưa cộng đèn, hoàn thành chỉ một lần, hủy khi rời tab/mở hộp thoại, độ liên tục quai đèn và tầm với tay tới dây. Sau điều chỉnh khớp vai cuối, 4/4 kiểm thử tư thế được chạy lại và đạt. Đã kiểm tra trực tiếp desktop và viewport 390×844, ghi đủ chuỗi cầm → nâng → móc → buông → hoàn tất; thử dừng và tiếp tục lại. Không thấy lỗi console. Ảnh mới và chuỗi xem nhanh trong qa/lantern-hanging/index.html. Chưa đo FPS trên điện thoại vật lý; hoạt cảnh 2D là mô phỏng đơn giản.


## Làm rõ thao tác sau khi viết lời chúc

- Nhân vật xoay về hướng đi và giữ đèn bằng hai tay 1,2 giây trước khi bước đi.
- Camera theo phía trước khi đi trong sân, tránh nhìn xuyên vào chính điện; đến giàn chuyển sang góc bên hông để thấy hai tay, quai đèn và dây treo.
- Ẩn nhãn địa điểm trong hoạt cảnh. Treo xong giữ góc nhìn thêm 2,5 giây rồi trở lại góc giàn đèn.
- Giữ nguyên cơ chế hoàn tất mới lưu đèn, hủy giữ nháp và quyền riêng tư theo tài khoản.
- Kiểm tra trực tiếp WebGL trên desktop: đi từ chính điện ra sân, cầm đèn, đi tới giàn, móc đèn và hoàn thành; không có lỗi console. Góc mới chưa kiểm tra trực tiếp trên điện thoại.
- Ảnh mới: `qa/lantern-hanging/carry-follow.jpg`, `hook-side.jpg`, `complete-side.jpg`.


## Nút Treo đèn

Màn hình viết lời chúc có hướng dẫn ba bước và nút chính **Treo đèn** cố định ở cuối bảng khi cuộn. Chỉ khi bấm nút và lời chúc hợp lệ mới đóng bảng, trở lại sân chung, đặt focus vào cảnh và bắt đầu chuỗi cầm → đi → treo. Sửa lời chúc của đèn đã treo vẫn dùng nút Lưu lời chúc. Đã xác minh nút và chuyển cảnh trực tiếp trên trình duyệt; 41 kiểm thử hành trình đạt, gồm xác nhận bảng đóng, không gian sân, đường đi và HUD.
