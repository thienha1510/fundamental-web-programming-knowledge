# fundamental-web-programming-knowledge

Website học lập trình web bằng tiếng Việt. Nội dung bám theo năm giáo trình HTML/CSS, JavaScript, Next.js, Node.js và PostgreSQL, gồm 50 bài và 200 câu tự luyện gốc. Mỗi bài có thêm câu trắc nghiệm. Mỗi bài có ba bài thực hành tương tác từ dễ đến khó với mã khởi đầu, mẫu kết quả và gợi ý từng bước.

[Mở website trên GitHub Pages](https://thienha1510.github.io/fundamental-web-programming-knowledge/)

## Học trên website

- Chuyển giáo trình từ thanh điều hướng. Dùng **Tiếp tục học** để quay lại bài gần nhất, hoặc dùng bộ lọc xem bài đang học, đã lưu và đã hoàn thành.
- Dùng **Ctrl+K** hoặc **⌘+K** để tìm bài. Có thể dùng phím mũi tên để chọn kết quả và Enter để mở bài.
- Thanh mục lục trong bài hiển thị phần đang đọc. Dùng nút liên kết cạnh tiêu đề để chia sẻ bài.
- Chuyển sáng hoặc tối ở thanh đầu trang. Chế độ hiển thị, bài đã lưu và lịch sử học được lưu trên trình duyệt.

## Chạy cục bộ

Dùng Node.js 22 trở lên. Trên Windows, chạy bằng PowerShell trong thư mục repo.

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

## Kiểm tra theo trình độ

- Mở bài kiểm tra sau khi hoàn thành các bài học thuộc trình độ đó. Mỗi đề có 20 câu trắc nghiệm và hai bài thực hành.
- Để vượt qua, cần có ít nhất 18/20 câu đúng, từ 95% ở bài trung bình và từ 90% ở bài khó. Lộ trình mở trình độ tiếp theo trong cùng giáo trình khi đạt đủ ba ngưỡng.
- Có thể làm lại từng phần. Điểm tốt nhất của mỗi phần, đáp án đang chọn và mã đang làm được lưu trên trình duyệt hiện tại.

## Xuất bản

Workflow trong `.github/workflows/static.yml` chạy khi đẩy lên `main`. GitHub Pages dùng nguồn GitHub Actions. Workflow chuẩn bị tài nguyên và chỉ xuất bản thư mục `site/`. Liên kết bài dùng hash và tài nguyên dùng đường dẫn tương đối để chạy dưới tên repo.
