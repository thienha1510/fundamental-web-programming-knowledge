# Cổng bài học và việc học riêng: Next.js 16

Node.js 24 LTS; PostgreSQL 18; JavaScript; App Router ở app/; Cache Components tắt. Gói được khóa trong package-lock.json. Học HTML/CSS, JavaScript module/async, React props/state và PostgreSQL 01–04 trước phần đăng nhập và DB.

## Cài từ đầu trên Windows

Trong Query Tool của database postgres, chạy riêng CREATE DATABASE study_next WITH TEMPLATE template0 ENCODING 'UTF8';. Giải nén, mở thư mục có package.json bằng VS Code, mở Terminal:

```powershell
npm.cmd ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Thay mật khẩu trong DATABASE_URL; mã hóa URL ký tự đặc biệt. Dán chuỗi ngẫu nhiên vào BETTER_AUTH_SECRET. Giữ BETTER_AUTH_URL=http://localhost:3000. .env là bí mật và không được commit.

```powershell
npm.cmd run migrate
npm.cmd run dev
```

Mở http://localhost:3000. Nếu cổng 3000 bận, dừng tiến trình cũ hoặc sửa BETTER_AUTH_URL và dùng npm.cmd run dev -- --port 3001. Không dùng Live Server cho ứng dụng này.

## Chặng 1: routing và React, chưa cần tài khoản

Mở /lessons rồi /lessons/html. Link chuyển route, page đọc record từ lib/lessons.js. Đổi done/title hoặc thêm record để thấy khác biệt giữa dữ liệu và UI. /lessons/does-not-exist hiện trang 404. Metadata của trang lấy cùng record với nội dung.

Nút Lưu bài là Client Component. Render đầu ở server và client đều saved=false; effect đọc localStorage sau mount, tránh hydration mismatch. Khi bấm, handler vừa cập nhật state vừa ghi storage. Ghi hỏng có thông báo. Dấu lưu chỉ thuộc thiết bị, khác việc học trong DB gắn tài khoản.

## Chặng 2: đăng ký, đăng nhập và session

Mở /tasks khi chưa đăng nhập: chuyển /login. Đăng ký tài khoản email giả với mật khẩu ít nhất 12 ký tự. lib/auth.js dùng Better Auth với pool PostgreSQL; thư viện quản lý băm mật khẩu và phiên. Route /api/auth/[...all] nối handler của thư viện với Next.js. Client dùng createAuthClient; không tự đọc cookie HttpOnly bằng JavaScript.

Sau đăng nhập, page server gọi currentUser(), rồi listTasks(user.id). Thay hidden input hay URL không thể đổi owner được server dùng. Đăng xuất phải làm phiên không còn dùng được; thử vào /tasks trực tiếp để xác nhận lại.

## Chặng 3: form Server Action hoàn chỉnh

Đọc app/tasks/TaskForm.js cùng app/tasks/actions.js:

1. useActionState nhận saveTask và state ban đầu {}. Nó trả state, action, pending.
2. form action={action} gửi FormData; input name="title" tạo khóa title. required/minLength hỗ trợ kiểm tra ở browser.
3. Action xác minh phiên lại, chuẩn hóa dữ liệu rồi gọi DB. Không tin rằng việc ẩn nút hoặc client validation bảo vệ server.
4. Thành công mới gọi revalidatePath('/tasks'); lần render tiếp đọc DB mới. Lỗi trả state.error, UI đọc bằng role=status. Nút disabled khi pending để giảm gửi lặp.
5. TaskControls sửa title/done hoặc xóa bằng ID; truy vấn có cả ID và owner_id. Nếu không có hàng khớp, trả thông báo thiếu/quyền.

Thử title khoảng trắng, 1 ký tự, 80 và 81 ký tự; sửa done thành false; reload và restart ứng dụng. Dùng tài khoản thứ hai để xác nhận dữ liệu tách biệt. Xem các file đầy đủ trong ZIP thay vì dán các đoạn rời vào nhiều nơi.

## Chặng 4: cache và bản production

Server Component của ứng dụng gọi lib/lessons.js hoặc lib/tasks.js trực tiếp. Không fetch('/api/lessons') từ server: không có base URL của browser. GET /api/lessons dành cho client/dịch vụ cần HTTP. POST /api/lessons chỉ trả preview=true, chưa ghi dữ liệu; CRUD thật nằm ở tasks.

Catalog ngoài có thể dùng fetch(URL_TUYET_DOI, {next:{revalidate:60}}) khi Cache Components tắt. Điểm riêng/việc riêng phải được kiểm tra phiên và đọc theo user; không đưa kết quả riêng vào cache dùng chung. Sửa loader rồi so behavior bằng production; dev có cơ chế cache bổ sung.

```powershell
# Terminal 1: giữ API catalog mẫu chạy trong lúc build và thử /catalog.
node catalog-server.mjs
# Terminal 2: dừng dev bằng Ctrl+C trước nếu dùng cùng cổng.
npm.cmd run build
npm.cmd run start
```

Kỳ vọng build thành công, truy cập trực tiếp từng URL, lưu/sửa/xóa vẫn hoạt động. Không dùng next export/GitHub Pages cho app có session/DB/Server Actions; cần hosting hỗ trợ Node.js cùng dịch vụ PostgreSQL.

## Kiểm thử và bài tự làm

Tạo database study_next_test. Copy .env thành .env.test, đổi DATABASE_URL sang DB test rồi chạy:

```powershell
node --env-file=.env.test migrate.js
npm.cmd test
```

1. Thêm một bài vào lib/lessons.js và xác nhận link, trang chi tiết, metadata. Đáp án: dùng slug ổn định và cùng hàm findLesson.
2. Thêm trạng thái “Đang lưu” cho sửa/xóa; useActionState cung cấp pending theo từng form.
3. Tạo 11 việc: trang đầu tối đa 10 việc, có Trang sau. Trang trước phải dùng query page hợp lệ.
4. Đăng nhập tài khoản B, lấy ID việc của A rồi thử đổi hidden id trong DevTools trước submit. Kỳ vọng server không sửa dữ liệu A.
5. Tắt DB sau khi mở app rồi refresh /tasks: error boundary hiện thông báo/thử lại. Khởi động DB, thử lại. Đừng dựa vào bản HTML đã mở để kết luận DB vẫn chạy.

Nghiệm thu: build/start; đăng ký → đăng nhập → CRUD → đăng xuất; hai tài khoản; title sai; slug sai; reload/restart; bàn phím; 360px; không lỗi hydration trong Console. Khi triển khai: HTTPS, role DB riêng, secret mới, biến môi trường đúng lúc build/runtime, migration trước lưu lượng, backup/restore. Mẫu chưa triển khai xác minh email/quên mật khẩu hoặc rate limit dùng chung nhiều instance; làm tiếp theo tài liệu thư viện trước khi mở đăng ký công cộng.

Tài liệu: https://nextjs.org/docs/app/getting-started/updating-data — https://better-auth.com/docs/integrations/next — https://better-auth.com/docs/concepts/session-management
