# 3.0 — Đăng ký, đăng nhập và đăng xuất bằng username

## Phạm vi theo yêu cầu mới nhất

Không dùng email. Đăng ký gồm tên đăng nhập, mật khẩu và xác nhận mật khẩu. Tên đăng nhập chỉ cần không để trống: tiếng Việt có dấu, khoảng trắng, emoji và ký tự đặc biệt đều được; không có giới hạn độ dài nghiệp vụ hoặc maxlength trên biểu mẫu. Giới hạn kỹ thuật chung của yêu cầu HTTP là 2 MB. Tên không phân biệt hoa/thường, chuẩn hóa Unicode NFC, bỏ khoảng trắng hai đầu và gộp dấu cách thừa. Không bỏ dấu tiếng Việt. Ví dụ `Thích` khác `Thich`.

Mật khẩu mới giữ quy tắc người dùng đã chọn: 3–32 ký tự, chữ thường ASCII, số hoặc ký tự đặc biệt ASCII, không khoảng trắng/chữ hoa. Tài khoản cũ vẫn dùng được mật khẩu định dạng trước đây.

## Các flow đã triển khai

- Đăng ký có lỗi cạnh từng trường, xác nhận mật khẩu, hiện/ẩn mật khẩu, trạng thái đang xử lý và khóa gửi lặp. Thành công tự vào game. Tên nhân vật ban đầu lấy từ username; phần tên trên nhân vật vẫn giới hạn 24 ký tự như game cũ, nhưng username thật được giữ đầy đủ. Có thể đổi riêng tên nhân vật trong Cài đặt.
- Đăng nhập bằng username/mật khẩu, trả lại vị trí/cảnh trước đó và ngoại hình đã lưu. Liên kết chuyển qua lại đăng ký/đăng nhập ở đầu biểu mẫu, điều khiển bàn phím và focus. Có nút về màn hình chính hoặc chơi khách.
- Nút Đăng xuất trong Hồ sơ/Menu và Cài đặt. Nếu đang lưu hoặc có lỗi đồng bộ, hiển thị xác nhận trước khi thử lưu rồi đăng xuất. Nếu lưu hoặc kết thúc phiên thất bại, giữ phiên, báo lỗi và cho tải bản sao lưu; không giả vờ đăng xuất thành công. Khi thành công, vô hiệu token trên máy chủ, xóa cookie phiên và bản mirror tài khoản trong trình duyệt, về đăng nhập. Tiến độ trên máy chủ không bị xóa.
- Giữ Chơi với tư cách khách, kể cả sau khi máy đã có tài khoản. Khách lưu riêng trong trình duyệt; máy chưa từng có tài khoản vẫn khôi phục được bản legacy `save.json`.
- Khi có tiến độ khách, mặc định giữ hành trình tài khoản (đăng nhập) hoặc tạo mới (đăng ký), bản khách giữ riêng. Muốn dùng bản khách phải chọn và tích xác nhận. Giải thích rõ ngoại hình, vị trí, hoạt động, lời nguyện, ghi chú nào sẽ chuyển/thay thế. Đây là thay thế, không tự gộp hai bản. Khi thay tài khoản có sẵn, giữ tên nhân vật tài khoản và ghi bản trước đó vào `.backup`.

## Backend, dữ liệu và phiên

Giữ kiến trúc HTML/CSS/JavaScript/Three.js + Node.js có sẵn, không cần npm install hoặc dịch vụ ngoài. Chạy `Choi-ngay.cmd` với Node.js 18+ hoặc runtime Codex. Máy chủ chỉ nghe 127.0.0.1, kiểm tra Host, Origin và header cho yêu cầu thay đổi. API `/api/auth/register`, `/login`, `/logout`, `/session`; lưu tiến độ `/api/save`.

