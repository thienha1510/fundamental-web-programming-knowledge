-- Mở HAI Query Tool vào cùng web_study, chạy từng khối, không chạy cả file cùng lúc.
-- Cửa sổ A:
SELECT pg_backend_pid();
BEGIN;
UPDATE enrollments SET score=90 WHERE student_id=1 AND course_id=1;
-- Giữ A chưa commit. Chuyển sang B.

-- Cửa sổ B (mặc định Read Committed):
SELECT pg_backend_pid(); -- Phải khác PID ở A.
SELECT score FROM enrollments WHERE student_id=1 AND course_id=1; -- Vẫn 82 trên seed.
BEGIN;
SET LOCAL lock_timeout = '5s';
UPDATE enrollments SET score=95 WHERE student_id=1 AND course_id=1;
-- Lệnh B chờ A; sau 5 giây bị timeout nếu A chưa kết thúc.
ROLLBACK; -- Đưa B ra khỏi transaction lỗi.

-- Quay về A:
ROLLBACK; -- Giữ seed. Nếu muốn quan sát commit thì COMMIT và sau đó phục hồi 82.
-- B: chạy lại SELECT, vẫn 82 sau A rollback.
