export default [
`Lệnh nào kiểm tra Node đã cài?|node -v|npm run install-node|node --init
Tệp hello.mjs được chạy bằng cách nào?|node hello.mjs|npm ci hello.mjs|mjs hello
Gọi node hello.mjs CSS Grid. process.argv[2] thường là gì?|CSS|Grid|hello.mjs
Môi trường Node tiêu chuẩn có document của trang web không?|Không có DOM trình duyệt mặc định|Có nếu dùng extension .mjs|Có khi dùng console.log
Nếu terminal báo không tìm thấy index.js, nên kiểm tra gì trước?|Thư mục hiện tại và đường dẫn tệp|CSS trong tệp|Port của PostgreSQL
Trong package.json, script start thuộc khóa nào?|scripts|commands|mainScript
Lệnh nào chạy script test trong package.json?|npm run test|node test ở mọi dự án|npm ci test
Tệp nào cố định cây phiên bản dependency cho npm?|package-lock.json|index.js|.gitignore
Muốn cài đồng nhất theo lockfile trên CI, dùng gì?|npm ci|node --version|npm run dev
Dependency dùng khi ứng dụng chạy nên được cài vào đâu?|dependencies|scripts|devDependencies luôn luôn
Khai báo nào yêu cầu xử lý .js như ES Module trong package scope?|type: module|type: browser|main: esm
Cách import một file module bên cạnh phù hợp trong ESM là gì?|import { config } from "./config.js"|import config from "config" để đọc file đó|include "./config.js"
Biến môi trường PORT thường được đọc từ đâu?|process.env.PORT|process.argv.PORT|window.env.PORT
Vì sao cần chuyển PORT từ config môi trường trước khi kiểm tra khoảng số?|Giá trị môi trường được đọc như chuỗi|Node luôn trả bigint|Port luôn là object
Muốn đọc text với Promise API Node, dùng module nào?|node:fs/promises|node:stream/read|node:http
Đọc tệp với encoding utf8 giúp nhận kiểu gì?|Chuỗi|Stream đầu vào luôn luôn|Số byte thôi
Đọc một tệp lớn theo từng phần cần dùng gì?|createReadStream|readFileSync vào buffer trước|JSON.parse trực tiếp từ đường dẫn
API nào nối luồng đọc và ghi kèm xử lý lỗi luồng?|pipeline|console.pipe|Promise.resolve(stream) độc lập
Tác vụ CPU chạy vòng lặp rất lâu trên luồng chính ảnh hưởng gì?|Có thể trì hoãn việc xử lý I/O|Tự chuyển sang PostgreSQL|Luôn chạy ở một Worker riêng
Muốn xử lý lỗi từ await readFile, đặt await vào đâu?|Trong try và xử lý catch|Trong finally mà không có catch|Trong phần tên file`,
`Trong callback createServer, đối tượng nào chứa method của request?|req|res|server.listen
Để gửi phản hồi JSON bằng node:http, header phù hợp là gì?|Content-Type: application/json|Accept-Language: json|Location: application/json
res.end có vai trò gì?|Kết thúc phản hồi, có thể kèm body|Mở server|Đọc body request
Route tồn tại nhưng method không được hỗ trợ. Mã phù hợp là gì?|405|201|404 trong mọi trường hợp
Express nhận phần JSON body bằng middleware nào?|express.json()|express.routerJSON()|express.parseRoute()
Middleware parse JSON nên được đăng ký ở đâu?|Trước các handler đọc req.body|Sau tất cả các handler|Trong response của client
Middleware không gửi phản hồi và cần chuyển tiếp. Gọi gì?|next()|res.end()|app.listen()
Tuyến /tasks/:id đọc id từ đâu trong Express?|req.params.id|req.query.id bắt buộc|req.headers.id
Với URL /tasks?page=2, page thường lấy từ đâu?|req.query.page|req.params.page|req.body.page
Cách phân biệt boolean false với chuỗi "false" khi PATCH?|typeof value === "boolean"|Boolean(value)|Kiểm tra value có tồn tại bằng if (value)
Lỗi body hợp lệ về cú pháp JSON nhưng trường sai quy tắc có thể trả gì theo bài?|422|201|204
Tra task theo id nhưng không có. Mã nào phù hợp?|404|200 luôn|201
Nên làm gì với lỗi nội bộ khi trả HTTP 500 cho client?|Trả thông báo chung và lưu chi tiết ở log|Gửi stack trace chứa cấu hình|Đổi sang status 200
Pool kết nối PostgreSQL giúp gì?|Tái sử dụng kết nối thay vì mở mới mỗi lần|Lưu toàn bộ truy vấn ở client|Bỏ qua lỗi SQL
Trong SQL có WHERE id = $1, id đi cùng kiểu gì khi gọi pool.query?|Mảng tham số [id]|Nối id trực tiếp vào SQL|Thêm id vào tên bảng
Transaction có nhiều câu lệnh nên dùng kết nối nào?|Một client mượn từ pool cho toàn bộ giao dịch|Một client ngẫu nhiên cho mỗi câu|Client mới riêng cho COMMIT
Sau transaction, khối nào phù hợp để luôn release client?|finally|Chỉ nhánh sau COMMIT|Chỉ nhánh catch
Khi thao tác trong transaction lỗi, lệnh nào hoàn tác phần đang làm?|ROLLBACK|COMMIT|EXPLAIN
Đọc một hàng khi result.rows có thể rỗng, cách nào an toàn?|result.rows[0]?.name ?? null|result.rows.name bắt buộc tồn tại|result.rows[1].name luôn
Tiêu đề API trùng vi phạm unique constraint. Mã phản hồi nào phù hợp?|409|307|201`,
`Mã nào dùng khi request chưa có thông tin xác thực hợp lệ?|401|403 trong mọi trường hợp|204
Đã xác thực nhưng thiếu quyền admin. Mã nào phù hợp?|403|201|401 luôn
Quyền sửa task nên được kiểm tra với dữ liệu nào?|Vai trò và chủ sở hữu thật từ server|Cờ admin do client tự khai báo|Màu của nút Sửa
CORS quản lý việc gì trong trình duyệt?|Chính sách đọc phản hồi giữa các origin|Xác thực mật khẩu server|Mã hóa dữ liệu trong DB
Một origin bao gồm các phần nào?|Giao thức, host và port|Toàn bộ pathname cộng query|Chỉ tên người dùng
Với origin được phép https://learn.example, host learn.example.other có tự động khớp không?|Không, origin cần so sánh chính xác|Có, vì cùng tiền tố|Có nếu cùng path
Nên lưu thông tin bí mật của API ở đâu?|Cấu hình môi trường phía server|Trong repo công khai|Trong HTML client
Dữ liệu nào nên tránh ghi vào log?|Mật khẩu và token xác thực|Thời lượng request|Mã HTTP
Request ID hỗ trợ làm gì?|Liên kết nhiều log của cùng một request|Thay cho password|Ép mọi request chạy đồng bộ
Kiểm thử GET /health nên xác nhận gì?|Status và nội dung JSON dự kiến|Chỉ kiểm tra request có được gửi|Chỉ nhìn body, bỏ qua status
Trong node:assert/strict, kiểm tra số thực tế bằng số mong đợi dùng gì?|assert.equal(actual, expected)|assert.print(actual)|test.equal(actual)
Để thử API mà không phụ thuộc dữ liệu thật, dùng cách nào?|Tiêm repository hoặc fetcher mô phỏng với kết quả rõ|Đọc trực tiếp dữ liệu production|Bỏ mọi assertion
Ca nào bao phủ lỗi ngoài trường hợp thành công của POST?|Body không hợp lệ, bản ghi trùng và lỗi kho dữ liệu|Lặp lại 3 lần cùng body thành công|Chỉ request GET
Khi đo độ trễ của phản hồi, tính gì?|Thời điểm kết thúc trừ bắt đầu|Port trừ mã HTTP|Kích thước JSON trừ số header
Lỗi xuất hiện cho một request cụ thể. Bước gỡ lỗi phù hợp?|Lần request ID rồi tái hiện input an toàn|Xóa toàn bộ log|Chỉ đo lại tốc độ mạng
API quản lý việc học nên chọn HTTP method nào để lấy một việc?|GET|PATCH|DELETE
Để cập nhật riêng done của task, method nào phù hợp?|PATCH|GET|HEAD
Việc được tạo hợp lệ nhưng storage lỗi không xác định. Đáp ứng nào phù hợp?|500 với thông tin chung|201 với body giả|409 cho mọi lỗi
Trước khi lưu bản ghi, việc xác thực title nên đặt ở đâu?|Trong logic xử lý request trước thao tác ghi|Chỉ ở CSS|Sau khi đã ghi rồi bỏ qua lỗi
Khi đóng ứng dụng có pool DB, nên xử lý gì?|Đóng pool lúc shutdown theo luồng thích hợp|Bỏ qua mọi kết nối mở|Xóa bảng trước khi thoát`,
];
