export default [
`Lệnh nào chạy main.js bằng Node.js?|node main.js|npm main.js|node run main.js
Điều gì xảy ra khi console.log("Học") chạy?|In Học vào console|Đổi tiêu đề tab|Trả Học từ hàm bao quanh
Chrome báo SyntaxError ở dòng chứa dấu ngoặc. Nên kiểm tra gì trước?|Các dấu ngoặc và cú pháp gần dòng đó|API trả JSON kiểu gì|Tốc độ tải CSS
Khai báo nào phù hợp khi biến điểm sẽ được gán lại?|let score = 0|const score = 0|score: 0
Giá trị khởi tạo nào có kiểu boolean?|false|"false"|0
Kết quả của typeof "25" là gì?|string|number|boolean
Số nào được trả bởi Number(" 12 ") + 3?|15|123|NaN
So sánh 5 === "5" trả gì?|false|true|undefined
Toán tử nào lấy giá trị mặc định riêng cho null hoặc undefined?|??|!==|&&
Biểu thức Boolean("") trả về gì?|false|true|null
Khi nào nhánh if (score >= 90) chạy?|Khi score là 90 hoặc lớn hơn|Chỉ khi score lớn hơn 90|Chỉ khi score bằng 90
Kết quả 17 % 5 là bao nhiêu?|2|3|12
Hàm f(x) { return x * 3; } nhận f(4). Kết quả là gì?|12|7|undefined
Nếu một hàm không chạy tới return có giá trị, nơi gọi nhận gì?|undefined|null|0
Vòng for...of trên [3, 5] nhận lần lượt gì?|3 rồi 5|0 rồi 1|"0" rồi "1"
Trong vòng lặp, continue có tác dụng gì?|Bỏ phần còn lại của lượt hiện tại|Kết thúc toàn bộ hàm|Dừng vòng lặp và trả kết quả
Trong khi tìm phần tử đầu tiên đạt, break dùng để làm gì?|Thoát vòng lặp khi tìm được|Khởi động lại vòng lặp|Bỏ riêng lượt sau
Cho let total=0; lặp qua [1,2,3] và cộng số vào total. Kết quả?|6|3|0
Trong function add(a, b=2) { return a+b; }, add(3) trả gì?|5|NaN|2
Muốn kiểm tra mốc tuổi tối thiểu 18, cặp ca nào dễ phát hiện lỗi > thay cho >=?|17 và 18|19 và 25|5 và 10`,
`Mảng nào thu được từ [1,2,3].map(n => n * 2)?|[2,4,6]|[1,2,3,2,4,6]|[1,2,3]
Muốn đếm số mục có done=true, cách nào phù hợp?|tasks.filter(t => t.done).length|tasks.find(t => t.done).length|tasks.map(t => t.done).length
Find trả gì khi không có phần tử thỏa điều kiện?|undefined|[]|false
Giá trị cuối của [2,3].reduce((total,n)=>total+n, 10) là gì?|15|5|10
Sau const copy = {...task}, phép gán copy.done = true ảnh hưởng đến task.done thế nào với trường boolean?|Giá trị trực tiếp trên task giữ nguyên|Luôn đổi thành true|Trường done bị xóa
Muốn đọc title từ object có thể null, biểu thức nào phù hợp?|task?.title|task.title?|task!title
Khai báo let x trong một khối if, x thường có thể đọc ở đâu?|Trong khối đó và các khối con|Trong mọi file|Bên ngoài khối đó nếu từng chạy
Một callback trả về sau khi hàm ngoài kết thúc vẫn dùng được biến hàm ngoài nhờ gì?|Closure|Hoisting của thuộc tính|CSS inheritance
Khi gọi lesson.label() với method thường, this thường là gì?|Object lesson|Hàm label|Luôn là window
Cách nào tạo hai bộ đếm độc lập?|Mỗi lần gọi factory tạo let count riêng|Dùng let count chung ngoài factory|Lưu count trong một property global
Để chọn phần tử có id list bằng querySelector, truyền gì? |"#list"|"list"|".list"
Nếu querySelector không tìm thấy phần tử, giá trị nào được trả?|null|[]|false
Muốn hiện tên người dùng dạng văn bản an toàn, gán vào gì?|textContent|outerHTML|innerHTML
Để bắt nhấn nút, đăng ký tên sự kiện nào?|click|onclick|press
Trong addEventListener("click", handleClick), handleClick là gì?|Tham chiếu tới callback|Kết quả khi gọi callback ngay|Tên sự kiện phụ
Để hủy gửi form mặc định, gọi gì trên event?|preventDefault()|stopPropagation()|remove()
Để một listener bắt sự kiện từ nhiều nút con mới, dùng kỹ thuật nào?|Event delegation trên cha|Thay innerHTML ở mỗi lượt click|Tạo listener khi nút đã bị xóa
Trong listener cha, thuộc tính nào chỉ phần tử nguồn của sự kiện?|event.target|event.currentTarget|event.defaultPrevented
Để tạo một li trong DOM mà chưa gắn vào danh sách, gọi gì?|document.createElement("li")|document.querySelector("li")|document.append("li")
Để nối li đã tạo vào cuối ul, gọi gì?|ul.append(li)|li.remove(ul)|ul.replaceWith(li)`,
`Giá trị await Promise.resolve(7) là gì?|7|Một Promise chưa giải quyết|undefined
Khi await một Promise bị reject trong try, phần nào xử lý lỗi?|catch|finally thay thế catch|Lệnh return sau await luôn chạy
Đoạn đồng bộ in A, Promise.then in B, timer in C. Thứ tự thường là gì?|A, B, C|B, A, C|A, C, B
Khi dùng Promise.all với hai Promise thành công, thứ tự kết quả theo gì?|Thứ tự Promise trong mảng đầu vào|Thứ tự hoàn tất|Sắp từ nhỏ đến lớn
Trong async function, return 3 dẫn tới giá trị gì ở nơi gọi?|Promise hoàn thành với 3|Số 3 được trả trực tiếp|Một timer trả 3
Fetch nhận status 500. Nên kiểm tra gì trước khi dùng body?|response.ok hoặc response.status|response.url là đủ|response.bodyUsed là đủ
response.json() cung cấp gì?|Promise phân tích body thành dữ liệu JavaScript|Chuỗi JSON ngay lập tức|Tùy chọn cho request kế tiếp
Nếu JSON đầu vào không hợp lệ, JSON.parse làm gì?|Ném lỗi|Luôn trả null|Tự sửa JSON rồi trả object
LocalStorage lưu kiểu giá trị nào?|Chuỗi|Object JavaScript nguyên vẹn|Hàm có closure
Để lưu mảng tasks trong localStorage với cấu trúc giữ được, dùng gì?|JSON.stringify(tasks)|tasks.toString()|JSON.parse(tasks)
Đọc localStorage.getItem("tasks") khi chưa có khóa trả gì?|null|""|[]
Named export function sum được import thế nào từ math.js?|import { sum } from "./math.js"|import sum from "./math.js"|require.sum("./math.js")
Muốn gọi module bằng script trên trang HTML, thêm thuộc tính nào?|type="module"|module="true"|rel="module"
Ca kiểm thử nào hữu ích với hàm lọc việc học?|Trộn việc đã xong và chưa xong, kiểm tra danh sách mong đợi|Chỉ chạy với mảng toàn việc đã xong|Chỉ xem console không xác định expected
Muốn tạm dừng chương trình tại dòng đang nghi lỗi, dùng gì trong Sources?|Breakpoint|Network throttling|Xóa cache ảnh
Khi API ném lỗi mạng, trạng thái hiển thị phù hợp là gì?|Thông báo lỗi và cách thử lại|Danh sách rỗng như thể thành công|Spinner chạy mãi
Khi cập nhật một task theo id, id nên có tính chất gì?|Ổn định khi sắp xếp và lọc|Luôn bằng vị trí hiện tại|Đổi mỗi lần toggle
Để giữ nguyên dữ liệu gốc khi cập nhật một object trong mảng dùng gì?|map và bản sao object cần đổi|sort trực tiếp rồi sửa object gốc|splice trên mảng gốc
Nếu state lấy lại từ lưu trữ là {}, danh sách mặc định nên là gì?|[]|{} dùng trực tiếp với map|undefined luôn
Khi muốn đếm số việc đã làm, nên lưu và cập nhật thêm biến đếm hay tính lại từ tasks?|Tính từ tasks làm nguồn dữ liệu thống nhất|Luôn lưu một bản đếm độc lập|Dùng số phần tử DOM làm state`,
];
