# Sửa lỗi đăng nhập không lưu được phiên

Nguyên nhân xác nhận: máy chủ được khởi chạy trong môi trường kiểm thử bị hạn chế ghi thư mục dữ liệu. Vẫn đọc được tài khoản, nhưng không thể ghi phiên mới nên trả lỗi chung sau khi đăng nhập.

Đã khởi động lại máy chủ bằng quyền người dùng thông thường. `/api/health` kiểm tra ghi/xóa một tệp tạm riêng biệt trong thư mục dữ liệu và đã trả `storageWritable: true`. Đối chiếu dữ liệu trước/sau khởi động lại: nội dung tài khoản và các tệp hồ sơ giữ nguyên.

Thay đổi mã nguồn:

- `storage-health.cjs`: kiểm tra khả năng ghi bằng tệp tạm ngẫu nhiên, dọn tệp sau kiểm tra; nhận diện lỗi quyền ghi và hết dung lượng.
- Máy chủ kiểm tra nơi lưu trước khi lắng nghe. Health check kiểm tra thực tế việc ghi dữ liệu.
- Đăng nhập/đăng xuất báo lỗi quyền ghi cụ thể thay cho thông báo chung. Khi ghi phiên thất bại, không cấp cookie.
- Trình khởi động chỉ chấp nhận máy chủ trả kết quả kiểm tra ghi thành công. `Choi-ngay.cmd` kiểm tra cả tệp hỗ trợ mới.

62/62 kiểm thử đạt, gồm mô phỏng mất quyền ghi phiên, kiểm tra không cấp cookie và không đổi tài khoản, khôi phục quyền rồi đăng nhập lại thành công; health check từ chối nơi không ghi được và dọn tệp tạm đúng cách.

Không đổi mật khẩu, không tạo lại tài khoản, không chuyển nơi lưu dữ liệu. Không ghi mật khẩu hoặc nội dung yêu cầu đăng nhập vào log. Tài khoản thật cần người chơi nhập mật khẩu và thử lại sau F5; kiểm thử tự động dùng tài khoản tạm riêng biệt.
