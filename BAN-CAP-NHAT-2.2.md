# Bản 2.2 — Thao tác đánh chuông 3D

Bản trước chỉ làm chuông rung và phát âm khi bấm. Bản này bổ sung động tác thực tế trong khung cảnh.

- Dùi gỗ 3D có cán và đầu; hai tay bám cán, vai/khuỷu/cổ tay chuyển động, thân lấy đà.
- Bước lên vị trí đánh, đưa dùi ra sau, đánh vào thân chuông, thu tay và lùi về. Dùi tiếp xúc mặt trước thân chuông.
- Mốc chạm 1,45 giây: tiếng ngân và rung chuông bắt đầu, kèm vòng lan nhẹ. Không phát tiếng ngay khi bấm.
- Ghi nhận hành trình sau 2,8 giây khi động tác hoàn tất. Sau 4 giây mở lại nút đánh; chặn nhấn liên tục. Đóng/rời khu trước khi hoàn thành hủy timer và lượt chưa xong.
- Chuông có nắp cong, gờ và vành. Góc nhìn nghiêng thấy đủ nhân vật, dùi và chuông; mái/cột phía trước được ẩn trong cảnh riêng để tránh che thao tác. Rời gác chuông trả lại kiến trúc.
- Giữ điều khiển âm thanh, dữ liệu cũ, áo lam, quét lá và các hoạt động khác.
- Trình xem động tác có Đánh chuông với bảy mốc và nút phát; ảnh ở qa/v2.2/index.html.

Kiểm thử: 38/38 đạt, gồm thời điểm chạm/phát âm/rung, chưa chạm không ghi nhận, hủy hoạt động và tính liên tục của đường dùi. Đã kiểm tra WebGL trực tiếp desktop và viewport mobile 390×844, đánh lại và trở về khám phá. Âm thanh tổng hợp Web Audio; mức âm lượng tuân theo cài đặt người chơi. Chưa thử điện thoại vật lý. Mô hình và chuyển động thủ tục, không dùng mô phỏng va chạm vật lý toàn thân.
