# Đồng hành tự hành lễ trong chính điện

Cập nhật ngày 01/12/2026, game 3.1.0.

## Trải nghiệm

Bạn Trúc, Bạn Liên và Bạn Tâm mặc áo lam, lần lượt tự đi tới lư hương, nâng và cắm hương vào tro, đến chiếu lạy Phật, thực hiện một chu kỳ đầy đủ rồi trở về góc nghỉ. Khi chờ lượt, các bạn ngồi tĩnh tâm, chắp tay hoặc đứng nghỉ. Không cần bấm nút để khởi động.

Động tác 3D dùng chung TemplePoses.offering và TemplePoses.sample với người chơi: nâng hương, đưa tay, hạ hương, buông tay; chắp tay, quỳ, đưa tay xuống chiếu, cúi đầu, nâng người và đứng dậy. Tay/chân dùng khớp IK, không nghiêng toàn bộ mô hình. Nén hương rời tay tại cùng thời điểm xuất hiện trong lư; mỗi cư dân có một nén hiển thị cố định, không tăng số mesh sau mỗi lượt.

Các bạn đi theo đường trên sàn, tránh bàn/cột, người chơi và nhau. Một cư dân dùng khu trung tâm mỗi lượt. Khi người chơi chọn một góc trong điện hoặc tới gần lư hương/chiếu, người đồng hành hủy lượt đang thực hiện và đi về nhường chỗ. Việc quay về vẫn được phép trong hộp thoại hành lễ của người chơi. Không dịch chuyển tức thời; va chạm là tránh đường mềm, không khóa bước đi của người chơi.

Bấm Cùng điện hoặc Menu → Những người bạn đồng hành để xem trạng thái, chào riêng/chào tất cả hoặc tạm dừng/tiếp tục. Lời chào trong lúc cắm hương/lạy được đáp sau khi kết thúc động tác hiện tại. Giảm chuyển động tắt đi lại và hoạt ảnh. Tạm dừng/giảm chuyển động giữa lượt hủy lượt ấy; khi bật lại, cư dân trở về trước khi nhận lượt mới. Rời điện, ẩn tab hoặc mở hộp thoại thường sẽ ngừng lịch sinh hoạt, không chạy bù khi trở lại.

## Dữ liệu và giới hạn

Sinh hoạt là mô phỏng cục bộ; không cộng lượt lạy, thắp hương, hoạt động hoặc thay đổi tiến độ tài khoản người chơi. Bộ đếm chu kỳ chỉ tồn tại trong bộ nhớ để kiểm tra lịch sinh hoạt. Vị trí và lịch khởi tạo lại khi tải trang; cài đặt sinh hoạt dùng chung với sân và lưu theo tài khoản. Không cần backend hay cấu hình mới; giữ nguyên thư mục dữ liệu tài khoản khi cập nhật.

Chưa có tự đi giữa sân và điện hoặc đối thoại. Trên màn hình dọc, cư dân ở hai bên có thể ngoài khung nhìn nhưng người hành lễ vẫn ở trung tâm. Renderer 2D dự phòng có tư thế đơn giản hơn 3D; chưa kiểm tra trực tiếp renderer 2D và chưa đo FPS trên điện thoại vật lý.

## Kiểm tra

92/92 kiểm thử Node đạt. Đã mô phỏng nhiều vòng liên tục cho cả ba cư dân, kiểm tra tốc độ/vị trí hợp lệ, một lượt trung tâm mỗi lần, chỉ hoàn thành sau đủ chu kỳ, nhường người chơi, hủy lượt, tạm dừng/giảm chuyển động, chào và không ghi vào tiến độ. Luồng người chơi, đăng nhập và khôi phục dữ liệu cũ vẫn đạt.

Đã kiểm tra giao diện thực tế bằng khách trên desktop 1280×720 và viewport 390×844: tự đi, thắp hương, lạy, quay về và nhường lư hương khi người chơi chọn thắp hương. Không thấy lỗi console. Ảnh trong qa/companion-rituals; tests.txt là kết quả bộ kiểm thử.
