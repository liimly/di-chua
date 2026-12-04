# Góc trà và nghỉ chân

Cập nhật 03/12/2026. Dùng renderer Three.js hiện có, không tải mô hình hay thư viện từ xa.

## Cách chơi

Mở Menu → Góc trà và nghỉ chân, hoặc nút Góc trà · nghỉ chân ở sân. Chọn Nghỉ 1/2/3 phút hoặc Ngồi tự do. Nhân vật đi thật theo đường trong sân tới bàn, quay về bàn, ngồi ghế, cầm ấm, nghiêng ấm rót vào chén, đặt ấm, nâng chén nhấp trà rồi ngắm sân. Hoạt cảnh pha/uống kéo dài 12 giây; bộ đếm nghỉ bắt đầu sau đó, không tính thời gian đi.

Bảng điều khiển dưới cảnh có Tạm dừng/Tiếp tục nghỉ, Trò chuyện, Ngồi yên và Đứng dậy, dạo tiếp. Trò chuyện luân phiên ba lời thoại soạn sẵn của Bạn Sen, Bạn Trúc và Bạn An, hiển thị bằng chữ; chưa có NPC cùng tới bàn, hội thoại nhập tự do hoặc giọng nói. Ngồi yên ẩn lời thoại. Hoàn thành thời gian vẫn được ngồi thêm, không bị tự đẩy ra khỏi cảnh.

## Dữ liệu và thoát hoạt động

Chỉ ghi hoạt động tea (Nghỉ bên chén trà) vào Sổ hành trình khi nghỉ đủ thời gian đã chọn. Dùng cơ chế persist và tài khoản/khách hiện có, không tạo dữ liệu công khai. Ngồi tự do không có thời điểm hoàn tất. Không tạo điểm thưởng, điểm danh hay hình phạt nếu bỏ dở.

Rời tab tạm dừng cả di chuyển, pha trà và bộ đếm; quay lại phải bấm Tiếp tục nghỉ. Đổi kích thước màn hình không hủy phiên trà. Di chuyển thủ công, mở menu, chuyển cảnh, chuyển tài khoản hoặc về màn hình đầu kết thúc buổi đang làm. Tải lại game không khôi phục bộ đếm/tư thế dở dang; dấu hoạt động đã hoàn thành được giữ. Không lưu nội dung trò chuyện.

## Không gian và thiết bị

Bàn trà, ghế thấp, ấm/chén và bình hoa nhỏ ở phía trái sân. Bàn có vật cản điều hướng. Camera theo đường đi rồi chuyển góc 3/4 trước bàn; hai tay dùng IK hiện có. UI ẩn điều hướng dưới cảnh và joystick trong lúc nghỉ; nút đứng dậy luôn hiện. Cảnh tự đổi theo ánh sáng/thời tiết có sẵn. Giảm chuyển động bỏ tia nước nhỏ, vẫn cho thấy các bước bằng chữ và động tác chậm.

Canvas 2D dự phòng có bàn, biểu tượng chén và tư thế ngồi đơn giản; chưa kiểm tra trực tiếp trên thiết bị không có WebGL. Chưa đo FPS trên điện thoại vật lý.

## Kiểm thử

102/102 kiểm thử Node đạt, gồm điều hướng đến bàn, mốc pha/nghỉ, nghỉ đủ mới ghi nhận, phục hồi dấu hoạt động, tạm dừng, chuyển tab, tự do, hủy bởi di chuyển/menu, lựa chọn 2/3 phút, tổng kết không cắt ngang buổi trà và tầm với hai tay.

Đã kiểm tra trực tiếp WebGL: chuỗi đi → ngồi → rót → nâng chén → nghỉ; trò chuyện/ngồi yên; tạm dừng; viewport 390×844; đổi viewport giữ phiên; nghỉ đủ 1 phút → hoàn tất → đứng dậy. Không thấy lỗi console. Ảnh thực tế và kết quả trong qa/tea. Kiểm thử thời lượng 2/3 phút dùng logic tự động; chưa chờ đủ cả hai thời lượng trên trình duyệt.
