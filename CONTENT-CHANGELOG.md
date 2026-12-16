# Cập nhật giáo trình — 16/12/2026

## Sửa tay nắm so sánh và rà luồng tương tác

Tay nắm cũ được vẽ bằng pseudo-element, còn pointer handler chỉ bật cho bài so hình. Đã thay bằng điều khiển slider có vùng chạm 44px, nhận kéo cho cả HTML/CSS, JavaScript, SQL và bài cấu trúc. Đồng bộ range/ARIA, hỗ trợ phím mũi tên, Home/End, Page Up/Down; giữ tay nắm trong khung ở hai đầu. Pointer capture được kết thúc khi nhả/hủy, đổi chế độ hoặc rời bài; văn bản kết quả vẫn chọn được ở bài không phải hình.

Kiểm tra chuột, cảm ứng thật qua giao thức browser, bàn phím, ngoài biên, khung thường/mở rộng. Rà 50 bài/150 bài thực hành và 15 đề/30 bài thực hành: chuyển bài, so sánh, màn hình 360/768/1280px sáng/tối; chạy 260 ca JS trong sandbox browser, 56 bài cấu trúc và 19 bài so hình, worker SQL. Kiểm tra thêm mở khóa, bản nháp sau reload, điểm tốt nhất, đặt lại mã, lưu bài, theme, tìm kiếm bằng bàn phím, nộp/làm lại đề và storage hỏng. CI chạy kiểm tra browser trước khi xuất bản.

## Điều chỉnh giao diện học trực tiếp trên web

Theo yêu cầu mới, đã bỏ khối Tự học trên máy khỏi cả năm trang giáo trình và các nút tải ZIP trong bài học. Giữ phần thực hành, mã mẫu đọc trực tiếp và lộ trình trong bài; bỏ hướng dẫn yêu cầu giải nén để bắt đầu học. Những mục dưới ghi lại đợt bổ sung trước đó.

## Sửa lỗi ảnh hưởng việc học

- Lệnh npm.cmd/npx.cmd, CRLF và cờ --version hợp lệ được chấp nhận. Bài psql nhận đường dẫn psql.exe và các cặp cờ theo thứ tự khác nhau.
- JS/JSX cấu trúc phải parse thành công trước khi chấm; báo dòng/cột khi lỗi. 20 bài cấu trúc JS/JSX dùng tiêu chí AST thay cho regex để đọc import, export, JSX, props, state và lời gọi. Thứ tự props/import specifier/object key tương đương được nhận; literal/comment chứa mã mẫu không được coi là chương trình đúng.
- Bài loader Next.js 06 kiểm tra hành vi bằng URL tuyệt đối và fetcher được tiêm; xác nhận revalidate, HTTP lỗi, JSON hỏng và sai dạng. Thay hướng dẫn fetch tương đối phía server.
- Cấu hình tạo app thống nhất Next.js 16, JavaScript, App Router ở gốc, Cache Components tắt. Dự án mẫu khóa Next 16.5.2 và có package-lock.
- Thống nhất getPort giữa giáo trình và bài module Node.js. Ba bài HTML so hình đầu tiên kiểm tra thêm tiêu đề, liên kết và nhãn/input/nút gửi.
- Database học được tạo UTF8 để tránh lỗi lưu chữ Việt trên Windows; có truy vấn kiểm tra encoding.
- Bản nháp cũ vẫn được đọc. Riêng loader đã đổi hợp đồng phải làm lại điểm; UI giải thích cách giữ bản nháp và đặt lại mã. Các bài khác không bị xóa tiến độ hàng loạt.

## Kiến thức và bài thực hành

- Cả 50 bài có phần tự làm trên máy, prerequisite, thao tác nhỏ, kết quả mong đợi và cách chủ động tạo/tìm lỗi.
- Tăng câu tự luyện có đáp án từ 200 lên 250, năm câu mỗi bài; giữ ba bài tương tác dễ/trung bình/khó.
- HTML/CSS: typography, trạng thái component, thiết kế có số đo, kiểm tra responsive/bàn phím/zoom.
- JavaScript: chia bước điều kiện/vòng lặp/hàm; DOM CRUD thật, dữ liệu storage hỏng/sai kiểu, request bị hủy hoặc về muộn.
- React/Next.js: luồng props/state, dữ liệu dẫn xuất, cleanup, hydration; form useActionState/Server Action đầy đủ; đăng ký/đăng nhập/đăng xuất với Better Auth; owner trong truy vấn; kiểm chứng cache ở production.
- Node.js: CRUD PostgreSQL đầy đủ, session, kiểm tra origin/quyền sở hữu, validation, pagination, migration checksum, request id, timeout/readiness và shutdown.
- PostgreSQL: chuẩn hóa theo phụ thuộc; dataset 100.000 hàng và EXPLAIN; bài hai kết nối, lock timeout và rollback; role và hướng dẫn backup/restore.
- Git có bài branch/diff/commit/merge conflict; TypeScript có bài chuyển tiếp strict, type-check và phân biệt kiểm tra kiểu với validation runtime.

## Tài nguyên trên website

Mỗi trang đầu giáo trình có mục Tự học trên máy, hướng dẫn đọc được ngay và ZIP tương ứng. Mã nguồn quan trọng mở được trong từng bài; có nút sao chép. Bài 10 và các đề thi có rubric dự án chạy thật. Các nhãn trình độ là phạm vi học tập, điểm browser không thay thế nghiệm thu năng lực tích hợp.

Năm bộ mã nguồn ở examples/: html-css, javascript, next-study, node-postgres, postgresql. ZIP loại node_modules/.next/tệp env thật; giữ .env.example và lockfile. Chạy npm ci trong hai dự án có dependencies; đọc README trước khi chạy.

## Kiểm chứng

- npm test: 260 ca hành vi JS, 29 lời giải SQL và hồi quy chấm sai/chấp nhận sai; kiểm tra 50 bài/năm câu, đường dẫn nguồn và archive không chứa bí mật.
- npm run test:site: 50 trang bài học; 56 bài chấm cấu trúc, 19 bài so hình; loader trong sandbox và PGlite trong worker browser; giao diện 360/768/1280px, sáng/tối, mở nguồn và lệnh npm.cmd qua UI.
- npm run test:projects: PostgreSQL 18 riêng, schema/seed, 100.000 hàng, hai phiên/khóa và role chỉ đọc; hai lần migration; test HTTP/API và dữ liệu riêng theo người; Next production build; UI đăng ký/CRUD/session, reload/restart và đăng xuất; UI HTML form và JavaScript DOM/storage.

Môi trường kiểm tra: Windows, Node 24.12.0, Chromium do Playwright cung cấp. Source snapshot dùng Next 16.5.2, React 19.3.1, Express 5.3.0, pg 8.23.1, Better Auth 1.7.30. Bài backup/restore có hướng dẫn và rubric cho PostgreSQL đã cài; không nằm trong test tự động vì binary PostgreSQL nhúng chỉ cung cấp server. Không coi các dự án mẫu là dịch vụ đã vận hành công cộng: README ghi những bước còn cần cho deploy như HTTPS, role riêng, xác minh email/quên mật khẩu và rate limit dùng chung nhiều instance.
