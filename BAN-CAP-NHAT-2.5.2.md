# 2.5.2 — Quy tắc tên đăng nhập và mật khẩu

- Tên đăng nhập có dấu cách giữa các từ, 3–32 ký tự không dấu. Chuẩn hóa khoảng trắng thừa và chữ hoa/thường để tránh tạo tài khoản trùng.
- Mật khẩu mới 3–32 ký tự; cho phép chữ thường a–z, số 0–9 và ký tự đặc biệt ASCII. Không cho chữ hoa, dấu cách, tab, xuống dòng hoặc khoảng trắng Unicode. Không bắt buộc phải có đủ ba loại ký tự.
- Dùng chung `dist/account-rules.js` ở máy chủ và biểu mẫu để quy tắc và thông báo thống nhất. Cập nhật cả trường mật khẩu xác nhận.
- Giữ khả năng đăng nhập tài khoản cũ với mật khẩu định dạng trước đây; không thay đổi mật khẩu và dữ liệu đã lưu.
- 51/51 kiểm thử đạt, gồm giới hạn 3/32/33 ký tự, tên có dấu cách, trùng tên sau chuẩn hóa, mật khẩu có khoảng trắng/chữ hoa và tài khoản cũ.
- Thử trực tiếp bằng trình duyệt trên cổng QA 4176: chặn `a b`, chấp nhận tên `an nhien rules` và mật khẩu thử 3 ký tự, đăng xuất và đăng nhập lại thành công. Ảnh ở `qa/v2.5.2/`; tài khoản QA không đưa vào ZIP.

Mở lại game và tải lại trang để nhận biểu mẫu mới. Tài khoản và tiến độ vẫn lưu trên máy như bản 2.5.
