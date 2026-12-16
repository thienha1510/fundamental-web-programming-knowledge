import { files as F, legacy as L, query as Q } from './author.js';
export default [
  [L,
    F('Kết nối PostgreSQL bằng psql', 'Viết lệnh psql đến host localhost, port 5432, user postgres, database postgres. Có thể đổi thứ tự các cặp cờ/giá trị; trên Windows có thể dùng đường dẫn psql.exe đầy đủ với toán tử &.', 'terminal.txt',
      'psql -h localhost -p 5432 -U postgres -d postgres', [['Host và port', /^psql\s+-h\s+localhost\s+-p\s+5432\b/m], ['Tài khoản và database', /\s-U\s+postgres\s+-d\s+postgres\s*$/]], ['Tìm ứng dụng psql đã cài hoặc mở SQL Shell.', 'Host và port xác định máy chủ.', 'Hai tham số còn lại là role và database.']),
    Q('Kiểm tra kết nối và schema', 'Đọc schema hiện hành bằng current_schema() thành cột schema_name, và xác nhận có kết nối bằng current_database() IS NOT NULL đặt tên connected.',
      'SELECT current_schema() AS schema_name, current_database() IS NOT NULL AS connected;', 'schema_name connected', [['public',true]], ['PostgreSQL có hàm đọc thông tin phiên kết nối.', 'Gọi hàm với dấu ngoặc.', 'Đặt alias và kiểm tra database không NULL.']),
  ],
  [
    Q('Đọc tên và email học viên', 'Lấy name rồi email từ students, sắp theo id tăng.', 'SELECT name, email FROM students ORDER BY id;', 'name email', [['An','an@example.com'],['Bình','binh@example.com'],['Chi','chi@example.com']], ['Chọn đúng bảng students.', 'Giữ thứ tự hai cột như đề.', 'Thứ tự hàng cần ORDER BY rõ ràng.']),
    L,
    Q('Tạo bảng và kiểm tra ràng buộc', 'Tạo reminders có id integer PRIMARY KEY, title text NOT NULL, minutes integer CHECK (minutes > 0). Trả column_name, data_type, is_nullable từ information_schema.columns theo ordinal_position cho bảng reminders.',
      'CREATE TABLE reminders (id integer PRIMARY KEY, title text NOT NULL, minutes integer CHECK (minutes > 0));\nSELECT column_name, data_type, is_nullable FROM information_schema.columns WHERE table_name = \'reminders\' ORDER BY ordinal_position;', 'column_name data_type is_nullable', [['id','integer','NO'],['title','text','NO'],['minutes','integer','YES']], ['Khai báo kiểu và ràng buộc bên cạnh từng cột.', 'Read-back từ information_schema.columns.', 'Dùng ordinal_position để kiểm tra đúng thứ tự đã khai báo.']),
  ],
  [
    Q('Lọc điểm chưa chấm', 'Lấy student_id, course_id từ enrollments có score NULL, sắp theo hai id.', 'SELECT student_id, course_id FROM enrollments WHERE score IS NULL ORDER BY student_id, course_id;', 'student_id course_id', [[1,2]], ['Dữ liệu chưa chấm là NULL.', 'So NULL bằng IS NULL.', 'Chỉ chọn hai cột định danh.']),
    L,
    Q('Đọc trang hai của danh sách đã chấm', 'Lấy student_id, course_id và score. Bỏ điểm NULL, sắp score giảm dần, hòa thì student_id rồi course_id tăng. Lấy trang hai với 1 hàng mỗi trang.',
      'SELECT student_id, course_id, score FROM enrollments WHERE score IS NOT NULL ORDER BY score DESC, student_id, course_id LIMIT 1 OFFSET 1;', 'student_id course_id score', [[2,1,'76.00']], ['Lọc NULL trước khi xếp hạng.', 'Đặt thứ tự đủ ổn định để phân trang.', 'Trang hai, cỡ một hàng, bỏ qua đúng một hàng.']),
  ],
  [
    Q('Thêm khóa học và đọc ID', 'Thêm khóa Node.js với fee 300000, trả id, title, fee bằng RETURNING.', 'INSERT INTO courses (title, fee) VALUES (\'Node.js\', 300000) RETURNING id, title, fee;', 'id title fee', [[4,'Node.js','300000.00']], ['Id được tạo tự động.', 'Liệt kê cột cần gán trong INSERT.', 'Dùng RETURNING với đúng thứ tự.']),
    L,
    Q('Upsert điểm trên khóa ghép', 'Ghi điểm 88 cho học viên 1 ở khóa 1. Nếu đăng ký đã có, cập nhật điểm dựa trên EXCLUDED qua ON CONFLICT (student_id, course_id). Trả ba cột student_id, course_id, score.',
      'INSERT INTO enrollments (student_id, course_id, score) VALUES (1,1,88)\nON CONFLICT (student_id, course_id) DO UPDATE SET score = EXCLUDED.score\nRETURNING student_id, course_id, score;', 'student_id course_id score', [[1,1,'88.00']], ['Khóa ghép chứa cả id học viên và khóa.', 'ON CONFLICT chọn đúng cặp cột.', 'EXCLUDED.score là giá trị muốn ghi khi xung đột.']),
  ],
  [
    Q('Ghép đăng ký với tên khóa', 'JOIN enrollments và courses để lấy student_id và title cho các đăng ký. Sắp theo student_id rồi id khóa.', 'SELECT e.student_id, c.title FROM enrollments e JOIN courses c ON c.id=e.course_id ORDER BY e.student_id,c.id;', 'student_id title', [[1,'HTML CSS'],[1,'JavaScript'],[2,'HTML CSS']], ['Enrollments giữ course_id.', 'Courses giữ id và title.', 'Nối khóa ngoại đến khóa chính rồi sắp xếp.']),
    L,
    Q('Tìm các khóa chưa có ai học', 'Dùng LEFT JOIN từ courses sang enrollments, trả id và title của khóa chưa có đăng ký, theo id tăng.', 'SELECT c.id, c.title FROM courses c LEFT JOIN enrollments e ON e.course_id=c.id WHERE e.student_id IS NULL ORDER BY c.id;', 'id title', [[3,'SQL']], ['Giữ mọi hàng bên courses.', 'Hàng không ghép có cột enrollments NULL.', 'Kiểm tra student_id thay vì score vì score có thể chưa chấm.']),
  ],
  [
    Q('Tính tổng số lượt học', 'Đếm tất cả đăng ký thành cột total, đổi sang integer để đối chiếu.', 'SELECT count(*)::int AS total FROM enrollments;', 'total', [[3]], ['Đếm tất cả hàng bằng count(*).', 'Cast bằng ::int.', 'Đặt alias total.']),
    L,
    Q('Xếp hạng điểm trong từng khóa', 'Dùng CTE lọc score khác NULL. Trả course_id, student_id, score và place từ dense_rank() theo score giảm dần từng khóa, đổi place sang integer. Sắp theo course_id, place, student_id.',
      'WITH graded AS (SELECT * FROM enrollments WHERE score IS NOT NULL)\nSELECT course_id, student_id, score, dense_rank() OVER (PARTITION BY course_id ORDER BY score DESC)::int AS place\nFROM graded ORDER BY course_id, place, student_id;', 'course_id student_id score place', [[1,1,'82.00',1],[1,2,'76.00',2]], ['CTE làm đầu vào chỉ còn điểm đã chấm.', 'Partition chia thứ hạng theo khóa.', 'Order trong OVER điều khiển hạng, ORDER BY ngoài điều khiển hiển thị.']),
  ],
  [
    Q('Hoàn tác một cập nhật thử', 'Trong transaction, đặt score=97 cho học viên 1 ở khóa 1, sau đó rollback. Đọc score của đúng đăng ký để xác nhận giá trị ban đầu.',
      'BEGIN; UPDATE enrollments SET score=97 WHERE student_id=1 AND course_id=1; ROLLBACK;\nSELECT score FROM enrollments WHERE student_id=1 AND course_id=1;', 'score', [['82.00']], ['Bắt đầu transaction trước khi cập nhật.', 'Rollback hủy thay đổi vừa làm.', 'Select sau rollback để xác nhận điểm gốc.']),
    Q('Giữ thay đổi trước savepoint', 'Trong transaction đổi điểm An ở khóa 1 thành 91, tạo SAVEPOINT review, đổi điểm Bình ở khóa 1 thành 95, rollback tới review rồi commit. Trả student_id,score của khóa 1 theo student_id.',
      'BEGIN;\nUPDATE enrollments SET score=91 WHERE student_id=1 AND course_id=1;\nSAVEPOINT review;\nUPDATE enrollments SET score=95 WHERE student_id=2 AND course_id=1;\nROLLBACK TO SAVEPOINT review;\nCOMMIT;\nSELECT student_id,score FROM enrollments WHERE course_id=1 ORDER BY student_id;', 'student_id score', [[1,'91.00'],[2,'76.00']], ['Savepoint ghi lại mốc trong transaction.', 'Đặt mốc sau lần cập nhật cần giữ.', 'Rollback tới mốc rồi commit phần trước mốc.']),
    F('Khóa hàng trước khi sửa điểm', 'Viết script giao dịch BEGIN, SELECT score của student_id=1 và course_id=1 FOR UPDATE, UPDATE score=93 cùng khóa, rồi COMMIT. Viết mỗi câu có dấu chấm phẩy.', 'transaction.sql',
      'BEGIN;\nSELECT score FROM enrollments WHERE student_id=1 AND course_id=1 FOR UPDATE;\nUPDATE enrollments SET score=93 WHERE student_id=1 AND course_id=1;\nCOMMIT;', [['Biên transaction', /^BEGIN\s*;[\s\S]*COMMIT\s*;\s*$/i], ['Khóa hàng mục tiêu', /SELECT\s+score\s+FROM\s+enrollments\s+WHERE\s+student_id\s*=\s*1\s+AND\s+course_id\s*=\s*1\s+FOR\s+UPDATE\s*;/i], ['Cập nhật sau khi khóa', /FOR\s+UPDATE\s*;\s*UPDATE\s+enrollments\s+SET\s+score\s*=\s*93\s+WHERE\s+student_id\s*=\s*1\s+AND\s+course_id\s*=\s*1/i]],
      ['Giữ cả đọc và ghi trong một transaction.', 'FOR UPDATE khóa đúng hàng đã chọn.', 'Điều kiện UPDATE phải trùng khóa ghép của SELECT.']),
  ],
  [
    F('Đọc kế hoạch truy vấn', 'Viết EXPLAIN cho SELECT name FROM students WHERE id = 2.', 'plan.sql',
      'EXPLAIN SELECT name FROM students WHERE id = 2;', [['Giải thích kế hoạch', /^EXPLAIN\s+SELECT\b/i], ['Câu cần phân tích', /SELECT\s+name\s+FROM\s+students\s+WHERE\s+id\s*=\s*2\s*;/i]], ['EXPLAIN đứng trước SELECT.', 'Giữ điều kiện theo id.', 'Đọc kiểu scan, không cố ép kiểu scan.']),
    Q('Tạo index và kiểm tra catalog', 'Tạo index courses_fee_idx trên courses(fee). Dùng pg_indexes lấy indexname và tablename cho index vừa tạo.',
      'CREATE INDEX courses_fee_idx ON courses(fee);\nSELECT indexname, tablename FROM pg_indexes WHERE indexname=\'courses_fee_idx\';', 'indexname tablename', [['courses_fee_idx','courses']], ['Chọn bảng và cột đứng sau ON.', 'Đọc metadata từ pg_indexes.', 'Lọc theo tên index để tránh các index mặc định.']),
    F('Thiết kế index ghép cho lịch sử học', 'Viết index enrollments_recent_idx trên course_id và enrolled_at DESC. Sau đó EXPLAIN SELECT student_id FROM enrollments WHERE course_id=1 ORDER BY enrolled_at DESC LIMIT 5.', 'plan.sql',
      'CREATE INDEX enrollments_recent_idx ON enrollments(course_id, enrolled_at DESC);\nEXPLAIN SELECT student_id FROM enrollments WHERE course_id=1 ORDER BY enrolled_at DESC LIMIT 5;',
      [['Index ghép có thứ tự', /CREATE\s+INDEX\s+enrollments_recent_idx\s+ON\s+enrollments\s*\(\s*course_id\s*,\s*enrolled_at\s+DESC\s*\)/i], ['Truy vấn có lọc', /EXPLAIN\s+SELECT\s+student_id\s+FROM\s+enrollments\s+WHERE\s+course_id\s*=\s*1\b/i], ['Thứ tự và giới hạn', /ORDER\s+BY\s+enrolled_at\s+DESC\s+LIMIT\s+5\b/i]], ['Cột được so bằng đứng đầu index.', 'Cột tiếp theo khớp thứ tự đọc gần đây.', 'Kiểm tra truy vấn có cả ORDER BY và LIMIT.']),
  ],
  [
    F('Cấp quyền chỉ đọc một bảng', 'Tạo role report_reader NOLOGIN rồi cấp SELECT trên TABLE courses cho role.', 'roles.sql',
      'CREATE ROLE report_reader NOLOGIN;\nGRANT SELECT ON TABLE courses TO report_reader;', [['Role nhóm', /CREATE\s+ROLE\s+report_reader\s+NOLOGIN\s*;/i], ['Quyền SELECT', /GRANT\s+SELECT\s+ON\s+(?:TABLE\s+)?courses\s+TO\s+report_reader\s*;/i]], ['Role nhóm không cần đăng nhập.', 'Chỉ cấp quyền SELECT cần cho báo cáo.', 'Đặt đúng bảng và role đích trong GRANT.']),
    F('Sao lưu dạng custom', 'Viết lệnh pg_dump dùng user postgres, format custom -Fc, tệp courses.dump và database learning, theo thứ tự này.', 'terminal.txt',
      'pg_dump -U postgres -Fc -f courses.dump learning', [['Người dùng và format', /^pg_dump\s+-U\s+postgres\s+-Fc\b/m], ['Tệp đích và cơ sở dữ liệu', /-f\s+courses\.dump\s+learning\s*$/]], ['Pg_dump tạo bản sao lưu logic.', 'Định dạng custom dùng -Fc.', 'Cờ -f chọn tệp đích, cuối lệnh là tên DB.']),
    F('Diễn tập phục hồi vào database mới', 'Dùng createdb -U postgres để tạo learning_restore. Sau đó pg_restore với -U postgres và -d learning_restore từ courses.dump.', 'terminal.txt',
      'createdb -U postgres learning_restore\npg_restore -U postgres -d learning_restore courses.dump', [['Tạo đích thử nghiệm', /^createdb\s+-U\s+postgres\s+learning_restore\s*$/m], ['Khôi phục đúng đích', /^pg_restore\s+-U\s+postgres\s+-d\s+learning_restore\s+courses\.dump\s*$/m]],
      ['Chọn database đích riêng để diễn tập.', 'Tạo database trước khi chạy pg_restore.', 'Đặt database đích ở -d và tệp dump ở cuối.']),
  ],
  [
    Q('Lập danh sách học của một người', 'Với email an@example.com, lấy title và score của các khóa đã đăng ký, sắp theo id khóa.', 'SELECT c.title,e.score FROM students s JOIN enrollments e ON s.id=e.student_id JOIN courses c ON c.id=e.course_id WHERE s.email=\'an@example.com\' ORDER BY c.id;', 'title score', [['HTML CSS','82.00'],['JavaScript',null]], ['Students chứa email cần lọc.', 'Đi qua enrollments để tới courses.', 'Điểm chưa chấm vẫn có trong danh sách.']),
    L,
    Q('Tạo báo cáo theo tiến độ chấm', 'Từ course_progress, trả title, enrolled::int, graded::int và status. Dùng no_students nếu chưa có ai, pending nếu graded nhỏ hơn enrolled, complete nếu còn lại. Sắp theo id khóa.',
      'SELECT title, enrolled::int, graded::int,\nCASE WHEN enrolled=0 THEN \'no_students\' WHEN graded<enrolled THEN \'pending\' ELSE \'complete\' END AS status\nFROM course_progress ORDER BY id;', 'title enrolled graded status', [['HTML CSS',2,2,'complete'],['JavaScript',1,0,'pending'],['SQL',0,0,'no_students']], ['Dùng số liệu từ view có sẵn.', 'CASE phân biệt ba tình trạng từ số lượt đăng ký và số điểm.', 'Kiểm tra khóa rỗng trước điều kiện chưa chấm đủ.']),
  ],
];


