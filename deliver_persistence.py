from pathlib import Path
import json
p=Path('.')
(p/'Choi-ngay.cmd').write_text('''@echo off
cd /d "%~dp0"
where node >nul 2>nul
if not errorlevel 1 (
  node "%~dp0launch.cjs"
) else (
  powershell.exe -NoProfile -Command "$templeNode = Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*' | Sort-Object Version -Descending | ForEach-Object { Join-Path $_.InstallLocation 'dependencies\\node\\bin\\node.exe' } | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1; if (-not $templeNode) { Write-Host 'Can Node.js 18+ hoac Codex runtime de luu game tren may.'; exit 1 }; & $templeNode (Join-Path (Get-Location) 'launch.cjs'); exit $LASTEXITCODE"
)
if errorlevel 1 pause
''',encoding='ascii')
f=p/'package.json';v=json.loads(f.read_text(encoding='utf-8'));v['version']='2.4.0';v['scripts']['test']+=' tests/persistence.test.cjs';f.write_text(json.dumps(v,ensure_ascii=False)+'\n',encoding='utf-8')
f=p/'README.md';s=f.read_text(encoding='utf-8').replace('— 2.3','— 2.4').replace('2. Nhấp đúp `Choi-ngay.cmd` hoặc mở `dist/index.html` bằng trình duyệt hiện đại có WebGL.', '2. Nhấp đúp `Choi-ngay.cmd` để dùng bản lưu trên máy. Trình mở dùng Node.js 18+ đã cài hoặc runtime Codex có sẵn trên Windows. Không cần npm install.').replace('Nếu trình duyệt hạn chế lưu từ tệp, dùng Node.js: chạy `npm start` rồi mở http://127.0.0.1:4173. Không cần npm install. Để chơi trên điện thoại, phục vụ toàn bộ `dist` qua hosting tĩnh HTTPS.', 'Có thể chạy `npm start` rồi mở http://127.0.0.1:4173. Mở trực tiếp `dist/index.html` vẫn chơi được nhưng chỉ lưu trong trình duyệt; khi đổi thư mục/trình duyệt có thể không thấy dữ liệu cũ. Trên hosting tĩnh/mobile, bản lưu trên máy qua localhost không áp dụng; dùng lưu trình duyệt và tệp sao lưu.').replace('Tiến độ lưu trong trình duyệt, chưa có đồng bộ tài khoản.', 'Tiến độ lưu trong trình duyệt và, khi chạy qua Choi-ngay.cmd, trong `%LOCALAPPDATA%\\DiChuaOnline\\save.json` kèm bản dự phòng. Chưa có đồng bộ tài khoản giữa thiết bị.')
s+='''\n## Mới trong 2.4: Lưu hồ sơ sau khi thoát

Tự lưu tên, giới tính, ngoại hình, tiến độ, ghi chú và vị trí sau thay đổi, định kỳ khi chơi và khi rời/đóng tab. Lần mở sau chọn **Tiếp tục**. Chờ nhãn **Đã lưu trên máy** trước khi tắt. Lưu trên máy dùng địa chỉ cố định http://127.0.0.1:4173 và thư mục dữ liệu riêng, không phụ thuộc vị trí giải nén game.

Trong Cài đặt có **Tải bản sao lưu** và **Chọn tệp sao lưu**. Tệp JSON gồm cả lời nguyện/ghi chú riêng; giữ ở nơi bạn quản lý. Dữ liệu chỉ lưu trên máy, không gửi tới dịch vụ Internet.

**Chuyển dữ liệu cũ:** nếu bản cũ vẫn thấy hồ sơ trong trình duyệt/đường dẫn cũ, mở bản 2.4 bằng đúng cách đó để xuất sao lưu, sau đó mở bằng Choi-ngay.cmd và nhập tệp. Nếu bản cũ đã dùng đúng http://127.0.0.1:4173, game tự lấy bản lưu trình duyệt hiện có và lưu thêm lên máy. Dữ liệu đã bị xóa ở mọi nơi không thể tự khôi phục.

Mỗi tài khoản Windows dùng một hồ sơ cục bộ. Muốn chuyển máy, xuất rồi nhập tệp sao lưu. Máy không có Node.js hoặc runtime Codex vẫn dùng được `dist/index.html` với lưu trình duyệt. Nếu cổng 4173 đang bị máy chủ bản cũ chiếm, dừng máy chủ cũ trước khi mở lại.

[Báo cáo lưu dữ liệu 2.4](BAN-CAP-NHAT-2.4.md).
''';f.write_text(s,encoding='utf-8')
(p/'BAN-CAP-NHAT-2.4.md').write_text('''# Bản 2.4 — Lưu và khôi phục hồ sơ · 16/11/2026

## Thay đổi

Game cũ đã có localStorage, nhưng mở bằng file:// gắn bản lưu với cách mở/trình duyệt/đường dẫn. Chưa xác định được cách mở cụ thể đã làm người dùng mất hồ sơ; bản này xử lý sự phụ thuộc đó bằng một bản lưu bền trên máy.

- Choi-ngay.cmd mở địa chỉ cố định 127.0.0.1:4173. Dùng Node.js 18+ hoặc runtime Codex trên Windows đã cài, không cài thêm thư viện.
- Hồ sơ trên máy lưu tại %LOCALAPPDATA%\\DiChuaOnline\\save.json, kèm save.json.backup, độc lập thư mục giải nén game. Đọc dữ liệu trước khi khởi tạo giao diện; ưu tiên bản mới nhất giữa trình duyệt và ổ đĩa.
- Giữ tên/ngoại hình/ghi chú/tiến độ/vị trí. Lưu ngay khi đặt tên, khi cập nhật, định kỳ trong game và ở pagehide/beforeunload/visibilitychange.
- Bản dự phòng localStorage, số thứ tự bản lưu, bỏ qua yêu cầu cũ đến muộn. Máy chủ ghi tệp tạm rồi thay thế bản chính; phục hồi từ backup nếu bản chính hỏng.
- Trạng thái lưu hiển thị trong giao diện; báo lỗi khi không ghi được. Có xuất JSON và nhập bản sao lưu qua Cài đặt.
- API chỉ lắng nghe loopback; giới hạn dung lượng và kiểm tra Host/Origin/loại yêu cầu ghi. Không có dịch vụ Internet hay đồng bộ tài khoản.

## Kiểm tra

45/45 kiểm thử đạt. Bao gồm: đóng và khởi động lại máy chủ rồi khôi phục với localStorage trống; localStorage bị chặn vẫn ghi lên máy; bản chính hỏng dùng backup; bản cũ đến muộn không ghi đè bản mới; dữ liệu sai/nguồn ngoài bị từ chối; giữ tên ngay sau bước đăng ký.

Trực tiếp trình duyệt: hồ sơ An Nhiên/nhân vật nữ/áo lam khói giữ nguyên sau đóng tab, tắt máy chủ và mở lại; xuất tệp sao lưu thành công. QA dùng thư mục dữ liệu riêng trong workspace, không ghi đè thư mục dữ liệu mặc định trên máy. Không đưa tệp dữ liệu cá nhân vào gói ZIP.

## Dùng bản mới

Giải nén rồi mở Choi-ngay.cmd, chờ nhãn Đã lưu trên máy. Các lần sau mở cùng tệp này và bấm Tiếp tục. Nếu bản cũ lưu ở file:// hoặc trình duyệt khác, cần xuất/nhập từ nơi còn dữ liệu. Không thể phục hồi dữ liệu đã bị xóa hoàn toàn nếu không còn bản sao.

Đây là một hồ sơ cho mỗi tài khoản Windows, chưa có đồng bộ đa thiết bị. Chạy file:// hoặc hosting tĩnh vẫn chỉ dùng lưu trình duyệt. Lưu trên máy cần máy chủ chạy; không xóa thư mục DiChuaOnline nếu muốn giữ tiến độ. Các báo cáo 2.0–2.3 là lịch sử trước khi bổ sung lưu trên máy.
''',encoding='utf-8')
f=p/'KIEM-THU.md';s=f.read_text(encoding='utf-8')+'''\n## Bổ sung 2.4 — lưu hồ sơ · 16/11/2026

45/45 đạt. Kiểm thử HTTP với thư mục tạm: tắt/mở lại máy chủ, nạp hồ sơ khi browser store trống; browser store chặn ghi vẫn lưu đĩa; bản dự phòng; thứ tự bản lưu; từ chối nguồn lạ/dữ liệu sai. Giữ tên nếu thoát ngay sau nhập tên. Tất cả kiểm thử các hoạt động cũ tiếp tục đạt.

QA trực tiếp: đóng tab và máy chủ, khởi động lại, hồ sơ An Nhiên/nữ/áo lam khói được giữ; trạng thái Đã lưu trên máy; tải JSON thành công. Dữ liệu kiểm tra được giữ ngoài thư mục đóng gói; ảnh ở qa/v2.4. Chưa thử tắt nguồn đột ngột hoặc hỏng ổ đĩa; bản sao lưu riêng vẫn cần cho chuyển máy/mất toàn bộ dữ liệu.
''';f.write_text(s,encoding='utf-8')
f=p/'package_release.py';s=f.read_text(encoding='utf-8').replace("'BAN-CAP-NHAT-2.3.md','package.json','server.cjs'", "'BAN-CAP-NHAT-2.3.md','BAN-CAP-NHAT-2.4.md','package.json','server.cjs','launch.cjs'").replace("'qa/v2.3']","'qa/v2.3','qa/v2.4']").replace('di-chua-online-v2.3.zip','di-chua-online-v2.4.zip').replace("'qa/v2.3/index.html']", "'qa/v2.3/index.html','dist/storage.js','dist/boot.js','launch.cjs','BAN-CAP-NHAT-2.4.md']");f.write_text(s,encoding='utf-8')
print('Prepared 2.4 launch, docs and package.')
