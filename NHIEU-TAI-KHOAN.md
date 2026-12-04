# Nhiều tài khoản trên cùng trình duyệt

Ngày 19/11/2026.

## Cách dùng
Menu → Hồ sơ → Thêm tài khoản. Nhập tài khoản/mật khẩu đã đăng ký, hoặc chuyển sang Đăng ký để tạo tài khoản mới. Lần xác thực thành công đầu tiên thêm tài khoản vào danh sách. Trong Hồ sơ, chọn Chuyển tài khoản cạnh tên cần dùng; tên, ngoại hình, vị trí và tiến độ được khôi phục riêng.

Game lưu xong tiến độ trước khi thêm/chuyển/đăng xuất; nếu chưa lưu được thì giữ nguyên tài khoản và cho thử lại. Tiến độ khách vẫn riêng; chỉ chuyển vào tài khoản khi chọn và xác nhận rõ.

Đăng xuất chỉ gỡ tài khoản đang dùng khỏi danh sách chuyển nhanh. Các tài khoản khác vẫn có thể được chọn trên màn hình đăng nhập. Đăng xuất tất cả trên thiết bị kết thúc các quyền đăng nhập đã thêm trong trình duyệt này; tiến độ tài khoản không bị xóa.

## Phiên và dữ liệu
Tiếp tục dùng backend Node cục bộ, không cần dịch vụ hoặc cấu hình mới. Mật khẩu băm scrypt phía máy chủ. Cookie temple_session và temple_accounts đều HttpOnly, SameSite=Strict; trình duyệt không lưu mật khẩu hoặc token trong localStorage. accounts.json bổ sung danh sách devices chứa mã token đã băm và quyền từng tài khoản. Cookie chỉ cấp sau khi ghi dữ liệu thành công.

Mỗi quyền chuyển nhanh hết hạn riêng: 12 giờ mặc định, tối đa 7 ngày nếu chọn Ghi nhớ đăng nhập. Chuyển tài khoản không gia hạn quyền cũ. Phiên hoạt động được xoay token sau mỗi lần chuyển. Chỉ tài khoản đã xác thực trên trình duyệt đó mới được liệt kê/chọn, không liệt kê mọi tài khoản trên máy. Phục hồi database từ backup vô hiệu cả phiên và quyền chuyển nhanh.

Tên/nhân vật/tiến độ tiếp tục nằm trong profiles theo UUID và bản sao trình duyệt riêng theo ID. Header X-Temple-Account ngăn tab cũ ghi vào tài khoản vừa chuyển. Tài khoản cũ tương thích: đăng nhập hiện tại vẫn dùng được; khi thêm tài khoản lần đầu, tài khoản đang mở cũng được đưa vào danh sách.

## Kiểm tra và giới hạn
68/68 kiểm thử đạt, gồm thêm/chuyển tài khoản, dữ liệu tách biệt, tab cũ, trình duyệt khác không được chuyển, hết hạn, đăng xuất riêng/tất cả và phục hồi backup. UI kiểm tra bằng hai tài khoản thử nghiệm trên máy chủ/dữ liệu riêng: đăng nhập A → thêm B → chuyển lại A → Hồ sơ hiển thị A đang dùng và B có thể chuyển. Kiểm tra viewport desktop và 390×844; ảnh tại qa/multi-account.

Các tab cùng trình duyệt chia sẻ tài khoản đang hoạt động, không đăng nhập một tài khoản độc lập ở mỗi tab. Chức năng chưa đồng bộ tài khoản sang thiết bị khác. Kiểm thử mobile là viewport trình duyệt, chưa kiểm tra trên điện thoại vật lý. Hết hạn, xóa cookie hoặc đăng xuất tài khoản thì phải nhập lại mật khẩu.
