export default [
`Công cụ dòng lệnh nào thường dùng kết nối PostgreSQL?|psql|node-postgres.exe|createdb thay psql
Cổng mặc định được dùng trong bài cài đặt là gì?|5432|3306|8080
Trong lệnh psql, cờ nào đặt database đích?| -d| -U| -h
Lệnh SQL nào kiểm tra nhanh phép tính của máy chủ?|SELECT 2 + 3;|CREATE 2 + 3;|START 2 + 3;
AS total trong SELECT có tác dụng gì?|Đặt tên cột kết quả|Đổi tên bảng vật lý|Tạo khóa chính
Loại dữ liệu nào phù hợp lưu số tiền cần độ chính xác thập phân?|numeric|boolean|text với dấu phân cách
Kiểu nào diễn tả giá trị đúng hoặc sai?|boolean|date|integer bắt buộc
Cặp cột (student_id, course_id) làm PRIMARY KEY giúp gì?|Mỗi cặp đăng ký chỉ xuất hiện một lần|Mỗi khóa học chỉ có một học viên|Một học viên chỉ được đăng ký một khóa
Ràng buộc nào chống email trùng nhau?|UNIQUE|DEFAULT|CHECK (email IS NOT NULL)
Ràng buộc nào bắt buộc mỗi hàng có title?|NOT NULL|DEFAULT NULL|ORDER BY
Để giới hạn score từ 0 đến 100, dùng gì?|CHECK (score BETWEEN 0 AND 100)|DEFAULT 100|LIMIT 100
Khóa ngoại của enrollments.course_id thường tham chiếu cột nào?|courses.id|courses.fee|students.email
DEFAULT now() trên enrolled_at dùng khi nào?|Khi INSERT omits giá trị cột hoặc dùng DEFAULT|Khi SELECT mọi hàng|Khi ORDER BY id
Trong SELECT, FROM xác định gì?|Bảng hoặc nguồn dữ liệu|Cột sắp xếp|Giới hạn số hàng
Chọn khóa có phí lớn hơn 0 dùng biểu thức nào?|WHERE fee > 0|ORDER BY fee > 0 để lọc|LIMIT fee > 0
Để lấy điểm chưa chấm, dùng gì?|score IS NULL|score = NULL|score = 0 luôn
Để lấy hai điểm cao nhất trong các điểm đã chấm, dùng gì?|WHERE score IS NOT NULL ORDER BY score DESC LIMIT 2|WHERE score IS NULL LIMIT 2|ORDER BY score ASC LIMIT 2
Tại sao thêm id vào ORDER BY khi nhiều hàng cùng fee?|Để phá hòa và giữ thứ tự phân trang ổn định|Để tăng số hàng|Để phí được cộng dồn
LIMIT 5 OFFSET 10 tương ứng trang nào với 5 hàng mỗi trang, bắt đầu từ trang 1?|Trang 3|Trang 2|Trang 10
Muốn chỉ đọc title và fee thay vì tất cả cột, viết gì?|SELECT title, fee FROM courses|SELECT courses FROM title, fee|SELECT * FROM title`,
`Muốn thêm một khóa học, dùng câu nào?|INSERT INTO courses (title, fee) VALUES (...)|UPDATE courses SET (*)|SELECT title INTO courses để thêm hàng
UPDATE thiếu WHERE tác động ra sao?|Cập nhật mọi hàng của bảng|Chỉ cập nhật hàng đầu|Không cập nhật hàng nào
Muốn xóa riêng khóa id=3, dùng gì?|DELETE FROM courses WHERE id=3|DROP TABLE courses WHERE id=3|DELETE courses LIMIT id=3
RETURNING giúp làm gì sau INSERT/UPDATE?|Đọc dữ liệu của hàng được tác động|Hoàn tác thay đổi|Đặt quyền đọc
Khi bản ghi trùng khóa ghép, dùng cú pháp nào để ghi hoặc cập nhật trong một lệnh?|INSERT ... ON CONFLICT ... DO UPDATE|INSERT ... ORDER BY ... LIMIT|SELECT ... GROUP BY rồi COMMIT
Trong DO UPDATE SET score = EXCLUDED.score, EXCLUDED là gì?|Hàng được đề xuất chèn|Hàng bảng cũ trước xung đột|Bảng chứa nhật ký lỗi
JOIN enrollments sang courses cần nối điều kiện nào?|e.course_id = c.id|e.student_id = c.id|e.score = c.fee
Muốn giữ cả học viên chưa đăng ký, dùng JOIN nào từ students sang enrollments?|LEFT JOIN|INNER JOIN|CROSS JOIN
LEFT JOIN khi không có hàng phải phù hợp thì cột phía phải có gì?|NULL|0|Chuỗi rỗng
Tại sao không dùng e.score IS NULL để biết chắc khóa chưa có đăng ký?|Đăng ký có thể tồn tại dù score chưa chấm|Score luôn là khóa chính|NULL thể hiện đã chấm điểm
INNER JOIN giữa hai bảng chỉ giữ hàng nào?|Hàng có điều kiện nối khớp|Mọi hàng của bảng trái|Mọi hàng bất kể điều kiện
SELECT c.title dùng c làm gì?|Bí danh của bảng|Khóa chính mới|Cột tạm chứa vị trí
COUNT(*) đếm gì?|Tất cả hàng của nhóm|Chỉ các cột không NULL|Số cột khác tên
COUNT(score) bỏ qua giá trị nào?|NULL|0|100
Muốn có thống kê riêng theo course_id dùng gì?|GROUP BY course_id|ORDER BY course_id là đủ|LIMIT course_id
Lọc nhóm có hơn một lượt học, đặt điều kiện ở đâu?|HAVING COUNT(*) > 1|WHERE COUNT(*) > 1|FROM COUNT(*) > 1
Trong SELECT tổng hợp, AVG(score) xử lý điểm NULL thế nào?|Bỏ qua NULL|Cộng như 0|Làm truy vấn lỗi
CTE khai báo trước SELECT thường bắt đầu bằng gì?|WITH|USING INDEX|RETURNING
Để dense_rank xếp hạng lại từ đầu ở mỗi khóa, dùng gì trong OVER?|PARTITION BY course_id|GROUP BY student_id|LIMIT course_id
Điểm 90, 90, 80 thì dense_rank giảm dần trả hạng gì?|1, 1, 2|1, 2, 3|1, 1, 3`,
`Lệnh bắt đầu một giao dịch tường minh là gì?|BEGIN|EXPLAIN|GRANT
Sau khi ghi thành công tất cả thao tác, dùng gì để xác nhận giao dịch?|COMMIT|ROLLBACK|SAVEPOINT
Đã cập nhật thử trong transaction và muốn hủy toàn bộ. Dùng gì?|ROLLBACK|COMMIT|RELEASE SAVEPOINT
SAVEPOINT giúp gì?|Đánh dấu mốc để có thể hoàn tác một phần|Tạo sao lưu toàn database|Tăng quyền của transaction
SELECT ... FOR UPDATE thường nhằm mục đích gì?|Khóa các hàng được chọn trước khi sửa|Đổi ngay dữ liệu mà không cần UPDATE|Bắt buộc dùng index
Khi hai bước ghi phải cùng thành công hoặc cùng thất bại, nên bọc bằng gì?|Một transaction|Hai SELECT tách rời|Hai script không liên quan
Index trên courses(fee) hợp với ví dụ tìm kiếm nào?|Lọc hoặc sắp xếp theo fee|Lọc chỉ theo email của students|Tính mọi chữ cái từ title
EXPLAIN thông thường cung cấp gì?|Kế hoạch thực thi ước tính|Toàn bộ dữ liệu trả về|Tệp backup
EXPLAIN ANALYZE khác EXPLAIN ở điểm nào?|Thực thi câu lệnh để đo số liệu thực|Luôn sửa index theo kế hoạch|Chỉ phân tích tên cột
Vì sao không nên tạo index cho mọi cột?|Tốn lưu trữ và thêm chi phí khi ghi|Index tự xóa dữ liệu cột|Index ngăn SELECT
Để đọc đăng ký theo course_id rồi mới nhất theo enrolled_at, index ghép nào phù hợp?|course_id, enrolled_at DESC|enrolled_at ASC, student_id|score, student_id DESC
Planner có thể chọn Seq Scan trên bảng rất nhỏ vì sao?|Quét bảng có thể rẻ hơn dùng index|Mọi index đều hỏng|EXPLAIN cấm dùng index
Để cấp quyền đọc trên courses cho report_reader, dùng gì?|GRANT SELECT ON courses TO report_reader|GRANT ALL ON courses FROM report_reader|ALTER TABLE courses SET report_reader
Role NOLOGIN phù hợp dùng khi nào?|Làm nhóm quyền cho các role khác|Đăng nhập trực tiếp với mật khẩu|Bỏ toàn bộ hệ thống quyền
Công cụ tạo bản sao lưu logic dạng custom là gì?|pg_dump -Fc|psql -Fc|pg_restore -Fc để xuất tệp
Công cụ phục hồi tệp custom dump vào database mới là gì?|pg_restore|pg_dump|EXPLAIN
Một thử nghiệm phục hồi an toàn cho dữ liệu học nên chạy vào đâu?|Database thử nghiệm riêng|Ghi đè ngay database đang dùng|Thư mục chứa package.json
Tham số hóa truy vấn từ ứng dụng mang lại gì?|Tách dữ liệu đầu vào khỏi nội dung câu SQL|Tự cấp quyền admin|Tự tạo bảng nếu thiếu
Khi một khóa có enrolled=2 và graded=1, báo cáo nên ghi gì?|Còn lượt chưa chấm|Không có học viên|Đã chấm hết
Lợi ích của view course_progress là gì?|Đóng gói truy vấn báo cáo có thể dùng lại|Sao lưu tự động bảng enrollments|Loại bỏ khóa ngoại`,
];
