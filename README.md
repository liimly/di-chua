# Đi chùa online — 3.1.0

Game 3D tiếng Việt, dùng HTML/CSS/JavaScript, Three.js và backend Node.js cục bộ. Bản này đăng ký và đăng nhập bằng **username/mật khẩu**, không dùng email.

## Mở game

1. Giải nén toàn bộ ZIP bằng Extract All / Giải nén tất cả. Không chạy CMD ngay trong cửa sổ ZIP.
2. Mở thư mục di-chua-online và chạy Choi-ngay.cmd. Trình mở dùng Node.js 18+ đã cài hoặc runtime Codex trên Windows, không cần npm install.
3. Chọn Chơi với tư cách khách hoặc Đăng nhập / Đăng ký.
4. Nếu máy chủ bản cũ vẫn chiếm cổng 4173, đóng máy chủ cũ hoặc khởi động lại máy rồi mở lại game.

Có thể chạy npm start rồi mở http://127.0.0.1:4173/. Mở trực tiếp dist/index.html chỉ hỗ trợ chơi khách và lưu trong trình duyệt.

## Tài khoản và hành trình

- Username chỉ cần không để trống. Không giới hạn độ dài nghiệp vụ; nhận tiếng Việt có dấu, dấu cách, emoji và ký tự đặc biệt. Không phân biệt hoa/thường, chuẩn hóa Unicode và gộp dấu cách thừa. Tên trên nhân vật vẫn tối đa 24 ký tự như trước, có thể đổi riêng trong Cài đặt; username thật không bị cắt.
- Mật khẩu mới 3–32 ký tự, cho phép chữ thường ASCII, số hoặc ký tự đặc biệt ASCII; không khoảng trắng/chữ hoa. Tài khoản cũ vẫn dùng mật khẩu đã đăng ký.
- Có xác nhận mật khẩu, nút hiện/ẩn, lỗi cạnh trường, ghi nhớ đăng nhập 7 ngày. Thành công tự vào game và khôi phục vị trí/ngoại hình.
- Có tiến độ khách thì chọn giữ hành trình tài khoản/tạo mới, hoặc dùng bản khách. Muốn thay bằng bản khách phải xác nhận; không tự gộp hoặc âm thầm ghi đè. Bản khách vẫn giữ riêng.
- Trong Menu → Hồ sơ → Đăng xuất. Game chờ lưu và thu hồi phiên; không xóa tiến độ tài khoản. Nếu lưu/kết thúc phiên thất bại, báo lỗi và giữ phiên để thử lại hoặc tải bản sao lưu.
- Chưa có quên mật khẩu tự động hay đồng bộ thiết bị. Không thu thập email.

## Lưu trữ và backend

Tài khoản và tiến độ nằm trên máy này ở %LOCALAPPDATA%\DiChuaOnline. accounts.json chứa scrypt hash/salt và digest token; profiles/<id>.json chứa bản lưu theo tài khoản và bản dự phòng. Cookie HttpOnly/SameSite=Strict; mặc định tối đa 12 giờ, chọn ghi nhớ là 7 ngày. Không lưu mật khẩu dạng thường hoặc trong localStorage. Bản lưu hành trình không mã hóa; giữ lại thư mục dữ liệu khi cập nhật.

LocalStorage lưu tiến độ khách riêng và mirror tiến độ của đúng ID tài khoản. Đăng xuất xóa mirror tài khoản trên trình duyệt sau khi lưu thành công. Chạy cục bộ qua Choi-ngay.cmd/npm start mới có backend tài khoản; hosting tĩnh không mô phỏng đăng nhập.

## Khuôn viên rộng trên desktop

Sân lát rộng và sâu hơn, hàng cây sát hai cạnh, cổng cuối lối vào; chính điện rộng thêm 20%. Thanh địa điểm ở góc dưới phải giữ lối vào thoáng. Xem KHUON-VIEN-MO-RONG.md.

## Chơi game

WASD/mũi tên, joystick hoặc chạm để đi, E tương tác. Menu chỉ đường đến chính điện, sân, hồ sen, gác chuông. Giữ lạy Phật, thắp hương, dâng hoa, quét lá, đánh chuông, lời nguyện, sám hối, sổ hành trình và xuất/nhập sao lưu.

## Vườn sen và dâng hoa tự trồng

Hồ sen → Trồng sen → chăm đến khi nở → Thu hoạch hoa sen → Giỏ sen của bạn → Mang sen vào chính điện → Dâng hoa. Giữ màu và điều biết ơn của từng bông, chỉ trừ giỏ sau khi dâng xong. Cây giữ lá để ra nụ tiếp. Giỏ và lịch sử được lưu theo tài khoản; khách lưu riêng. Xem VUON-SEN-DANG-HOA.md.

## Cảnh sắc ngày và đêm

Cảnh mặc định tự theo giờ thiết bị: bình minh 05–07h, ngày 07–16h, chiều tà 16–19h, đêm đèn lồng 19–05h. Ánh sáng và đèn thay đổi dần theo giờ thực tế; vẫn chọn thủ công được bằng nút thời điểm. Chế độ được lưu theo tài khoản. Xem THOI-GIAN-THUC.md và CANH-SAC-NGAY-DEM.md.

## Thiền có hướng dẫn và nhật ký bình an

