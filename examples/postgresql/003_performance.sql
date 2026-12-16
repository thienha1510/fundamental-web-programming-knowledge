-- Chạy trong database học riêng; không sửa students/courses/enrollments.
CREATE SCHEMA IF NOT EXISTS performance_lab;
CREATE TABLE IF NOT EXISTS performance_lab.events (
  id bigint PRIMARY KEY, course_id integer NOT NULL,
  created_at timestamptz NOT NULL, note text NOT NULL
);
INSERT INTO performance_lab.events
SELECT n, (n % 100)::int, timestamptz '2026-01-01 00:00:00+00' + n * interval '1 minute', repeat('x', 100)
FROM generate_series(1, 100000) n ON CONFLICT DO NOTHING;
ANALYZE performance_lab.events;
-- Lần đầu: ghi kế hoạch trước khi CREATE INDEX.
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at FROM performance_lab.events
WHERE course_id = 42 ORDER BY created_at DESC, id DESC LIMIT 20;
CREATE INDEX IF NOT EXISTS events_course_time_idx ON performance_lab.events(course_id, created_at DESC, id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at FROM performance_lab.events
WHERE course_id = 42 ORDER BY created_at DESC, id DESC LIMIT 20;
