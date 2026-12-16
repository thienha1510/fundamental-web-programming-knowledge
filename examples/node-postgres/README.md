# API việc học: từ thư mục trống đến PostgreSQL và đăng nhập

Dành cho phần Node.js bài 05–10. Học trước JavaScript module/async, Node.js 01–06 và PostgreSQL 01–04. Dùng Node.js 24 LTS, PostgreSQL 18 và PowerShell. Các phiên bản gói nằm trong package-lock.json; chạy npm ci để cài đúng bản.

## 1. Chuẩn bị database

Trong pgAdmin, mở Query Tool của postgres, chạy riêng:

```sql
CREATE DATABASE study_api WITH TEMPLATE template0 ENCODING 'UTF8';
```

Giải nén ZIP, mở đúng thư mục có package.json trong VS Code. Mở Terminal → New Terminal:

```powershell
npm.cmd ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Sao chép chuỗi ngẫu nhiên vừa in vào BETTER_AUTH_SECRET trong .env. Thay CHANGE_ME bằng mật khẩu PostgreSQL của bạn. Ký tự đặc biệt trong mật khẩu phải mã hóa URL. DATABASE_URL phải kết thúc bằng /study_api. Giữ BETTER_AUTH_URL=http://localhost:4000 và PORT=4000. Không commit .env.

```powershell
npm.cmd run migrate
npm.cmd run dev
```

Kỳ vọng: migration báo hoàn tất; mở http://localhost:4000/health được {"ok":true}, /ready được {"ready":true}. Giữ nguyên localhost khi mở UI để origin và cookie khớp cấu hình. Nếu đổi cổng, sửa cả PORT, BETTER_AUTH_URL và URL trình duyệt.

## 2. Làm theo từng bước

1. Đăng ký email học tập giả, mật khẩu ít nhất 12 ký tự. Thư viện Better Auth băm mật khẩu và quản lý session, cookie; ứng dụng không tự so mật khẩu.
2. Thêm “Ôn CSS”. F12 → Network: POST /api/tasks có 201. Body có id, title, done=false. GET cùng id có 200.
3. Đổi trạng thái hai lần. Lần sau gửi done=false: đây là giá trị hợp lệ, không phải field bị thiếu. Sửa tiêu đề, tải lại để thấy dữ liệu đã lưu.
4. Dừng Node bằng Ctrl+C, chạy npm.cmd start. Việc học vẫn còn vì nằm trong PostgreSQL.
5. Đăng xuất rồi đăng ký tài khoản thứ hai. Danh sách phải rỗng. Dùng ID tài khoản đầu để thử GET/PATCH/DELETE phải nhận 404 và không đổi hàng cũ.

Luồng request: Express → xác minh session → kiểm tra origin với thao tác ghi → validation → truy vấn có owner_id → status/JSON. Trường owner lấy từ session đã xác minh, không lấy từ body. Ứng dụng dùng cùng origin nên không cần mở CORS.

## 3. Đọc mã theo thứ tự

| Tệp | Cần giải thích được |
| --- | --- |
| lib/db.js | Một pool, timeout, giải phóng client trong transaction |
| lib/auth.js | Nguồn session, secret, hạn phiên và origin |
| migrate.js + migrations/ | Migration có thứ tự, checksum, chạy lại không lặp |
| lib/tasks.js | $1/$2 tách dữ liệu khỏi SQL, phạm vi owner, RETURNING |
| app.js | Auth trước parser; parser trước route; 404 và lỗi ở cuối |
| server.js | Listen, Ctrl+C, đóng server và pool khi dừng |
| public/app.js | Fetch, pending, lỗi, DOM textContent và refresh |

## 4. Thử API bằng DevTools hoặc REST Client

Sau khi đăng nhập trên UI, có thể gọi fetch trong Console để trình duyệt gửi cookie và Origin:

```js
await fetch('/api/tasks', {
  method: 'POST', headers: {'Content-Type':'application/json'},
  body: JSON.stringify({title:'Đọc HTTP'})
}).then(async r => [r.status, await r.json()]);
```

| Request | Kỳ vọng |
| --- | --- |
| GET /api/tasks, chưa đăng nhập | 401 |
| POST title=" " | 400, không thêm hàng |
| PATCH done="false" | 400 |
| PATCH done=false, ID đúng | 200 |
| GET ID sai định dạng | 400 |
| GET/PATCH/DELETE ID của người khác | 404 |
| DELETE ID của mình hai lần | 204 rồi 404 |
| GET /api/tasks?limit=2&offset=0 | Tối đa 2 hàng, thứ tự created_at/id giảm |
| POST JSON thiếu dấu đóng | 400 |
| POST body lớn hơn 32KB | 413 |

Client REST bên ngoài phải gửi cookie phiên và Origin: http://localhost:4000 cho thao tác ghi. Không chép cookie/mật khẩu vào Git hoặc ảnh báo cáo.

## 5. Kiểm thử riêng và xử lý lỗi

Tạo database study_api_test. Sao chép .env thành .env.test và thay tên DB thành study_api_test. Chạy migration với môi trường test:

```powershell
node --env-file=.env.test migrate.js
npm.cmd test
```

Test không được trỏ database đang dùng thật. Bài test đi qua HTTP thật, đăng ký hai người, CRUD và kiểm tra quyền; các tài khoản test được dọn sau ca chạy.

Connection refused: kiểm tra dịch vụ PostgreSQL, host và port. Password authentication failed: kiểm tra mật khẩu/URL encoding. Relation tasks does not exist: xem current_database() và chạy migration trên đúng DB. EADDRINUSE: dừng tiến trình cũ hoặc chọn cổng khác. 403 Origin: dùng cùng hostname và cổng với BETTER_AUTH_URL. Không sửa lỗi bằng cách bỏ xác thực hoặc owner_id.

## 6. Bài tự làm và nghiệm thu

1. Thêm lọc done vào list nhưng luôn giữ owner_id trong WHERE. Đáp án định hướng: tham số boolean riêng, không ghép chuỗi đầu vào vào SQL.
2. Thêm created_at vào JSON và thử thứ tự khi hai hàng cùng thời gian. Giữ id làm tiêu chí phụ.
3. Viết test người thứ hai không thể sửa/xóa ID của người đầu. Kiểm tra cả status lẫn dữ liệu gốc.
4. Tạo migration 002 thêm cột description; không sửa 001 đã chạy. Backfill trước khi thêm NOT NULL nếu có dữ liệu cũ.

Để nghiệm thu: chứng minh cài mới bằng npm ci, migration, CRUD qua HTTP, dữ liệu còn sau restart, lỗi đầu vào, hai tài khoản, test xanh, README và cấu hình triển khai. Khi deploy dùng role DB riêng đủ quyền, HTTPS, secret mới, pool/timeout phù hợp, backup có thử restore. Mẫu học tập chưa có gửi email xác minh, quên mật khẩu hoặc lưu rate limit dùng chung nhiều instance; bổ sung theo tài liệu Better Auth trước khi mở dịch vụ công cộng.

Tài liệu: https://better-auth.com/docs/integrations/express — https://node-postgres.com/features/queries — https://expressjs.com/en/guide/error-handling.html