Menu → Thiền có hướng dẫn → chọn buổi 1, 3 hoặc 5 phút. Nhân vật ngồi tại góc tĩnh tâm, có vòng nhịp thở, hướng dẫn bằng chữ, tạm dừng và dừng sớm; chuyển tab tự tạm dừng. Hoàn tất mới ghi lịch sử. Menu → Nhật ký bình an để ghi cảm xúc, điều biết ơn, sửa và xóa từng trang. Dữ liệu được giữ riêng theo tài khoản; khách lưu trên trình duyệt. Xem THIEN-VA-NHAT-KY.md.

## Thời tiết trong khuôn viên

Nút thời tiết trên thanh điều khiển → Trời quang, Mưa nhẹ, Sương sớm hoặc Gió thu. Có mưa rơi, gợn hồ sen, sương và lá vàng bay; kết hợp mọi thời điểm trong ngày. Bật âm thanh để nghe mưa/gió, có Giảm hiệu ứng chuyển động. Lựa chọn lưu cùng tài khoản; đây là cảnh game, không dùng dự báo ngoài đời. Xem THOI-TIET.md.

## Nhiều tài khoản và nhân vật cùng sân

Menu → Hồ sơ → Thêm tài khoản để đăng nhập thêm. Danh sách chỉ hiện tài khoản đã xác thực trong trình duyệt này. Bấm Chuyển tài khoản hoặc tên nhân vật phụ trong sân để lưu tiến độ hiện tại rồi đổi người điều khiển. Nhân vật phụ hiện tên, mẫu áo và giới tính riêng, tự đi dạo, ngồi tĩnh tâm, quét lá và đáp lời chào. Có hai cư dân Bạn An/Bạn Sen cho cả chế độ khách. Tối đa 12 nhân vật phụ hiển thị đồng thời; ưu tiên tài khoản đã xác thực, danh sách tài khoản trong Hồ sơ vẫn đầy đủ. Menu → Những người bạn đồng hành để chào hỏi, tạm dừng/tiếp tục. Xem DONG-HANH-SINH-HOAT.md.

Đăng xuất riêng gỡ quyền của tài khoản đang dùng; Đăng xuất tất cả trên thiết bị kết thúc các quyền đã thêm trong trình duyệt. Không xóa hành trình trên máy chủ. Xem NHIEU-TAI-KHOAN.md và NHAN-VAT-CUNG-SAN.md.

## Mã nguồn và kiểm tra

- dist/: mã nguồn HTML/CSS/JavaScript chạy trực tiếp, tài nguyên Three.js cục bộ; không cần bước biên dịch frontend hoặc npm install.
- server.cjs, auth.cjs, storage-health.cjs: backend và lưu trữ. launch.cjs/Choi-ngay.cmd: trình mở game Windows.
- tests/: các kiểm thử Node. Chạy npm test; nếu môi trường chặn tạo tiến trình con, dùng node --test --test-isolation=none tests/*.test.cjs trên Node hỗ trợ tùy chọn này.
- qa/: ảnh và báo cáo kiểm tra. package_release.py: tạo lại ZIP bằng Python 3, không cần thư viện ngoài.

Bản đóng gói ngày 02/12/2026 đã chạy đạt 98/98 kiểm thử, gồm giỏ sen, lịch sử dâng hoa, cảnh sắc ngày đêm, thiền và nhật ký bình an. Đã hoàn tất buổi thiền 1 phút, ghi nhật ký rồi tải lại để xác minh khôi phục bằng giao diện thực tế. Đã kiểm tra trực tiếp bằng ba tài khoản thử nghiệm ở desktop và viewport 390×844. Chưa đo hiệu năng trên điện thoại vật lý. Các ghi chú cập nhật chi tiết nằm trong những tệp Markdown đi kèm.

Gói ZIP không chứa tài khoản, mật khẩu, cookie hoặc tiến độ cá nhân. Khi cập nhật, giữ nguyên thư mục %LOCALAPPDATA%\DiChuaOnline; giải nén mã nguồn vào thư mục riêng. Nếu máy chủ bản cũ đang chạy, đóng máy chủ đó trước khi mở lại Choi-ngay.cmd.

## Đồng hành trong chính điện

Bạn Trúc, Bạn Liên và Bạn Tâm tự đi tới lư hương, cắm hương, đến chiếu lạy Phật rồi trở về nghỉ. Các bạn hành lễ lần lượt và nhường chỗ khi người chơi chọn hoạt động. Bấm Cùng điện để chào hoặc tạm dừng. Xem DONG-HANH-CHINH-DIEN.md và ảnh qa/companion-rituals.

## Đèn lồng gửi lời chúc

Menu → Đèn lồng gửi lời chúc → viết lời chúc, chọn màu và treo đèn. Tới giàn đèn trong sân, bấm đèn để đọc lại; có sửa/gỡ. Giữ tối đa 12 đèn, mỗi lời chúc 500 ký tự. Nội dung riêng theo tài khoản; khách lưu trên trình duyệt. Xem DEN-LONG-LOI-CHUC.md.

Khi chọn Treo đèn trong sân, nhân vật tự cầm đèn, đi tới giàn, móc và buông tay. Có Dừng · giữ lời chúc; chỉ lưu đèn sau khi hoàn tất. Xem chuỗi ảnh qa/lantern-hanging/index.html.


Góc trà và nghỉ chân: vào Menu → Góc trà và nghỉ chân, chọn 1/2/3 phút hoặc ngồi tự do để xem nhân vật pha trà và ngắm sân. Chi tiết: GOC-TRA-NGHI-CHAN.md. 102/102 kiểm thử đạt ở bản cập nhật này.
