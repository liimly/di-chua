# Bản 2.1 — Quét lá 3D

Bản trước có logic đếm lá nhưng renderer 3D chưa thể hiện chổi và động tác. Bản này bổ sung hoạt động quét sân có thể chơi thực tế.

- Chổi cán gỗ, đầu chổi nan; hai bàn tay bám cán, khuỷu tay giải IK, thân nghiêng khi quét.
- 12 lá 3D có gân, màu và hướng khác nhau. Lá chuyển về giỏ trong mỗi lượt; giỏ đầy dần.
- Camera riêng cho hoạt động, cổng tiền cảnh được ẩn ở cảnh sân để không che lá.
- Nút Đến lá gần nhất tự tìm đường; vẫn dùng phím, joystick và chạm sân bình thường.
- Chu kỳ 1,1 giây: khóa quét lặp và di chuyển trong động tác, đếm sau khi kết thúc. Gom đủ 12 lá mới lưu hoàn tất. Dừng/rời khu cất chổi và hủy lượt hiện tại. Có chơi lại.
- Giữ nguyên áo lam, thắp hương, dâng hoa, lạy, ghi chú và dữ liệu đã lưu.

Cách chơi: Sân chùa → Hoạt động → Cầm chổi quét lá → Đến lá gần nhất → Quét lá/E; lặp lại đến đủ 12 lá.

Kiểm thử tự động: 35/35 đạt. Kiểm tra trực tiếp WebGL desktop và viewport mobile 390×844, gồm gom đủ lá, chơi lại và dừng. Xem ảnh ở qa/v2.1/index.html. Chưa kiểm tra điện thoại vật lý. Hoạt ảnh gom lá mang tính minh họa, không mô phỏng vật lý va chạm của từng nan chổi.
