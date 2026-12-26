import { trackQuiz } from './tracks/index.js';
const bank = {
  'html-css': [
    ['Thẻ nào đặt tên xuất hiện trên tab trình duyệt?', '<title>', '<h1>', '<body>', 'Title thuộc head và đặt tên tài liệu. H1 là tiêu đề chính hiển thị trong nội dung.'],
    ['Liên kết nào đưa người đọc đến phần tử id="plans" trên cùng trang?', 'href="#plans"', 'href="plans.html"', 'src="#plans"', 'Dấu # tạo liên kết tới phần tử có id tương ứng trong tài liệu hiện tại.'],
    ['Thuộc tính nào trở thành tên trường khi gửi form?', 'name', 'id', 'placeholder', 'Name tạo khóa trong dữ liệu gửi. Id thường dùng để nối trường với label.'],
    ['Trong cùng lớp ưu tiên, bộ chọn nào có specificity cao nhất?', '#intro', '.note', 'p', 'Bộ chọn id có specificity cao hơn bộ chọn class và bộ chọn thẻ.'],
    ['Width 240px, padding 16px mỗi bên và viền 2px mỗi bên. Border box rộng bao nhiêu khi dùng content-box?', '276px', '240px', '204px', 'Cộng thêm cả hai bên padding và viền vào 240px nội dung.'],
    ['Thuộc tính nào khai báo số cột và bề rộng mỗi cột trong Grid?', 'grid-template-columns', 'justify-content', 'flex-direction', 'Grid-template-columns khai báo các track theo chiều cột.'],
    ['Ở viewport 375px với mặc định 16px, quy tắc @media (min-width: 48rem) có chạy không?', 'Không, 375px nhỏ hơn 768px', 'Có, vì 375 lớn hơn 48', 'Có, nếu đặt meta viewport', '48rem tương ứng 768 CSS pixel khi cỡ chữ ban đầu là 16px.'],
    ['Khi thử bằng Tab, selector nào phù hợp để hiện viền focus cần thiết?', ':focus-visible', ':hover', '::before', 'Focus-visible nhận biết khi trình duyệt cần thể hiện focus, thường xảy ra lúc dùng bàn phím.'],
    ['Mở tab nào để xem stylesheet trả về 404?', 'Network', 'Performance', 'Application', 'Network cho biết URL đã yêu cầu và mã HTTP của tài nguyên.'],
    ['Báo cáo nghiệm thu responsive nào cụ thể nhất?', 'Ghi kích thước thử, hành vi thấy được và cách tái hiện', 'Chỉ ghi “chạy tốt”', 'Chỉ chụp một ảnh desktop', 'Chỉ rõ viewport và thao tác giúp người khác kiểm chứng cùng kết quả.'],
  ],
  javascript: [
    ['Đọc lỗi ReferenceError kèm main.js:3, em kiểm tra gì trước?', 'Tên biến ở dòng 3 và chỗ khai báo', 'Băng thông mạng', 'Cỡ chữ trong CSS', 'ReferenceError thường xảy ra khi tên được truy cập không tồn tại trong scope hiện tại.'],
    ['Biểu thức 0 ?? 25 trả về gì?', '0', '25', 'undefined', 'Toán tử ?? chỉ lấy giá trị mặc định khi gặp null hoặc undefined.'],
    ['Câu lệnh nào dừng cả hàm và trả giá trị cho nơi gọi?', 'return', 'break', 'continue', 'Break dừng vòng lặp. Continue bỏ qua lượt hiện tại. Return kết thúc hàm.'],
    ['Phương thức nào trả mảng mới chứa các phần tử đạt điều kiện?', 'filter()', 'find()', 'push()', 'Filter giữ các mục đạt điều kiện. Find chỉ lấy phần tử đầu tiên phù hợp.'],
    ['Hai lần gọi createCounter() với let value bên trong cho kết quả gì?', 'Hai hàm có biến đếm riêng', 'Hai hàm chia sẻ một biến đếm toàn cục', 'Biến value biến mất ngay khi hàm tạo trả về', 'Closure giữ quyền truy cập môi trường tạo hàm. Hai lần gọi tạo hai môi trường riêng.'],
    ['Trong event delegation, currentTarget cho biết gì?', 'Phần tử mà listener được đăng ký', 'Phần tử sâu nhất được bấm', 'Giá trị nhập trong form', 'CurrentTarget chỉ phần tử sở hữu listener. Target chỉ nơi phát sinh sự kiện.'],
    ['Trong ví dụ Promise đã resolve và setTimeout(..., 0), đoạn nào chạy trước sau mã đồng bộ?', 'Callback .then của Promise', 'Callback timer', 'Cả hai chạy đồng thời', 'Promise callback vào hàng microtask, được xử lý trước task timer trong ví dụ.'],
    ['Fetch nhận HTTP 404. Thuộc tính nào cho biết phản hồi không thành công?', 'response.ok', 'response.body', 'response.type', 'Fetch vẫn nhận được Response khi server trả 404. Ok sẽ là false.'],
    ['Ca nào nên có để kiểm thử giới hạn độ dài 80 ký tự?', 'Chuỗi dài 80 và 81 ký tự', 'Hai chuỗi 20 ký tự', 'Chỉ một giá trị null', 'Hai ca quanh ranh giới phát hiện điều kiện bị lệch một đơn vị.'],
    ['Bộ lọc “Đã xong” nên thay đổi dữ liệu nào?', 'Danh sách hiển thị được tính từ state gốc', 'Toàn bộ dữ liệu lưu để chỉ còn mục đã xong', 'ID của từng mục theo vị trí mới', 'Danh sách lọc là dữ liệu dẫn xuất. Giữ toàn bộ task và id ổn định.'],
  ],
  nextjs: [
    ['Trong App Router, tệp nào render URL gốc /?', 'app/page.js', 'app/root.js', 'app/api/page.js', 'Tệp page.js trong thư mục app ánh xạ tới /.'],
    ['Viết done="false" trong JSX truyền kiểu dữ liệu nào?', 'Chuỗi', 'Boolean', 'Undefined', 'Dùng done={false} để truyền boolean false.'],
    ['Hai lần tăng dựa trên state trước nên dùng gì?', 'setCount(previous => previous + 1) hai lần', 'Chỉ gọi setCount(count + 1) hai lần', 'Gán trực tiếp count += 2', 'Mỗi updater nhận kết quả tính từ lần cập nhật trước.'],
    ['Tệp nào tạo route /lessons/html trong đó html là tham số động?', 'app/lessons/[slug]/page.js', 'app/lessons/slug.js', 'app/lessons/page.js', 'Ngoặc vuông trong tên thư mục định nghĩa đoạn URL động.'],
    ['Phần nào cần Client Component trong ví dụ nút Lưu?', 'Nút dùng useState và onClick', 'Module truy vấn PostgreSQL', 'Module đọc biến bí mật', 'Đặt logic tương tác trong component client nhỏ. Dữ liệu và bí mật có thể ở server.'],
    ['Trạng thái [] hợp lệ từ API nên được xử lý thế nào?', 'Hiện nội dung danh sách rỗng', 'Luôn ném lỗi 500', 'Luôn hiện vòng tải', 'Mảng rỗng là kết quả hợp lệ, khác với lỗi HTTP hoặc lỗi định dạng.'],
    ['Trong bài POST xem trước, title hợp lệ trả status gì?', '200', '201', '404', 'Ví dụ trả 200 kèm preview vì chưa ghi record thật.'],
    ['CSS Modules giúp gì khi hai tệp đều có .grid?', 'Tạo tên class theo riêng từng module', 'Gộp hai class làm một', 'Chỉ tải CSS khi di chuột', 'Component nhận tên class do CSS Module sinh từ đúng tệp đã import.'],
    ['Cần làm gì trước npm run start sau khi sửa code?', 'Tạo lại bản production bằng npm run build', 'Chỉ xóa tab trình duyệt', 'Đổi toàn bộ route thành API', 'Start phục vụ bản đã build. Build lại để nghiệm thu các thay đổi.'],
    ['Dùng gì làm khóa lưu trạng thái bài học nếu hai bài có title trùng nhau?', 'Slug hoặc id ổn định', 'Title', 'Chỉ số hiển thị hiện tại', 'Slug hoặc id phân biệt record dù thứ tự hoặc tên bài thay đổi.'],
  ],
  nodejs: [
    ['Trong node hello.mjs Minh, Minh nằm ở vị trí nào trong process.argv?', '2', '0', '1', 'Vị trí 0 là trình chạy Node, vị trí 1 là đường dẫn script.'],
    ['Lệnh nào cài phiên bản đúng theo lockfile trên CI?', 'npm ci', 'npm init', 'npm start', 'Npm ci so package.json với lockfile và cài bộ phụ thuộc đã được khóa.'],
    ['Khi nén log lớn, nên dùng cách nào để không giữ cả file trong RAM?', 'Pipeline giữa các stream', 'readFileSync cho cả file', 'Nạp file vào process.argv', 'Stream đọc và ghi theo từng phần, còn pipeline xử lý backpressure và lỗi.'],
    ['Thuộc tính nào bỏ phần ?check=1 khi tách route?', 'URL.pathname', 'URL.search', 'URL.hash', 'Pathname giữ /health. Search giữ phần query.'],
    ['Middleware nào cần đứng trước route đọc JSON từ req.body?', 'express.json()', 'Route fallback 404', 'Handler gửi res.end()', 'Parser phải có cơ hội đọc body trước khi route xử lý dữ liệu.'],
    ['Kiểm tra nào chấp nhận cả done: false và done: true?', 'typeof req.body?.done === "boolean"', 'if (req.body.done)', 'req.body.done === "true"', 'Kiểm tra kiểu giữ được cả hai giá trị boolean.'],
    ['Các câu BEGIN, UPDATE và COMMIT cần chạy ở đâu?', 'Trên cùng một client lấy từ pool', 'Trên ba kết nối ngẫu nhiên', 'Một phần ở trình duyệt', 'Transaction gắn với kết nối. Dùng pool.connect rồi release trong finally.'],
    ['Một user đã đăng nhập mở task của user khác. Tầng nào quyết định quyền đọc?', 'API và truy vấn dữ liệu theo chủ sở hữu', 'Chỉ giao diện', 'CORS của trình duyệt', 'API kiểm tra phiên và quyền với tài nguyên, kể cả khi giao diện đã ẩn nút.'],
    ['app.listen(0) trong test có tác dụng gì?', 'Nhờ hệ điều hành chọn cổng trống', 'Tắt ứng dụng HTTP', 'Buộc chạy port 3000', 'Hệ điều hành cấp cổng tạm, giúp tránh trùng dev server.'],
    ['Thao tác xóa thành công trong API mẫu trả gì?', '204 và body rỗng', '201 và record mới', '302 chuyển hướng', '204 xác nhận lệnh đã hoàn tất và không gửi nội dung phản hồi.'],
  ],
  postgresql: [
    ['Câu nào kiểm tra SQL đang chạy trong database nào?', 'SELECT current_database();', '\\dt', 'SELECT current_user;', 'Current_database trả tên database của kết nối hiện tại.'],
    ['Ràng buộc nào ngăn enrollment trỏ tới student không tồn tại?', 'FOREIGN KEY', 'DEFAULT', 'IDENTITY', 'Khóa ngoại xác minh khóa tham chiếu tồn tại trong bảng cha.'],
    ['Câu lọc nào lấy điểm chưa chấm?', 'WHERE score IS NULL', 'WHERE score = NULL', 'WHERE score = 0', 'SQL dùng IS NULL để kiểm tra giá trị thiếu.'],
    ['Muốn biết dòng nào vừa được UPDATE, dùng mệnh đề nào?', 'RETURNING', 'HAVING', 'OFFSET', 'Returning trả các cột của hàng vừa thay đổi.'],
    ['Loại JOIN nào giữ học viên Chi khi Chi chưa đăng ký?', 'LEFT JOIN từ students', 'INNER JOIN', 'CROSS JOIN', 'Left Join giữ từng hàng bên trái, dùng NULL phía phải với hàng thiếu cặp.'],
    ['COUNT(score) đếm gì?', 'Các giá trị score khác NULL', 'Tất cả hàng kể cả NULL', 'Tổng điểm số', 'COUNT(cột) bỏ qua NULL. COUNT(*) đếm số hàng.'],
    ['B đọc lại ở Read Committed sau COMMIT của A sẽ thấy gì trong ví dụ?', 'Điểm mới đã được cam kết', 'Điểm cũ vĩnh viễn', 'Câu SELECT tự rollback', 'Câu lệnh SELECT mới ở Read Committed lấy snapshot mới.'],
    ['EXPLAIN ANALYZE khác EXPLAIN thường ở điểm nào?', 'Có thực thi câu lệnh để ghi số đo thực', 'Luôn dùng index', 'Chỉ kiểm tra chính tả SQL', 'ANALYZE chạy truy vấn, nên dùng cẩn thận với câu lệnh làm thay đổi dữ liệu.'],
    ['Ngoài SELECT trên bảng, role còn cần quyền nào để tham chiếu schema?', 'USAGE trên schema', 'DELETE trên bảng', 'SUPERUSER', 'USAGE cho phép tham chiếu đối tượng trong schema.'],
    ['Sau khi INSERT một enrollment mới, view thường cập nhật lúc nào?', 'Khi truy vấn lại thấy dữ liệu mới theo isolation', 'Chỉ khi xóa rồi tạo view', 'Chỉ khi reset máy chủ', 'View thường lưu định nghĩa truy vấn, không lưu bản sao kết quả.'],
  ],
};

export function quizFor(course, lesson) {
  const item = bank[course]?.[Number(lesson) - 1] ?? trackQuiz(course, Number(lesson) - 1);
  if (!item) return null;
  const [question, solution, wrongA, wrongB, explanation] = item;
  const choices = [solution, wrongA, wrongB];
  const offset = (Number(lesson) + course.length) % choices.length;
  return {
    question,
    choices: [...choices.slice(offset), ...choices.slice(0, offset)],
    solution,
    explanation,
  };
}