Dữ liệu mặc định ở `%LOCALAPPDATA%\DiChuaOnline`: `accounts.json`/backup chứa scrypt hash và salt mật khẩu, digest token phiên; `profiles/<id>.json`/backup chứa tiến độ từng tài khoản. Không lưu mật khẩu vào localStorage, URL hoặc log. LocalStorage chỉ giữ tiến độ khách và mirror tiến độ tài khoản đã xác thực, chia theo ID. Cookie HttpOnly/SameSite=Strict: mặc định theo phiên trình duyệt và hết hạn trên máy chủ sau 12 giờ; chọn Ghi nhớ thì 7 ngày. Đăng xuất thu hồi phiên hiện tại; bản lưu tài khoản trên đĩa không bị xóa.

Tab cũ không thể gửi tiến độ sang tài khoản mới trong tab khác vì yêu cầu đọc/ghi có ID tài khoản. Trình duyệt khôi phục bản mirror mới hơn của đúng tài khoản sau lỗi lưu, chỉ sau khi phiên được xác thực. Nội dung bản lưu không mã hóa; người có quyền đọc tệp Windows vẫn có thể truy cập. Đây là tài khoản **cục bộ trên máy**, chưa phải tài khoản Internet đa thiết bị. Không đăng nhập giả bằng dữ liệu mật khẩu trong trình duyệt. Bản HTML/hosting tĩnh chỉ chơi khách.

## Xác minh lần bàn giao này

- Kiểm tra cú pháp JavaScript cho backend, quy tắc, UI, lưu trữ, boot và controller đã qua.
- Kiểm tra bằng trình duyệt trên dữ liệu QA riêng tại cổng 4178: chơi khách, chọn nữ/áo lam khói; đăng ký username dài hơn 32 ký tự có dấu/emoji/ký tự đặc biệt; báo sai xác nhận mật khẩu; bắt buộc xác nhận chuyển tiến độ khách; hiện/ẩn mật khẩu; tự vào game; đăng xuất; sai mật khẩu; đăng nhập đúng; khôi phục tên, ngoại hình và khu đã ghé; lỗi username trùng ngay cạnh trường; chuyển qua lại các biểu mẫu; mất kết nối thật khi tắt máy chủ QA và mở lại.
- Kiểm tra viewport desktop và 390×844: không tràn ngang, biểu mẫu cuộn dọc, trả viewport mặc định sau QA. Ảnh ở `qa/v3.0/`.
- Đã cập nhật mã kiểm thử tự động cho flow username và tiến độ khách. **Chưa chạy được bộ kiểm thử tự động mới**: hệ thống automatic approval review từ chối thực thi lệnh `node --test ...` vì workspace hết credits. Đây là lỗi không thể hoàn tất duyệt, không phải kết luận hành động không an toàn. Không dùng kết quả 52/52 của bản cũ để khẳng định bản này.
- Chưa xác minh bằng kiểm thử tự động các nhánh hết hạn phiên, hai tài khoản đồng thời, lỗi HTTP 500 và phục hồi backup trong lần bàn giao này. Chưa tái hiện trực tiếp nhánh xác nhận đăng xuất khi còn yêu cầu lưu đang chờ; có mã xử lý và test tương ứng để chạy lại sau khi workspace có credits.

## Chưa hỗ trợ

Kích hoạt bản mới: đã cập nhật mã nguồn nhưng chưa thay được tiến trình máy chủ cũ PID 3236 trên cổng 4173, vì `Stop-Process` trả về Access denied. Không tuyên bố backend đang chạy đã lên 3.0. Người dùng cần đóng máy chủ cũ hoặc khởi động lại máy, rồi mở MO-GAME.cmd/Choi-ngay.cmd. Không xóa thư mục tài khoản để xử lý việc này.

Không có quên mật khẩu tự động, đổi mật khẩu, gửi/xác minh email, hoặc đồng bộ qua Internet. Không tạo nút Quên mật khẩu giả. Muốn triển khai Internet cần backend lưu trữ bền vững đa người dùng, HTTPS, cấu hình phiên và quy trình khôi phục phù hợp. Không cần thêm email cho bản cục bộ hiện tại.
