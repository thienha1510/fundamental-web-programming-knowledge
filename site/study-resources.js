export const projects = {
  'html-css': { id: 'html-css', name: 'Hồ sơ HTML/CSS', needs: 'VS Code, Live Server hoặc Node.js 24', files: ['index.html', 'styles.css'] },
  javascript: { id: 'javascript', name: 'Ứng dụng DOM và lưu trạng thái', needs: 'HTML/CSS và JavaScript 01–05; Node.js 24 để chạy test', files: ['index.html', 'state.mjs', 'app.js', 'state.test.mjs'] },
  nextjs: { id: 'next-study', name: 'Next.js có đăng nhập và PostgreSQL', needs: 'HTML/CSS, JavaScript module/async; PostgreSQL 01–04 trước phần DB', files: ['app/tasks/TaskForm.js', 'app/tasks/actions.js', 'lib/auth.js', 'lib/tasks.js'] },
  nodejs: { id: 'node-postgres', name: 'API Express/PostgreSQL có session', needs: 'JavaScript module/async; PostgreSQL 01–04 trước khi nối DB', files: ['app.js', 'lib/tasks.js', 'lib/auth.js', 'migrate.js', 'test/api.test.js'] },
  postgresql: { id: 'postgresql', name: 'Schema, dữ liệu lớn và hai kết nối', needs: 'PostgreSQL 18, pgAdmin hoặc psql', files: ['001_schema.sql', '002_seed.sql', '003_performance.sql', '004_concurrency.sql'] },
};

export const projectRubrics = {
  'html-css': [
    ['Cấu trúc', 'Hai trang có title riêng; h1/h2 đúng cấp, nav, main, nhãn form.'],
    ['Giao diện', 'Dựng theo số đo trong README; một cột ở 360px, hai cột từ 48rem; tiêu đề dài không tràn.'],
    ['Truy cập', 'Tab/Enter, focus, zoom 200%, form trống/email sai/hợp lệ, giảm chuyển động.'],
    ['Bằng chứng', 'Ảnh desktop/mobile, kết quả kiểm tra, link demo và lịch sử Git.'],
  ],
  javascript: [
    ['Chức năng', 'Thêm/sửa/xóa/đánh dấu, lọc không mất dữ liệu, ID ổn định.'],
    ['Dữ liệu', 'Reload còn task; JSON hỏng, sai kiểu và lưu storage thất bại không làm app crash.'],
    ['Bất đồng bộ', 'Có tải/rỗng/lỗi; gõ nhanh hai query không bị kết quả cũ ghi đè.'],
    ['Kiểm thử', 'Unit test ranh giới, DOM thật qua bàn phím, Network và breakpoint; README.'],
  ],
  nextjs: [
    ['Routing và React', 'List/detail/404, metadata, Link, input/state và không lỗi hydration.'],
    ['Phiên và quyền', 'Đăng ký/đăng nhập/đăng xuất; phiên thiếu/hết hạn; tài khoản B không sửa dữ liệu A.'],
    ['Ghi dữ liệu', 'Server Action kiểm tra phiên và dữ liệu, pending/lỗi, revalidate; CRUD còn sau restart.'],
    ['Production', 'npm ci → migrate → test → build → start; thử URL trực tiếp và demo trên host hỗ trợ Node.'],
  ],
  nodejs: [
    ['HTTP', 'CRUD thật: status/JSON/Location; validation, JSON hỏng, UUID sai và tài nguyên thiếu.'],
    ['DB và quyền', 'Tham số SQL, owner từ session; hai người dùng; restart không mất dữ liệu.'],
    ['Vận hành', 'Migration chạy lại, giới hạn body/timeout/pool, request id, readiness và đóng pool.'],
    ['Bằng chứng', 'Test HTTP thật, hai tài khoản, README hợp đồng API; demo HTTPS và thử backup/restore.'],
  ],
  postgresql: [
    ['Mô hình và truy vấn', 'Schema/seed từ DB mới; constraints, NULL, JOIN, aggregate và window cho đúng dữ liệu.'],
    ['Đồng thời', 'Hai PID khác nhau: quan sát snapshot/khóa, rollback khi lỗi, không để transaction mở.'],
    ['Đo và thay đổi', '100.000 hàng: EXPLAIN trước/sau, hiểu estimated/actual; thêm migration mới.'],
    ['Khôi phục', 'Role chỉ đọc không ghi được; restore DB đích riêng, count và báo cáo khớp nguồn.'],
  ],
};

export const studyRoute = [
  ['Bắt đầu', 'HTML/CSS 01–10 → JavaScript 01–10. Chạy được trang và DOM trước khi học framework.'],
  ['Giao diện React', 'Next.js 01–05: JSX, props, state, input và ranh giới server/client.'],
  ['Máy chủ và dữ liệu', 'Node.js 01–06 cùng PostgreSQL 01–06 → Node.js 07–10.'],
  ['Tích hợp', 'Next.js 06–10: dữ liệu, Server Action, phiên, PostgreSQL và production.'],
  ['Thực hành nghề', 'Git, chuyển tiếp TypeScript, nghiệm thu dự án và ghi lại lỗi đã sửa.'],
];
