# Bản cập nhật 2.0 — Không gian hành lễ 3D

## Hoàn thành

- Nhân vật 3D đầu/thân/tay/chân riêng, ánh sáng và bóng; giữ tên, nam/nữ, tóc và bốn lựa chọn ngoại hình.
- Tất cả áo chuyển thành các sắc áo lam, tay áo dài và quần đồng bộ. Bản lưu cũ giữ giới tính và chỉ số ngoại hình.
- Thắp hương 6,2 giây: cầm → nâng → đưa tới lư → hạ chân hương vào tro → buông → trở về. Nén hương còn trong lư khi hoàn tất.
- Dâng hoa 6,4 giây: bó năm bông xuất hiện trên tay, nâng, đưa tới bình và đặt xuống rồi buông. Hoa đã dâng và loại hoa được lưu.
- Chính điện 3D có tượng Phật, tòa sen, bàn thờ, đèn, hoa, lư hương, sàn lát, cột và đệm. Khuôn viên/các cảnh khám phá cũng dùng 3D.
- Lạy 7,8 giây chuyển động khớp và IK chân. Camera sau chếch bên, đủ rộng thấy cả người và tượng; chuyển góc nhẹ khi bắt đầu/kết thúc.
- UI toàn viewport, Menu ẩn/hiện, thanh hoạt động gọn, tên, âm thanh và nút trở về; bố cục dọc/ngang.
- Giữ điều hướng, lời nguyện, sám hối, sổ hành trình và tiến độ. Đóng hoạt động giữa chừng không ghi nhận hoàn tất.

## Bàn giao

Mở `Choi-ngay.cmd` để chơi. `dist/animation.html` dùng cùng renderer và chuyển động như game, có phát chu kỳ hoặc chọn từng mốc. [Ảnh minh họa](qa/v2.0/index.html) có toàn cảnh, đủ bảy mốc lạy, thao tác cắm hương/đặt hoa/buông tay và mobile. Bàn giao chuỗi ảnh thay cho video.

Dùng lại geometry/material, sàn instancing, pixel ratio tối đa 1,5, một bóng đổ 1024; Three.js nội bộ không cần CDN.

## Tham khảo và giới hạn

Tham khảo [Sansa](https://sansatemple.com/) về tỷ lệ đầu lớn dễ thương, góc nhìn người thứ ba và UI ít che cảnh. Đã xem và tương tác trang tham khảo; không sao chép mã hay tài nguyên.

Mô hình thủ tục tối giản, IK gần đúng, chưa có mô phỏng vải/ngón tay/va chạm toàn thân. Các loại hoa dùng chung cấu trúc bó và khác màu, chưa phải mô hình thực vật chính xác cho từng loài. Thiếu WebGL dùng Canvas với nhãn dự phòng rõ ràng. Chưa đo FPS trên điện thoại vật lý, chưa kiểm tra Safari/iOS thực. Đây là gói chạy cục bộ, chưa xuất bản hosting.

Xem [kiểm thử 33/33](KIEM-THU.md).
