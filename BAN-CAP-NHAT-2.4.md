# Bản 2.4 — Lưu và khôi phục hồ sơ · 16/11/2026

## Thay đổi

Game cũ đã có localStorage, nhưng mở bằng file:// gắn bản lưu với cách mở/trình duyệt/đường dẫn. Chưa xác định được cách mở cụ thể đã làm người dùng mất hồ sơ; bản này xử lý sự phụ thuộc đó bằng một bản lưu bền trên máy.

- Choi-ngay.cmd mở địa chỉ cố định 127.0.0.1:4173. Dùng Node.js 18+ hoặc runtime Codex trên Windows đã cài, không cài thêm thư viện.
- Hồ sơ trên máy lưu tại %LOCALAPPDATA%\DiChuaOnline\save.json, kèm save.json.backup, độc lập thư mục giải nén game. Đọc dữ liệu trước khi khởi tạo giao diện; ưu tiên bản mới nhất giữa trình duyệt và ổ đĩa.
- Giữ tên/ngoại hình/ghi chú/tiến độ/vị trí. Lưu ngay khi đặt tên, khi cập nhật, định kỳ trong game và ở pagehide/beforeunload/visibilitychange.
- Bản dự phòng localStorage, số thứ tự bản lưu, bỏ qua yêu cầu cũ đến muộn. Máy chủ ghi tệp tạm rồi thay thế bản chính; phục hồi từ backup nếu bản chính hỏng.
- Trạng thái lưu hiển thị trong giao diện; báo lỗi khi không ghi được. Có xuất JSON và nhập bản sao lưu qua Cài đặt.
- API chỉ lắng nghe loopback; giới hạn dung lượng và kiểm tra Host/Origin/loại yêu cầu ghi. Không có dịch vụ Internet hay đồng bộ tài khoản.

## Kiểm tra

45/45 kiểm thử đạt. Bao gồm: đóng và khởi động lại máy chủ rồi khôi phục với localStorage trống; localStorage bị chặn vẫn ghi lên máy; bản chính hỏng dùng backup; bản cũ đến muộn không ghi đè bản mới; dữ liệu sai/nguồn ngoài bị từ chối; giữ tên ngay sau bước đăng ký.

Trực tiếp trình duyệt: hồ sơ An Nhiên/nhân vật nữ/áo lam khói giữ nguyên sau đóng tab, tắt máy chủ và mở lại; xuất tệp sao lưu thành công. QA dùng thư mục dữ liệu riêng trong workspace, không ghi đè thư mục dữ liệu mặc định trên máy. Không đưa tệp dữ liệu cá nhân vào gói ZIP.

## Dùng bản mới

Giải nén rồi mở Choi-ngay.cmd, chờ nhãn Đã lưu trên máy. Các lần sau mở cùng tệp này và bấm Tiếp tục. Nếu bản cũ lưu ở file:// hoặc trình duyệt khác, cần xuất/nhập từ nơi còn dữ liệu. Không thể phục hồi dữ liệu đã bị xóa hoàn toàn nếu không còn bản sao.

Đây là một hồ sơ cho mỗi tài khoản Windows, chưa có đồng bộ đa thiết bị. Chạy file:// hoặc hosting tĩnh vẫn chỉ dùng lưu trình duyệt. Lưu trên máy cần máy chủ chạy; không xóa thư mục DiChuaOnline nếu muốn giữ tiến độ. Các báo cáo 2.0–2.3 là lịch sử trước khi bổ sung lưu trên máy.
