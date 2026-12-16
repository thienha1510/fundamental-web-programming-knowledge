export default [
`Lệnh nào thường in phiên bản Node trước khi tạo ứng dụng?|node -v|node versions.js|npm run version-node
Lệnh npm nào kiểm tra phiên bản npm?|npm -v|npm run dev|npm ci --version-only
Để tạo ứng dụng Next.js mới, lệnh nào phù hợp?|npx create-next-app@latest learn-next|npm start create-next-app learn-next|node app/page.js --init
Sau khi tạo dự án tên learn-next, chạy npm run dev từ đâu?|Thư mục learn-next có package.json|Bất kỳ thư mục nào có terminal|Bên trong app/lessons
Tệp app/page.jsx đại diện cho route nào?|/|/app|/page
Script dev phục vụ mục đích gì?|Chạy môi trường phát triển và xem thay đổi|Luôn tạo bản production cuối|Chỉ chạy bài kiểm thử
Tên React component tự tạo trong JSX bắt đầu bằng gì?|Chữ hoa|Chữ thường|Dấu gạch ngang
Cú pháp nào hiển thị biến title trong JSX?|<h2>{title}</h2>|<h2>title</h2>|<h2>[title]</h2>
Khi trả về hai phần tử cùng cấp từ component, dùng gì để nhóm?|Fragment hoặc một phần tử cha|Một dấu phẩy nối hai thẻ|Dấu chấm phẩy giữa hai thẻ
Prop title được truyền bằng cách nào nếu title là biến?|<Card title={title} />|<Card title="title" />|<Card {title} />
Trong JSX, khai báo class CSS dùng tên gì?|className|classList|class-name
Danh sách bài học có id ổn định. Dùng gì làm key cho li?|lesson.id|Nhãn trùng nhau|Math.random() mỗi lần render
Cách xử lý props trong component con là gì?|Đọc như dữ liệu đầu vào|Gán trực tiếp để cập nhật cha|Đặt tất cả props vào biến toàn cục
useState("") trả về gì?|Cặp giá trị hiện tại và hàm cập nhật|Chỉ chuỗi hiện tại|Chỉ giá trị cuối cùng
Trong App Router, tệp dùng useState trực tiếp cần chỉ thị nào ở đầu?|use client|use strict|use router
Để xử lý bấm nút, prop React nào nhận callback?|onClick|onclicked|click
Cú pháp nào truyền hàm handler để chạy khi bấm?|onClick={handleClick}|onClick={handleClick()}|onClick="handleClick"
Input được điều khiển đọc value từ đâu?|State|Tên action của form|Nút gửi
Khi submit form React mà muốn xử lý tại chỗ, thường gọi gì?|event.preventDefault()|event.stopRender()|event.reset()
Khi thêm tiêu đề mới vào state mảng, lựa chọn nào giữ mảng cũ?|setTitles(previous => [...previous, title])|titles.push(title)|setTitles(titles.splice(0, 1))`,
`Tệp app/about/page.jsx ánh xạ tới URL nào?|/about|/app/about/page|/about.jsx
Tệp layout.jsx trong App Router nhận vùng trang con qua prop nào?|children|paramsOnly|renderPage
Tên thư mục nào khai báo slug động?|[slug]|{slug}|:slug
Ở trang động nhận params dạng Promise theo giáo trình, đọc slug bằng cách nào?|const { slug } = await params|const { slug } = params.title|const slug = params()
Dùng thành phần nào để liên kết nội bộ trong App Router?|Link từ next/link|Image từ next/image|Script từ react
Không có bài theo slug. Hàm nào phù hợp để hiển thị trang 404 của Next?|notFound()|redirect() không đối số|loading()
Tác vụ nào phù hợp chạy trong Server Component?|Đọc dữ liệu bằng module phía server|Đăng ký onClick từ trình duyệt|Đọc localStorage khi render server
Prop nào thích hợp gửi qua ranh giới server tới client?|Object chứa id và title|Kết nối database|Hàm đóng giữ dữ liệu bí mật
Nút đánh dấu cần click và state. Cách chia component nào phù hợp?|Giữ trang phía server và đặt nút trong Client Component|Đưa cả danh sách secret sang trình duyệt|Buộc nút click chạy ngay khi server render
Có nên import module giữ khóa bí mật vào Client Component?|Để module bí mật ở server|Có nếu không render chữ|Có nếu đổi đuôi thành jsx
Tệp nào thể hiện UI chờ cho segment lessons?|app/lessons/loading.jsx|app/lessons/wait.jsx|app/lessons/loading.css
API trả [] thành công. UI nên thể hiện gì?|Trạng thái danh sách rỗng|Thông báo 500|Vòng tải vô hạn
Fetch nhận HTTP lỗi. Cần kiểm tra gì trước khi đọc data?|response.ok|response.name|response.headers.length
Trong ví dụ fetch cần làm mới theo thời gian, revalidate: 60 dùng đơn vị nào?|Giây|Mili giây|Phút
Khi dữ liệu tải thất bại, thông tin nào giúp người học thao tác tiếp?|Thông báo lỗi và cách thử lại|Chỉ đổi nền trắng|Giữ thông báo đang tải
Route Handler của /api/lessons ở đường dẫn nào?|app/api/lessons/route.js|app/api/lessons/page.css|app/route/api/lessons.js
Để xử lý POST trong Route Handler khai báo gì?|Named export POST|Default export tên app|Named export onSubmit
Lấy JSON từ request bằng cách nào?|await request.json()|JSON.parse(request.method)|request.json không gọi hàm
Nên làm gì với title nhận từ POST trước khi tạo bản ghi?|Kiểm tra kiểu, trim và kiểm tra độ dài|Tin tuyệt đối vì form React đã kiểm tra|Chuyển mọi kiểu thành chuỗi ngay
Mã nào phù hợp khi POST tạo thành công một bản ghi mới?|201|404|422`,
`CSS Module button.module.css thường được import dạng nào?|import styles from "./button.module.css"|import css from "button.module"|import { button } from "react"
Để lấy class card từ CSS Module dùng gì trong JSX?|className={styles.card}|className="styles.card"|class="card.module"
Nên đặt metadata tĩnh cho route ở đâu?|Named export metadata trong page hoặc layout phía server|Trong useState của nút|Trong tệp ảnh
Tên hook Next tạo metadata theo slug của trang là gì?|generateMetadata|useRouteTitle|buildDocumentHead
CSS Module có ích gì khi hai component cùng tên class .card?|Tên class sinh theo module tránh xung đột|Hai class bị gộp thành global|Mọi CSS chỉ áp dụng lúc click
Thành phần Image nhận kích thước bằng prop nào?|width và height|rows và cols|x và y
Alt nào phù hợp cho ảnh sơ đồ lộ trình có thông tin?|Mô tả sơ đồ ngắn gọn|Dùng tên file ngẫu nhiên|Bỏ mô tả
Tác dụng của xác định kích thước ảnh trước tải là gì?|Giảm thay đổi bố cục khi ảnh xuất hiện|Bảo đảm file ảnh nhỏ hơn|Buộc tất cả ảnh tải ngay
Session cho biết điều gì?|Thông tin xác thực của lượt truy cập|Toàn bộ vai trò tự động được phép|Đường dẫn CSS Module
Người dùng chưa đăng nhập muốn mở trang cá nhân. Hành vi hợp lý?|Chuyển tới đăng nhập hoặc báo cần đăng nhập|Cho thấy dữ liệu người dùng khác|Chỉ đổi màu menu
Người đã đăng nhập thiếu quyền admin. Server nên làm gì?|Từ chối truy cập tài nguyên quản trị|Cho phép vì session tồn tại|Chỉ ẩn menu phía client
Phải kiểm tra quyền ở đâu với POST sửa dữ liệu?|Tại handler phía server|Chỉ ở nút React|Trong CSS của form
Trước khi chạy bản production bằng npm run start cần gì?|Build dự án|Mở DevTools|Luôn chạy npm run dev trước
npm ci trong một pipeline thường dựa vào gì?|Tệp lock đã commit|Chỉ metadata của page|Lịch sử console
Ca nào cần kiểm thử cho trang động bài học?|Slug hợp lệ và slug không có dữ liệu|Chỉ route gốc|Chỉ tiêu đề tab
Để xác nhận cải tiến hiệu năng có tác dụng, cần gì?|Đo cùng kịch bản trước và sau|Chỉ dựa vào cảm giác lúc reload|Đếm số Component
Một route lỗi dữ liệu mới trong lúc nghiệm thu. Nên ghi gì?|URL, bước tái hiện và kết quả mong đợi|Chỉ ghi web lỗi|Chỉ ghi tên người kiểm thử
Tính phần trăm hoàn thành khi chưa có bài nào nên xử lý sao?|Cho 0% và tránh chia 0|Ép NaN thành 100%|Chia cho số bài đã học
Nếu hai bài cùng tiêu đề, dùng gì để định danh trong cổng bài học?|Id hoặc slug ổn định|Title|Vị trí trong DOM
Trong báo cáo trước triển khai, kiểm tra nào phù hợp nhất?|Điều hướng, trạng thái lỗi, quyền và bản build production|Chỉ giao diện trang chủ desktop|Chỉ lệnh npm -v`,
];
