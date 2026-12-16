export default [
`Mở trang HTML cục bộ nhanh bằng cách nào?|Mở index.html bằng trình duyệt|Chạy node index.html|Chạy npm install
Trong HTML5, dòng nào nên đứng đầu tài liệu?|<!doctype html>|<body>|<meta charset="utf-8">
Cặp thẻ nào bao nội dung được hiển thị trong trang?|<body> và </body>|<head> và </head>|<title> và </title>
Thuộc tính nào khai báo trang viết bằng tiếng Việt?|lang="vi" trên html|charset="vi" trên meta|name="vi" trên body
Khi sửa file mà trình duyệt chưa đổi, thao tác đầu tiên là gì?|Lưu đúng tệp rồi tải lại trang|Đổi tên mọi thẻ|Xóa thuộc tính lang
File main.css cùng thư mục được nối bằng cách nào?|<link rel="stylesheet" href="main.css">|<style src="main.css">|<script href="main.css">
Các mục con của danh sách không thứ tự nên dùng thẻ gì?|li|p|span
Một bài viết độc lập trong main phù hợp với thẻ nào?|article|nav|label
Thẻ nào đánh dấu khối điều hướng chính?|nav|section|aside
Để liên kết tới id="contact" trên cùng trang, href nên là gì?|#contact|contact#|/contact
Để đi từ index.html tới file lessons/css.html cùng thư mục gốc, dùng href nào?|lessons/css.html|#lessons/css.html|index.html/lessons/css.html
Thẻ img đọc đường dẫn ảnh từ đâu?|src|href|rel
Ảnh minh họa cách xếp cột nên có alt như thế nào?|Mô tả ngắn về bố cục trong hình|Lặp y nguyên tên file|Luôn để trống
Chú thích hiển thị dưới ảnh trong figure dùng thẻ gì?|figcaption|caption|title
Để nhãn Tên nối với input id="fullname", label cần gì?|for="fullname"|name="fullname"|value="fullname"
Để gửi giá trị ô email dưới khóa contact, thuộc tính nào cần đặt?|name="contact"|id="contact"|placeholder="contact"
Thuộc tính HTML nào yêu cầu điền ô trước khi gửi form?|required|disabled|readonly
Để ô nhập được kiểm tra định dạng email, dùng type nào?|email|text|submit
Một nút trong form chỉ để mở phần trợ giúp nên khai báo type gì?|button|submit|reset
Để đặt tên nhóm nhiều radio bằng chữ hiển thị, dùng cặp thẻ nào?|fieldset và legend|section và caption|div và title`,
`Selector nào chỉ chọn phần tử thuộc class note bên trong aside?|aside .note|aside.note|#aside + note
Trong .note { color: green; }, đâu là phần chọn phần tử?|.note|color|green
Hai quy tắc cùng specificity và nguồn đều đặt color. Quy tắc nào thắng?|Quy tắc xuất hiện sau|Quy tắc có tên class ngắn|Quy tắc xuất hiện trước
Main đặt color: navy, p bên trong chưa đặt color. Màu p thường là gì?|Kế thừa navy|Luôn là đen|Kế thừa màu border
Bộ chọn nào chọn riêng phần tử có id summary?|#summary|.summary|summary
Hộp content-box rộng 180px, padding ngang 10px mỗi bên, viền 1px mỗi bên. Bề rộng ngoài viền bằng bao nhiêu?|202px|191px|180px
Đổi sang border-box và giữ width: 180px. Bề rộng bao cả viền là bao nhiêu?|180px|202px|158px
Thuộc tính nào tạo khoảng cách bên ngoài viền giữa hai thẻ?|margin|padding|line-height
Muốn thẻ co theo khung hẹp nhưng không vượt 480px, dùng gì?|width: 100%; max-width: 480px|width: 480px; min-width: 100%|height: 480px
Trong luồng bình thường, hai div block nằm thế nào?|Thường xuống hai hàng|Luôn chồng lên nhau|Luôn ở cùng hàng
Đặt display: flex ở đâu để xếp ba article cạnh nhau?|Trên phần tử cha của ba article|Trong từng đoạn p con|Chỉ trên article đầu
Flex có flex-direction: row. Thuộc tính nào phân bố khoảng trống dọc trục ngang?|justify-content|align-items|grid-template-rows
Để flex item có thể xuống hàng khi thiếu chỗ, dùng gì?|flex-wrap: wrap|flex-grow: 0|text-wrap: wrap
Grid có hai cột bằng nhau được khai báo thế nào?|grid-template-columns: repeat(2, 1fr)|grid-template-rows: repeat(2, 1fr)|gap: 2fr
Cho một grid item phủ toàn bộ chiều ngang hai cột, dùng gì?|grid-column: 1 / -1|grid-row: 1 / -1|grid-template-columns: 1fr
Muốn Grid có khoảng giữa các hàng và cột đều 12px, đặt gì trên cha?|gap: 12px|padding: 12px|outline: 12px
Mobile-first thường bắt đầu từ đâu?|Bố cục cơ bản cho màn hẹp|Bố cục nhiều cột cho desktop|Media query riêng cho từng mẫu máy
Quy tắc @media (min-width: 640px) bắt đầu áp dụng tại đâu?|640 CSS px|Từ 641 CSS px|Các màn nhỏ hơn 640 CSS px
Thuộc tính CSS nào giúp ảnh không tràn container và giữ tỷ lệ khi co?|max-width: 100%; height: auto|min-width: 100%; height: 100px|width: 100vw; height: 100px
Đổi hẳn ảnh khi màn hẹp và rộng. Phần tử nào phù hợp nhất?|picture với source|img với title|figure với caption`,
`Muốn tạo nút phụ theo thiết kế chung, cách gắn class nào giúp tái sử dụng?|Class nền và class biến thể trên cùng nút|Một ID riêng cho từng nút phụ|Lặp inline style ở mọi nút
Một nút có cả :hover và :focus-visible. Điều nào đúng?|Hai trạng thái phục vụ các cách tương tác khác nhau|Hai trạng thái luôn kích hoạt cùng lúc|Hover thay thế mọi chỉ báo bàn phím
Dùng media query nào để giảm animation theo cài đặt người dùng?|prefers-reduced-motion: reduce|pointer: coarse|orientation: portrait
Thuộc tính transition nào chọn thời lượng hiệu ứng?|transition-duration|animation-name|transform-origin
Thuộc tính HTML nào vô hiệu hóa nút submit thật sự?|disabled|aria-label|tabindex="0"
Chọn quy tắc chuyển cảnh chỉ khi opacity đổi?|transition: opacity 150ms|animation: opacity 150ms|transition-delay: opacity
Khi hover đổi màu nhưng người dùng Tab không thấy đang ở nút nào, cần bổ sung gì?|Chỉ báo focus-visible đủ rõ|Giảm opacity của nút|Xóa outline cho mọi trạng thái
Muốn biết quy tắc CSS nào đang ghi đè color, xem đâu trong DevTools?|Elements, bảng Styles|Application, bảng Storage|Network, bảng Timings
Muốn biết bề rộng, padding và viền thực tế của thẻ, xem ở đâu?|Box model trong DevTools|Danh sách request font|Tab Console chỉ xem log màu
Dùng thẻ nào để mô tả nội dung ngắn cho máy tìm kiếm?|<meta name="description" content="…">|<h1 content="…">|<link rel="description">
Title hữu ích cho trang dự án là nội dung nào?|Tên dự án và chủ đề cụ thể|Page|Một chuỗi từ khóa lặp
Thứ bậc tiêu đề hợp lý cho tên hồ sơ rồi mục Dự án là gì?|h1 rồi h2|h5 rồi h1|Hai label liên tiếp
Vì sao đặt width và height cho ảnh thường giúp bố cục ổn định?|Trình duyệt có thể giữ chỗ theo tỷ lệ trước khi ảnh tải|Ảnh luôn tải nhanh gấp đôi|File ảnh được nén tự động
Ảnh minh họa phụ ở dưới màn hình có thể dùng gì để trì hoãn tải?|loading="lazy"|loading="fast"|aria-hidden="true"
Để tìm request ảnh quá lớn, mở tab nào trước?|Network|Elements|Console chỉ tìm warning
Để thử thanh điều hướng bằng bàn phím, dùng phím nào để đi tới liên kết kế?|Tab|Shift|Caps Lock
Hồ sơ có mục dự án riêng và liên hệ. Dùng gì cho liên kết tới mục dự án?|href="#projects" và id="projects"|class="projects" và href="projects#"|name="projects" và src="#projects"
Kênh liên hệ email trong hồ sơ dùng liên kết dạng nào?|mailto:learn@example.com|email://learn@example.com|href="#learn@example.com"
Sau thay đổi layout, cách nghiệm thu phù hợp nhất là gì?|Thử màn hẹp và rộng, bàn phím và liên kết|Chỉ thử desktop ở một kích thước|Chỉ đọc CSS xem đã có media query
Một ảnh trang trí không mang thông tin nên có alt nào?|alt=""|alt="ảnh trang trí"|Bỏ alt để tên file được đọc`,
];
