# Vườn sen và dâng hoa tự trồng — 25/11/2026

## Cách chơi

1. Vào Hồ sen → Hoạt động → Trồng sen, chọn một trong sáu ô trống.
2. Chọn sen hồng, trắng hoặc vàng, viết điều biết ơn nếu muốn rồi gieo hạt.
3. Tưới nước → chăm mầm → đón nắng → ngắm sen nở. Các bước có hoạt ảnh trên hồ và chỉ lưu khi hoàn tất.
4. Chọn **Thu hoạch hoa sen**. Sau ba giây, một bông vào giỏ. Dừng trước khi hoàn thành giữ nguyên hoa trên hồ.
5. Trong **Giỏ sen của bạn**, chọn **Mang sen vào chính điện**. Game chuyển vào điện và dẫn nhân vật đến bàn dâng hoa.
6. Chọn bông sen tự trồng hoặc hoa có sẵn. Nhân vật nâng và đặt hoa vào bình trong 6,4 giây. Sen tự trồng giữ đúng màu; giỏ chỉ trừ bông đã chọn khi nghi thức hoàn tất. Hủy giữa chừng không mất hoa.
7. Chọn **Về chăm sen** để quay lại hồ. Cây đã hái vẫn giữ lá, màu và điều biết ơn; đón nắng và ngắm nụ để nở tiếp, không cần gieo lại.

Giỏ cũng mở được trong Sổ hành trình. Giỏ giữ tối đa 100 bông; lịch sử lưu 100 lượt dâng sen gần nhất, hiển thị sáu lượt gần nhất. Xóa một cây không xóa hoa đã thu hoạch từ cây đó. Hoa có sẵn vẫn dùng được khi chưa trồng sen.

## Dữ liệu và khả năng tương thích

Giữ định dạng bản lưu version 1, bổ sung `lotusBasket`, `lotusOfferings`, `offeringColor`. Bản cũ tự có giỏ và lịch sử rỗng, không thay cây đang trồng. Mỗi bông mang ID riêng, màu, ô trồng, điều biết ơn và ngày hái; lịch sử thêm ngày dâng. Thao tác lặp không tạo thêm hoa hoặc tiêu thụ hai lần.

Tài khoản dùng cơ chế lưu máy chủ Node.js hiện có ở `%LOCALAPPDATA%\DiChuaOnline\profiles`; bản trên trình duyệt được tách theo ID tài khoản. Khách lưu riêng trong trình duyệt. Xuất/nhập sao lưu mang theo giỏ và lịch sử. Không thêm dịch vụ hoặc cấu hình mới, không sửa dữ liệu tài khoản khi cập nhật mã nguồn.

Máy chủ phải chạy mã `dist/core.js` mới để giữ các trường bổ sung. Nếu đang mở bản game từ một thư mục cũ, đóng tiến trình máy chủ cũ rồi chạy `Choi-ngay.cmd` trong bản mới. Trang chơi cần F5 để tải lại JavaScript.

## Kiểm tra

- 74/74 kiểm thử đạt: gồm toàn chu kỳ gieo/chăm/nở/hái/dâng/nở lại; dừng hái hoặc dâng; chống lặp; giới hạn giỏ; bản lưu cũ; giỏ/lịch sử sau khởi động lại máy chủ, đăng xuất/đăng nhập và tách hai tài khoản.
- Kiểm tra trực tiếp ở desktop và viewport 390 × 844: trồng sen vàng với ghi chú, thu hoạch, tự dẫn đến bàn hoa, dâng thành công, nở lần hai, thu hoạch lần hai và tải lại vẫn giữ giỏ cùng lịch sử. Không ghi nhận lỗi console.
- Ảnh tại `qa/lotus-journey/`: sen nở, giỏ hoa, dâng hoa, hoàn tất và giao diện dọc sau tải lại.

## Giới hạn

Sen phát triển theo từng lượt chăm sóc người chơi chủ động chọn; chưa dùng thời gian thực, mùa hoặc thời gian ngoại tuyến. Sen không héo. Thu hoạch dùng hiệu ứng nâng bông trên hồ; chưa có động tác bàn tay nhân vật vươn hái. Dâng hoa dùng hoạt ảnh nâng/đặt hiện có, có màu sen tự trồng. Chưa kiểm tra điện thoại vật lý hoặc đồng bộ giữa thiết bị.
