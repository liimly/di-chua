# 2.5.3 — Tên đăng nhập tiếng Việt có dấu

- Nhận chữ tiếng Việt có dấu, có hoặc không có dấu cách. Ví dụ: `Thích dimsum`, `Thíchdimsum`.
- Giữ giới hạn 3–32 ký tự, số và dấu chấm/gạch dưới/gạch ngang. Khoảng trắng thừa được gộp; tên không phân biệt hoa/thường. Dấu tiếng Việt vẫn có ý nghĩa: `thích` khác `thich`.
- Chuẩn hóa Unicode NFC để bộ gõ tạo dấu tổ hợp (NFD) vẫn nhận đúng tài khoản. Tên có khoảng cách và viết liền là hai tài khoản khác nhau.
- Sửa chung cho giao diện và API qua `dist/account-rules.js`, cập nhật hướng dẫn và ví dụ nhập. Không thay đổi mật khẩu hay dữ liệu tài khoản cũ.
- 52/52 kiểm thử đạt, gồm đăng ký và đăng nhập tên có dấu có/không có dấu cách, chuẩn hóa Unicode, trùng tên và giới hạn độ dài.
