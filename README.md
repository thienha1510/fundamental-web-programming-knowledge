# fundamental-web-programming-knowledge

Website học lập trình bằng tiếng Việt với chín giáo trình HTML/CSS, JavaScript, Next.js, Node.js, PostgreSQL, C#, C++, Java và SQL, gồm 90 bài và 450 câu tự luyện có đáp án. Mỗi bài có trắc nghiệm, ba bài thực hành tương tác từ dễ đến khó và phần tự làm trên máy với kết quả mong đợi.

Học và làm bài thực hành trực tiếp trên website. Mã mẫu mở rộng nằm trong từng bài để đọc và đối chiếu; giao diện không yêu cầu tải dự án về máy. Các tệp trong `examples/` được giữ làm nguồn biên soạn và kiểm thử.

[Mở website trên GitHub Pages](https://thienha1510.github.io/fundamental-web-programming-knowledge/)

## Học trên website

- Chuyển giáo trình từ thanh điều hướng. Dùng **Tiếp tục học** để quay lại bài gần nhất, hoặc dùng bộ lọc xem bài đang học, đã lưu và đã hoàn thành.
- Dùng **Ctrl+K** hoặc **⌘+K** để tìm bài. Có thể dùng phím mũi tên để chọn kết quả và Enter để mở bài.
- Thanh mục lục trong bài hiển thị phần đang đọc. Dùng nút liên kết cạnh tiêu đề để chia sẻ bài.
- Chuyển sáng hoặc tối ở thanh đầu trang. Chế độ hiển thị, bài đã lưu và lịch sử học được lưu trên trình duyệt.

C#, C++ và Java chấm tiêu chí mã trên website. Tải bài từ khung thực hành để biên dịch và đối chiếu đầu ra cục bộ. SQL chạy qua PostgreSQL trong trình duyệt. CI biên dịch và chạy lời giải của ba giáo trình console.

## Chạy cục bộ

Dùng Node.js 24 LTS. Trên Windows, chạy bằng PowerShell trong thư mục repo.

```powershell
npm.cmd ci
npm.cmd start
```

Mở địa chỉ terminal in ra. Khi cổng mặc định 4173 đã được dùng, đặt biến PORT trước khi chạy. Đường dẫn thử có cùng tiền tố với GitHub Pages. Site sử dụng HTML, CSS và JavaScript trên trình duyệt. Bước build chỉ chuẩn bị phông chữ và PostgreSQL WebAssembly trong `site/vendor/`.

## Thực hành

- **Mở rộng** đưa khung mã, khung so sánh và lời giải vào cùng một cửa sổ. Nhấn Esc hoặc nút đóng để trở lại bài. Dùng **Ctrl+Enter** hoặc **⌘+Enter** trong ô mã để chạy.
- HTML/CSS so hình theo pixel giữa bài làm và mẫu. Phần nền chung có trọng số bằng không. Có thể kéo thanh so sánh bằng chuột, cảm ứng hoặc phím mũi tên.
- Khi dưới 90%, bật **Tô vùng khác mẫu** để tìm phần hình bị lệch. Các bài còn lại chỉ rõ ca JavaScript, tiêu chí tệp hoặc phần kết quả SQL cần chỉnh.
- JavaScript chạy trong môi trường cách ly và đối chiếu giá trị trả về với từng ca. Các bài Next.js và Node.js tương tác kiểm tra logic có thể tách khỏi máy chủ. Ví dụ cần runtime Node.js hoặc Next.js dùng hướng dẫn trong bài để chạy cục bộ.
- PostgreSQL dùng PGlite và chạy trên dữ liệu mẫu mới ở mỗi lượt. Kết quả được so theo tên cột, giá trị và thứ tự hàng.
- Điểm từ 90% mở mã lời giải của từng bài thực hành. Cần đạt từ 90% cả ba bài mới mở bài học tiếp theo trong cùng giáo trình. Bản nháp, gợi ý và điểm tốt nhất được lưu trên trình duyệt hiện tại.
- Bài JS/JSX cấu trúc được parse trước khi chấm; tiêu chí đọc AST chấp nhận thứ tự props/import/object key tương đương. Lỗi cú pháp chặn điểm và có vị trí dòng/cột. Lệnh Windows npm.cmd/npx.cmd được nhận như launcher tương ứng. Một số bài HTML so hình còn kiểm tra cấu trúc form/ngữ nghĩa.
- Bài loader Next.js 06 được thay bằng kiểm thử hành vi với URL tuyệt đối và fetcher tiêm. Điểm cũ của riêng bài này cần làm lại do hợp đồng bài tập đã đổi; bản nháp vẫn được giữ.

## Kiểm tra theo trình độ

- Mở bài kiểm tra sau khi hoàn thành các bài học thuộc trình độ đó. Mỗi đề có 20 câu trắc nghiệm và hai bài thực hành.
- Để vượt qua, cần có ít nhất 18/20 câu đúng, từ 95% ở bài trung bình và từ 90% ở bài khó. Lộ trình mở trình độ tiếp theo trong cùng giáo trình khi đạt đủ ba ngưỡng.
- Có thể làm lại từng phần. Điểm tốt nhất của mỗi phần, đáp án đang chọn và mã đang làm được lưu trên trình duyệt hiện tại.
- Điểm đề thi đánh giá phạm vi giáo trình. Rubric dự án chạy thật bổ sung kiểm tra build/runtime, DB, session, quyền và triển khai; điểm browser không tự chứng nhận năng lực làm việc.

## Kiểm tra thay đổi

```powershell
npm.cmd test
npx.cmd playwright install chromium
npm.cmd run test:site
npm.cmd run test:interactions
npm.cmd run test:projects
```

`npm test` build site rồi chạy hồi quy bộ chấm, 260 ca JS, 65 lời giải SQL và kiểm tra 90 bài/ZIP. `test:site` dùng browser riêng, kiểm tra HTML/JS/SQL engine và giao diện 360/768/1280px sáng/tối. `test:projects` khởi tạo PostgreSQL 18 riêng trong `test-results/`, chạy migration/test HTTP, build Next production, UI đăng nhập/CRUD và persistence qua restart. Test này không dùng database của người học và cần binary embedded-postgres đúng nền tảng. Các lệnh tạo browser/server riêng, không mở profile trình duyệt của người dùng.

Các ZIP được build từ `examples/`, bỏ node_modules, .next và tệp .env thật. Chỉ `.env.example` chứa giá trị mẫu được đưa vào ZIP. Ghi chú phiên bản và kiểm tra: [CONTENT-CHANGELOG.md](CONTENT-CHANGELOG.md).

`test:interactions` kéo ranh giới so sánh bằng chuột/cảm ứng, kiểm tra bàn phím và chế độ mở rộng cho cả bốn loại bài. Nó cũng thử mở khóa bài, bản nháp/điểm tốt nhất sau reload, đặt lại mã, lưu bài, theme, tìm kiếm, nộp/làm lại đề thi và storage hỏng.

## Xuất bản

Workflow trong `.github/workflows/static.yml` chạy khi đẩy lên `main`. GitHub Pages dùng nguồn GitHub Actions. Workflow chuẩn bị tài nguyên và chỉ xuất bản thư mục `site/`. Liên kết bài dùng hash và tài nguyên dùng đường dẫn tương đối để chạy dưới tên repo.

## Tài khoản và kết nối quản trị

Mã nguồn có tích hợp hồ sơ học viên, điểm và hoạt động với backend `web-programming-knowledge-admin`. Khi backend phục vụ trang học ở `/learn/`, nó bật chế độ tài khoản bằng metadata `web-foundations-managed`; học viên phải đăng ký rồi đăng nhập. Nút **Tài khoản** cho xem họ tên, tên đăng nhập, trạng thái đồng bộ và đăng xuất. Dữ liệu cục bộ được tách theo tài khoản, điểm tốt nhất được gộp với kết quả trên server. Khi danh mục server chưa có một giáo trình mới, điểm của giáo trình đó vẫn sử dụng được trên thiết bị. Cổng học viên không có liên kết tới dashboard.

Bản GitHub Pages đã kết nối API Cloudflare công khai. Người chưa đăng nhập được chuyển đến cổng xác thực HTTPS để đăng ký hoặc đăng nhập, sau đó quay về đúng bài đang mở trên Pages. Đăng ký thành công yêu cầu đăng nhập riêng. Thông tin tài khoản, điểm bài học, bài kiểm tra và hoạt động được đồng bộ trên server; bản nháp và dấu trang vẫn lưu theo thiết bị. Nút **Tài khoản** hiển thị người đang học và cho phép đăng xuất.

Dùng tài khoản quản trị hiện có để đăng nhập tại cổng học sẽ mở toàn bộ 90 bài học và 27 bài kiểm tra ngay. Hộp **Tài khoản** hiển thị chế độ quản trị. Điểm và trạng thái hoàn thành tiếp tục dựa trên bài thực sự đã làm. Tài khoản học viên thường học theo lộ trình và ngưỡng điểm của giáo trình.

Với quản trị viên, mã lời giải của toàn bộ bài thực hành, gợi ý, đáp án tự luyện và đáp án trắc nghiệm hiển thị sẵn, bao gồm bài kiểm tra. Mỗi đề thi có bảng đáp án đủ 20 câu. Các đáp án này hiện ngay khi mở bài, không yêu cầu điểm hay thao tác mở lời giải.

Nút **Dùng lời giải** trong khung code của admin thay mã tất cả tệp bằng đáp án, lưu bản nháp và chạy kiểm tra ngay. Nút hoạt động trong cả bài học, bài kiểm tra và chế độ mở rộng; kết quả được chấm và đồng bộ như khi bấm **Chạy & kiểm tra**.

Workflow đọc biến repository `FOUNDATIONS_API_ORIGIN` và build bản tích hợp từ repository `web-programming-knowledge-admin`. Trước khi xuất bản, `scripts/check-pages-build.mjs` kiểm tra artifact thật để chặn liên kết từ cổng học viên sang admin/dashboard. API ở localhost chỉ dùng cho phát triển. Không đặt mật khẩu quản trị, session token hoặc dữ liệu người học trong repository hay tài nguyên Pages.

Kiểm tra tài khoản trên bản đã triển khai bằng lệnh sau. Lệnh này chủ động tạo một tài khoản có tiền tố `qa.sync.` để kiểm thử đăng ký, mật khẩu nhập lại, đăng nhập, lưu điểm qua UI, đồng bộ sang trình duyệt sạch, tải lại trang và đăng xuất; không chạy tự động trong CI.

```powershell
$env:HOSTED_SITE_URL = 'https://thienha1510.github.io/fundamental-web-programming-knowledge/'
node scripts/check-hosted-account.mjs
```
