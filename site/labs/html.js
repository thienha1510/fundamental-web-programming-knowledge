import { art, files, legacy as L, markup } from './author.js';

const card = '<article class="card"><h2>Học mỗi ngày</h2><p>Ghi lại điều bạn vừa học.</p></article>';
const box = '.card { margin: 14px; padding: 16px; border: 2px solid #35665a; background: #cdeee2; }';
const list = '<div class="cards"><article>HTML</article><article>CSS</article><article>JS</article></div>';
const tiles = 'article { padding: 14px; background: #cdeee2; border-radius: 8px; }';

export default [
  [
    L,
    markup('Viết cấu trúc trang đầu tiên', 'Khai báo HTML5, ngôn ngữ tiếng Việt, UTF-8 và tiêu đề tab “Nhật ký học”. Trong body, đặt tiêu đề chính.', '<!-- Điền cấu trúc tài liệu -->',
      '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Nhật ký học</title>\n</head>\n<body><h1>Nhật ký học</h1></body>\n</html>',
      [['DOCTYPE HTML5', /<!doctype\s+html\s*>/i], ['Lang và charset', 'html[lang="vi"] head meta[charset="utf-8" i]'], ['Tiêu đề tab', 'head title', 'Nhật ký học'], ['Tiêu đề chính', 'body h1', 'Nhật ký học']],
      ['Phân biệt phần cấu hình head và nội dung body.', 'Dùng lang trên html và charset trên meta.', 'Kiểm tra title nằm trong head, còn h1 nằm trong body.']),
    markup('Ghép HTML với stylesheet', 'Tạo head với title “Lộ trình” và tải styles.css. Trong body, dùng main có h1 “Lộ trình” và danh sách có thứ tự gồm HTML, CSS.', '<!doctype html>\n<html lang="vi">\n<head>\n</head>\n<body>\n</body>\n</html>',
      '<!doctype html>\n<html lang="vi">\n<head><title>Lộ trình</title><link rel="stylesheet" href="styles.css"></head>\n<body><main><h1>Lộ trình</h1><ol><li>HTML</li><li>CSS</li></ol></main></body>\n</html>',
      [['Khai báo stylesheet', 'head link[rel~="stylesheet"][href="styles.css"]'], ['Tiêu đề tab', 'head title', 'Lộ trình'], ['Tiêu đề trong main', 'main h1', 'Lộ trình'], ['Hai mục đúng thứ tự', 'main ol li', ['HTML','CSS']]],
      ['Đặt link trong head để tải tệp CSS.', 'Địa chỉ tệp đặt trong href.', 'Dùng ol khi thứ tự HTML rồi CSS có ý nghĩa.']),
  ],
  [
    markup('Mô tả ảnh bài học', 'Chèn ảnh layout.png và mô tả thay thế “Bố cục hai cột”.', '<main>\n</main>', '<main><img src="layout.png" alt="Bố cục hai cột"></main>',
      [['Đúng đường dẫn ảnh', 'main img[src="layout.png"]'], ['Mô tả ảnh', 'main img[alt="Bố cục hai cột"]']],
      ['Dùng img để chèn hình.', 'Đường dẫn thuộc src và mô tả thuộc alt.', 'Kiểm tra img nằm trong main và không cần thẻ đóng.']),
    L,
    markup('Bài viết có liên kết và chú thích', 'Tạo article có h1 “CSS Grid”, figure chứa grid.png với alt “Lưới hai cột” và chú thích “Ví dụ Grid”. Trong nav, thêm liên kết “Đọc ví dụ” trỏ đến figure id="example".', '<nav></nav>\n<main></main>',
      '<nav><a href="#example">Đọc ví dụ</a></nav>\n<main><article><h1>CSS Grid</h1><figure id="example"><img src="grid.png" alt="Lưới hai cột"><figcaption>Ví dụ Grid</figcaption></figure></article></main>',
      [['Điểm đến của liên kết', 'main article figure#example'], ['Liên kết điều hướng', 'nav a[href="#example"]', 'Đọc ví dụ'], ['Tiêu đề bài', 'article h1', 'CSS Grid'], ['Hình và alt', 'figure img[src="grid.png"][alt="Lưới hai cột"]'], ['Chú thích', 'figure figcaption', 'Ví dụ Grid']],
      ['Chọn article làm vùng bài viết.', 'Nhóm img và figcaption bằng figure.', 'So href bắt đầu bằng dấu # với id của figure.']),
  ],
  [
    markup('Gắn nhãn cho ô nhập', 'Tạo nhãn “Tên” nối với ô nhập có id và name là name.', '<form></form>', '<form><label for="name">Tên</label><input id="name" name="name"></form>',
      [['Nhãn liên kết', 'form label[for="name"]', 'Tên'], ['Ô nhập và tên dữ liệu', 'form input#name[name="name"]']],
      ['Label cho người dùng biết cần điền gì.', 'Đặt id trên input và for trên label.', 'Name là tên trường khi gửi dữ liệu.']),
    L,
    markup('Nhóm lựa chọn và mô tả trường', 'Tạo form có fieldset/legend “Hình thức học”, hai radio chung name="mode" với value online và offline, id tương ứng, nhãn “Trực tuyến” và “Tại lớp”. Ô email bắt buộc có nhãn “Email” và aria-describedby trỏ tới p#email-tip có chữ “Dùng email học tập”. Thêm nút gửi “Đăng ký”.', '<form>\n</form>',
      '<form>\n  <fieldset><legend>Hình thức học</legend><input type="radio" id="online" name="mode" value="online"><label for="online">Trực tuyến</label><input type="radio" id="offline" name="mode" value="offline"><label for="offline">Tại lớp</label></fieldset>\n  <label for="email">Email</label><input id="email" name="email" type="email" required aria-describedby="email-tip"><p id="email-tip">Dùng email học tập</p>\n  <button type="submit">Đăng ký</button>\n</form>',
      [['Tên nhóm', 'form fieldset legend', 'Hình thức học'], ['Radio trực tuyến', 'fieldset input#online[type="radio"][name="mode"][value="online"]'], ['Radio tại lớp', 'fieldset input#offline[type="radio"][name="mode"][value="offline"]'], ['Nhãn trực tuyến', 'label[for="online"]', 'Trực tuyến'], ['Nhãn tại lớp', 'label[for="offline"]', 'Tại lớp'], ['Nhãn email', 'label[for="email"]', 'Email'], ['Ô email bắt buộc và có mô tả', 'input#email[type="email"][name="email"][required][aria-describedby="email-tip"]'], ['Nội dung mô tả', 'p#email-tip', 'Dùng email học tập'], ['Nút gửi', 'form button[type="submit"]', 'Đăng ký']],
      ['Dùng fieldset/legend để đặt tên nhóm radio.', 'Hai radio dùng chung name. Mỗi input có một id riêng.', 'Giá trị aria-describedby phải khớp id đoạn mô tả email.']),
  ],
  [
    art('Chọn thẻ theo lớp', 'Đặt nền #cdeee2 cho .note.', '<p class="note">Ghi chú CSS</p><p>Đoạn thường</p>', 'p { padding: 12px; }', '.note { background: #cdeee2; }', ['Nhìn vào class của đoạn cần đổi.', 'Bộ chọn lớp bắt đầu bằng dấu chấm.', 'Giữ nguyên nền của đoạn thứ hai.']),
    L,
    art('Ghi đè trong một vùng', 'Đặt màu chữ thừa kế #164238 trong main. Hai .tag có nền #cdeee2 và padding 12px, riêng .tag trong aside dùng nền #f8bd72.', '<main><p class="tag">Bài học</p><aside><p class="tag">Nhắc lịch</p></aside></main>', '', 'main { color: #164238; }\n.tag { background: #cdeee2; padding: 12px; }\naside .tag { background: #f8bd72; }', ['Color có thể thừa kế từ main.', 'Khai báo lớp chung cho cả hai đoạn.', 'Bộ chọn hậu duệ aside .tag giới hạn quy tắc thứ ba.']),
  ],
  [
    art('Tạo khoảng đệm trong thẻ', 'Thêm padding 18px cho .card.', card, '.card { background: #cdeee2; border: 2px solid #35665a; }', '.card { padding: 18px; }', ['Quan sát khoảng từ nội dung đến viền.', 'Padding tạo khoảng đệm ở bên trong.', 'Một giá trị padding áp dụng cho cả bốn cạnh.']),
    L,
    art('Căn giữa thẻ linh hoạt', 'Giới hạn thẻ bằng width: 100%, max-width: 290px và border-box. Canh giữa ngang, giữ lề dọc 14px.', card, box, '.card { box-sizing: border-box; width: 100%; max-width: 290px; margin: 14px auto; }', ['Đặt kích thước tối đa để thẻ co ở vùng hẹp.', 'Dùng border-box để tính luôn padding và viền.', 'Đặt margin ngang auto để chia đều khoảng trống.']),
  ],
  [
    art('Xếp mục thành hàng', 'Dùng Flexbox cho .cards và đặt gap 10px.', list, tiles, '.cards { display: flex; gap: 10px; }', ['Chọn cha trực tiếp của ba article.', 'Đặt display: flex trên cha.', 'Dùng gap cho khoảng giữa các phần tử.']),
    L,
    art('Lưới hai cột có thẻ nổi bật', 'Dùng Grid với hai cột 2fr và 1fr, gap 12px. Cho thẻ đầu chiếm cả hàng.', list, tiles, '.cards { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; } article:first-child { grid-column: 1 / -1; }', ['Khai báo kích thước cột trên .cards.', 'Đơn vị fr chia phần không gian còn lại.', 'Kéo thẻ đầu từ đường lưới 1 đến đường cuối qua grid-column.']),
  ],
  [
    markup('Thêm viewport cho điện thoại', 'Thêm meta viewport với width=device-width và initial-scale=1.', '<head><title>Lộ trình</title></head>', '<head><title>Lộ trình</title><meta name="viewport" content="width=device-width, initial-scale=1"></head>',
      [['Tên meta viewport', 'head meta[name="viewport"]'], ['Chiều rộng thiết bị', 'head meta[name="viewport"][content*="width=device-width"]'], ['Tỷ lệ ban đầu', 'head meta[name="viewport"][content*="initial-scale=1"]']],
      ['Thẻ meta nằm trong head.', 'Đặt name thành viewport.', 'Dùng dấu phẩy tách hai cấu hình trong content.']),
    L,
    markup('Khai báo ảnh theo độ rộng', 'Dùng picture trong main. Từ 640px tải wide.webp, bên dưới dùng img narrow.webp với alt “Lộ trình học”, width 320 và height 180.', '<main></main>',
      '<main><picture><source media="(min-width: 640px)" srcset="wide.webp"><img src="narrow.webp" width="320" height="180" alt="Lộ trình học"></picture></main>',
      [['Source ở màn rộng', 'main picture source[media="(min-width: 640px)"][srcset="wide.webp"]'], ['Ảnh mặc định', 'picture img[src="narrow.webp"][alt="Lộ trình học"]'], ['Kích thước ảnh', 'picture img[width="320"][height="180"]']],
      ['Picture bao cả source và img.', 'Đặt source trước img, dùng media cho điều kiện.', 'Ghi width và height trên img để có tỉ lệ từ đầu.']),
  ],
  [
    art('Kiểu dùng chung của nút', 'Thêm padding 10px 16px, bo góc 8px và chữ trắng trên nền xanh #184b42 cho .button.', '<button class="button">Lưu tiến độ</button>', '.button { border: 0; font: inherit; }', '.button { padding: 10px 16px; border-radius: 8px; color: white; background: #184b42; }', ['Dùng lớp .button để tái sử dụng.', 'Kích thước đệm dọc ghi trước đệm ngang.', 'Đặt màu chữ và nền bằng hai thuộc tính.']),
    L,
    files('Nút có focus và giảm chuyển động', 'Viết CSS cho .button có transition opacity 150ms; khi focus-visible thêm outline 2px solid #245848; trong prefers-reduced-motion: reduce tắt transition của .button.', 'styles.css',
      '.button { transition: opacity 150ms; }\n.button:focus-visible { outline: 2px solid #245848; }\n@media (prefers-reduced-motion: reduce) { .button { transition: none; } }',
      [['Chuyển tiếp của nút', /\.button\s*\{[^}]*transition\s*:\s*opacity\s+150ms\b/i], ['Viền bàn phím', /\.button:focus-visible\s*\{[^}]*outline\s*:\s*2px\s+solid\s+#245848/i], ['Giảm chuyển động', /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{\s*\.button\s*\{[^}]*transition\s*:\s*none\b/i]],
      ['Chọn thuộc tính opacity cho transition.', 'Dùng :focus-visible để tạo viền khi điều hướng bằng bàn phím.', 'Đặt quy tắc media sau quy tắc thường để nó ghi đè.']),
  ],
  [
    markup('Viết tiêu đề kết quả tìm kiếm', 'Đặt title “Học CSS” và meta description với nội dung “Hướng dẫn CSS cho người mới”.', '<head></head>', '<head><title>Học CSS</title><meta name="description" content="Hướng dẫn CSS cho người mới"></head>',
      [['Tiêu đề tab', 'head title', 'Học CSS'], ['Mô tả', 'head meta[name="description"][content="Hướng dẫn CSS cho người mới"]']],
      ['Đặt title trong head.', 'Description dùng meta có name.', 'Mô tả nằm trong content, không nằm giữa hai thẻ.']),
    markup('Sửa ảnh làm xô bố cục', 'Ảnh ảnh phụ help.webp bên dưới nội dung phải có alt “Bảng phím tắt”, lazy loading, width 400 và height 240.', '<main><h1>Phím tắt</h1><img src="help.webp"></main>', '<main><h1>Phím tắt</h1><img src="help.webp" alt="Bảng phím tắt" loading="lazy" width="400" height="240"></main>',
      [['Mô tả ảnh', 'img[src="help.webp"][alt="Bảng phím tắt"]'], ['Trì hoãn tải ảnh phụ', 'img[loading="lazy"]'], ['Kích thước dự trữ', 'img[width="400"][height="240"]']],
      ['Dùng alt để người đọc biết ảnh minh họa gì.', 'Ảnh phụ có thể dùng loading lazy.', 'Hai thuộc tính kích thước giúp giữ chỗ cho ảnh.']),
    markup('Kiểm tra toàn bộ trang bài học', 'Tạo title “CSS Grid cơ bản”, description “Thực hành CSS Grid”, viewport cho thiết bị, một h1 “CSS Grid”, duy nhất một main. Đặt ảnh minh họa example.webp trong main, alt “Lưới hai cột”, có kích thước 480×280 và tải trì hoãn.', '<!doctype html>\n<html lang="vi"><head></head><body></body></html>', '<!doctype html>\n<html lang="vi"><head><title>CSS Grid cơ bản</title><meta name="description" content="Thực hành CSS Grid"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main><h1>CSS Grid</h1><img src="example.webp" alt="Lưới hai cột" width="480" height="280" loading="lazy"></main></body></html>',
      [['Title', 'head title', 'CSS Grid cơ bản'], ['Description', 'head meta[name="description"][content="Thực hành CSS Grid"]'], ['Viewport', 'head meta[name="viewport"][content*="width=device-width"]'], ['Duy nhất một main', 'main', 1], ['Một h1 đúng nội dung', 'h1', ['CSS Grid']], ['Mô tả hình minh họa', 'main img[src="example.webp"][alt="Lưới hai cột"]'], ['Kích thước và cách tải', 'main img[width="480"][height="280"][loading="lazy"]']],
      ['Kiểm tra head và body riêng.', 'Xác nhận title trên tab và h1 trong trang.', 'Rà soát đủ thuộc tính ảnh bằng trình kiểm tra phần tử.']),
  ],
  [
    markup('Phác thảo hồ sơ', 'Tạo main với h1 “Hồ sơ học tập” và section#projects có h2 “Dự án”.',
      '<main></main>', '<main><h1>Hồ sơ học tập</h1><section id="projects"><h2>Dự án</h2></section></main>',
      [['Tiêu đề hồ sơ', 'main h1', 'Hồ sơ học tập'], ['Mục dự án', 'main section#projects h2', 'Dự án']],
      ['Dùng h1 cho hồ sơ.', 'Dùng h2 cho tiêu đề mục.', 'Gắn id vào section để mục có địa chỉ riêng.']),
    art('Tạo lưới kỹ năng hồ sơ', 'Tạo lưới hai cột bằng nhau, gap 12px. Cho kỹ năng đầu chiếm cả hai cột và có nền #f8bd72.', list, tiles,
      '.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; } article:first-child { grid-column: 1 / -1; background: #f8bd72; }',
      ['Chia lưới bằng hai giá trị 1fr.', 'Điều chỉnh thẻ đầu bằng :first-child.', 'Dùng grid-column để kéo dài thẻ, rồi đổi nền.']),
    markup('Hoàn thiện hồ sơ có điều hướng', 'Dựng header có h1 “Hồ sơ học tập” và nav dẫn đến #projects và #contact. Main gồm hai section tương ứng. Dự án có h2 “Dự án”, article có h3 “Trang giới thiệu”. Liên hệ có h2 “Liên hệ” và liên kết mailto:learn@example.com với nhãn “Gửi email”. Thêm footer “Học mỗi ngày”.',
      '<!-- Dựng hồ sơ từ đầu -->',
      '<header><h1>Hồ sơ học tập</h1><nav><a href="#projects">Dự án</a><a href="#contact">Liên hệ</a></nav></header><main><section id="projects"><h2>Dự án</h2><article><h3>Trang giới thiệu</h3></article></section><section id="contact"><h2>Liên hệ</h2><a href="mailto:learn@example.com">Gửi email</a></section></main><footer>Học mỗi ngày</footer>',
      [['Tiêu đề hồ sơ', 'header h1', 'Hồ sơ học tập'], ['Điều hướng dự án', 'header nav a[href="#projects"]', 'Dự án'], ['Điều hướng liên hệ', 'header nav a[href="#contact"]', 'Liên hệ'], ['Mục dự án', 'main section#projects h2', 'Dự án'], ['Dự án mẫu', '#projects article h3', 'Trang giới thiệu'], ['Mục liên hệ', 'main section#contact h2', 'Liên hệ'], ['Liên kết email', '#contact a[href="mailto:learn@example.com"]', 'Gửi email'], ['Chân trang', 'footer', 'Học mỗi ngày']],
      ['Bắt đầu bằng header, main và footer.', 'Đặt các phần chính trong main và tiêu đề theo cấp.', 'Bấm các liên kết để so href với id và kiểm tra địa chỉ mailto.']),
  ],
];
