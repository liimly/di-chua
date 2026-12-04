# Các tài khoản cùng hiện diện trong sân

Cập nhật 01/12/2026: nhân vật đã có tự sinh hoạt và chào hỏi, hai cư dân cho khách. Xem DONG-HANH-SINH-HOAT.md. Các mục bên dưới mô tả cơ chế tài khoản cùng sân.

Menu → Hồ sơ → Thêm tài khoản để xác thực từng tài khoản. Quay về khuôn viên: mỗi tài khoản được dựng thành một nhân vật áo lam với tên, mẫu áo và giới tính đã lưu. Tài khoản đang dùng là nhân vật điều khiển bằng phím/cần di chuyển; các tài khoản khác cùng sân và có sinh hoạt tự động. Chọn tên nhân vật phụ để lưu tiến độ hiện tại rồi chuyển sang điều khiển tài khoản đó.

Nhãn Cùng sân cho biết số nhân vật; bấm nhãn để mở menu đồng hành; từ đó có thể mở Hồ sơ. Nhân vật phụ chỉ hiện trong toàn cảnh sân chung, ẩn khi vào chính điện, hồ sen, gác chuông hoặc đang quét sân để không che hoạt động. Hỗ trợ 3D và minh họa 2D dự phòng. Giảm chuyển động tắt nhịp thở.

## Dữ liệu và quyền truy cập
Endpoint GET /api/auth/presence yêu cầu phiên đang hoạt động và header X-Temple-Account khớp tài khoản. Chỉ lấy tên và ngoại hình từ hồ sơ các tài khoản đã xác thực trong trình duyệt này, không gửi lời nguyện, ghi chú, sen hoặc nội dung riêng. Không liệt kê người chơi khác trên máy. Đăng xuất/hết hạn sẽ gỡ khỏi nhóm ở lần cập nhật tiếp theo. Làm mới sau mỗi 15 giây khi tab đang hiển thị; mất kết nối thì tạm ẩn các nhân vật phụ. Hết phiên hoặc tài khoản đổi ở tab khác sẽ chuyển về luồng đăng nhập/khôi phục phù hợp.

Vị trí đồng hành là bố trí hiển thị trên khoảng sân trống, độc lập vị trí và tiến độ thực của từng tài khoản; không ghi dữ liệu vào hồ sơ nhân vật phụ. Chuyển điều khiển vẫn dùng cơ chế lưu trước và cookie HttpOnly đã triển khai. Chưa phải nhiều người chơi từ các máy khác nhau; tại một thời điểm chỉ điều khiển một tài khoản.

## Kiểm tra và giới hạn
71 kiểm thử đạt: toàn bộ luồng cũ, thêm kiểm thử bố trí/ngoại hình, chặn trùng nhân vật chính, giới hạn đồ họa, endpoint chỉ trả danh sách được phép và gỡ sau đăng xuất. Kiểm tra UI bằng ba tài khoản thử nghiệm riêng có ngoại hình khác nhau: ba nhân vật cùng sân, bấm tên đổi tài khoản, tải lại, desktop và viewport 390×844. Không thấy console error trong lượt kiểm tra. Ảnh tại qa/companions/desktop.jpg và mobile.jpg.

Tối đa 12 nhân vật phụ được dựng đồng thời để hạn chế chi phí đồ họa. Khi vượt giới hạn, nhãn hiện số đang dựng/tổng số tài khoản và Hồ sơ vẫn liệt kê đầy đủ. Nhân vật phụ tự đi dạo, ngồi tĩnh tâm, quét lá và chào; chưa tự vào chính điện hành lễ. Tránh đường mềm, không có va chạm vật lý ngăn nhân vật chính. Mobile được kiểm tra qua viewport, chưa đo FPS trên điện thoại thật.
