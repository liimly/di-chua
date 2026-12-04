# Nhân vật đồng hành tự sinh hoạt

Cập nhật ngày 01/12/2026, game 3.1.0.

## Cách trải nghiệm

Vào sân chung sẽ thấy Bạn An và Bạn Sen, hai cư dân của chùa, kể cả khi chơi khách. Nếu đã thêm nhiều tài khoản, nhân vật của các tài khoản được phép cũng cùng sinh hoạt. Các cư dân được thêm khi còn chỗ trong giới hạn 12 nhân vật phụ; tài khoản đã xác thực được ưu tiên.

Các nhân vật tự luân phiên đi dạo, nghỉ chân, ngồi tĩnh tâm và quét lá. Đi bộ có chuyển động tay/chân, ngồi có hạ người và đệm ngồi, quét có chổi và tay theo cán chổi. Không chỉ nghiêng hoặc di chuyển một khối mô hình. Tư thế chuyển nhẹ, hướng quay được nội suy.

Bấm Cùng sân hoặc Menu → Những người bạn đồng hành để xem trạng thái, Chào mọi người, chào riêng từng bạn, tạm dừng hoặc tiếp tục sinh hoạt. Bấm tên Bạn An/Bạn Sen trên cảnh để chào trực tiếp. Nhân vật chính chắp tay và nhân vật được chào xoay về đáp lễ khoảng 3,6 giây rồi tiếp tục sinh hoạt. Người chơi di chuyển sẽ kết thúc động tác chào của nhân vật chính.

Bấm tên tài khoản phụ vẫn chuyển điều khiển qua cơ chế đăng nhập hiện có; menu đồng hành có nút Điều khiển riêng và mở Hồ sơ / Thêm tài khoản. Cư dân được ghi rõ là Người bạn ở chùa, không phải tài khoản người chơi.

## Hành vi và điều khiển

Đi theo đường trong vùng sân trống, tránh vật cản và dừng khi lối gần nhân vật khác hoặc người chơi. Nếu bị chặn lâu, nhân vật nghỉ rồi chọn lối khác; không dịch chuyển tức thời. Đây là tránh đường mềm, không có va chạm vật lý ngăn người chơi bước qua nhân vật đứng yên.

Tạm dừng sinh hoạt đưa các bạn về đứng nghỉ khi đóng menu; vẫn có thể chủ động chào. Bật Giảm chuyển động sẽ tắt tự đi và động tác, giữ nhân vật đứng tĩnh. Khi mở hộp thoại, chuyển tab, vào khu riêng hoặc quét sân, mô phỏng tạm dừng; trở lại không chạy bù quãng thời gian đã vắng mặt. Nhân vật phụ chỉ hiện ở toàn cảnh sân chung.

Nhãn tên tự tránh nhau và tránh nhãn nhân vật chính trên màn hình hẹp. Khi quá đông không còn chỗ đặt nhãn, có thể thao tác qua menu đồng hành hoặc Hồ sơ.

## Dữ liệu và an toàn tài khoản

Vẫn dùng GET /api/auth/presence hiện có, chỉ lấy tên và ngoại hình của những tài khoản đã được xác thực trong trình duyệt. Không lấy lời nguyện, nhật ký hoặc nội dung riêng của tài khoản phụ. Không có tài khoản giả hoặc thêm thông tin đăng nhập cho hai cư dân.

Sinh hoạt là mô phỏng hiển thị cục bộ, không cộng điểm/hoạt động, không thu hoạch sen và không ghi tiến độ vào hồ sơ nhân vật phụ. Vị trí và lịch sinh hoạt khởi tạo lại khi tải trang; trạng thái Tạm dừng sinh hoạt được lưu theo tài khoản ở settings.companionsAuto. Bản lưu cũ mặc định bật sinh hoạt. Dữ liệu đăng nhập và tiến độ cũ được giữ nguyên.

Không cần dịch vụ hoặc cấu hình mới; backend vẫn chạy Node cục bộ. Máy chủ đã được khởi động lại để nhận cài đặt mới. Khi dùng ZIP mới, giải nén toàn bộ, đóng máy chủ cũ rồi chạy Choi-ngay.cmd.

## Kiểm tra

87/87 kiểm thử Node đạt. Bao gồm 6 phút mô phỏng liên tục, đủ các hành vi, đường đi an toàn, tốc độ không nhảy vị trí, khoảng cách giữa các nhân vật, dừng khi gặp người chơi, chào rồi tiếp tục, ẩn tab/tạm dừng/giảm chuyển động, giữ trạng thái qua làm mới danh sách, giới hạn 12 người, không sửa dữ liệu đầu vào và không cộng tiến độ do chào hỏi. Cài đặt được khôi phục qua tải lại và qua backend sau đăng xuất/đăng nhập.

Đã kiểm tra trực tiếp: khách vào sân có hai cư dân → quan sát đi dạo/ngồi/quét → mở menu → chào mọi người → tạm dừng → tải lại vẫn tạm dừng → tiếp tục. Đã kiểm tra desktop 1280×720 và viewport 390×844, chỉnh tránh chồng nhãn tên; không thấy lỗi console. Luồng chuyển tài khoản giữ cơ chế cũ và các kiểm thử xác thực vẫn đạt; lượt kiểm tra giao diện mới dùng chế độ khách.

Ảnh trong qa/companion-life: courtyard-life.jpg, companions-menu.jpg, greeting.jpg, menu-mobile.jpg và courtyard-mobile.jpg.

## Giới hạn

Đây là sinh hoạt cục bộ, chưa phải multiplayer giữa nhiều thiết bị. Chưa có đối thoại, lịch sinh hoạt riêng theo giờ, tự vào chính điện hoặc tự chăm sen. Quét lá của đồng hành là hoạt ảnh trang trí, không lấy lá nhiệm vụ của người chơi. Renderer 2D có mô phỏng và tư thế đơn giản; động tác chi tiết nằm ở renderer 3D. Chưa đo FPS trên điện thoại vật lý.
Bổ sung: chính điện hiện có ba cư dân riêng Trúc/Liên/Tâm. Xem DONG-HANH-CHINH-DIEN.md; cư dân sân chưa tự chuyển phòng.
