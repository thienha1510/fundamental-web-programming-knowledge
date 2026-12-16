# Hồ sơ học web

Mở thư mục bằng VS Code → nhấp phải index.html → Open with Live Server. Hoặc cài Node.js 24 rồi chạy `node server.mjs`, mở http://localhost:4200. Không cần npm install cho ví dụ này.

1. Mở trang chưa có CSS: đọc được thứ tự nội dung, liên kết và nhãn form. Bật lại stylesheet rồi xem sự khác biệt.
2. Typography: font-family chọn họ chữ; font-size chọn cỡ; font-weight chọn độ đậm; line-height:1.6 là tỷ lệ không đơn vị; letter-spacing chỉnh khoảng cách chữ. `65ch` giới hạn độ dài dòng gần theo ký tự 0 của font. Thay một thuộc tính mỗi lần và so kết quả trong Computed.
3. Thiết kế chuẩn: wrapper tối đa 64rem, lề nhỏ nhất 1rem, card padding 1.25rem, gap 1rem, hai cột từ 48rem. Ở 360px phải một cột; 1024px hai cột. Đo bằng DevTools, đừng đo ảnh chụp màn hình có zoom khác nhau.
4. Tab qua nav, card link, email, textarea, submit. Focus phải rõ; Enter mở link/gửi form. Trống hoặc email sai phải bị chặn; dữ liệu giả hợp lệ xuất hiện trong query URL.
5. Zoom 200%, đặt một tiêu đề dài và đổi mô tả card. Nội dung không tràn ngang hoặc bị cắt. Đổi reduced motion để xác nhận transition tắt.

Bài tự làm: thêm card thứ ba; tạo trạng thái nút disabled có lời giải thích; đổi font-size gốc rồi giải thích rem; thêm ảnh có alt và width/height đúng tỷ lệ.

Đáp án định hướng: thêm article cùng class card; dùng disabled trên button thật; rem dựa vào root nên khoảng cách co theo; ảnh co bằng max-width:100%;height:auto. Không đổi h2 thành h4 chỉ để thu chữ.

Nghiệm thu: hai trang, title riêng, ngữ nghĩa, form, typography, 360/768/1280px, zoom, bàn phím, không 404/Console error, README và commit Git.