export const sqlChecks = {
  '02': { '3': [
    ['Định nghĩa bảng reminders', /\bCREATE\s+TABLE\s+(?:public\.)?reminders\s*\(/i],
    ['Khai báo khóa chính', /\bPRIMARY\s+KEY\b/i],
    ['Bắt buộc có title', /\btitle\s+text\s+NOT\s+NULL\b/i],
    ['Ràng buộc số phút dương', /\bCHECK\s*\(\s*minutes\s*>\s*0\s*\)/i],
  ] },
  '04': {
    '1': [['Thêm hàng và trả kết quả', /\bINSERT\s+INTO\b[^;]*\bRETURNING\b/is]],
    legacy: [['Cập nhật và trả kết quả', /\bUPDATE\b[^;]*\bRETURNING\b/is]],
    '3': [['Dùng ON CONFLICT với khóa ghép', /\bON\s+CONFLICT\s*\(\s*(?:student_id\s*,\s*course_id|course_id\s*,\s*student_id)\s*\)\s*DO\s+UPDATE\b/i],
      ['Dùng điểm từ EXCLUDED', /\bEXCLUDED\s*\.\s*score\b/i]],
  },
  '05': { '3': [['Dùng LEFT JOIN để giữ khóa chưa đăng ký', /\bLEFT\s+(?:OUTER\s+)?JOIN\b/i]] },
  '06': { '3': [['Viết CTE cho tập đã chấm', /\bWITH\s+\w+\s+AS\s*\(/i], ['Dùng dense_rank theo partition', /\bDENSE_RANK\s*\(\s*\)\s+OVER\s*\(\s*PARTITION\s+BY\b/i]] },
  '07': {
    '1': [['Giao dịch có cập nhật rồi hoàn tác', /\bBEGIN\b[^;]*;[\s\S]*\bUPDATE\s+enrollments\b[^;]*;[\s\S]*\bROLLBACK\b\s*;/i]],
    '2': [['Khai báo và hoàn tác về savepoint review', /\bSAVEPOINT\s+review\s*;[\s\S]*\bROLLBACK\s+TO\s+(?:SAVEPOINT\s+)?review\b/i]],
  },
  '08': { '2': [['Tạo index trên courses(fee)', /\bCREATE\s+INDEX\s+courses_fee_idx\s+ON\s+courses\s*\(\s*fee\s*\)/i]] },
};
