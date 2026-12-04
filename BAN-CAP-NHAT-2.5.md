# Bản 2.5 — Tài khoản và hành trình riêng

## Đã hoàn thành

- Đăng ký tên đăng nhập (3–32 ký tự không dấu), mật khẩu 8–128 ký tự, nhập lại mật khẩu. Tên đăng nhập không phân biệt chữ hoa/thường, độc lập với tên nhân vật.
- Đăng nhập, lỗi sai thông tin/trùng tên, giới hạn số lần thử. Nút Tài khoản ở màn hình đầu, menu khi chơi và trong Cài đặt.
- Lưu trước khi đăng xuất; chờ các yêu cầu lưu hoàn tất; chặn đăng xuất nếu lưu thất bại để người chơi có thể thử lại hoặc xuất bản sao lưu. Đăng xuất vô hiệu phiên trên máy chủ và đưa về màn hình đăng nhập.
- Chọn giữ đăng nhập 7 ngày; mặc định phiên có thời hạn 12 giờ, cookie không có Max-Age.
- Mỗi tài khoản có bản lưu riêng. Bộ nhớ trình duyệt chia theo mã tài khoản. Tab cũ không thể gửi tiến độ sang tài khoản vừa đăng nhập trong tab khác.
- Hồ sơ bản 2.4 tiếp tục dùng được. Lần đầu đăng ký giữ lựa chọn liên kết hồ sơ cũ; chọn bản có revision mới nhất giữa ổ đĩa và trình duyệt. Chỉ tài khoản đầu tiên được liên kết tự động. Hồ sơ đăng ký bằng tên ở bản cũ chưa có mật khẩu, cần tạo tài khoản một lần.
- Các chức năng game, ngoại hình nam/nữ, tên, sổ hành trình, xuất/nhập sao lưu và hoạt ảnh giữ nguyên.

## Lưu trữ và phạm vi

Máy chủ chỉ nghe 127.0.0.1. Dữ liệu ở `%LOCALAPPDATA%\DiChuaOnline`, không gửi lên dịch vụ ngoài. `accounts.json` chứa mật khẩu đã băm scrypt với salt ngẫu nhiên; phiên dùng token ngẫu nhiên, chỉ lưu digest trên máy chủ. Cookie HttpOnly/SameSite=Strict; yêu cầu thay đổi dữ liệu kiểm tra Origin và header. Tham khảo API chuẩn: [Node.js crypto](https://nodejs.org/api/crypto.html).

Đây là đăng nhập **cục bộ**, không phải dịch vụ tài khoản online. Người có quyền đọc toàn bộ tệp trên Windows vẫn có thể truy cập bản lưu; nội dung hành trình không được mã hóa. Chưa có khôi phục mật khẩu/email, đổi mật khẩu, đồng bộ thiết bị hoặc triển khai backend công khai. Mở trực tiếp HTML không có đăng nhập. Giữ lại toàn bộ thư mục dữ liệu khi nâng cấp. Bản sao lưu JSON trong game chỉ chứa hành trình, không chứa mật khẩu/tài khoản.

## Kiểm tra

- 49/49 bài kiểm thử đạt: 45 kiểm thử cũ và 4 nhóm mới gồm di chuyển hồ sơ cũ, đăng nhập sai/trùng tên/Origin, giới hạn thử, vô hiệu phiên sau đăng xuất, giữ dữ liệu sau khởi động lại máy chủ, hai tài khoản độc lập, tab cũ và bộ nhớ trình duyệt.
- Kiểm tra trực tiếp bằng trình duyệt với dữ liệu thử riêng ở cổng 4175: đăng ký và liên kết “An Nhiên QA” → vào game → lưu và đăng xuất → sai mật khẩu → đăng nhập đúng → Cài đặt xác nhận tên, nữ, áo lam khói còn nguyên.
- Kiểm tra giao diện desktop 1280×720 và dọc 390×844: nút và biểu mẫu nằm trong khung, đăng ký có cuộn khi cần; trả viewport về mặc định sau kiểm tra.
- Ảnh chứng minh trong `qa/v2.5/`. Dữ liệu và tài khoản thử không đưa vào gói ZIP. Hồ sơ thật của người chơi không bị thay đổi trong QA.

## Sử dụng

Giải nén, chạy `Choi-ngay.cmd`, chọn Đăng ký lần đầu và giữ “Liên kết hồ sơ đang có trên máy”. Các lần sau dùng tên đăng nhập/mật khẩu. Khi chơi, mở Menu → Tài khoản → Lưu và đăng xuất. Nếu bản máy chủ cũ chiếm cổng 4173, đóng máy chủ cũ hoặc khởi động lại máy trước khi chạy bản mới.
