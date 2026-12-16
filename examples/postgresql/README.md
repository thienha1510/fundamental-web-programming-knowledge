# PostgreSQL: từ schema tới kiểm tra khôi phục

PostgreSQL 18; pgAdmin hoặc psql. Tạo một database mới tên web_study trong Query Tool của postgres rồi mở Query Tool mới gắn web_study. Xác nhận SELECT current_database(); trước khi chạy.

Chạy 001_schema.sql rồi 002_seed.sql đúng một lần trên DB mới. Kỳ vọng: students=3, courses=3, enrollments=3. Nếu đã có dữ liệu, dùng database học mới và cập nhật tên trong lệnh; không chạy lại seed để cố sửa các ID đã thay đổi.

```powershell
# Chỉ dùng khi psql/pg_dump/pg_restore đã có trong PATH.
# Nếu chưa có PATH: & "C:\Program Files\PostgreSQL\18\bin\psql.exe" ...
psql -h localhost -U postgres -d web_study -v ON_ERROR_STOP=1 -f .\001_schema.sql
psql -h localhost -U postgres -d web_study -v ON_ERROR_STOP=1 -f .\002_seed.sql
```

Chuẩn hóa: tên/email học viên nằm trong students, tên/phí khóa nằm trong courses, điểm thuộc cặp student_id/course_id ở enrollments. Nếu lặp email theo mỗi lần đăng ký, đổi email phải sửa nhiều hàng; tách bảng tránh bất nhất đó. PRIMARY KEY ghép và FOREIGN KEY bảo vệ quan hệ; đây là cách áp dụng phụ thuộc dữ liệu, không phải cứ tách nhiều bảng là tốt.

## Các bài kiểm chứng

1. LEFT JOIN students → enrollments → courses: An hai hàng, Bình một hàng, Chi một hàng bù NULL. Đổi LEFT JOIN thành JOIN và giải thích Chi biến mất.
2. COUNT(*) sau LEFT JOIN cho khóa SQL là 1 vì có hàng bù; COUNT(e.student_id) là 0. Giữ NULL cho chưa chấm; không tự biến thành điểm 0 nếu nghiệp vụ chưa quy định.
3. Chạy 003_performance.sql: 100.000 hàng trong schema performance_lab riêng. Ghi scan, actual rows, buffers, thời gian trước/sau index. Không khẳng định một con số thời gian cố định; cache và máy ảnh hưởng kết quả. Chạy lại file khi index đã có không còn là phép đo “trước index”.
4. Chạy từng khối trong 004_concurrency.sql theo hai cửa sổ. So pg_backend_pid để bảo đảm hai kết nối. B đọc snapshot cũ nhưng UPDATE chờ khóa. Sau lỗi phải ROLLBACK. Không để transaction mở khi rời máy.
5. Migration: tạo 005_add_created_at.sql chứa ALTER TABLE students ADD COLUMN created_at timestamptz NOT NULL DEFAULT now();. Ghi vào lịch sử migration, chỉ chạy một lần. Không sửa 001 sau khi môi trường đã áp dụng; dự án Node/Next cung cấp runner có checksum để làm bước này.

## Backup và restore có kiểm chứng

Tạo database đích mới web_study_restore trước. Giữ nguyên database nguồn.

```powershell
pg_dump -h localhost -U postgres -Fc -f web_study.dump web_study
pg_restore -h localhost -U postgres --exit-on-error -d web_study_restore web_study.dump
```

Mở Query Tool của web_study_restore. Xem current_database(); so count ba bảng, chạy lại JOIN và aggregate. Nếu đã thêm performance_lab thì đối chiếu count 100.000. Dump một database không thay thế backup role cấp cụm. Thử bằng role ứng dụng dự kiến, không chỉ bằng postgres.

Bài tập: tạo role NOLOGIN study_reader, cấp CONNECT database, USAGE schema, SELECT ba bảng; gán cho login học riêng. Đọc được nhưng INSERT bị từ chối. ALTER DEFAULT PRIVILEGES phải áp theo role sẽ tạo bảng mới nếu muốn quyền trên đối tượng tương lai.

Đáp án định hướng: COUNT theo cột phía con để bỏ hàng bù; index(course_id, created_at DESC, id DESC) khớp lọc và sort; GRANT study_reader TO study_login để kế thừa quyền. Test restore chỉ đạt khi đọc đúng DB đích và các báo cáo/quyền hoạt động.

Nghiệm thu: cài mới, schema/seed, CRUD, JOIN/NULL, báo cáo, transaction/khóa hai phiên, EXPLAIN có dữ liệu đủ lớn, migration mới, role và restore. Phần PGlite trên website không thay thế bài hai kết nối hay vận hành PostgreSQL server.
