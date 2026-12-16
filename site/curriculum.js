export const courses = [
  {
    "id": "html-css",
    "title": "HTML và CSS",
    "short": "HTML / CSS",
    "description": "Bạn sẽ tạo một trang web từ tệp HTML đầu tiên, làm giao diện thích ứng bằng CSS và kiểm tra khả năng dùng bằng bàn phím. Dự án cuối là hồ sơ học tập có hai trang và mã có thể trình bày khi ứng tuyển.",
    "path": [
      [
        "Mất gốc · Bài 01–03",
        "Cài trình soạn thảo, tạo trang, dùng liên kết, ảnh và form."
      ],
      [
        "Intern · Bài 04–07",
        "Đọc cascade, tính box model, triển khai Flexbox, Grid và responsive."
      ],
      [
        "Fresher · Bài 08–10",
        "Dùng component, đo và gỡ lỗi, rồi nghiệm thu hồ sơ học tập."
      ]
    ],
    "lessons": [
      {
        "id": "01",
        "title": "Cài công cụ và mở trang đầu tiên",
        "goal": "Tạo một thư mục dự án, lưu đúng đuôi tệp và sửa được trang bằng DevTools.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Trình duyệt đọc HTML để biết nội dung và cấu trúc, đọc CSS để áp dụng kiểu, rồi vẽ trang. JavaScript sẽ bổ sung hành vi ở giáo trình tiếp theo. Khi mở tệp trực tiếp, thanh địa chỉ có dạng `file://`. Với ứng dụng có mô-đun hoặc gọi API, bạn thường chạy máy chủ phát triển và dùng `http://localhost`."
              },
              {
                "type": "heading",
                "text": "Chuẩn bị trên Windows"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Mở trang tải VS Code trong phần tài liệu tham khảo. Chọn Windows User Installer đúng kiến trúc máy, chạy trình cài đặt, rồi mở VS Code từ Start. Nếu chọn Cursor, tải bản Windows từ trang Cursor, mở bộ cài và dùng File → Open Folder như với VS Code. Bạn chỉ cần một trình soạn thảo."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Trong File Explorer, tạo thư mục `web-study`, bật View → Show → File name extensions. Trong trình soạn thảo, mở cả thư mục rồi tạo tệp `index.html`. Lưu bằng Ctrl+S. Tệp phải kết thúc bằng `.html`."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Nhấp đúp `index.html` trong File Explorer để mở bằng Edge hoặc Chrome. Sau mỗi lần sửa, lưu tệp và nhấn Ctrl+R trong trình duyệt. Hai bài đầu có thể làm ngay với cách này."
              },
              {
                "type": "text",
                "text": "Trong ví dụ, phần mở có dấu góc như `<p>` cho biết loại phần tử; `</p>` kết thúc đoạn văn. Đọc head như phần cấu hình và body như nội dung nhìn thấy. Bạn sẽ đọc từng thẻ ở trang tiếp theo."
              },
              {
                "type": "code",
                "label": "index.html",
                "text": "<!doctype html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Sổ học web</title>\n</head>\n<body>\n  <h1>Trang đầu tiên</h1>\n  <p>Hôm nay tôi đã mở được một trang HTML.</p>\n</body>\n</html>"
              },
              {
                "type": "text",
                "text": "`doctype` đưa trình duyệt vào chế độ chuẩn. `lang` cho biết ngôn ngữ trang. `charset` giúp đọc đúng dấu tiếng Việt. `title` hiển thị trên tab, còn `h1` hiển thị trong nội dung."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc từng phần của trang HTML"
              },
              {
                "type": "text",
                "text": "Trong `<p>Hôm nay tôi đã mở được một trang HTML.</p>`, `<p>` mở một đoạn văn, câu ở giữa là nội dung, `</p>` đóng đoạn. Toàn bộ cụm đó là một phần tử. Ở `<html lang=\"vi\">`, `lang` là tên thuộc tính và `vi` là giá trị. HTML cho trình duyệt biết nội dung nào là tiêu đề, đoạn văn hoặc thành phần khác."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`<!doctype html>`",
                    "Khai báo tài liệu HTML hiện đại để trình duyệt dùng chế độ chuẩn. Viết ở đầu tệp."
                  ],
                  [
                    "`<html lang=\"vi\">`",
                    "Phần tử gốc bọc toàn trang. Trình đọc màn hình dùng `lang` để biết ngôn ngữ đọc."
                  ],
                  [
                    "`<head>` và `<meta>`",
                    "Head giữ thông tin cấu hình. `charset=\"utf-8\"` giúp đọc chữ Việt. `name=\"viewport\"` thiết lập vùng hiển thị cho thiết bị di động. Meta là phần tử rỗng."
                  ],
                  [
                    "`<title>` và `<body>`",
                    "Title nằm trong head và đặt chữ trên tab. Body chứa nội dung được trình duyệt vẽ vào vùng trang."
                  ],
                  [
                    "`<h1>` và `<p>`",
                    "H1 là tiêu đề chính. P là đoạn văn. Cỡ chữ và khoảng cách ban đầu đến từ kiểu mặc định của trình duyệt."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-01.webp",
                "caption": "Ảnh chụp trang đầu tiên. Tên tài liệu là “Sổ học web”, còn chữ lớn trong nội dung là “Trang đầu tiên”. Hai giá trị đến từ hai dòng HTML khác nhau.",
                "width": 1424,
                "height": 261
              },
              {
                "type": "heading",
                "text": "Theo dõi một thay đổi từ tệp đến trang"
              },
              {
                "type": "text",
                "text": "Trong source, đổi riêng nội dung `<p>` thành “Tôi đang học cấu trúc HTML”. Lưu, tải lại và xem dòng bên dưới h1. Nếu chữ trên tab cũng đổi, kiểm tra bạn có sửa nhầm `title` hay đang mở một bản tệp khác. Trong Elements, mở mũi tên bên cạnh `body` để thấy `h1` và `p` là hai phần tử cùng cấp."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra bằng DevTools"
              },
              {
                "type": "text",
                "text": "Nhấn F12 hoặc Ctrl+Shift+I. Trong Elements, dùng công cụ Select an element để chọn tiêu đề. Sửa thử nội dung ngay trong cây phần tử và tải lại trang. Thay đổi này chỉ tồn tại trên trang đang mở. Muốn giữ thay đổi, sửa `index.html` rồi lưu."
              },
              {
                "type": "text",
                "text": "Thư mục đang mở quyết định nơi bạn tạo tệp. Khi có nhiều bản `index.html`, đối chiếu đường dẫn ở thanh địa chỉ và đường dẫn tệp trong trình soạn thảo. Nếu trình duyệt hiện mã thô, kiểm tra đuôi tệp và cách mở."
              },
              {
                "type": "heading",
                "text": "Dùng terminal khi cần máy chủ cục bộ"
              },
              {
                "type": "text",
                "text": "Mở Terminal → New Terminal trong thư mục dự án. `Get-Location` hiển thị thư mục hiện hành, `Get-ChildItem` liệt kê tệp. Với trang tĩnh, đuôi tệp và thao tác lưu là đủ. Từ bài JavaScript dùng module, bạn có thể mở một terminal trong đúng thư mục và dùng `npx.cmd serve .` sau khi đã cài Node.js. Dừng máy chủ bằng Ctrl+C."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Đổi chữ trên tab thành “Hồ sơ thực tập” và tiêu đề trong trang thành tên của bạn.",
            "Sửa nội dung `<title>` và `<h1>` tương ứng. Lưu rồi tải lại để kiểm tra hai vị trí."
          ],
          [
            "Giữ nguyên tiêu đề trong tệp, đổi tạm bằng DevTools và dự đoán sau khi tải lại.",
            "Trình duyệt đọc lại tệp nên tiêu đề trở về giá trị đã lưu."
          ],
          [
            "Trong terminal, xác nhận `index.html` nằm trong đúng thư mục đang làm việc.",
            "Chạy `Get-Location` rồi `Get-ChildItem -Name`. Kết quả cần có thư mục dự án và tên `index.html`."
          ],
          [
            "Thêm một đoạn văn thứ hai vào trang và chỉ đúng thẻ mở, nội dung, thẻ đóng của đoạn vừa thêm.",
            "Dán `<p>Đây là đoạn thứ hai.</p>` sau đoạn đầu và trước `</body>`. Thẻ mở là `<p>`, nội dung là câu ở giữa, thẻ đóng là `</p>`. Tải lại để thấy hai đoạn."
          ]
        ]
      },
      {
        "id": "02",
        "title": "HTML ngữ nghĩa liên kết và hình ảnh",
        "goal": "Dùng phần tử phù hợp với vai trò nội dung và mở đúng liên kết, ảnh cục bộ.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Phần tử gồm thẻ mở, nội dung và thường có thẻ đóng. Thuộc tính như `href` bổ sung thông tin cho thẻ mở. `img` là phần tử rỗng nên không có thẻ đóng. Khi lồng thẻ, đóng thẻ con trước. Dùng `strong` cho nội dung quan trọng, `em` cho nhấn giọng, `ul` cho danh sách và `ol` cho danh sách theo thứ tự."
              },
              {
                "type": "text",
                "text": "`header`, `nav`, `main`, `section`, `article` và `footer` mô tả vùng nội dung. Với trang đơn, dùng một `main` cho nội dung chính và một `h1` làm tiêu đề trang. Dùng `h2` cho mục con, `h3` khi chia nhỏ mục `h2`. `div` và `span` phù hợp khi cần nhóm chung để tạo kiểu."
              },
              {
                "type": "text",
                "text": "Trước khi dán, xem `<a href=\"#plans\">Kế hoạch</a>`: a là liên kết, href là đích và “Kế hoạch” là chữ người dùng bấm. Dấu # trỏ đến id trên cùng một trang."
              },
              {
                "type": "code",
                "label": "Thay nội dung trong body của index.html",
                "text": "<header>\n  <p>Sổ học web</p>\n  <nav aria-label=\"Điều hướng chính\">\n    <a href=\"#plans\">Kế hoạch</a>\n    <a href=\"about.html\">Giới thiệu</a>\n  </nav>\n</header>\n<main>\n  <h1>Hồ sơ thực tập</h1>\n  <section id=\"plans\">\n    <h2>Kế hoạch tuần này</h2>\n    <ul><li>Hoàn thành trang HTML đầu tiên</li></ul>\n    <figure>\n      <img src=\"images/setup.jpg\" alt=\"Bàn có laptop và sổ tay\"\n           width=\"640\" height=\"360\">\n      <figcaption>Góc học lập trình</figcaption>\n    </figure>\n  </section>\n</main>\n<footer><p>Hồ sơ của Minh</p></footer>"
              },
              {
                "type": "text",
                "text": "Tạo `about.html` từ khung ở bài 1. Thêm ảnh của bạn tại `images/setup.jpg` và sửa `alt`, `width`, `height` theo ảnh thật. Đường dẫn tương đối tính từ tệp HTML đang mở. `#plans` tìm phần tử có `id=\"plans\"` trên trang hiện tại. URL tuyệt đối như `https://example.com/` tự chỉ ra giao thức và máy chủ."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Phân biệt thẻ cấu trúc và thẻ nội dung"
              },
              {
                "type": "text",
                "text": "Chọn thẻ theo việc nó mô tả. Nếu một tiêu đề đang quá to, giữ cấp tiêu đề phù hợp rồi chỉnh cỡ chữ bằng CSS. Ví dụ, mục “Kế hoạch tuần này” nằm dưới tên trang nên dùng `h2`."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`header`, `nav`, `main`, `footer`",
                    "Header giới thiệu trang; nav nhóm các liên kết điều hướng chính; main chứa nội dung chính; footer chứa thông tin cuối trang."
                  ],
                  [
                    "`section` và `article`",
                    "Section nhóm một chủ đề thường có tiêu đề. Article phù hợp với đơn vị có thể đọc riêng, như bài viết hoặc thẻ dự án."
                  ],
                  [
                    "`h1` đến `h6`, `strong`, `em`",
                    "H1–H6 thể hiện cấp đề mục. Strong thể hiện tầm quan trọng. Em nhấn giọng trong câu."
                  ],
                  [
                    "`a`, `href`, `id`",
                    "A là liên kết. `href=\"about.html\"` mở tệp cùng thư mục. `href=\"#plans\"` đến phần tử mang `id=\"plans\"`. Mỗi id nên duy nhất trên trang."
                  ],
                  [
                    "`ul`, `ol`, `li`",
                    "UL đánh dấu danh sách không có thứ tự; OL đánh số; mỗi dòng là LI."
                  ],
                  [
                    "`figure`, `img`, `figcaption`",
                    "Figure nhóm tư liệu và chú thích. Img lấy tệp qua src và mô tả bằng alt. Figcaption là chú thích hiện trên trang."
                  ],
                  [
                    "`table`, `caption`, `thead`, `tbody`, `tr`, `th`, `td`",
                    "Bảng, tên bảng, phần đầu, phần thân, hàng, ô tiêu đề và ô dữ liệu. `scope=\"col\"` gắn ô tiêu đề với cột."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-02.webp",
                "caption": "Ảnh chụp phần điều hướng, tiêu đề, danh sách và bảng. Dấu chấm đầu dòng đến từ ul/li, còn chữ đậm trong hàng đầu bảng đến từ th.",
                "width": 1424,
                "height": 502
              },
              {
                "type": "heading",
                "text": "Nhận diện một số thẻ gặp thêm"
              },
              {
                "type": "text",
                "text": "`div` nhóm theo khối và `span` nhóm một đoạn inline khi chưa có thẻ ngữ nghĩa phù hợp. `br` ngắt dòng trong nội dung như địa chỉ, còn các đoạn độc lập dùng `p`. `code` đánh dấu mã ngắn, `pre` giữ khoảng trắng và xuống dòng. Ảnh cần đường dẫn đúng; audio/video có thể thêm `controls` và video có phụ đề qua `track`."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Chọn phần tử theo hành vi"
              },
              {
                "type": "text",
                "text": "`a` dẫn sang địa chỉ hoặc vị trí khác. `button` thực hiện hành động, chẳng hạn mở bộ lọc. Hai phần tử có cách dùng bàn phím và ngữ nghĩa sẵn có. Thử Tab để đi qua liên kết và Enter để mở. Trình đọc màn hình có thể dùng cấu trúc tiêu đề và vùng để đi nhanh."
              },
              {
                "type": "text",
                "text": "Với ảnh chứa thông tin, `alt` nên mô tả phần thông tin ảnh đóng góp. Với ảnh thuần trang trí, dùng `alt=\"\"` để bỏ qua. Ảnh có cả chú thích và văn bản thay thế nên tránh lặp nguyên câu. Khai báo kích thước giúp trình duyệt chừa chỗ trước khi ảnh tải. Nếu ảnh lỗi, kiểm tra đúng tên, đuôi và chữ hoa thường."
              },
              {
                "type": "heading",
                "text": "Dữ liệu dạng bảng"
              },
              {
                "type": "text",
                "text": "Dùng bảng khi cần đối chiếu theo hàng và cột. `caption` mô tả bảng, `th scope=\"col\"` đánh dấu tiêu đề cột. Trong CSS sau này có thể bọc bảng bằng phần tử cuộn ngang nếu bảng rộng."
              },
              {
                "type": "code",
                "label": "Một bảng tiến độ",
                "text": "<table>\n  <caption>Tiến độ học</caption>\n  <thead>\n    <tr><th scope=\"col\">Bài</th><th scope=\"col\">Điểm</th></tr>\n  </thead>\n  <tbody><tr><td>HTML</td><td>8</td></tr></tbody>\n</table>"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm liên kết “Lên đầu” từ footer về header.",
            "Đặt `id=\"top\"` ở header, dùng `<a href=\"#top\">Lên đầu</a>` trong footer."
          ],
          [
            "Sửa đường dẫn ảnh nếu chuyển `index.html` vào thư mục `pages`, còn `images` giữ ở thư mục gốc.",
            "Dùng `../images/setup.jpg`. `..` đi lên thư mục cha."
          ],
          [
            "Thêm hàng JavaScript với điểm 9 và mở trang bằng bàn phím để kiểm tra các liên kết.",
            "Thêm `<tr><td>JavaScript</td><td>9</td></tr>` trong tbody. Tab phải đến đúng liên kết có focus."
          ],
          [
            "Đổi danh sách “Kế hoạch tuần này” sang danh sách có thứ tự và thêm mục “Đọc CSS”.",
            "Thay `ul` bằng `ol` ở cả thẻ mở và thẻ đóng. Thêm `<li>Đọc CSS</li>` vào bên trong. Trình duyệt sẽ đánh số các mục."
          ]
        ]
      },
      {
        "id": "03",
        "title": "Biểu mẫu và khả năng tiếp cận",
        "goal": "Viết form có nhãn, kiểm soát dữ liệu cơ bản và thao tác được bằng bàn phím.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`form` gom các trường nhập liệu và gửi chúng khi bấm nút submit. Trên form đơn giản, trình duyệt gửi cặp `name=value` của các trường hợp lệ để gửi. Trường thiếu `name` hoặc bị `disabled` sẽ không gửi. Radio dùng chung `name` để chọn đúng một giá trị. Checkbox bỏ chọn thường không gửi khóa của nó."
              },
              {
                "type": "text",
                "text": "Nối `label[for]` với `input[id]` để người dùng bấm nhãn và để công nghệ hỗ trợ đọc tên trường. `placeholder` có thể gợi ý định dạng. Giữ nhãn hiển thị cả sau khi người dùng đã nhập. Dùng `fieldset` và `legend` cho nhóm có cùng câu hỏi."
              },
              {
                "type": "text",
                "text": "Trước khi chạy, đọc cặp `<label for=\"email\">` và `<input id=\"email\">`. Chúng nối nhãn với ô nhập; thuộc tính name mới là khóa sẽ được gửi."
              },
              {
                "type": "code",
                "label": "Chèn vào main của index.html",
                "text": "<form method=\"get\">\n  <p>\n    <label for=\"email\">Email đăng ký</label>\n    <input id=\"email\" name=\"email\" type=\"email\"\n           autocomplete=\"email\" required>\n  </p>\n  <fieldset>\n    <legend>Thời gian học</legend>\n    <label>\n      <input type=\"radio\" name=\"slot\" value=\"morning\" required>\n      Sáng\n    </label>\n    <label>\n      <input type=\"radio\" name=\"slot\" value=\"evening\"> Tối\n    </label>\n  </fieldset>\n  <p><button type=\"submit\">Gửi đăng ký</button></p>\n</form>"
              },
              {
                "type": "text",
                "text": "Thử để trống, nhập email sai dạng, rồi thử `minh@example.com` và chọn Sáng. Khi gửi thành công từ trang cục bộ, trình duyệt điều hướng về cùng trang và gắn tham số vào URL. GET phù hợp với bộ lọc hoặc tìm kiếm. Dữ liệu đăng ký thật thường gửi POST qua HTTPS tới máy chủ. Form trên chỉ giúp quan sát hành vi của trình duyệt."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc thẻ form từ nhãn đến dữ liệu gửi đi"
              },
              {
                "type": "text",
                "text": "Một form trả lời ba việc. Người dùng nhìn thấy trường nào, trình duyệt kiểm tra được gì, và khóa nào xuất hiện khi gửi. Ví dụ `id=\"email\"` nối nhãn với input, còn `name=\"email\"` tạo khóa email trong dữ liệu."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`form`, `action`, `method`",
                    "Form gom trường. Action chọn địa chỉ nhận, bỏ action thì dùng URL tài liệu hiện tại. Method chọn GET hay POST."
                  ],
                  [
                    "`label for` và `input id`",
                    "Hai giá trị trùng nhau nối nhãn với trường. Bấm chữ “Email đăng ký” có thể đưa focus vào input."
                  ],
                  [
                    "`input type`, `name`, `value`",
                    "Type chọn loại trường. Name là khóa. Value là giá trị, như `slot=evening` từ radio đã chọn."
                  ],
                  [
                    "`required` và `autocomplete`",
                    "Required báo cần giá trị. Autocomplete gợi trình duyệt điền thông tin quen thuộc."
                  ],
                  [
                    "`fieldset`, `legend`, radio và checkbox",
                    "Fieldset gom nhóm. Legend gọi tên nhóm. Radio chung name cho một lựa chọn. Checkbox bật/tắt từng mục."
                  ],
                  [
                    "`button`, `textarea`, `select`, `option`",
                    "Button thực hiện hành động; textarea nhập nhiều dòng; select hiển thị danh sách lựa chọn; option là từng giá trị."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-03.webp",
                "caption": "Ảnh form trong trình duyệt khi thiếu email và sau khi nhập hợp lệ. Viền focus cho biết trường đang nhận phím. GET dùng name làm khóa trong tham số.",
                "width": 1424,
                "height": 462
              },
              {
                "type": "heading",
                "text": "Tự kiểm bằng một lựa chọn mới"
              },
              {
                "type": "text",
                "text": "Thêm đoạn dưới vào form, chọn “Tối” ở radio rồi chọn “HTML” ở danh sách. Sau khi gửi GET, đọc từng cặp khóa và giá trị trên URL, chẳng hạn `slot=evening&topic=html`."
              },
              {
                "type": "code",
                "label": "Đặt trước nút Gửi đăng ký",
                "text": "<label for=\"topic\">Chủ đề</label>\n<select id=\"topic\" name=\"topic\">\n  <option value=\"html\">HTML</option>\n  <option value=\"css\">CSS</option>\n</select>"
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra trạng thái và phản hồi"
              },
              {
                "type": "text",
                "text": "`required`, `min`, `max`, `minlength` và `type` phù hợp giúp báo lỗi sớm. Máy chủ vẫn cần kiểm tra quyền và dữ liệu trước khi lưu. Khi tạo thông báo tùy chỉnh bằng JavaScript, đặt thông báo gần trường, liên kết bằng `aria-describedby`, và dùng `aria-invalid=\"true\"` khi trường đang lỗi. Cập nhật hoặc gỡ trạng thái lỗi khi người dùng sửa xong."
              },
              {
                "type": "text",
                "text": "Chọn Tab và Shift+Tab để đi xuôi hoặc ngược. Dùng phím mũi tên để đổi radio. Để focus có viền dễ thấy. Tên nút cần nói được hành động, chẳng hạn “Gửi đăng ký”. Với nút phụ trong form, thêm `type=\"button\"` để tránh gửi ngoài ý muốn."
              },
              {
                "type": "code",
                "label": "Thêm trường mục tiêu vào form",
                "text": "<label for=\"goal\">Mục tiêu</label>\n<textarea id=\"goal\" name=\"goal\" rows=\"3\"\n          aria-describedby=\"goal-help\"></textarea>\n<p id=\"goal-help\">Ví dụ HTML và CSS cơ bản.</p>"
              },
              {
                "type": "text",
                "text": "Với trình kiểm tra accessibility của DevTools, chọn trường và tìm tên truy cập của nó. Sau đó thử thao tác trên trang bằng bàn phím. Công cụ tự động hỗ trợ phát hiện vấn đề, còn việc hoàn thành luồng bằng Tab cho biết form có thật sự dùng được."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm trường tên bắt buộc với tối thiểu hai ký tự. Thử nhập một ký tự.",
            "Dùng `<label for=\"name\">Tên</label>` và `<input id=\"name\" name=\"name\" minlength=\"2\" required>`."
          ],
          [
            "Đổi nhãn “Tối” thành “Buổi tối”. Giữ nguyên giá trị gửi là `evening`.",
            "Sửa phần chữ sau `input`. Giữ `name=\"slot\" value=\"evening\"`."
          ],
          [
            "Tìm hai cách dự đoán trường `goal` sẽ xuất hiện trong URL khi gửi.",
            "Đọc thuộc tính `name=\"goal\"`, rồi gửi bằng GET và quan sát tham số `goal` với giá trị đã mã hóa."
          ],
          [
            "Thêm lựa chọn CSS và gửi form. Giá trị nào có mặt trên URL và nhãn nhìn thấy là gì?",
            "Với `<option value=\"css\">CSS</option>`, người dùng thấy “CSS”, còn dữ liệu gửi có `topic=css`."
          ]
        ]
      },
      {
        "id": "04",
        "title": "CSS selector cascade và kế thừa",
        "goal": "Nối stylesheet và giải thích vì sao trình duyệt chọn một giá trị CSS.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Đặt `<link rel=\"stylesheet\" href=\"styles.css\">` trong head. Quy tắc CSS gồm selector, cặp thuộc tính và giá trị. Selector `.note` chọn class, `#intro` chọn id, `p` chọn theo thẻ. `nav a` chọn liên kết bên trong nav, `nav > a` chỉ chọn con trực tiếp. `:hover` và `:focus-visible` chọn trạng thái, còn `::before` tạo phần tử giả."
              },
              {
                "type": "text",
                "text": "Cascade xét nguồn, mức ưu tiên, layer nếu có, specificity và thứ tự trong các khai báo đủ điều kiện. Với ba rule bình thường cùng stylesheet và không có layer, id mạnh hơn class, class mạnh hơn tên thẻ. Khi specificity bằng nhau, rule nằm sau thắng. Kiểu inline bình thường thường thắng các rule author bình thường. `!important` đổi mức ưu tiên nên giữ cho trường hợp thật sự cần."
              },
              {
                "type": "code",
                "label": "HTML dùng để thử",
                "text": "<p id=\"intro\" class=\"note\">Ôn selector bằng DevTools</p>\n<p class=\"note\">Đoạn thứ hai</p>"
              },
              {
                "type": "code",
                "label": "styles.css",
                "text": "body { color: #0f172a; font-family: system-ui, sans-serif; }\np { color: #334155; }\n.note { color: #0369a1; }\n#intro { color: #9f1239; }\n.note { color: #047857; }\na:focus-visible { outline: 3px solid #0369a1; }"
              },
              {
                "type": "text",
                "text": "Đoạn đầu có màu `#9f1239`, đoạn thứ hai có màu `#047857`. Font đến từ body qua kế thừa. Nhiều thuộc tính chữ có thể kế thừa. `margin`, `padding` và `border` thường không kế thừa. Giá trị `inherit` ép lấy giá trị từ phần tử cha."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc một quy tắc CSS từ trái sang phải"
              },
              {
                "type": "text",
                "text": "Trong `.note { color: #047857; }`, `.note` là bộ chọn, `color` là thuộc tính, `#047857` là giá trị. Cặp `color: #047857` là một khai báo. Cặp ngoặc nhọn bọc nhóm khai báo. Chấm phẩy phân tách khai báo. Dấu chấm trước `note` là cú pháp chọn class của CSS; HTML viết `class=\"note\"`."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`link rel=\"stylesheet\"` và `href`",
                    "Link nằm trong head. Rel xác định đây là stylesheet. Href trỏ từ HTML sang tệp CSS."
                  ],
                  [
                    "`p`, `.note`, `#intro`",
                    "Lần lượt chọn theo tên thẻ, class và id. Class có thể gắn cho nhiều phần tử."
                  ],
                  [
                    "`nav a` và `nav > a`",
                    "Bộ chọn thứ nhất áp cho liên kết lồng ở mọi độ sâu. Dấu `>` giới hạn vào liên kết con trực tiếp."
                  ],
                  [
                    "`color`, `font-family`, `var()`",
                    "Color đổi màu chữ. Font-family chọn font theo thứ tự. Var đọc biến CSS như `--ink`."
                  ],
                  [
                    "`:focus-visible` và `::before`",
                    "Dấu `:` chọn trạng thái của phần tử. Dấu `::` chọn phần tử giả. Before thường cần `content` để tạo nội dung hiển thị."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-04.webp",
                "caption": "Ảnh hai đoạn trong trình duyệt. Dòng đầu lấy màu từ #intro. Dòng sau lấy màu từ quy tắc .note ở cuối tệp.",
                "width": 1424,
                "height": 219
              },
              {
                "type": "heading",
                "text": "Đổi một yếu tố mỗi lần khi debug"
              },
              {
                "type": "text",
                "text": "Giữ nguyên HTML và mở Elements → Styles. Chọn `p#intro`, bỏ dấu chọn cạnh `color` trong rule `#intro`. Dòng đầu đổi sang xanh lá như dòng sau. Bật lại để thấy rule id thắng. Khi `styles.css` ở thư mục `css`, thử đổi HTML thành `href=\"css/styles.css\"`; nhìn Network từ một lần tải lại."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo dấu quy tắc trong trình duyệt"
              },
              {
                "type": "text",
                "text": "Chọn đoạn đầu trong Elements → Styles. Khai báo bị gạch là khai báo đang thua. Trong Computed, mở thuộc tính `color` để thấy nguồn. Nếu toàn bộ stylesheet biến mất khỏi Styles, kiểm tra đường dẫn `href` và tab Network. Lỗi cú pháp có thể làm trình duyệt bỏ qua khai báo liên quan."
              },
              {
                "type": "heading",
                "text": "Đặt tên và dùng biến CSS"
              },
              {
                "type": "text",
                "text": "Class như `.card`, `.card-title` và `.card--featured` thể hiện vai trò. Hạn chế chuỗi selector sâu để các thành phần dễ tái sử dụng. Đặt giá trị dùng chung ở `:root`. Biến có thể được ghi đè trên một vùng giao diện."
              },
              {
                "type": "code",
                "label": "Một bộ màu nhỏ",
                "text": ":root {\n  --ink: #0f172a;\n  --link: #0369a1;\n  --space: 1rem;\n}\nbody { color: var(--ink); }\na { color: var(--link); }\narticle { padding: var(--space); }"
              },
              {
                "type": "text",
                "text": "Dùng màu chữ và nền có độ tương phản phù hợp. Khi truyền đạt trạng thái lỗi hoặc hoàn thành, thêm chữ hoặc biểu tượng có nhãn để người đọc nhận ra ngay cả khi khó phân biệt màu."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Xóa rule `#intro`. Dự đoán màu cả hai đoạn.",
            "Cả hai có màu `#047857` vì rule `.note` cuối thắng."
          ],
          [
            "Viết selector chỉ áp dụng cho liên kết con trực tiếp của `nav`.",
            "Dùng `nav > a`. Đặt chỗ sau rule tổng quát nếu cần xem cascade của các rule khác."
          ],
          [
            "Đổi mọi liên kết sang màu `#7c2d12` qua một lần chỉnh biến.",
            "Đổi `--link: #7c2d12;` trong `:root`. Các rule dùng `var(--link)` cập nhật theo."
          ],
          [
            "Hai rule `.note` cùng khai báo `color`, nhưng một rule còn đặt `font-weight: 700`. Dòng sau chỉ đổi màu. Chữ đậm có mất không?",
            "Chữ vẫn đậm. Cascade quyết định từng thuộc tính, nên màu dùng rule cuối còn font-weight vẫn do rule đặt nó cung cấp."
          ]
        ]
      },
      {
        "id": "05",
        "title": "Box model kích thước và luồng",
        "goal": "Tính được bề rộng hộp và xử lý tràn nội dung thường gặp.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Mỗi phần tử có content, padding phía trong, border và margin phía ngoài. Với `box-sizing: content-box`, `width` đo content. Với `border-box`, `width` tính cả padding và border. Margin vẫn nằm ngoài. Hai margin dọc trong luồng block có thể gộp trong một số trường hợp. `gap` dùng cho khoảng cách giữa các phần tử trong Flexbox hoặc Grid."
              },
              {
                "type": "image",
                "src": "media/box.webp",
                "caption": "Với width 240px, padding mỗi bên 16px và border mỗi bên 2px, content-box tạo hộp rộng 276px còn border-box giữ ở 240px.",
                "width": 1400,
                "height": 360
              },
              {
                "type": "text",
                "text": "Phần tử block thường bắt đầu dòng mới. Inline đi cùng dòng chữ, với kích thước theo nội dung và quy tắc dòng. `inline-block` giữ luồng inline nhưng nhận width và height. `display: none` gỡ hộp khỏi bố cục. `visibility: hidden` giữ chỗ đã chiếm."
              },
              {
                "type": "code",
                "label": "Thêm vào styles.css rồi gán class card cho article",
                "text": "*, *::before, *::after { box-sizing: border-box; }\n.card {\n  width: 100%;\n  max-width: 28rem;\n  margin: 1rem auto;\n  padding: 1rem;\n  border: 2px solid #94a3b8;\n  overflow-wrap: anywhere;\n}\nimg { max-width: 100%; height: auto; }"
              },
              {
                "type": "text",
                "text": "`px` thuận tiện cho viền. `rem` dựa vào cỡ chữ gốc, hữu ích với khoảng cách và chữ. `em` thường dựa vào cỡ chữ của phần tử, riêng `font-size` dùng cỡ chữ được kế thừa. Phần trăm phụ thuộc thuộc tính đang dùng. Với `width` trong bố cục block thông thường, nó dựa trên chiều rộng vùng chứa."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc số đo trong Box Model của DevTools"
              },
              {
                "type": "text",
                "text": "Chọn `.card` trong Elements. Trong Computed hoặc Layout, nhìn bốn vùng từ ngoài vào là margin, border, padding, content. Viền nhìn thấy nằm ở border. Padding tạo khoảng đệm giữa chữ và viền. Margin dành khoảng trống bên ngoài viền."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`width` và `max-width`",
                    "Width đặt bề rộng mong muốn; max-width đặt trần. `width: 100%; max-width: 28rem` co theo cha rồi dừng ở trần."
                  ],
                  [
                    "`padding: 8px 16px`",
                    "Hai giá trị lần lượt áp cho trên/dưới và trái/phải. Với bốn giá trị, thứ tự là trên, phải, dưới, trái."
                  ],
                  [
                    "`margin: 1rem auto`",
                    "Lề dọc 1rem, lề ngang tự chia nếu hộp block có chỗ dư phù hợp. `gap` tạo khoảng giữa item trong Grid/Flex."
                  ],
                  [
                    "`content-box` và `border-box`",
                    "Content-box đặt width cho nội dung. Border-box tính chung nội dung, padding, border. Margin ở ngoài cả hai."
                  ],
                  [
                    "`position: relative` và `absolute`",
                    "Relative giữ chỗ và làm mốc định vị. Absolute bỏ chỗ trong luồng, đặt theo mốc bằng top/right hoặc inset."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-05.webp",
                "caption": "Ảnh hai hộp dùng cùng width, padding và border. Thước đo từ trình duyệt hiện 276 px cho content-box và 240 px cho border-box.",
                "width": 1424,
                "height": 248
              },
              {
                "type": "heading",
                "text": "Tái tạo phép đo"
              },
              {
                "type": "text",
                "text": "Dùng một thẻ `<article class=\"card\">Hồ sơ học tập</article>`. Tạm đặt width 240px, padding 16px và border 2px. Trong Console khi đang chọn phần tử, chạy `$0.getBoundingClientRect().width` để lấy bề rộng border box. Lần lượt đổi box-sizing trong Styles rồi đọc kết quả. Nếu viewport hẹp, giữ đủ chỗ để hộp thử không bị ràng buộc khác."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Khi nào dùng position"
              },
              {
                "type": "text",
                "text": "`position: relative` giữ chỗ trong luồng và có thể làm mốc cho con `absolute`. Con `absolute` được đưa ra khỏi luồng và thường định vị theo tổ tiên được định vị gần nhất. `fixed` thường bám viewport. `sticky` giữ luồng rồi bám tại ngưỡng đặt bằng `top` khi vùng cuộn phù hợp cho phép."
              },
              {
                "type": "code",
                "label": "Gắn nhãn vào góc thẻ",
                "text": ".card { position: relative; padding-top: 3rem; }\n.card-badge {\n  position: absolute;\n  inset-block-start: .5rem;\n  inset-inline-end: .5rem;\n}"
              },
              {
                "type": "text",
                "text": "`z-index` so thứ tự lớp trong cùng stacking context. Nhiều thuộc tính, ví dụ `transform`, có thể tạo context riêng. Nếu popup vẫn nằm dưới lớp khác dù số lớn, kiểm tra các context tổ tiên. Khi chữ tràn, dùng DevTools xem Box Model, thử bỏ kích thước cứng và kiểm tra chuỗi dài hoặc ảnh lớn."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tính chiều rộng gồm border với `width: 200px; padding: 12px; border: 1px solid` ở hai chế độ.",
            "Content-box cho `200 + 24 + 2 = 226px`. Border-box cho 200px."
          ],
          [
            "Giữ thẻ tối đa 320px, co được trên màn hình hẹp và căn giữa.",
            "Đặt `width: 100%; max-width: 320px; margin-inline: auto;` với border-box."
          ],
          [
            "Gắn `.card-badge` vào góc dưới bên phải trong bố cục tiếng Việt.",
            "Đặt `inset-block-start: auto; inset-block-end: .5rem; inset-inline-end: .5rem;`."
          ],
          [
            "Với `box-sizing: border-box`, width 240px, padding ngang 20px mỗi bên và border 2px mỗi bên, content rộng bao nhiêu?",
            "`240 - 2 * 20 - 2 * 2 = 196` px. Bề rộng nhìn từ viền trái đến viền phải vẫn là 240px."
          ]
        ]
      },
      {
        "id": "06",
        "title": "Flexbox và Grid",
        "goal": "Chọn đúng bố cục và dựng danh sách thẻ thay đổi theo bề rộng.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Flexbox sắp phần tử theo một trục chính tại một thời điểm. Với `flex-direction: row`, `justify-content` phân phối khoảng trống ngang và `align-items` căn theo trục dọc trong lối viết tiếng Việt. `flex-wrap: wrap` cho phép xuống dòng. `flex: 1 1 14rem` lần lượt đặt grow, shrink, basis. Trẻ có chữ dài trong Flex có thể cần `min-width: 0`."
              },
              {
                "type": "text",
                "text": "Grid mô tả hàng và cột cùng lúc. `fr` chia phần không gian còn lại. `repeat(3, 1fr)` tạo ba cột thường bằng nhau khi nội dung cho phép. `minmax(0, 1fr)` cho phép track co dưới kích cỡ tối thiểu tự động, còn nội dung dài vẫn cần xử lý tràn."
              },
              {
                "type": "image",
                "src": "media/layout.webp",
                "caption": "Flex căn các nút trên trục chính, còn Grid giữ các thẻ theo hàng và cột.",
                "width": 1400,
                "height": 365
              },
              {
                "type": "code",
                "label": "Một thanh thao tác và lưới thẻ",
                "text": ".toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: .75rem;\n}\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 1rem;\n}"
              },
              {
                "type": "text",
                "text": "Tạo `.toolbar` chứa tiêu đề và liên kết. Tạo `.cards` chứa ít nhất bốn `article`. Bật lớp phủ Flex hoặc Grid trong DevTools và kéo cửa sổ. `auto-fit` gập track trống để track có nội dung giãn ra. `min(100%, 14rem)` giúp track vừa cả vùng chứa hẹp hơn 14rem."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Xác định phần tử cha và item trước khi viết CSS"
              },
              {
                "type": "text",
                "text": "Khai báo `display: flex` hoặc `display: grid` trên phần tử cha. Mỗi con trực tiếp trở thành item. Một thẻ có thể vừa là item của Grid, vừa là cha Flex để sắp nội dung bên trong nó."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`display: flex`, `flex-direction`",
                    "Bật Flexbox và đặt trục chính. `row` đi ngang trong ví dụ, `column` đi dọc."
                  ],
                  [
                    "`justify-content`, `align-items`",
                    "Căn hoặc phân bố theo trục chính và trục phụ. Khi đổi direction, vai trò ngang/dọc tương ứng đổi theo."
                  ],
                  [
                    "`flex-wrap` và `gap`",
                    "Wrap đưa item xuống hàng khác khi cần. Gap đặt khoảng cách giữa các item."
                  ],
                  [
                    "`display: grid`, `grid-template-columns`",
                    "Bật Grid và mô tả cấu trúc cột. `repeat(3, 1fr)` tạo ba cột chia phần không gian còn lại."
                  ],
                  [
                    "`auto-fit`, `minmax()`, `fr`",
                    "Auto-fit cho số cột thích ứng. Minmax đặt sàn và trần. Fr là phần không gian còn lại để chia."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-06.webp",
                "caption": "Ảnh kết quả. Thanh thao tác dùng Flex để đặt các nút, lưới phía dưới dùng Grid để xếp bốn thẻ theo cột.",
                "width": 1424,
                "height": 285
              },
              {
                "type": "code",
                "label": "Đặt trong body rồi áp CSS ở trang trước",
                "text": "<div class=\"toolbar\">\n  <h2>Bài học</h2><a href=\"#lessons\">Xem tất cả</a>\n</div>\n<div class=\"cards\" id=\"lessons\">\n  <article>HTML</article><article>CSS</article>\n  <article>JavaScript</article><article>SQL</article>\n</div>"
              },
              {
                "type": "text",
                "text": "Thu hẹp vùng chứa trong cửa sổ và bật lớp phủ Grid trong DevTools. Bạn sẽ thấy cột được tính lại. Đổi `flex-direction: column` ở thanh thao tác rồi theo dõi hướng căn của justify-content."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Căn đúng vùng"
              },
              {
                "type": "text",
                "text": "`justify-content` phân bố các item/tracks khi còn chỗ. Trong Flex, `align-self` ghi đè `align-items` cho một phần tử. Trong Grid, `place-items: center` căn item theo hai trục trong từng ô. Giữ thứ tự DOM phù hợp với thứ tự đọc và Tab khi dùng `order` hoặc đặt lại vị trí bằng Grid."
              },
              {
                "type": "code",
                "label": "Căn nút trong thẻ về cuối",
                "text": ".cards > article {\n  display: flex;\n  flex-direction: column;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}\n.cards > article > a {\n  align-self: flex-start;\n  margin-block-start: auto;\n}"
              },
              {
                "type": "text",
                "text": "Trong từng hàng Grid, card mặc định có thể giãn bằng chiều cao của track. Margin tự động đẩy liên kết về cuối trục dọc của card. Khi các thẻ khác hàng, chiều cao hàng có thể khác nhau."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Xếp ba nút thành hàng và cho xuống dòng ở cửa sổ hẹp.",
            "Dùng `display: flex; flex-wrap: wrap; gap: .75rem;` trên phần tử cha."
          ],
          [
            "Tạo đúng hai cột chia đều, giữ khả năng co của track.",
            "Dùng `grid-template-columns: repeat(2, minmax(0, 1fr));`. Kiểm tra thêm nội dung quá dài."
          ],
          [
            "Trong thẻ có nội dung ngắn và dài, đặt liên kết ở cuối từng card cùng hàng.",
            "Dùng Flex hướng cột trên card và `margin-block-start: auto` trên liên kết như ví dụ."
          ],
          [
            "Để hai nút nằm giữa thanh ngang theo chiều ngang và dọc, đặt thuộc tính nào trên phần tử cha Flex?",
            "Với `flex-direction: row`, dùng `justify-content: center` để căn ngang và `align-items: center` để căn dọc. Thanh cần có chiều cao hoặc không gian dư để thấy hiệu ứng dọc."
          ]
        ]
      },
      {
        "id": "07",
        "title": "Responsive ảnh và kiểm tra trên thiết bị",
        "goal": "Dựng bố cục mobile first và xác định lỗi ở nhiều kích thước màn hình.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Mobile first đặt kiểu cơ bản cho vùng hẹp rồi bổ sung bố cục rộng bằng `@media (min-width: ...)`. Chọn breakpoint khi nội dung bắt đầu khó đọc hoặc khó thao tác. `meta viewport` ở bài 1 giúp chiều rộng CSS bám viewport thiết bị. Dùng lề co giãn, giới hạn chiều rộng nội dung và tránh chiều cao cứng cho vùng có chữ."
              },
              {
                "type": "code",
                "label": "styles.css",
                "text": ".wrapper { width: min(100% - 2rem, 70rem); margin-inline: auto; }\n.dashboard { display: grid; gap: 1rem; }\nh1 { font-size: clamp(1.75rem, 1.25rem + 2vw, 3rem); }\n@media (min-width: 48rem) {\n  .dashboard {\n    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);\n  }\n}"
              },
              {
                "type": "text",
                "text": "Đặt hai vùng con trong `.dashboard`. Mở DevTools → Toggle device toolbar. Thử 320px, 768px và 1280px ở cỡ chữ mặc định. Kiểm tra thanh cuộn ngang, chữ dài, nút nhỏ, focus bị che và ảnh lệch tỷ lệ. Thử zoom 200% trên desktop. Hai vùng cần xếp dọc khi không đủ chỗ."
              },
              {
                "type": "image",
                "src": "media/responsive.webp",
                "caption": "Ảnh chụp bản mẫu ở 320px và 960px. Nội dung chính và tiến độ xếp dọc ở màn hình hẹp, đứng cạnh nhau từ 48rem.",
                "width": 1400,
                "height": 292
              },
              {
                "type": "text",
                "text": "Với component xuất hiện ở nhiều vùng rộng hẹp, container query cho phép đổi kiểu theo vùng chứa. Đặt `container-type: inline-size` lên wrapper của nhóm, rồi dùng `@container (min-width: 30rem) { ... }` cho phần tử bên trong."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Nối kích thước màn hình với từng dòng CSS"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`meta viewport`",
                    "Dùng `width=device-width, initial-scale=1` để vùng CSS phản ánh chiều rộng thiết bị lúc mở trang."
                  ],
                  [
                    "`@media (min-width: 48rem)`",
                    "Chạy các rule bên trong từ ngưỡng này. Dưới ngưỡng, dùng layout mặc định."
                  ],
                  [
                    "`min()` và `clamp()`",
                    "Min chọn giá trị nhỏ hơn. Clamp giữ giá trị giữa hai giới hạn, tiện cho cỡ chữ co giãn."
                  ],
                  [
                    "`img src`, `srcset`, `sizes`",
                    "Src là đường dẫn mặc định, srcset liệt kê các kích cỡ tài nguyên, sizes mô tả bề rộng thiết kế dự kiến."
                  ],
                  [
                    "`picture` và `source`",
                    "Picture cho phép đổi nguồn theo media hoặc định dạng. Img dự phòng chứa alt và là phần tử cuối trong picture."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-07.webp",
                "caption": "Hai kích thước của cùng đoạn CSS. Điện thoại hẹp xếp vùng “Tiến độ” bên dưới, màn hình rộng xếp bên phải.",
                "width": 1400,
                "height": 309
              },
              {
                "type": "heading",
                "text": "Thử một ảnh phục vụ hai bố cục"
              },
              {
                "type": "text",
                "text": "Sau khi có ảnh `desk-640.jpg` và `desk-1280.jpg`, mở Page ở 320px rồi 960px. Chọn ảnh trong Elements và nhập `$0.currentSrc` vào Console để xem tệp thật. Với màn hình mật độ cao, trình duyệt có thể chọn ảnh lớn dù chiều rộng CSS thấp. Giữ `width` và `height` theo tỷ lệ ảnh để tránh xê dịch. Với nội dung đọc, thử zoom và một tiêu đề dài để kiểm tra bố cục co được."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Chọn ảnh theo kích thước hiển thị"
              },
              {
                "type": "text",
                "text": "`srcset` khai báo các tệp ảnh và chiều rộng thật. `sizes` mô tả chiều rộng render dự kiến để trình duyệt chọn tài nguyên có xét mật độ điểm ảnh. Tạo hai tệp đúng bề rộng ví dụ trước khi chạy. `picture` phù hợp khi cần đổi cách cắt ảnh hoặc định dạng. Dùng `loading=\"lazy\"` cho ảnh ngoài khung nhìn ban đầu."
              },
              {
                "type": "code",
                "label": "Ảnh minh họa trong vùng nội dung",
                "text": "<img src=\"images/desk-640.jpg\"\n     srcset=\"images/desk-640.jpg 640w, images/desk-1280.jpg 1280w\"\n     sizes=\"(min-width: 48rem) 40rem, calc(100vw - 2rem)\"\n     width=\"1280\" height=\"720\"\n     alt=\"Bàn có laptop và sổ tay\" loading=\"lazy\">"
              },
              {
                "type": "text",
                "text": "Mở Network, lọc Img và reload để quan sát tệp được tải. Thử bật Disable cache khi DevTools đang mở. Trình duyệt có quyền chọn ảnh dựa trên mật độ điểm ảnh và tình trạng tải. Ảnh lớn ở phần đầu trang thường cần ưu tiên hiển thị sớm."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Cho sidebar xuống dưới nội dung ở dưới 48rem.",
            "Giữ một cột theo mặc định. Chỉ đặt hai cột trong media query từ 48rem."
          ],
          [
            "Giữ ảnh co theo khung và giữ tỷ lệ khi thay đổi cửa sổ.",
            "Dùng `img { max-width: 100%; height: auto; }` và khai báo width, height đúng tỷ lệ nội tại."
          ],
          [
            "Một thẻ nằm trong sidebar hẹp trên desktop nhưng nằm toàn hàng trên mobile. Chọn cơ chế đổi bố cục theo chiều rộng của thẻ.",
            "Bọc thẻ bằng container có `container-type: inline-size`, rồi dùng `@container` cho phần bên trong."
          ],
          [
            "Liệt kê thứ tự ưu tiên khi tìm trang bị thanh cuộn ngang ở 320px.",
            "Chọn phần tử tràn trong DevTools. Kiểm tra width cố định, padding biên, ảnh vượt khung và chuỗi dài. Sửa nguyên nhân ở phần tử gây tràn, rồi thử lại ở 320px và breakpoint."
          ]
        ]
      },
      {
        "id": "08",
        "title": "Component trạng thái và chuyển động",
        "goal": "Tạo nút và thẻ dùng nhiều lần với trạng thái rõ ràng, hỗ trợ giảm chuyển động.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Gom các giá trị lặp như màu, bán kính và khoảng cách thành biến. Tách kiểu cơ bản của component và biến thể như `.button--secondary`. Đặt class cho giao diện, chọn `button` hay `a` theo chức năng. `:hover`, `:active`, `:focus-visible` và `:disabled` phục vụ các trạng thái khác nhau."
              },
              {
                "type": "code",
                "label": "styles.css",
                "text": ":root {\n  --brand: #1d4ed8;\n  --brand-hover: #1e3a8a;\n  --radius: .6rem;\n}\n.button {\n  display: inline-flex;\n  align-items: center;\n  padding: .65rem 1rem;\n  border: 1px solid transparent;\n  border-radius: var(--radius);\n  background: var(--brand);\n  color: white;\n  font: inherit;\n  transition: background-color 150ms ease;\n}\n.button:hover { background: var(--brand-hover); }\n.button:focus-visible {\n  outline: 3px solid #0f172a;\n  outline-offset: 3px;\n}\n.button:disabled { opacity: .55; cursor: not-allowed; }\n@media (prefers-reduced-motion: reduce) {\n  .button { transition: none; }\n}"
              },
              {
                "type": "text",
                "text": "Thử bằng `<button class=\"button\" type=\"button\">Lưu</button>` và một bản có `disabled`. Nút bị vô hiệu hóa cần có lý do hiển thị ở gần nếu người dùng chưa biết cần làm gì. Đặt outline sao cho nhìn được trên nền thực tế."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc trạng thái của một nút"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`class=\"button button--secondary\"`",
                    "Một nút nhận hai class, class cơ sở giữ khoảng cách, biến thể đổi màu và viền."
                  ],
                  [
                    "`:hover`, `:active`, `:focus-visible`",
                    "Hover khi trỏ; active trong lúc kích hoạt; focus-visible khi trình duyệt cần hiển thị chỉ báo focus, thường qua bàn phím."
                  ],
                  [
                    "`disabled` và `:disabled`",
                    "Thuộc tính HTML vô hiệu hóa nút. Selector CSS chỉ tạo kiểu cho trạng thái đã có."
                  ],
                  [
                    "`transition`, `@keyframes`, `animation`",
                    "Transition chuyển một thuộc tính giữa các trạng thái. Keyframes định nghĩa các mốc. Animation chạy chuỗi mốc."
                  ],
                  [
                    "`prefers-reduced-motion`",
                    "Đọc lựa chọn giảm chuyển động từ hệ thống. Tắt hoặc giảm chuyển động khi người dùng yêu cầu."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-08.webp",
                "caption": "Ảnh chụp nút thường, nút có focus khi dùng Tab và nút bị vô hiệu hóa. Focus có viền ngoài khác với màu nền của nút.",
                "width": 1424,
                "height": 150
              },
              {
                "type": "heading",
                "text": "Tự kiểm tra cho bàn phím và màn hình cảm ứng"
              },
              {
                "type": "text",
                "text": "Mở trang, dùng Tab để đi từ nút đang bật sang thành phần tiếp theo. Nếu có nút disabled, Tab thường bỏ qua nút đó. Dùng Space hoặc Enter trên nút đang focus để kiểm tra hành động. Khi cùng một thành phần đổi trạng thái, thêm chữ “Đang lưu” hoặc “Đã lưu” nếu thông tin quan trọng. Không dựa vào hover để lộ chức năng chính vì màn hình cảm ứng có thể không có hover hữu dụng."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Transition và keyframes"
              },
              {
                "type": "text",
                "text": "Transition chuyển giữa hai giá trị khi trạng thái đổi. `@keyframes` mô tả nhiều mốc và có thể chạy khi phần tử xuất hiện. Với chuyển động vị trí nhỏ, `transform` thường phù hợp hơn việc cập nhật kích thước hoặc vị trí bố cục liên tục. Đo lại bằng Performance nếu animation gây giật."
              },
              {
                "type": "code",
                "label": "Hiện thẻ kết quả khi cần",
                "text": "@keyframes appear {\n  from { opacity: 0; transform: translateY(.25rem); }\n  to { opacity: 1; transform: translateY(0); }\n}\n@media (prefers-reduced-motion: no-preference) {\n  .result { animation: appear 180ms ease-out; }\n}"
              },
              {
                "type": "text",
                "text": "Khi cần theme tối, đặt bộ biến màu khác ở `@media (prefers-color-scheme: dark)` hoặc selector cho theme người dùng chọn. Đo tương phản của màu chữ, nền, viền và focus trong từng theme. Dùng chữ như “Đã nộp” bên cạnh màu trạng thái."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tạo nút phụ có nền trắng, chữ xanh và viền xanh.",
            "Thêm class `.button--secondary` sau rule chính, đặt `background: white; color: var(--brand); border-color: var(--brand);` và kiểm tra trạng thái hover."
          ],
          [
            "Kiểm tra nút bằng Tab, Enter và chế độ giảm chuyển động.",
            "Tab phải thấy outline. Enter kích hoạt nút đang bật. Giả lập `prefers-reduced-motion: reduce` trong DevTools để kiểm tra transition tắt."
          ],
          [
            "Chọn cách hiện trạng thái form gửi lỗi mà người mù màu vẫn nhận ra.",
            "Hiện thông báo chữ cạnh trường hoặc vùng lỗi, gắn nó với trường bằng `aria-describedby` khi cần."
          ],
          [
            "Tạo biến thể viền xanh và thử bằng Tab. Thuộc tính nào giúp viền focus tách khỏi viền nút?",
            "Dùng `outline` cho focus và `outline-offset: 3px` để tách nó khỏi viền. Kiểm tra chỉ báo nổi bật trên nền thực tế."
          ]
        ]
      },
      {
        "id": "09",
        "title": "Debug SEO cơ bản và hiệu năng",
        "goal": "Điều tra lỗi có trình tự và hoàn thành kiểm tra trước khi chia sẻ trang.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Khi lỗi giao diện xuất hiện, ghi lại URL, kích thước viewport, thao tác và kết quả mong đợi. Trong Elements, kiểm tra phần tử tồn tại, selector khớp và computed style. Trong Network, reload để xem phản hồi tài nguyên. Trong Console, đọc lỗi đầu tiên và đường dẫn. Với lỗi tràn, xem hộp phần tử trong Layout và kiểm tra ảnh, chuỗi dài, width cứng."
              },
              {
                "type": "heading",
                "text": "Metadata và nội dung dễ tìm"
              },
              {
                "type": "text",
                "text": "`title` nên riêng cho từng trang. `meta description` là mô tả ngắn công cụ tìm kiếm có thể dùng. Giữ URL, liên kết, tiêu đề và nội dung có nghĩa. Ảnh chia sẻ mạng xã hội có thể khai báo bằng Open Graph khi có URL thật. Đặt canonical khi quản lý nhiều URL cho cùng nội dung và đã xác định URL ưu tiên."
              },
              {
                "type": "code",
                "label": "Metadata trong head",
                "text": "<title>Hồ sơ Minh | Thực tập Frontend</title>\n<meta name=\"description\"\n      content=\"Dự án HTML và CSS, tiến độ học và thông tin liên hệ.\">"
              },
              {
                "type": "heading",
                "text": "Đọc chỉ số trên trang thật"
              },
              {
                "type": "text",
                "text": "LCP đo thời điểm phần tử nội dung lớn nhất đủ điều kiện được vẽ trong viewport. CLS đo mức dịch chuyển bố cục ngoài mong đợi. INP phản ánh độ trễ tương tác trên trang. Đặt kích thước ảnh để giảm dịch chuyển, giảm tải tài nguyên đầu trang và kiểm tra thao tác cụ thể làm chậm giao diện. Lighthouse là phép đo trong điều kiện kiểm thử. Dữ liệu thực tế phản ánh người dùng và thiết bị thật."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo dấu lỗi tài nguyên và đọc metadata"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Elements và Computed",
                    "Cho biết phần tử đang có trong DOM, rule đã khớp và style cuối cùng được trình duyệt dùng."
                  ],
                  [
                    "Network và Status",
                    "Cho biết trình duyệt đã yêu cầu URL nào và phản hồi 200, 404 hay lỗi tệp cục bộ. Khi đường dẫn sai, đối chiếu URL đã yêu cầu với cây thư mục."
                  ],
                  [
                    "`title` và `meta name=\"description\"`",
                    "Đặt tiêu đề tab và mô tả trang. Công cụ tìm kiếm có thể tự chọn đoạn mô tả tùy truy vấn."
                  ],
                  [
                    "`width` và `height` của ảnh",
                    "Tạo tỷ lệ nội tại để trình duyệt chừa chỗ. CSS `width: 100%; height: auto` có thể giữ ảnh thích ứng."
                  ],
                  [
                    "`loading=\"lazy\"`",
                    "Hoãn tải nhiều ảnh ngoài vùng nhìn ban đầu. Giữ ảnh quan trọng đầu trang được phát hiện sớm."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/html-css-09.webp",
                "caption": "Ảnh tại cùng thời điểm, trước khi tài nguyên tải xong. Khung đã khai báo kích thước giữ tiêu đề bên dưới ở đúng chỗ.",
                "width": 1424,
                "height": 310
              },
              {
                "type": "heading",
                "text": "Thử hai lần để thấy ảnh hưởng"
              },
              {
                "type": "text",
                "text": "Tạo một ví dụ gồm ảnh rồi đến tiêu đề. Trong Network, chọn tốc độ giả lập chậm và bỏ cache. Tải thử một lần bỏ kích thước ảnh, một lần thêm width/height theo tư liệu thật. Quan sát tiêu đề trong lúc tải. DevTools Performance có thể ghi lại Layout Shifts. Nếu ảnh không tải, sửa đường dẫn trước khi kết luận về hiệu năng."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Quy trình trước khi bàn giao"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Kiểm tra liên kết nội bộ và nguồn ảnh. Mở trang dưới đường dẫn dự kiến khi deploy vì tài nguyên đặt ở gốc có thể hoạt động khác trên subpath."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Chạy Nu HTML Checker và đọc lỗi theo thứ tự. Sau khi sửa markup, thử Tab, zoom và form. Kiểm tra chữ và focus trên từng nền."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Chạy Lighthouse trong tab riêng với ít nhiễu. Nếu LCP chậm, xem ảnh đầu trang và kích thước tệp. Nếu CLS tăng, xem ảnh nào thiếu kích thước hoặc phần nào được chèn phía trên nội dung đang đọc."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Khi chia sẻ bằng Git, thêm README ghi cách chạy và kèm ảnh preview nếu cần. Chạy `git status`, xem các tệp trước khi commit. Git cài từ nguồn chính thức trong tài liệu tham khảo."
              },
              {
                "type": "code",
                "label": "Ví dụ ghi dự án vào Git sau khi cài Git",
                "text": "git init\ngit status\ngit add index.html styles.css\ngit commit -m \"Create responsive learning profile\""
              }
            ]
          }
        ],
        "exercises": [
          [
            "Stylesheet không tải và trang không có màu. Nêu thứ tự ba việc kiểm tra.",
            "Xem `link[href]`; kiểm tra vị trí và chữ hoa thường của tệp; xem yêu cầu CSS trong Network để tìm lỗi hoặc phản hồi."
          ],
          [
            "Trang nhảy khi ảnh tải. Sửa hai thuộc tính HTML và giữ CSS co ảnh.",
            "Thêm `width` và `height` theo ảnh thật, rồi giữ `max-width: 100%; height: auto`."
          ],
          [
            "Viết title riêng cho trang Giới thiệu.",
            "Dùng `<title>Giới thiệu Minh | Hồ sơ thực tập</title>` trong head của `about.html`."
          ],
          [
            "Một trang có `title` đúng nhưng phần chữ lớn vẫn lấy tên cũ. Bạn kiểm tra thẻ nào và ở đâu?",
            "Kiểm tra `h1` trong body bằng Elements và sửa tệp HTML. Title trong head chỉ đặt tên tab và metadata."
          ]
        ]
      },
      {
        "id": "10",
        "title": "Dự án hồ sơ học tập",
        "goal": "Ghép HTML và CSS thành sản phẩm có thể mở, kiểm thử và giới thiệu trong phỏng vấn.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Dự án gồm một trang chủ với điều hướng, khu giới thiệu, lưới dự án, bảng tiến độ và form liên hệ minh họa. Một trang Giới thiệu dùng chung CSS. Tự chọn nội dung và ảnh mang quyền sử dụng phù hợp. Dùng các phần đã làm ở bài 1–9 để hoàn thiện từng khu."
              },
              {
                "type": "code",
                "label": "Cây tệp",
                "text": "web-study/\n  index.html\n  about.html\n  styles.css\n  images/\n    desk-640.jpg\n  README.md"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Dùng khung bài 1 cho cả hai trang. Trong `head`, nối `styles.css` và đặt title riêng. Thêm nav trỏ về `index.html` hoặc `about.html`."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Dùng `main` với một `h1`. Đặt phần dự án trong section có id. Bên trong tạo Grid và ba article. Mỗi thẻ có tiêu đề, mô tả một câu và liên kết nếu có đích thật."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Ghép bảng tiến độ và form theo bài 2–3. Form minh họa có thể dùng GET với dữ liệu giả để xem tham số. Hiện chữ “Biểu mẫu minh họa” để người xem hiểu hành vi."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Ghép biến CSS, wrapper và quy tắc responsive. Mở 320px để kiểm tra tràn, sau đó mở 1280px để kiểm tra mật độ nội dung."
              },
              {
                "type": "code",
                "label": "Một thẻ dự án dùng lại trong Grid",
                "text": "<article class=\"card\">\n  <h3>Trang giới thiệu nhóm</h3>\n  <p>Dùng HTML ngữ nghĩa và Grid thích ứng.</p>\n  <a href=\"about.html\">Xem quá trình thực hiện</a>\n</article>"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Ghép các phần và xác nhận chúng chạy cùng nhau"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Bắt đầu từ khung HTML bài 1. Tạo `header > nav`, `main` và `footer`. Trong main, thêm các section Giới thiệu, Dự án, Tiến độ và Liên hệ."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Dán các mẫu từ bài 2–3 vào từng section. Kiểm tra liên kết và form khi chưa áp CSS để phát hiện lỗi chức năng trước."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Trong `styles.css`, đặt biến màu ở `:root`, wrapper ở đầu và CSS của Grid, card, form ở từng nhóm. Tái sử dụng class có nghĩa."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Mở trang ở 320px và 1280px. Kiểm tra link bằng Tab, contrast, nhãn form và khả năng hiểu nội dung khi ảnh chưa tải."
              },
              {
                "type": "image",
                "src": "media/html-css-10.webp",
                "caption": "Ảnh chụp phần đầu của hồ sơ mẫu. Cùng một nội dung dùng lưới ba thẻ ở màn hình rộng và xếp một cột khi màn hình hẹp.",
                "width": 1400,
                "height": 379
              },
              {
                "type": "heading",
                "text": "Đối chiếu chức năng với mã nguồn"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Điều hướng",
                    "`nav a[href]` dẫn đến section hoặc trang khác. Phím Tab tới được mọi liên kết, Enter mở được URL đúng."
                  ],
                  [
                    "Thẻ dự án",
                    "`.cards` là cha Grid, `article.card` là từng thẻ. Bề rộng mỗi item do Grid quyết định."
                  ],
                  [
                    "Tiến độ và liên hệ",
                    "`table` thể hiện dữ liệu hàng/cột. `label[for]` và `input[id]` khớp, form báo lỗi đúng lúc."
                  ],
                  [
                    "Kiểm tra bàn giao",
                    "README ghi file mở, dữ liệu demo và kích thước đã thử. Dùng Network và Console để bắt đường dẫn sai trước khi gửi."
                  ]
                ]
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tiêu chí nghiệm thu"
              },
              {
                "type": "bullet",
                "text": "Mất gốc. Mở được dự án, đi qua hai trang, tải đúng ảnh và thay được nội dung."
              },
              {
                "type": "bullet",
                "text": "Intern. Giải thích được các selector, box model và lý do chọn Flex hoặc Grid. Màn hình hẹp cuộn dọc bình thường, link và form dùng được bằng Tab."
              },
              {
                "type": "bullet",
                "text": "Fresher. Đọc được Computed/Network, chỉ ra nguyên nhân một lỗi đã sửa, kiểm tra tương phản và focus, ghi hướng dẫn chạy trong README."
              },
              {
                "type": "heading",
                "text": "Chuẩn bị phần trình bày"
              },
              {
                "type": "text",
                "text": "Ở README, ghi cách mở trang, các chức năng, vị trí form minh họa và các trường hợp đã thử. Khi trình bày, chọn một lỗi cụ thể như ảnh làm nhảy bố cục. Mô tả triệu chứng, thao tác kiểm tra, thay đổi và kết quả kiểm tra lại."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tạo lưới tối thiểu ba card, co xuống một cột khi vùng chứa hẹp.",
            "Dùng rule `.cards` ở bài 6, cung cấp ba `article`, thử 320px và chiều rộng desktop."
          ],
          [
            "Đưa một ảnh bị lỗi đường dẫn rồi tìm nguyên nhân bằng Network.",
            "Kiểm tra yêu cầu ảnh, trạng thái và URL trong Network. Sửa `src` theo vị trí tệp thực và tải lại."
          ],
          [
            "Tự nghiệm thu form bằng bàn phím, dựng ba ca gồm trường trống, email sai và dữ liệu hợp lệ.",
            "Tab đến từng trường. Hai ca đầu cần được báo lỗi phù hợp, ca cuối gửi thành công và có tham số dự kiến trên URL."
          ],
          [
            "Một bạn mở demo qua thư mục con và ảnh không tải. Viết một phép kiểm tra có thể làm lại từ đầu.",
            "Mở đúng URL thư mục con, bật Network, tải lại và lọc Img. So URL yêu cầu với vị trí thật của ảnh. Sửa src tương đối hoặc đúng base path rồi lặp kiểm tra."
          ]
        ]
      }
    ],
    "sources": [
      [
        "Cài VS Code trên Windows",
        "https://code.visualstudio.com/docs/setup/windows",
        "Bộ cài theo tài khoản Windows và thiết lập PATH."
      ],
      [
        "Tải Cursor",
        "https://cursor.com/download",
        "Bộ cài theo hệ điều hành và kiến trúc."
      ],
      [
        "MDN Learn Web Development",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        "Học về HTML ngữ nghĩa, CSS, form và responsive."
      ],
      [
        "W3C Web Accessibility Tutorials",
        "https://www.w3.org/WAI/tutorials/",
        "Mẫu cho biểu mẫu, vùng của trang, ảnh và bảng."
      ],
      [
        "Nu HTML Checker",
        "https://validator.w3.org/nu/",
        "Kiểm tra lỗi markup HTML."
      ],
      [
        "Core Web Vitals",
        "https://web.dev/articles/vitals",
        "Cách đọc LCP, INP và CLS."
      ],
      [
        "Tải Git",
        "https://git-scm.com/downloads",
        "Công cụ lưu lịch sử thay đổi cho dự án."
      ],
      [
        "Danh mục thẻ HTML trên MDN",
        "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements",
        "Tra theo tên thẻ, chức năng, thuộc tính và ví dụ."
      ],
      [
        "Cú pháp HTML trên MDN",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
        "Cách đọc phần tử, thuộc tính và quy tắc lồng nhau."
      ],
      [
        "Căn bản CSS trên MDN",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics",
        "Chọn phần tử, cascade và quy tắc sử dụng."
      ]
    ]
  },
  {
    "id": "javascript",
    "title": "JavaScript",
    "short": "JavaScript",
    "description": "Bạn sẽ chạy chương trình đầu tiên, xử lý dữ liệu, tương tác với DOM và lấy dữ liệu HTTP. Dự án cuối là danh sách việc học có bộ lọc, lưu trữ cục bộ và kiểm thử logic. Có thể bắt đầu bằng HTML cơ bản từ tập HTML và CSS.",
    "path": [
      [
        "Mất gốc · Bài 01–03",
        "Chạy mã, đọc lỗi, viết biểu thức, vòng lặp và hàm."
      ],
      [
        "Intern · Bài 04–06",
        "Biến đổi dữ liệu, nắm scope và cập nhật DOM bằng sự kiện."
      ],
      [
        "Fresher · Bài 07–10",
        "Xử lý bất đồng bộ, API, lưu trữ và kiểm thử ứng dụng."
      ]
    ],
    "lessons": [
      {
        "id": "01",
        "title": "Môi trường và chương trình đầu tiên",
        "goal": "Chạy được cùng một đoạn JavaScript trong terminal và trình duyệt, rồi tìm vị trí dòng lỗi.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "JavaScript là ngôn ngữ. Chrome hoặc Edge cung cấp môi trường có DOM để sửa trang. Node.js cung cấp môi trường chạy ngoài trình duyệt và có thể đọc tệp. `console.log`, số, chuỗi và hàm có ở cả hai môi trường. `document` có trong trang web, còn module `node:fs` thuộc Node.js."
              },
              {
                "type": "heading",
                "text": "Chuẩn bị trên Windows"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Cài VS Code Windows User Installer hoặc Cursor bản Windows từ nguồn chính thức. Mở thư mục trống `js-study` qua File → Open Folder."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Tải Node.js 24 LTS bản Windows Installer `.msi` đúng kiến trúc máy. Cài với npm và PATH, rồi mở lại terminal. Chạy `node -v` và `npm.cmd -v`. Nếu lệnh đầu không nhận, dùng `Get-Command node` để kiểm tra PATH. `npm.cmd` gọi trình khởi chạy Windows khi PowerShell chặn script `npm.ps1`."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Tạo `main.js`, lưu rồi chạy `node main.js` từ terminal tại thư mục dự án. Dùng Ctrl+C để dừng chương trình chạy liên tục."
              },
              {
                "type": "code",
                "label": "main.js",
                "text": "const learner = \"Minh\";\nconst hours = 2;\nconsole.log(\"Xin chào \" + learner);\nconsole.log(\"Số giờ cuối tuần:\", hours * 2);"
              },
              {
                "type": "text",
                "text": "Kết quả là `Xin chào Minh` và `Số giờ cuối tuần: 4`. Đọc từ trên xuống. Tên `learner` giữ chuỗi, còn `hours * 2` tạo giá trị số mới. Viết chú thích bằng `//` khi cần giải thích lý do một dòng tồn tại."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc chương trình từ dòng đầu đến kết quả"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`const learner = \"Minh\";`",
                    "Tạo tên biến learner và gắn chuỗi \"Minh\". Dấu nháy bao dữ liệu chuỗi."
                  ],
                  [
                    "`hours * 2`",
                    "Đọc giá trị của biến hours rồi nhân với 2. Phép tính tạo kết quả mới."
                  ],
                  [
                    "`console.log(...)`",
                    "Gọi hàm log. Dấu ngoặc chứa đối số. Dấu phẩy trong log phân cách các giá trị cần in."
                  ],
                  [
                    "Terminal và Console",
                    "Terminal chạy tiến trình Node từ thư mục hiện tại. Console chạy biểu thức trong ngữ cảnh trang đang mở."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/javascript-01.webp",
                "caption": "Kết quả chạy main.js. Terminal trả prompt khi chương trình kết thúc. Hai dòng in ra tương ứng với hai lần gọi console.log.",
                "width": 1400,
                "height": 209
              },
              {
                "type": "heading",
                "text": "Tìm lỗi theo đường dẫn và dòng"
              },
              {
                "type": "text",
                "text": "Trong `main.js`, đổi `console.log(\"Xin chào \" + learner)` thành mã đọc nhầm biến `learners`. Chạy lại ở terminal hoặc tải lại tab rồi nhìn lỗi đầu tiên. `ReferenceError` chỉ rằng một tên chưa được tìm thấy trong scope. Vị trí `main.js:3` dẫn đến dòng 3. Đối chiếu tên lúc khai báo với tên đang đọc rồi sửa."
              },
              {
                "type": "text",
                "text": "Nếu báo không tìm thấy tệp, so tên và thư mục trước khi sửa mã. Ctrl+S lưu buffer của trình soạn thảo ra tệp. Node luôn đọc tệp đã lưu."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Chạy từ một trang HTML"
              },
              {
                "type": "text",
                "text": "Tạo `index.html` cạnh `main.js`. Mở tệp bằng Chrome hoặc Edge, bật DevTools rồi vào Console. `defer` làm script ngoài chạy sau khi HTML đã được phân tích, trước sự kiện DOMContentLoaded."
              },
              {
                "type": "code",
                "label": "index.html",
                "text": "<!doctype html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Thực hành JavaScript</title>\n  <script src=\"main.js\" defer></script>\n</head>\n<body><h1>Mở Console để xem kết quả</h1></body>\n</html>"
              },
              {
                "type": "text",
                "text": "Thử đổi `learner` thành `student` ở dòng khai báo và giữ nguyên dòng log. Console báo `ReferenceError` vì đang đọc tên chưa khai báo. `SyntaxError` chỉ ra mã không phân tích được. `TypeError` thường xuất hiện khi thao tác không phù hợp với kiểu giá trị. Đọc dòng và cột từ lỗi đầu tiên."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Đổi tên thành tên của bạn và thay số giờ thành 3. Dự đoán dòng kết quả thứ hai.",
            "Dòng thứ hai in `Số giờ cuối tuần: 6`."
          ],
          [
            "Mở Console, nhập `2 + 3 * 4` và `(2 + 3) * 4`.",
            "Kết quả lần lượt là 14 và 20. Dấu ngoặc đổi thứ tự tính."
          ],
          [
            "Sửa `src` thành `missing.js` và tìm dấu hiệu trong DevTools.",
            "Console hoặc Network báo không tải được tệp. Khôi phục `src=\"main.js\"` rồi tải lại."
          ],
          [
            "Thay `hours` bằng 3, lưu và thêm dòng in kiểu của hours. Dự đoán cả hai dòng liên quan.",
            "Dòng số giờ cuối tuần in 6. `console.log(typeof hours);` in `number` vì giá trị 3 không có dấu nháy."
          ]
        ]
      },
      {
        "id": "02",
        "title": "Kiểu dữ liệu biến và toán tử",
        "goal": "Chọn kiểu dữ liệu, đổi kiểu rõ ràng và phân biệt các giá trị dễ nhầm.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Dùng `const` khi giữ một liên kết biến, dùng `let` khi cần gán lại. `const` vẫn cho phép sửa nội dung object. `let` và `const` có phạm vi block. Trong mã mới, chúng giúp tránh một số bất ngờ về phạm vi của `var`."
              },
              {
                "type": "text",
                "text": "Kiểu nguyên thủy gồm string, number, bigint, boolean, undefined, null và symbol. Array, object thông thường và function là các giá trị có cấu trúc đối tượng. `typeof null` trả `\"object\"` do lịch sử của ngôn ngữ. Dùng `value === null` để nhận diện null. Dùng `Array.isArray(value)` để phát hiện array."
              },
              {
                "type": "text",
                "text": "Khi thử ở Console, dán cả khối hoặc tải lại tab giữa các lần nếu muốn khai báo lại const cùng tên."
              },
              {
                "type": "code",
                "label": "Chạy bằng node main.js hoặc trong Console",
                "text": "const input = \"12\";\nconst minutes = Number(input);\nconsole.log(input + 5);       // \"125\"\nconsole.log(minutes + 5);     // 17\nconsole.log(0 === \"0\");       // false\nconsole.log(Number.isNaN(Number(\"abc\"))); // true\nconsole.log(`Đã học ${minutes} phút`);"
              },
              {
                "type": "text",
                "text": "Dùng `===` và `!==` để so sánh mà không ép kiểu ngầm. Toán tử `+` nối chuỗi khi một toán hạng đã là chuỗi. Với dữ liệu từ input, đổi chuỗi sang số và kiểm tra `Number.isFinite()`. `Number(\"\")` bằng 0 nên hãy kiểm tra rỗng trước nếu dữ liệu rỗng là lỗi. `NaN` thuộc kiểu number và cần `Number.isNaN()` để kiểm tra."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Xử lý chuỗi nhập thành số phút"
              },
              {
                "type": "text",
                "text": "Dữ liệu từ `input.value` là chuỗi. Có thể hình dung theo ba bước: bỏ khoảng trắng, kiểm tra còn dữ liệu, chuyển thành số rồi kiểm tra miền hợp lệ. Giữ kiểm tra chuỗi rỗng vì `Number(\"\")` cho 0, và `Number(\"  \")` cũng cho 0."
              },
              {
                "type": "code",
                "label": "Thử trong Console",
                "text": "const raw = \" 25 \";\nconst text = raw.trim();\nconst number = Number(text);\nconst valid = text !== \"\" && Number.isFinite(number) && number >= 0;\nconsole.log(valid ? number : \"Dữ liệu lỗi\");"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`trim()` và `Number()`",
                    "Trim bỏ khoảng trắng ở hai đầu nhưng vẫn trả chuỗi. Number đổi toàn bộ chuỗi hợp lệ thành số."
                  ],
                  [
                    "`Number.isFinite()`",
                    "Loại NaN và hai giá trị vô cực. `typeof NaN` vẫn là number."
                  ],
                  [
                    "`&&`, `||`, `??`",
                    "&& dừng ở giá trị falsy đầu tiên. || lấy mặc định khi falsy. ?? lấy mặc định chỉ khi null hoặc undefined."
                  ],
                  [
                    "`===`",
                    "So nghiêm ngặt hai giá trị. `\"0\" === 0` là false vì kiểu khác nhau."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/javascript-02.webp",
                "caption": "Các đầu vào “25”, chuỗi trống và “25abc” đi qua cùng phép kiểm tra. Số 0 hợp lệ với điều kiện từ 0 trở lên.",
                "width": 1400,
                "height": 316
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Truthy và giá trị mặc định"
              },
              {
                "type": "text",
                "text": "`false`, `0`, `-0`, `0n`, chuỗi rỗng, `null`, `undefined` và `NaN` là các giá trị falsy thường gặp. Chuỗi `\"0\"`, object rỗng và array rỗng là truthy. `&&` và `||` có thể trả toán hạng. `??` chỉ lấy mặc định khi vế trái là null hoặc undefined."
              },
              {
                "type": "code",
                "label": "So sánh hai cách đặt mặc định",
                "text": "const savedMinutes = 0;\nconsole.log(savedMinutes || 25); // 25\nconsole.log(savedMinutes ?? 25); // 0\nlet attempts = 1;\nattempts += 1;\nconsole.log(attempts % 2);        // 0"
              },
              {
                "type": "text",
                "text": "Số thập phân dùng biểu diễn dấu phẩy động, nên `0.1 + 0.2` có thể ra `0.30000000000000004`. Khi tính tiền học phí bằng VND, lưu số nguyên trong phạm vi an toàn hoặc dùng kiểu thập phân phù hợp ở hệ thống lưu dữ liệu. `toFixed` tạo chuỗi để hiển thị."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Dự đoán `Boolean(\"false\")`, `Number(\" \")` và `5 === \"5\"`.",
            "Kết quả lần lượt là true, 0 và false."
          ],
          [
            "Viết phép đặt mặc định 10 nhưng giữ `0` khi người dùng nhập 0.",
            "Dùng `value ?? 10` sau khi biểu diễn trường thiếu bằng null/undefined, hoặc xử lý chuỗi rỗng riêng."
          ],
          [
            "Từ chuỗi `\" 20 \"`, tạo số 20 và hiển thị “20 phút”.",
            "Dùng `const minutes = Number(raw.trim());` rồi `console.log(minutes + \" phút\");`."
          ],
          [
            "Thử nhập `\"-5\"`, `\"0\"` và `\"  \"`. Dự đoán valid cho từng trường hợp.",
            "Lần lượt false, true và false. Giá trị âm bị điều kiện >= 0 loại, 0 là số hữu hạn, còn khoảng trắng trở thành chuỗi rỗng."
          ]
        ]
      },
      {
        "id": "03",
        "title": "Điều kiện vòng lặp và hàm",
        "goal": "Chia bài toán thành bước nhỏ có đầu vào và giá trị trả về.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`if` chọn nhánh theo điều kiện. Dùng `else if` cho ngưỡng có thứ tự. `for...of` chạy qua giá trị của một iterable như array. `for` theo chỉ số hữu ích khi cần vị trí. `while` phù hợp khi số vòng phụ thuộc điều kiện dừng. `break` thoát vòng, `continue` bỏ qua lượt hiện tại."
              },
              {
                "type": "code",
                "label": "Tính tổng các buổi học hợp lệ",
                "text": "function totalMinutes(sessions) {\n  let total = 0;\n  for (const minutes of sessions) {\n    if (!Number.isFinite(minutes) || minutes <= 0) {\n      continue;\n    }\n    total += minutes;\n  }\n  return total;\n}\n\nconst result = totalMinutes([25, 0, 15, -2, 20]);\nconsole.log(result); // 60"
              },
              {
                "type": "text",
                "text": "Tham số `sessions` nhận array. Mỗi lần gọi có biến `total` riêng. `return` gửi giá trị về nơi gọi và dừng hàm. `console.log` ghi ra console. Nếu hàm chạy hết mà không trả giá trị rõ ràng, giá trị nhận được là `undefined`."
              },
              {
                "type": "heading",
                "text": "Chọn cách viết để người đọc hiểu đầu vào"
              },
              {
                "type": "text",
                "text": "Function declaration có thể được gọi trước chỗ khai báo trong phạm vi phù hợp. Arrow function hay dùng cho callback ngắn. Với thân một biểu thức, arrow trả giá trị ngầm. Có dấu ngoặc nhọn cho thân hàm thì cần `return` để trả dữ liệu. Arrow lấy `this` từ bên ngoài."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo dấu biến qua mỗi lượt lặp"
              },
              {
                "type": "text",
                "text": "Hàm `totalMinutes([25, 0, 15, -2, 20])` bắt đầu với tổng bằng 0. Giá trị 25 đi qua điều kiện và cộng vào tổng. Khi gặp số 0 hoặc -2, `continue` chuyển sang lượt sau. Hàm chỉ `return` sau khi vòng lặp đã đọc hết mảng."
              },
              {
                "type": "image",
                "src": "media/javascript-03.webp",
                "caption": "Bảng theo dấu tổng theo từng lượt trong totalMinutes. In tổng tại cuối hàm cho 60.",
                "width": 1400,
                "height": 362
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Tham số và đối số",
                    "`sessions` là tham số trong định nghĩa. `[25, 0, 15, -2, 20]` là đối số khi gọi hàm."
                  ],
                  [
                    "`for...of`",
                    "Đưa lần lượt giá trị từng phần tử vào biến minutes, theo thứ tự trong array."
                  ],
                  [
                    "`continue`, `break`, `return`",
                    "Continue bỏ một lượt. Break dừng vòng lặp. Return dừng cả hàm và gửi giá trị về chỗ gọi."
                  ],
                  [
                    "`total += minutes`",
                    "Cộng vào biến hiện có, tương đương `total = total + minutes`."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "Gỡ lỗi bằng bảng theo dấu"
              },
              {
                "type": "text",
                "text": "Thêm `console.log({ minutes, total });` ngay sau lệnh cộng. Dự đoán có ba log. Nếu đặt log trước kiểm tra thì thấy cả giá trị bị bỏ qua. Khi một hàm trả sai, dùng đầu vào ngắn trước, rồi chọn các điểm ngay dưới, đúng và ngay trên ngưỡng."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra trường hợp biên"
              },
              {
                "type": "code",
                "label": "Xếp loại theo mục tiêu học",
                "text": "function classify(minutes) {\n  if (!Number.isFinite(minutes) || minutes < 0) return \"Dữ liệu lỗi\";\n  if (minutes >= 60) return \"Đạt\";\n  return \"Cần học thêm\";\n}\n\nfor (const value of [0, 59, 60, 61, NaN]) {\n  console.log(value, classify(value));\n}"
              },
              {
                "type": "text",
                "text": "Chạy hàm ở 59, 60 và 61 để kiểm tra điểm chuyển ngưỡng. Tách hàm tính kết quả khỏi lệnh in để có thể kiểm tra độc lập. Hàm thuần nhận cùng đầu vào sẽ trả cùng kết quả và không thay đổi trạng thái bên ngoài."
              },
              {
                "type": "text",
                "text": "Có thể viết `for (let i = 0; i < jobs.length; i += 1)` khi cần chỉ số. Điều kiện `i < jobs.length` giữ chỉ số cuối hợp lệ là `jobs.length - 1`. Khi lặp trên object thông thường, `Object.entries(obj)` tạo cặp khóa và giá trị để dùng với `for...of`."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Viết hàm `isEven(n)` trả boolean cho số nguyên chẵn.",
            "Dùng `return Number.isInteger(n) && n % 2 === 0;`."
          ],
          [
            "Thêm nhánh `\"Xuất sắc\"` cho mốc từ 90 phút trở lên.",
            "Kiểm tra `minutes >= 90` trước điều kiện `minutes >= 60`."
          ],
          [
            "Vì sao `let i = 0; i <= items.length` chạy thừa một lượt?",
            "Array bắt đầu từ 0. Chỉ số `items.length` nằm sau phần tử cuối và thường cho undefined."
          ],
          [
            "Nếu đặt `return total` ngay sau phép cộng trong vòng lặp, kết quả với dữ liệu mẫu là gì?",
            "Kết quả 25. `return` chạy ở lượt hợp lệ đầu tiên và kết thúc cả hàm, nên 15 và 20 chưa được cộng."
          ]
        ]
      },
      {
        "id": "04",
        "title": "Array object và biến đổi dữ liệu",
        "goal": "Lọc, đổi dạng và tổng hợp dữ liệu có cấu trúc mà vẫn kiểm soát được tham chiếu.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Array chứa danh sách có thứ tự. `push` nối phần tử và sửa array gốc. `map` tạo array kết quả, `filter` giữ phần tử hợp điều kiện, `find` trả phần tử đầu tiên phù hợp hoặc undefined. `some` hỏi có phần tử thỏa điều kiện, `every` kiểm tra tất cả. `reduce` gộp nhiều phần tử thành một giá trị."
              },
              {
                "type": "code",
                "label": "main.js",
                "text": "const tasks = [\n  { id: 1, title: \"Ôn HTML\", done: true, minutes: 20 },\n  { id: 2, title: \"Ôn CSS\", done: false, minutes: 30 },\n  { id: 3, title: \"Ôn JS\", done: true, minutes: 40 },\n];\nconst completed = tasks.filter(task => task.done);\nconst titles = completed.map(task => task.title);\nconst total = completed.reduce((sum, task) => sum + task.minutes, 0);\nconsole.log(titles); // [\"Ôn HTML\", \"Ôn JS\"]\nconsole.log(total);  // 60"
              },
              {
                "type": "text",
                "text": "Object là tập thuộc tính. Dùng `task.title` khi tên biết trước hoặc `task[key]` khi tên động. Destructuring như `const { title, done } = task` lấy nhiều thuộc tính. `Object.keys` liệt kê khóa chuỗi có thể liệt kê của object; `Object.entries` trả cặp khóa và giá trị."
              },
              {
                "type": "text",
                "text": "`tasks.find(task => task.id === 8)?.title ?? \"Chưa có\"` dùng optional chaining để dừng truy cập khi `find` trả undefined. Dùng `Map` khi cần bảng tra với khóa đa dạng. Dùng `Set` khi cần tập giá trị duy nhất."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Dữ liệu thay đổi dạng ra sao qua từng thao tác"
              },
              {
                "type": "text",
                "text": "Bắt đầu với ba object việc học. Filter chọn ra hai object đã hoàn thành. Map đọc title của từng object nên tạo hai chuỗi mới. Reduce chạy với sum ban đầu 0, cộng 20 rồi cộng 40 và trả 60. Đọc từng kết quả ở Console để xác nhận data shape trước khi nối thao tác."
              },
              {
                "type": "image",
                "src": "media/javascript-04.webp",
                "caption": "Cùng dữ liệu đi qua filter, map và reduce. Bước map cho mảng tiêu đề; reduce trong ví dụ nhận mảng object đã lọc để đọc minutes.",
                "width": 1400,
                "height": 293
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`filter(task => task.done)`",
                    "Giữ phần tử khi callback trả giá trị truthy. Phần tử vẫn là object gốc."
                  ],
                  [
                    "`map(task => task.title)`",
                    "Gọi callback cho từng mục và thu mảng kết quả. Số phần tử bằng mảng đầu vào thông thường."
                  ],
                  [
                    "`reduce((sum, task) => ..., 0)`",
                    "Sum nhận tích lũy từ lượt trước. Tham số 0 cung cấp trạng thái đầu và xử lý mảng rỗng."
                  ],
                  [
                    "`{ ...task, done: true }`",
                    "Sao các khóa lớp ngoài và đặt đè done. Khóa lồng sâu vẫn cần sao chép riêng khi thay đổi."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "Chọn phương thức từ đầu ra cần có"
              },
              {
                "type": "text",
                "text": "Muốn đúng một record, dùng find. Nếu một id không tồn tại, kiểm tra undefined hoặc dùng `?.`. Muốn lấy có/không, dùng some. Muốn đổi một mục, map và trả object mới cho mục khớp. Nếu chỉ cần đọc các tiêu đề, giữ biến nguồn để có thể làm phép tổng hợp phút khác."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Copy nông và sắp xếp"
              },
              {
                "type": "code",
                "label": "Dán sau ví dụ tasks",
                "text": "const updated = tasks.map(task =>\n  task.id === 2 ? { ...task, done: true } : task\n);\nconst ordered = [...tasks].sort((a, b) => b.minutes - a.minutes);\nconsole.log(updated[1].done, tasks[1].done); // true false\nconsole.log(ordered.map(task => task.id));   // [3, 2, 1]"
              },
              {
                "type": "text",
                "text": "Spread chỉ sao chép lớp ngoài. `[...tasks]` tạo array mới nhưng các object bên trong vẫn dùng chung tham chiếu. Cần sao chép từng tầng thực sự muốn đổi. `sort()` sửa array nó nhận và mặc định so theo dạng chuỗi. Sắp xếp số nên truyền comparator như trên. `toSorted()` hữu ích với môi trường hiện đại khi cần array kết quả mới."
              },
              {
                "type": "text",
                "text": "Hai object khác nhau có cùng thuộc tính thì `===` vẫn trả false vì so theo tham chiếu. Khi tìm một công việc, so `id` hoặc thuộc tính khóa ổn định."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tính số lượng task chưa xong.",
            "Dùng `tasks.filter(task => !task.done).length`. Kết quả là 1."
          ],
          [
            "Lấy danh sách id của các task mất từ 30 phút trở lên, tăng dần theo phút.",
            "Lọc theo `task.minutes >= 30`, sắp bằng `(a, b) => a.minutes - b.minutes`, rồi map id. Kết quả `[2, 3]`."
          ],
          [
            "Sao chép record có thuộc tính con `meta` rồi đổi `meta.priority`.",
            "Dùng `{ ...task, meta: { ...task.meta, priority: \"high\" } }`."
          ],
          [
            "Vì sao `titles.reduce((sum, task) => sum + task.minutes, 0)` cho NaN với dữ liệu có tiêu đề?",
            "`titles` chứa chuỗi. Thuộc tính minutes của mỗi chuỗi là undefined trong ví dụ. Reduce mảng `completed` để đọc trường minutes."
          ]
        ]
      },
      {
        "id": "05",
        "title": "Scope closure và mô hình object",
        "goal": "Dự đoán phạm vi biến và hiểu state được giữ qua các lần gọi.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Scope cho biết nơi tên biến có thể được truy cập. Hàm tạo scope riêng, block tạo scope cho `let` và `const`. Tên bên trong có thể che tên bên ngoài. Đọc biến lexical trước khi dòng khai báo chạy có thể gây `ReferenceError` vì biến đang ở temporal dead zone."
              },
              {
                "type": "code",
                "label": "Hàm đóng giữ bộ đếm riêng",
                "text": "function createCounter(start = 0) {\n  let value = start;\n  return function increment() {\n    value += 1;\n    return value;\n  };\n}\nconst first = createCounter(10);\nconst second = createCounter();\nconsole.log(first(), first(), second()); // 11 12 1"
              },
              {
                "type": "text",
                "text": "Closure là hàm đi cùng quyền truy cập phạm vi nơi nó được tạo. `first` còn đọc được `value` của lần gọi thứ nhất dù `createCounter` đã hoàn thành. Closure giữ quyền truy cập biến, nên thấy giá trị được cập nhật sau mỗi lần gọi."
              },
              {
                "type": "heading",
                "text": "Method và this"
              },
              {
                "type": "text",
                "text": "Trong lời gọi `task.describe()`, method thường nhận `task` làm `this`. Nếu tách method ra rồi gọi trực tiếp, receiver không còn. Dùng `task.describe.bind(task)` hoặc `() => task.describe()` khi truyền callback. Arrow function không tự tạo `this`, nên method cần receiver thường dùng cú pháp method thông thường."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo dấu nơi giữ biến và người nhận this"
              },
              {
                "type": "text",
                "text": "Hai lần gọi `createCounter` là hai lần khởi tạo `value` độc lập. Hàm trả về từ lần đầu vẫn truy cập được biến của lần đầu, lần sau giữ biến khác. Khi callback chạy sau, biến có thể đã đổi so với lúc tạo callback."
              },
              {
                "type": "image",
                "src": "media/javascript-05.webp",
                "caption": "Kết quả so sánh hai closure. first đi qua 11 và 12, còn second bắt đầu từ 1.",
                "width": 1400,
                "height": 167
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Scope",
                    "Khu vực một tên có thể được đọc. Biến trong một block dùng let hoặc const có thể bị che bởi biến cùng tên ở block lồng."
                  ],
                  [
                    "Closure",
                    "Hàm giữ quyền truy cập môi trường nơi nó được tạo. Hai lần gọi hàm tạo có thể cho hai state khác nhau."
                  ],
                  [
                    "Receiver và `this`",
                    "Trong `task.complete()`, task là đối tượng nhận. Gọi method đã tách ra có thể làm mất receiver."
                  ],
                  [
                    "Instance và prototype",
                    "`new Task(...)` tạo instance có dữ liệu riêng. Method thường được tìm qua prototype chia sẻ."
                  ]
                ]
              },
              {
                "type": "code",
                "label": "Tự kiểm một closure mới",
                "text": "const countFromFive = createCounter(5);\nconsole.log(countFromFive(), countFromFive());"
              },
              {
                "type": "text",
                "text": "Trong Console, xem 6 và 7. Sau đó đặt `const countAgain = countFromFive;` và gọi `countAgain()`. Hai tên trỏ cùng hàm nên cùng đọc và ghi một biến, khác với gọi lại createCounter."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Prototype và class"
              },
              {
                "type": "text",
                "text": "Khi đọc thuộc tính chưa có trực tiếp, JavaScript có thể tìm tiếp theo chuỗi prototype. Cú pháp `class` tổ chức constructor và method. Mỗi instance có dữ liệu riêng, còn các method khai báo thông thường nằm trên prototype."
              },
              {
                "type": "code",
                "label": "Tạo hai đối tượng từ cùng một class",
                "text": "class Task {\n  constructor(title) {\n    this.title = title;\n    this.done = false;\n  }\n  complete() {\n    this.done = true;\n  }\n}\nconst one = new Task(\"Ôn CSS\");\nconst two = new Task(\"Ôn JS\");\none.complete();\nconsole.log(one.done, two.done); // true false"
              },
              {
                "type": "text",
                "text": "Dùng object thường cho dữ liệu JSON đơn giản. Dùng closure để gói state nhỏ. Dùng class khi có nhiều instance cùng hành vi và tạo chúng có lợi cho việc đọc mã. Khi mở rộng, ưu tiên các hàm hoặc đối tượng nhỏ kết hợp được nếu quan hệ kế thừa chưa rõ."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Sau khi gọi `first()` thêm một lần, kết quả là bao nhiêu?",
            "Kết quả là 13. Biến `value` trong closure của first đã là 12."
          ],
          [
            "Viết class `Task` có method `rename(title)` bỏ khoảng trắng đầu cuối.",
            "Thêm `rename(title) { this.title = title.trim(); }` vào class và thử với chuỗi."
          ],
          [
            "Dùng destructuring lấy `complete` ra khỏi `one`, rồi sửa cách gọi để giữ `this`.",
            "`const { complete } = one; complete.call(one);` hoặc truyền `one.complete.bind(one)`."
          ],
          [
            "`const alias = first;` rồi `alias()` sau khi first đã trả 11 và 12 có kết quả gì?",
            "13. Alias chỉ là một tham chiếu mới đến cùng hàm closure, nên tiếp tục dùng bộ đếm của first."
          ]
        ]
      },
      {
        "id": "06",
        "title": "DOM sự kiện và form",
        "goal": "Biến dữ liệu thành giao diện và cập nhật giao diện thông qua sự kiện.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "DOM là cây đối tượng trình duyệt tạo từ HTML. Dùng `querySelector` lấy phần tử đầu tiên khớp và xử lý khả năng null. Dùng `textContent` để hiển thị văn bản người dùng nhập. `innerHTML` phân tích chuỗi thành markup nên chỉ dùng với nội dung đã được kiểm soát phù hợp."
              },
              {
                "type": "image",
                "src": "media/dom.webp",
                "caption": "Sự kiện bấm nút có thể nổi từ button qua li tới ul, nơi listener tìm dòng cần xử lý.",
                "width": 1400,
                "height": 275
              },
              {
                "type": "text",
                "text": "Dùng một thư mục riêng hoặc tạo bản sao của bài 1. Thay đoạn bên trong body bằng form dưới đây, giữ script main.js có defer."
              },
              {
                "type": "code",
                "label": "Thêm vào body của index.html ở bài 1",
                "text": "<form id=\"task-form\">\n  <label for=\"task-name\">Việc cần làm</label>\n  <input id=\"task-name\" required>\n  <button type=\"submit\">Thêm</button>\n</form>\n<ul id=\"tasks\"></ul>"
              },
              {
                "type": "code",
                "label": "main.js",
                "text": "const form = document.querySelector(\"#task-form\");\nconst input = document.querySelector(\"#task-name\");\nconst list = document.querySelector(\"#tasks\");\n\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const title = input.value.trim();\n  if (!title) return;\n\n  const row = document.createElement(\"li\");\n  const name = document.createElement(\"span\");\n  name.textContent = title + \" \";\n  const button = document.createElement(\"button\");\n  button.type = \"button\";\n  button.textContent = \"Xóa\";\n  button.dataset.action = \"remove\";\n  row.append(name, button);\n  list.append(row);\n  form.reset();\n  input.focus();\n});"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Từ gõ chữ đến một dòng mới trong DOM"
              },
              {
                "type": "text",
                "text": "Mở đúng `index.html` và để script chạy với defer. Khi người dùng gửi form, listener đọc `input.value`, cắt khoảng trắng, tạo `li`, `span` và `button` rồi chèn vào `ul`. Các thẻ trong trang thật xuất hiện ở Elements sau khi chạy, dù tệp HTML chỉ có `ul` rỗng."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`querySelector(\"#task-form\")`",
                    "Tìm phần tử theo bộ chọn CSS. Trả null nếu sai id hoặc script chạy quá sớm."
                  ],
                  [
                    "`event.preventDefault()`",
                    "Giữ form khỏi điều hướng khi gửi. Listener có thể tự cập nhật trang."
                  ],
                  [
                    "`createElement()`, `textContent`, `append()`",
                    "Tạo node, gán nội dung văn bản và gắn con vào cha. Văn bản người dùng nhập được hiển thị nguyên dạng."
                  ],
                  [
                    "`dataset.action` và `closest()`",
                    "Dataset nối với thuộc tính `data-action`. Closest tìm phần tử phù hợp từ điểm bấm đi lên."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/javascript-06.webp",
                "caption": "Ảnh chụp form và dòng mới. Chuỗi có dấu góc được hiển thị như text, nút Xóa được tạo bằng DOM.",
                "width": 1424,
                "height": 227
              },
              {
                "type": "heading",
                "text": "Kiểm tra sự kiện nổi"
              },
              {
                "type": "text",
                "text": "Mở Elements trước khi bấm Xóa và xem nút nằm dưới `li`. Breakpoint trong listener ở list cho thấy `event.currentTarget` là ul; `event.target` là nút hoặc phần tử con được bấm. `closest()` giúp tìm nút kể cả khi sau này đặt một biểu tượng bên trong nó."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Bắt sự kiện từ các dòng được tạo động"
              },
              {
                "type": "text",
                "text": "Sự kiện thường đi từ tổ tiên xuống mục tiêu rồi nổi trở lên, tùy loại sự kiện. `target` là nơi phát sinh, `currentTarget` là phần tử có listener đang chạy. Delegation đặt một listener ở cha để xử lý các nút thêm sau. `preventDefault` chặn hành vi mặc định như form điều hướng."
              },
              {
                "type": "code",
                "label": "Thêm cuối main.js",
                "text": "list.addEventListener(\"click\", event => {\n  if (!(event.target instanceof Element)) return;\n  const button = event.target.closest('button[data-action=\"remove\"]');\n  if (!button || !list.contains(button)) return;\n  button.closest(\"li\")?.remove();\n  input.focus();\n});"
              },
              {
                "type": "text",
                "text": "Thử nhập dấu `<` hoặc chuỗi `<b>Ôn CSS</b>` để xác nhận chúng hiển thị như văn bản. Nếu `querySelector` trả null, kiểm tra id và thời điểm chạy script. Dùng Sources → Breakpoints để dừng ở listener và xem các giá trị."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thử bấm Enter khi con trỏ ở input và giải thích vì sao form vẫn thêm việc.",
            "Enter kích hoạt gửi form trong trường hợp này. Listener `submit` xử lý cả nhấp nút và thao tác bàn phím."
          ],
          [
            "Hiện số việc còn lại bằng phần tử `<p id=\"count\" aria-live=\"polite\"></p>`.",
            "Viết `updateCount()` gán `count.textContent = list.children.length + \" việc\";` rồi gọi sau khi thêm, xóa và lúc khởi tạo."
          ],
          [
            "Sau khi thêm một việc, dùng Tab và Enter để xóa mà không dùng chuột.",
            "Tab đến nút Xóa rồi Enter. Dòng được gỡ và focus trở về input."
          ],
          [
            "Nhập \"   \" rồi Enter. Vì sao không có dòng rỗng dù input chỉ kiểm tra required?",
            "Required có thể chấp nhận chuỗi chứa khoảng trắng. `input.value.trim()` tạo chuỗi rỗng, sau đó `if (!title) return;` dừng việc thêm dòng."
          ]
        ]
      },
      {
        "id": "07",
        "title": "Promise async await và event loop",
        "goal": "Kiểm soát thứ tự chạy và chọn cách chờ tác vụ độc lập hoặc phụ thuộc.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Promise đại diện cho kết quả có thể đến sau. Nó bắt đầu pending rồi fulfilled hoặc rejected. Hàm `async` luôn trả Promise. `await` tạm dừng phần còn lại của hàm đang chạy trong lúc đợi và cho môi trường xử lý công việc khác. Với Promise bị reject, `await` ném lỗi tại điểm đợi."
              },
              {
                "type": "image",
                "src": "media/loop.webp",
                "caption": "Khi mã đồng bộ kết thúc, Promise callback đã xếp hàng chạy trước callback timer trong ví dụ.",
                "width": 1400,
                "height": 275
              },
              {
                "type": "code",
                "label": "Chạy riêng trong Console hoặc Node.js",
                "text": "console.log(\"A\");\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"B\");"
              },
              {
                "type": "text",
                "text": "Kết quả là A, B, promise, timer. Call stack chứa hàm đang chạy. Phản hồi Promise được lên lịch vào hàng microtask. Timer là tác vụ chạy sau khi hết thời gian sớm nhất và môi trường có lượt xử lý. Một vòng tính toán đồng bộ rất dài vẫn chặn thao tác giao diện."
              },
              {
                "type": "code",
                "label": "Giả lập tác vụ bất đồng bộ",
                "text": "const wait = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readLabel(label, ms) {\n  await wait(ms);\n  return label;\n}\nPromise.all([readLabel(\"A\", 80), readLabel(\"B\", 10)])\n  .then(values => console.log(values)); // [\"A\", \"B\"]"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Dự đoán thứ tự trước khi bấm chạy"
              },
              {
                "type": "text",
                "text": "Đọc script theo mã đồng bộ trước. A được in ngay. Lệnh setTimeout lên lịch timer. Promise đã resolve lên lịch callback .then. B được in ngay vì call stack chưa rỗng. Khi mã đồng bộ xong, callback Promise được xử lý trước callback timer trong ví dụ."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Promise pending, fulfilled, rejected",
                    "Tác vụ đang chờ, đã có giá trị hoặc đã có lỗi. Promise chỉ kết thúc một lần."
                  ],
                  [
                    "`await`",
                    "Chờ kết quả ở phần còn lại của hàm async, để công việc khác có lượt chạy trong lúc chờ."
                  ],
                  [
                    "`catch` và `finally`",
                    "Catch xử lý rejection ở dòng await. Finally dọn trạng thái dù kết quả là lỗi hay thành công."
                  ],
                  [
                    "`Promise.all` và `allSettled`",
                    "All chờ đủ kết quả thành công hoặc reject sớm. AllSettled giữ trạng thái của từng phần tử."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/javascript-07.webp",
                "caption": "Kết quả in theo thứ tự thực tế. Timer với 0 ms nhận lịch chạy sau khi mã đồng bộ và microtask Promise đã được xử lý.",
                "width": 1400,
                "height": 293
              },
              {
                "type": "heading",
                "text": "Nối công việc theo mối phụ thuộc"
              },
              {
                "type": "text",
                "text": "Giả sử đọc hồ sơ mất 80 ms và đọc bảng chủ đề mất 10 ms. Nếu hai kết quả độc lập, bắt đầu cả hai bằng Promise.all. Nếu request thứ hai cần id từ hồ sơ, await hồ sơ trước. Với lỗi, gắn thông báo đúng khối đang tải, tránh để giao diện mắc kẹt ở trạng thái pending."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Lỗi và tổ chức nhiều tác vụ"
              },
              {
                "type": "text",
                "text": "`Promise.all` trả mảng kết quả theo thứ tự đầu vào. Nếu một Promise reject, lời đợi chung bị reject và các công việc đang chạy vẫn có thể tiếp tục. `Promise.allSettled` chờ mọi kết quả để báo trạng thái từng việc. Khi B cần đầu ra của A, dùng hai lần `await` tuần tự."
              },
              {
                "type": "code",
                "label": "Thử riêng trong cùng môi trường",
                "text": "async function demo() {\n  try {\n    await Promise.reject(new Error(\"Không đọc được dữ liệu\"));\n  } catch (error) {\n    console.error(error.message);\n  } finally {\n    console.log(\"Dọn trạng thái đang tải\");\n  }\n}\ndemo();"
              },
              {
                "type": "text",
                "text": "`array.forEach(async item => ...)` không chờ các Promise từ callback. Dùng `for...of` với `await` cho thứ tự tuần tự, hoặc `await Promise.all(items.map(...))` cho nhóm độc lập có kích thước hợp lý."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Dự đoán thứ tự nếu thêm `console.log(\"C\")` sau `console.log(\"B\")`.",
            "A, B, C, promise, timer. Mã đồng bộ hoàn tất trước."
          ],
          [
            "Đọc hai nguồn độc lập và vẫn biết nguồn nào lỗi.",
            "Dùng `await Promise.allSettled([readA(), readB()])`, rồi đọc `status`, `value` hoặc `reason`."
          ],
          [
            "Tác vụ thứ hai cần id trả từ tác vụ thứ nhất. Viết hai dòng await.",
            "Ví dụ `const user = await loadUser();` rồi `const tasks = await loadTasks(user.id);`."
          ],
          [
            "Thêm một `.then(() => console.log(\"sau promise\"))` nối tiếp .then trong ví dụ A/B. Vị trí so với timer thế nào?",
            "Kết quả A, B, promise, sau promise, timer. Microtask kế tiếp vẫn được xử lý trước timer trong trường hợp này."
          ]
        ]
      },
      {
        "id": "08",
        "title": "Fetch JSON và lưu trạng thái",
        "goal": "Gọi một tài nguyên HTTP và xử lý các trạng thái đang tải, thành công, rỗng và lỗi.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "JSON là định dạng văn bản, thường được dùng trong HTTP và lưu trữ cục bộ. Tên khóa JSON dùng dấu nháy kép. `JSON.parse` đọc chuỗi có cấu trúc, còn `JSON.stringify` tạo chuỗi. `fetch` trả Promise chứa Response. HTTP 404 hay 500 vẫn có Response, nên kiểm tra `response.ok` trước khi đọc."
              },
              {
                "type": "text",
                "text": "Tạo `tasks.json` cạnh index bằng nội dung `[{\"id\":1,\"title\":\"Ôn fetch\"}]`. Đổi body thành `<p id=\"status\" role=\"status\"></p><ul id=\"results\"></ul>`, giữ `main.js` có defer. Trong terminal tại thư mục dự án, chạy `npx.cmd serve .`, xác nhận cài gói nếu được hỏi, rồi mở URL Local mà terminal in."
              },
              {
                "type": "code",
                "label": "main.js",
                "text": "const status = document.querySelector(\"#status\");\nconst results = document.querySelector(\"#results\");\n\nasync function load() {\n  status.textContent = \"Đang tải…\";\n  results.replaceChildren();\n  try {\n    const response = await fetch(\"./tasks.json\");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const tasks = await response.json();\n    if (!Array.isArray(tasks)) throw new Error(\"Dữ liệu sai dạng\");\n    for (const task of tasks) {\n      const item = document.createElement(\"li\");\n      item.textContent = task.title;\n      results.append(item);\n    }\n    status.textContent = tasks.length ? \"\" : \"Danh sách rỗng\";\n  } catch (error) {\n    status.textContent = \"Không tải được dữ liệu\";\n    console.error(error);\n  }\n}\nload();"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đi từ request đến kết quả hiển thị"
              },
              {
                "type": "text",
                "text": "Trong Network, dòng `tasks.json` cho biết URL và status. Status 200 chỉ nói HTTP thành công. `response.json()` có thể vẫn lỗi nếu body không phải JSON. Kiểm tra dạng dữ liệu, rồi chọn hiện danh sách hay trạng thái rỗng. Với status không thành công, đoạn mẫu ném lỗi vào catch."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`fetch` và `Response`",
                    "Fetch gửi yêu cầu. Response chứa status, headers và body chưa đọc."
                  ],
                  [
                    "`response.ok` và `response.json()`",
                    "Ok đúng với status 200–299. JSON đọc body rồi parse thành giá trị JavaScript."
                  ],
                  [
                    "`JSON.stringify()` và `JSON.parse()`",
                    "Stringify đổi dữ liệu sang chuỗi. Parse đọc chuỗi trở lại. Local storage chỉ lưu chuỗi."
                  ],
                  [
                    "`AbortController`",
                    "Tạo signal để hủy yêu cầu còn chạy khi người dùng thay đổi lựa chọn hoặc rời component."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/javascript-08.webp",
                "caption": "Kết quả của ba ca tải trên localhost. Dữ liệu hợp lệ hiện một dòng, mảng rỗng hiện thông báo và file thiếu hiện trạng thái lỗi.",
                "width": 1400,
                "height": 229
              },
              {
                "type": "heading",
                "text": "Kiểm tra dữ liệu trước khi render"
              },
              {
                "type": "text",
                "text": "Trong ví dụ, Array.isArray bảo đảm có mảng. Ứng dụng thật vẫn nên xác nhận `task` là object và `task.title` là chuỗi trước khi dùng. Sau đó giữ flow bốn trạng thái đang tải, có dữ liệu, rỗng và lỗi. Khi lưu cục bộ, dùng khóa có phiên bản như `study.tasks.v1` và xử lý dữ liệu hỏng khi đọc."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Mạng chậm và dữ liệu cục bộ"
              },
              {
                "type": "text",
                "text": "Vào DevTools → Network, thử throttle rồi tải lại. Đổi tên tệp JSON để tạo lỗi 404, và thử `[]` để xem trạng thái rỗng. Với tìm kiếm gọi API nhiều lần, dùng `AbortController` để hủy yêu cầu cũ hoặc dùng số thứ tự để bỏ kết quả về muộn. Origin gồm giao thức, host và port. Yêu cầu khác origin phụ thuộc chính sách CORS của máy chủ."
              },
              {
                "type": "text",
                "text": "`localStorage` lưu chuỗi theo origin và có thể sống qua lần đóng tab. Dữ liệu có thể thiếu, bị chỉnh hoặc chứa chuỗi lỗi. Giữ dữ liệu nhỏ, tránh lưu bí mật. Khi ghi, xử lý việc quota hoặc chính sách trình duyệt từ chối thao tác."
              },
              {
                "type": "code",
                "label": "Mẫu đọc và ghi dữ liệu nhỏ",
                "text": "const key = \"study.tasks.v1\";\nfunction readTasks() {\n  try {\n    const data = JSON.parse(localStorage.getItem(key) ?? \"[]\");\n    return Array.isArray(data) ? data : [];\n  } catch {\n    return [];\n  }\n}\n// Sau khi cập nhật: localStorage.setItem(key, JSON.stringify(tasks));"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Phân biệt file 404 và file JSON rỗng trong Network và giao diện.",
            "File thiếu có HTTP 404 và thông báo tải lỗi. File chứa `[]` có HTTP thành công và hiện “Danh sách rỗng”."
          ],
          [
            "Lấy giá trị từ `localStorage` và dự đoán khi khóa chưa có.",
            "`getItem(key)` trả null. Hàm trên chuyển null thành chuỗi `\"[]\"` rồi parse thành array rỗng."
          ],
          [
            "Khi người dùng tìm A rồi B, A trả về sau B. Chọn một cách giữ kết quả B.",
            "Hủy yêu cầu A khi gửi B, hoặc chỉ render khi id của phản hồi khớp id yêu cầu mới nhất."
          ],
          [
            "Nếu file trả 200 với body `{broken`, điều kiện nào qua và bước nào báo lỗi?",
            "`response.ok` vẫn true, nhưng `await response.json()` ném lỗi parse. Catch hiện thông báo không tải được."
          ]
        ]
      },
      {
        "id": "09",
        "title": "Module kiểm thử và gỡ lỗi",
        "goal": "Tách mã theo mục đích và kiểm tra đúng các trường hợp biên của hàm.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "ES Module dùng `export` và `import`. Named export cần đúng tên hoặc alias. Default export có thể nhập bằng tên do phía gọi chọn. Ở trình duyệt, dùng `<script type=\"module\" src=\"./main.js\"></script>` và máy chủ localhost ở bài 8. Import tệp cục bộ nên có đường dẫn tương đối và đuôi rõ ràng."
              },
              {
                "type": "code",
                "label": "tasks.mjs",
                "text": "export function normalizeTitle(raw) {\n  if (typeof raw !== \"string\") return null;\n  const title = raw.trim();\n  return title.length >= 2 && title.length <= 80 ? title : null;\n}"
              },
              {
                "type": "code",
                "label": "tasks.test.mjs",
                "text": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { normalizeTitle } from \"./tasks.mjs\";\n\ntest(\"chuẩn hóa và kiểm tra ranh giới độ dài\", () => {\n  assert.equal(normalizeTitle(\"  CSS \"), \"CSS\");\n  assert.equal(normalizeTitle(\"A\"), null);\n  assert.equal(normalizeTitle(\"A\".repeat(80)), \"A\".repeat(80));\n  assert.equal(normalizeTitle(\"A\".repeat(81)), null);\n  assert.equal(normalizeTitle(123), null);\n});"
              },
              {
                "type": "text",
                "text": "Tạo hai tệp rồi chạy `node --test` trong thư mục hoặc `node --test tasks.test.mjs`. Unit test kiểm tra phần logic nhỏ. Kiểm thử tích hợp ghép nhiều thành phần, ví dụ đọc lưu trữ rồi render. Kiểm thử luồng người dùng kiểm tra chuỗi tương tác từ giao diện."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Tách hợp đồng của hàm khỏi giao diện"
              },
              {
                "type": "text",
                "text": "`normalizeTitle(raw)` nhận đầu vào chưa tin cậy. Nó trả title đã trim khi hợp lệ và null khi sai kiểu hoặc sai độ dài. Vì API của hàm rõ, người học có thể kiểm thử bằng dữ liệu đơn giản trước khi ghép với form."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`export` và `import { ... }`",
                    "Export công khai tên qua module. Import có ngoặc nhọn lấy đúng tên export đã khai báo."
                  ],
                  [
                    "`test(name, fn)`",
                    "Tạo một ca. Tên nên ghi điều kiện và hành vi mong đợi."
                  ],
                  [
                    "`assert.equal(actual, expected)`",
                    "So kết quả với giá trị kỳ vọng. Khi fail, xem actual, expected và dòng stack."
                  ],
                  [
                    "Ca đúng, sai và biên",
                    "Dùng ít nhất một đầu vào hợp lệ, một đầu vào bị từ chối và các điểm ngay ở ngưỡng."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/javascript-09.webp",
                "caption": "Đầu ra của Node Test Runner cho hàm normalizeTitle. Một test có thể chứa nhiều assert để kiểm tra các giá trị biên.",
                "width": 1400,
                "height": 209
              },
              {
                "type": "heading",
                "text": "Tái hiện lỗi nhỏ nhất"
              },
              {
                "type": "text",
                "text": "Tạm đổi mức tối đa 80 thành 79 trong hàm. Chạy lại để xem assert với chuỗi dài 80 fail, rồi phục hồi và chạy lại. Nếu unit test pass nhưng form lỗi, đặt breakpoint ở listener để xem đầu vào có được truyền tới hàm; chuỗi có thể chưa tới module vì sai đường dẫn hoặc id."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Gỡ lỗi từng giả định"
              },
              {
                "type": "text",
                "text": "Trong DevTools Sources, đặt breakpoint tại dòng đầu của listener. Dùng Step over để chạy từng dòng, xem Scope và Call Stack để biết biến đến từ đâu. Trong Node, có thể chạy `node --inspect-brk main.js` cục bộ rồi dùng debugger. Sửa nguyên nhân, chạy lại ca lỗi và các ca đúng."
              },
              {
                "type": "text",
                "text": "Khi tách mã, giữ hàm cập nhật dữ liệu tách khỏi DOM và localStorage để có thể gọi test dễ dàng. Khi có nhiều gói hoặc mã nguồn cần build, dùng npm và một công cụ như Vite. Mỗi gói có `package.json`; ghi script chạy, lockfile và lệnh cài trong README nếu có dependency."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm unit test cho chuỗi chỉ có khoảng trắng.",
            "Thêm `assert.equal(normalizeTitle(\"   \"), null);` vào test."
          ],
          [
            "Import `normalizeTitle` vào script của trình duyệt.",
            "Chạy qua localhost, dùng `type=\"module\"` và `import { normalizeTitle } from \"./tasks.mjs\";`."
          ],
          [
            "Ứng dụng có test hàm xanh nhưng nút Thêm không hoạt động. Chọn nơi kiểm tra tiếp.",
            "Kiểm tra Console, id form, việc đăng ký listener và breakpoint ở callback submit. Thử thao tác từ UI để tái hiện."
          ],
          [
            "Vì sao chỉ thử một chuỗi hợp lệ chưa đủ để bắt lỗi ngưỡng?",
            "Một chuỗi ngắn có thể qua cả phiên bản đúng và sai. Thử đúng ranh giới 80 và ngay ngoài 81 để thấy khi điều kiện được áp dụng sai."
          ]
        ]
      },
      {
        "id": "10",
        "title": "Dự án danh sách việc học",
        "goal": "Hoàn thành ứng dụng CRUD trên trình duyệt và tự kiểm tra dữ liệu sau khi tải lại.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Dùng lại form ở bài 6, quy tắc title ở bài 9 và lưu trữ ở bài 8. State là array các record `{ id, title, done }`. Tạo id ổn định bằng `crypto.randomUUID()` trên localhost. Đọc state khi mở trang. Mỗi hành động hợp lệ thay đổi state, lưu state, rồi vẽ lại danh sách."
              },
              {
                "type": "code",
                "label": "Hàm dữ liệu dùng trong tasks.mjs",
                "text": "export function toggleDone(tasks, id) {\n  return tasks.map(task =>\n    task.id === id ? { ...task, done: !task.done } : task\n  );\n}\nexport function removeTask(tasks, id) {\n  return tasks.filter(task => task.id !== id);\n}"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Viết `render(tasks, filter)` tạo nút và text bằng DOM. Các nút thao tác mang `data-id` của task. Nếu filter không có kết quả, hiển thị trạng thái rỗng."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Submit form gọi `normalizeTitle`, báo lỗi nếu null, hoặc thêm record mới. Dùng delegation để đánh dấu hoàn thành hoặc xóa. Dùng input và nút Lưu cho sửa tiêu đề, giữ nguyên id."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Ghi vào localStorage trong try/catch. Nếu lưu thất bại, hiển thị cảnh báo và giữ dữ liệu hiện tại trong bộ nhớ. Khi render lại danh sách có thể làm mất focus, chủ động đặt lại focus phù hợp."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Thêm ba bộ lọc Tất cả, Chưa xong và Đã xong. Tính danh sách dẫn xuất bằng filter. Giữ toàn bộ state gốc của các mục để người dùng đổi bộ lọc được."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đi hết một lượt cập nhật việc học"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Khi gửi form, chuẩn hóa title. Nếu hợp lệ, tạo record có id, title và done."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Tạo state mới, lưu bằng localStorage và render lại. Khi lỗi lưu, hiện thông báo và giữ trạng thái trong bộ nhớ."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Khi chọn bộ lọc, tính danh sách cần thấy từ state hiện có. Thay bộ lọc không cần viết lại danh sách gốc."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Khi dùng nút sửa hoặc xóa, đọc id ổn định từ dataset, áp hàm dữ liệu rồi cập nhật thông báo."
              },
              {
                "type": "image",
                "src": "media/javascript-10.webp",
                "caption": "Ảnh chụp bản mẫu với ba việc, một việc đã xong. Sau khi chọn lọc “Đã xong”, giao diện chỉ hiển thị việc phù hợp nhưng tổng state vẫn có ba record.",
                "width": 1400,
                "height": 324
              },
              {
                "type": "table",
                "rows": [
                  [
                    "State gốc và state dẫn xuất",
                    "State gốc chứa mọi task. Danh sách lọc, số hoàn thành và thông báo rỗng có thể tính từ đó."
                  ],
                  [
                    "Id ổn định",
                    "Sửa theo id thay vì vị trí. Sau khi lọc hoặc sắp xếp, thứ tự trên màn hình có thể đổi."
                  ],
                  [
                    "Ca nghiệm thu",
                    "Thử tạo, sửa, hoàn thành, đổi bộ lọc và tải lại. Khi có lỗi, kiểm tra giá trị trong JS rồi so với phần DOM đang hiển thị."
                  ]
                ]
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Nghiệm thu và trình bày"
              },
              {
                "type": "bullet",
                "text": "Mất gốc. Thêm và xóa được việc, phân biệt log với dữ liệu hiển thị."
              },
              {
                "type": "bullet",
                "text": "Intern. Đổi tiêu đề, lọc, lưu và kiểm tra sau reload. Thao tác được bằng bàn phím và biết tìm lỗi bằng breakpoint."
              },
              {
                "type": "bullet",
                "text": "Fresher. Giải thích cách state, render, storage và test phối hợp. Thử nhập HTML dưới dạng text, chuỗi rỗng, dữ liệu lưu hỏng và tệp không tải. Viết README ghi lệnh chạy localhost và test."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Viết test cho toggleDone với hai task và kiểm tra đầu vào ban đầu.",
            "Tạo array hai phần tử, gọi `toggleDone(tasks, id)`, kiểm tra mục khớp đổi trạng thái, mục còn lại giữ giá trị và `tasks` chưa bị sửa."
          ],
          [
            "Đổi tiêu đề task mà giữ id và trạng thái hoàn thành.",
            "Dùng `tasks.map(task => task.id === id ? { ...task, title } : task)` sau khi chuẩn hóa."
          ],
          [
            "Chuẩn bị ba ca kiểm tra persistence và bộ lọc bằng thao tác trên trang.",
            "Thêm việc rồi reload. Đánh dấu hoàn thành rồi lọc Chưa xong và Đã xong. Xóa việc, tải lại và xác nhận dữ liệu đã biến mất."
          ],
          [
            "Khi đổi bộ lọc từ “Tất cả” sang “Đã xong”, em có nên ghi mảng đã lọc đè trên localStorage không?",
            "Giữ toàn bộ task trong storage. Bộ lọc chỉ thay đổi tập hiển thị; ghi đè mảng đã lọc sẽ làm mất các việc chưa hoàn thành."
          ]
        ]
      }
    ],
    "sources": [
      [
        "Cài VS Code trên Windows",
        "https://code.visualstudio.com/docs/setup/windows",
        "Bộ cài theo tài khoản Windows và thiết lập PATH."
      ],
      [
        "Tải Cursor",
        "https://cursor.com/download",
        "Bộ cài theo hệ điều hành và kiến trúc."
      ],
      [
        "Tải Node.js",
        "https://nodejs.org/en/download",
        "Chọn một bản LTS còn hỗ trợ, đúng kiến trúc máy."
      ],
      [
        "MDN JavaScript Guide",
        "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
        "Tra cứu kiểu dữ liệu, object, hàm, Promise và module."
      ],
      [
        "Event loop trên MDN",
        "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model",
        "Mô hình thực thi và hàng đợi công việc."
      ],
      [
        "Fetch API trên MDN",
        "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
        "Đọc Response, xử lý lỗi và hủy request."
      ],
      [
        "Node.js Test Runner",
        "https://nodejs.org/api/test.html",
        "Cách chạy test cho các module dữ liệu."
      ]
    ]
  },
  {
    "id": "nextjs",
    "title": "Next.js",
    "short": "Next.js",
    "description": "Bạn sẽ học React qua JSX, props và state, rồi xây cổng bài học với Next.js 16 App Router. Trước khi bắt đầu, hãy hoàn thành các ví dụ HTML, CSS và JavaScript về module, sự kiện và async/await.",
    "path": [
      [
        "Nhập môn · Bài 01–03",
        "Cài công cụ, làm component, truyền props và quản lý state."
      ],
      [
        "Intern · Bài 04–07",
        "Tạo route, chọn ranh giới server/client, lấy dữ liệu và tạo API."
      ],
      [
        "Fresher · Bài 08–10",
        "Tối ưu giao diện, kiểm tra quyền và chạy bản production."
      ]
    ],
    "lessons": [
      {
        "id": "01",
        "title": "Cài môi trường và chạy Next.js",
        "goal": "Tạo ứng dụng Next.js 16 App Router và mở trang chạy trên máy.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Nên học HTML, CSS, JavaScript, module và async/await trước. React xây UI bằng component. Next.js bổ sung routing theo hệ thống tệp, render ở máy chủ, tối ưu ảnh và điểm cuối HTTP. Giáo trình dùng JavaScript, thư mục `app` ở gốc và mô hình Cache Components tắt. Repo cũ có thể dùng Pages Router trong `pages` với quy ước khác."
              },
              {
                "type": "heading",
                "text": "Cài trên Windows"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Cài VS Code Windows User Installer hoặc Cursor bản Windows. Dùng File → Open Folder để mở thư mục sẽ chứa dự án. Mở Terminal → New Terminal."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Cài Node.js 24 LTS với npm từ Windows Installer. Khởi động lại terminal. Chạy `node -v` và `npm.cmd -v`. Next.js 16 yêu cầu tối thiểu Node.js 20.9 theo trang cài đặt. Dùng bản LTS còn hỗ trợ như bản 24."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Chạy lệnh dưới đây. Chọn tùy chỉnh nếu được hỏi. Chọn JavaScript, ESLint và App Router. Tắt Tailwind, React Compiler, thư mục `src` và Cache Components nếu được hỏi. Giữ alias mặc định. Lựa chọn về file hướng dẫn agent hoặc phản hồi không ảnh hưởng bài tập."
              },
              {
                "type": "code",
                "label": "PowerShell",
                "text": "npx.cmd create-next-app@16 study-next\ncd study-next\nnpm.cmd run dev"
              },
              {
                "type": "text",
                "text": "Mở `http://localhost:3000` hoặc URL Local trên terminal. Dùng Ctrl+C để dừng. Nếu cổng 3000 bận, xem cổng thật trên terminal. Nếu npm báo thiếu `package.json`, dùng `Get-Location` rồi chuyển vào `study-next`."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Phân biệt Node.js, npm, React và Next.js"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Node.js",
                    "Tiến trình chạy công cụ build và máy chủ phát triển JavaScript ngoài trình duyệt."
                  ],
                  [
                    "npm và npx",
                    "npm cài gói hoặc gọi script. npx chạy một công cụ từ package, ở đây là create-next-app."
                  ],
                  [
                    "React",
                    "Thư viện mô tả giao diện bằng component, props và state."
                  ],
                  [
                    "Next.js",
                    "Framework ghép React với routing theo thư mục, render server và lệnh build/start."
                  ],
                  [
                    "`localhost:3000`",
                    "Địa chỉ thử trên máy. Giữ terminal mở khi dùng dev server. Port có thể thay đổi nếu đang có tiến trình chiếm."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-01.webp",
                "caption": "Trang gốc khi đã thay app/page.js. Tiêu đề đến từ component trả về JSX, còn URL được ánh xạ từ vị trí file.",
                "width": 1479,
                "height": 185
              },
              {
                "type": "heading",
                "text": "Kiểm tra từng bước cài đặt"
              },
              {
                "type": "text",
                "text": "Sau `cd study-next`, dùng `Get-ChildItem -Name` và tìm `app` cùng `package.json`. Mở `app/page.js`, lưu một thay đổi nhỏ, rồi nhìn cả terminal và tab. Nếu tab không cập nhật, kiểm tra có đang chỉnh vào thư mục khác hoặc đang dùng `npm start` từ một bản build cũ."
              },
              {
                "type": "text",
                "text": "Nếu create-next-app báo thư mục đích không trống, tạo dự án với tên khác hoặc chọn thư mục trống. Nếu npm chờ xác nhận cài trình tạo, kiểm tra tên gói và trả lời khi nó khớp hướng dẫn. Cài dự án cần kết nối để tải dependencies."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Đổi trang đầu và xem cấu trúc"
              },
              {
                "type": "code",
                "label": "app/page.js",
                "text": "export default function HomePage() {\n  return (\n    <main>\n      <h1>Sổ học Next.js</h1>\n      <p>Ứng dụng đầu tiên của tôi đang chạy.</p>\n    </main>\n  );\n}"
              },
              {
                "type": "text",
                "text": "`app/page.js` tạo route `/`. `app/layout.js` là khung chung bao trang. `public` chứa tệp tĩnh có thể dùng qua URL gốc. `package.json` khai báo gói và script. `package-lock.json` giữ phiên bản để cài lại ổn định. `.next` là đầu ra sinh tự động."
              },
              {
                "type": "text",
                "text": "Nếu layout mẫu dùng font tải qua mạng và môi trường bị chặn, bỏ import `next/font/google`, bỏ class font liên quan và dùng `font-family: system-ui` trong globals.css."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Đổi nội dung `h1`, lưu rồi kiểm tra tab đang mở.",
            "Mở `app/page.js`, sửa h1 rồi lưu. Terminal và trình duyệt cần chạy cùng dự án."
          ],
          [
            "Khi dev server dùng cổng 3001, ghi URL mở trang.",
            "Mở `http://localhost:3001` nếu terminal báo cổng 3001."
          ],
          [
            "Tìm package Next.js trong package.json và xem phiên bản cài bằng lệnh.",
            "Tìm `next` trong dependencies, chạy `npm.cmd ls next` tại thư mục dự án."
          ],
          [
            "Vì sao nhập `npm.cmd run dev` ở thư mục cha của study-next có thể báo lỗi?",
            "npm đọc package.json ở dự án đang chạy. Chuyển vào study-next và kiểm tra script dev có mặt bằng cách chạy `npm.cmd run`."
          ]
        ]
      },
      {
        "id": "02",
        "title": "React component props và JSX",
        "goal": "Chia giao diện thành component, truyền dữ liệu và render danh sách có khóa.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Component là hàm tên viết hoa trả JSX. Dấu ngoặc nhọn JSX đọc biểu thức JavaScript, `className` đặt class. JSX cần một phần tử gốc hoặc fragment `<></>`. Đóng cả thẻ rỗng như `<img />`. Props là đầu vào, chỉ đọc trong component."
              },
              {
                "type": "code",
                "label": "app/page.js",
                "text": "const lessons = [\n  { id: \"html\", title: \"HTML ngữ nghĩa\", done: true },\n  { id: \"js\", title: \"JavaScript\", done: false },\n];\n\nfunction LessonCard({ title, done }) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{done ? \"Đã học\" : \"Chưa học\"}</p>\n    </article>\n  );\n}\n\nexport default function HomePage() {\n  return (\n    <main>\n      <h1>Tiến độ học</h1>\n      {lessons.map(lesson => (\n        <LessonCard key={lesson.id}\n          title={lesson.title} done={lesson.done} />\n      ))}\n    </main>\n  );\n}"
              },
              {
                "type": "text",
                "text": "Key giúp React theo dõi phần tử giữa các lần render. Dùng id ổn định từ dữ liệu, tránh chỉ số nếu thứ tự có thể thay đổi. `key` là giá trị đặc biệt của React. Nếu component cần id, truyền prop `id` riêng."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc đường đi của một record tới thẻ bài học"
              },
              {
                "type": "text",
                "text": "Record `{ id: \"html\", title: \"HTML ngữ nghĩa\", done: true }` đi qua `lessons.map`. Mỗi lần lặp tạo một `LessonCard`. Component nhận title và done trong một object props, rồi trả article, h2 và p. JSX là cú pháp dùng trong mã React, các thẻ như h2 được render thành HTML."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`function LessonCard({ title, done })`",
                    "Khai báo component và lấy hai khóa từ props bằng destructuring."
                  ],
                  [
                    "`{title}` và toán tử `? :`",
                    "Dấu ngoặc nhọn nhúng biểu thức. Toán tử điều kiện chọn một trong hai chuỗi trạng thái."
                  ],
                  [
                    "`<LessonCard ... />`",
                    "Gọi component qua JSX. Tên chữ hoa giúp React phân biệt component với phần tử HTML như `article`."
                  ],
                  [
                    "`key={lesson.id}`",
                    "Giữ danh tính record giữa các lần render. Nhập `id` riêng nếu component cần đọc id."
                  ],
                  [
                    "`children`",
                    "Nội dung lồng giữa thẻ mở và đóng của component cha, tiện cho layout dùng chung."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-02.webp",
                "caption": "Hai thẻ bài học trên trang. Cùng một component tạo cả hai, nhưng label trạng thái khác vì props done khác nhau.",
                "width": 1479,
                "height": 432
              },
              {
                "type": "heading",
                "text": "Thử sửa phần dữ liệu"
              },
              {
                "type": "text",
                "text": "Chỉ đổi `done: false` của JavaScript thành true, lưu rồi nhìn câu trạng thái của mục đó. Đổi thứ tự mảng nhưng giữ id. Khi các thẻ có state riêng, id ổn định giúp React giữ state đúng mục ngay cả khi đổi thứ tự."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Ghép từ component nhỏ"
              },
              {
                "type": "text",
                "text": "Props `children` chứa nội dung lồng bên trong component. Dùng cho thẻ bọc bố cục, khung hiển thị lỗi hoặc vùng tiêu đề dùng lại. Tách component khi có vai trò rõ hoặc logic lặp thật sự. Giữ xử lý dữ liệu trước khi trả JSX nếu đọc trực tiếp khó."
              },
              {
                "type": "code",
                "label": "Có thể đặt cùng tệp với HomePage",
                "text": "function Section({ title, children }) {\n  return (\n    <section>\n      <h2>{title}</h2>\n      {children}\n    </section>\n  );\n}\n// Ví dụ: <Section title=\"Kế hoạch\"><p>Học routing</p></Section>"
              },
              {
                "type": "text",
                "text": "Để hiển thị danh sách rỗng, kiểm tra `items.length === 0` rồi render thông báo. Khi dùng `condition && JSX`, đảm bảo vế trái là boolean nếu giá trị có thể là 0. React có thể hiển thị số 0 như text."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm mục SQL có id `sql` và trạng thái chưa học.",
            "Thêm `{ id: \"sql\", title: \"SQL\", done: false }` trong array. map sẽ tạo card."
          ],
          [
            "Viết JSX gọi `Section` với tiêu đề “Mục tiêu” và một đoạn văn.",
            "Dùng `<Section title=\"Mục tiêu\"><p>Hoàn thành App Router.</p></Section>`."
          ],
          [
            "Sau khi chuyển vị trí hai record, key của mục JavaScript cần đổi thế nào?",
            "Key vẫn là `\"js\"` vì khóa gắn với danh tính của mục."
          ],
          [
            "Trong `<LessonCard title=\"CSS\" done={false} />`, vì sao `done=\"false\"` có thể cho trạng thái sai?",
            "Có ngoặc nhọn là boolean false. Viết trong dấu nháy cho chuỗi \"false\" có giá trị truthy, nên biểu thức chọn nhánh “Đã học”."
          ]
        ]
      },
      {
        "id": "03",
        "title": "React state sự kiện và form",
        "goal": "Làm thành phần tương tác và biết dữ liệu nào cần lưu trong state.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "State là dữ liệu React giữ qua lần render. Dùng `useState` trong Client Component. Gọi setter để React lên lịch cập nhật. State tại mỗi lần render là một snapshot. Nếu giá trị mới phụ thuộc giá trị trước, dùng updater `setValue(prev => ...)`. Đặt Hooks ở cấp đầu của component, theo thứ tự ổn định."
              },
              {
                "type": "code",
                "label": "app/Counter.js",
                "text": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  const [draft, setDraft] = useState(\"\");\n\n  return (\n    <form onSubmit={event => {\n      event.preventDefault();\n      if (!draft.trim()) return;\n      setCount(previous => previous + 1);\n      setDraft(\"\");\n    }}>\n      <label htmlFor=\"draft\">Nội dung học</label>\n      <input id=\"draft\" value={draft}\n        onChange={event => setDraft(event.target.value)} />\n      <button type=\"submit\">Ghi lượt học</button>\n      <p role=\"status\">Số lượt đã ghi: {count}</p>\n    </form>\n  );\n}"
              },
              {
                "type": "text",
                "text": "Thêm `import Counter from \"./Counter\";` vào `app/page.js` rồi đặt `<Counter />` trong main. Input có `value` và `onChange` là controlled input. Mỗi lần gõ cập nhật state. Submit hợp lệ tăng count rồi xóa draft."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đi từ thao tác gõ đến một lượt ghi"
              },
              {
                "type": "text",
                "text": "Khi gõ, trình duyệt phát onChange, callback đọc `event.target.value` và gọi setDraft. React render lại với draft mới. Khi submit, handler giữ trang ở nguyên vị trí, bỏ draft chỉ có khoảng trắng và dùng updater để tăng count từ giá trị trước."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`useState(0)`",
                    "Tạo state ban đầu 0. Cặp trả về là giá trị ở render hiện tại và hàm lên lịch cập nhật."
                  ],
                  [
                    "`onChange`, `onSubmit`",
                    "Nhận callback khi gõ hoặc gửi form. `preventDefault()` giữ trang khỏi điều hướng."
                  ],
                  [
                    "`value={draft}`",
                    "Input hiển thị theo state. Để người dùng sửa được, cập nhật draft trong onChange."
                  ],
                  [
                    "`previous => previous + 1`",
                    "Updater đọc giá trị trước đó trong hàng cập nhật. Dùng khi lần sau phụ thuộc lần trước."
                  ],
                  [
                    "`useEffect(..., [count])`",
                    "Đồng bộ ra ngoài React khi count thay đổi, như tiêu đề tab. Cleanup phục hồi khi phù hợp."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-03.webp",
                "caption": "Trạng thái bộ đếm trước và sau khi nhập rồi gửi form. Số lượt tăng và ô nhập trở về rỗng.",
                "width": 1400,
                "height": 254
              },
              {
                "type": "heading",
                "text": "Test bằng bàn phím và dữ liệu biên"
              },
              {
                "type": "text",
                "text": "Dùng Tab để vào input, gõ một chữ và Enter. Thử tiếp chỉ nhập khoảng trắng. Giải thích vì sao count không tăng ở ca sau. Nếu cần hiện chữ “Còn 3 ký tự”, tính từ draft ngay trong render. State riêng chỉ cần khi giá trị có thể đổi độc lập."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Giá trị dẫn xuất và effect"
              },
              {
                "type": "text",
                "text": "Nếu số mục hoàn thành tính được từ list, dùng `const done = items.filter(item => item.done).length`. Dùng setter với array mới khi thêm, xóa hoặc sửa. Đặt state chung ở cha gần nhất khi hai component cần cùng nguồn dữ liệu."
              },
              {
                "type": "text",
                "text": "`useEffect` đồng bộ component với hệ thống bên ngoài sau khi React commit UI, chẳng hạn timer, listener hoặc API trình duyệt. Effect có cleanup để hủy công việc khi dependency thay đổi hoặc component rời cây. Trong Strict Mode phát triển, React có thể chạy thêm một vòng thiết lập và dọn dẹp để phát hiện lỗi."
              },
              {
                "type": "code",
                "label": "Đặt bên trong Counter sau khi import useEffect",
                "text": "useEffect(() => {\n  const oldTitle = document.title;\n  document.title = `Đã ghi ${count} lượt học`;\n  return () => { document.title = oldTitle; };\n}, [count]);"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm nút đặt lại, giữ form khỏi submit khi bấm nút này.",
            "Dùng `<button type=\"button\" onClick={() => setCount(0)}>Đặt lại</button>`."
          ],
          [
            "Viết cập nhật array `items` để đổi một tiêu đề theo id.",
            "`setItems(prev => prev.map(item => item.id === id ? { ...item, title } : item))`."
          ],
          [
            "Một bộ lọc dùng state `query`. Danh sách đã lọc nên tính ở đâu?",
            "Tính khi render từ `items` và `query`. Hai nguồn này đã đủ để tạo danh sách dẫn xuất."
          ],
          [
            "Trong cùng một click, cần tăng hai lượt dựa trên state. Viết hai lần setter sao cho cập nhật chắc chắn.",
            "Dùng `setCount(previous => previous + 1)` hai lần. Mỗi updater nhận kết quả của bước trước, nên tổng thay đổi là 2."
          ]
        ]
      },
      {
        "id": "04",
        "title": "App Router layout và điều hướng",
        "goal": "Tạo route tĩnh, route động, layout chung và trang 404.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Mỗi đoạn thư mục trong `app` có thể biểu diễn một đoạn URL. `page.js` công khai giao diện, `layout.js` bọc các route con. Root layout chứa `html` và `body`. Đặt `lang=\"vi\"` ở root. Dùng `Link` cho điều hướng nội bộ. Route group như `(dashboard)` giúp tổ chức mà không xuất hiện trong URL."
              },
              {
                "type": "code",
                "label": "Cây tệp ví dụ",
                "text": "app/\n  layout.js\n  page.js\n  lessons/\n    page.js\n    [slug]/\n      page.js\n    loading.js\n    not-found.js"
              },
              {
                "type": "code",
                "label": "app/lessons/page.js",
                "text": "import Link from \"next/link\";\n\nexport default function LessonsPage() {\n  return <main><h1>Bài học</h1>\n    <Link href=\"/lessons/html\">HTML ngữ nghĩa</Link>\n  </main>;\n}"
              },
              {
                "type": "code",
                "label": "app/lessons/[slug]/page.js",
                "text": "import { notFound } from \"next/navigation\";\n\nexport default async function LessonPage({ params }) {\n  const { slug } = await params;\n  if (slug !== \"html\") notFound();\n  return <main><h1>HTML ngữ nghĩa</h1><p>Mã bài: {slug}</p></main>;\n}"
              },
              {
                "type": "text",
                "text": "Trong Next.js 16, `params` và prop `searchParams` của Page là bất đồng bộ. `slug` đến từ đoạn URL. `searchParams` đọc query như `?q=html`. Trong Server Page có thể `const { q } = await searchParams`. Kiểm tra kiểu vì query lặp có thể cho array."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc URL như một đường dẫn thư mục"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`app/page.js`",
                    "Nội dung tại URL gốc `/`. Hàm export default là Page."
                  ],
                  [
                    "`app/lessons/page.js`",
                    "Thư mục lessons tạo segment `/lessons`; page công khai giao diện."
                  ],
                  [
                    "`app/lessons/[slug]/page.js`",
                    "Đoạn ngoặc vuông là tham số động. Khi mở `/lessons/html`, slug là html."
                  ],
                  [
                    "`layout.js`",
                    "Bao các page con, ví dụ giữ thanh điều hướng chung. Root layout khai báo html/body."
                  ],
                  [
                    "`Link`, `notFound()`, `not-found.js`",
                    "Link điều hướng nội bộ. NotFound ngắt luồng render trang thiếu và dùng giao diện lỗi đã đặt."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-04.webp",
                "caption": "Sơ đồ thư mục và URL. Ba tệp page.js dẫn tới ba mức nội dung khác nhau.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "code",
                "label": "Tạo file app/lessons/[slug]/page.js rồi thử",
                "text": "const lessons = { html: \"HTML\", css: \"CSS\" };\n// Sau await params, tra cứu slug rồi gọi notFound nếu thiếu.\nconst title = Object.hasOwn(lessons, slug) ? lessons[slug] : null;"
              },
              {
                "type": "text",
                "text": "Đặt tra cứu trong hàm Page của ví dụ, thay cho điều kiện chỉ nhận html. Thử `/lessons/css`, rồi `/lessons/anything`. Dấu ngoặc vuông khớp segment động; code trong Page quyết định dữ liệu hợp lệ. `/lessons/html?q=grid` còn có query q riêng với slug."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tệp trạng thái và URL"
              },
              {
                "type": "text",
                "text": "`loading.js` tạo fallback cho phần route khi nội dung có thể suspend. `not-found.js` hiển thị nội dung cho `notFound()` theo ranh giới phù hợp. `error.js` xử lý lỗi runtime chưa được bắt trong cây bên dưới ranh giới và cần là Client Component."
              },
              {
                "type": "code",
                "label": "app/lessons/not-found.js",
                "text": "import Link from \"next/link\";\n\nexport default function NotFound() {\n  return (\n    <main>\n      <h1>Chưa có bài học này</h1>\n      <Link href=\"/lessons\">Xem danh sách</Link>\n    </main>\n  );\n}"
              },
              {
                "type": "text",
                "text": "Thử mở trực tiếp từng URL, sau đó thử điều hướng bằng Link. Khi tạo URL từ đầu vào, chọn đường dẫn hợp lệ dự kiến, ví dụ mã bài đã kiểm tra. Giữ nội dung liên kết có nghĩa và để trình duyệt hỗ trợ mở tab mới từ Link."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tạo URL `/about` dùng chung root layout.",
            "Tạo `app/about/page.js` export default component."
          ],
          [
            "Cho phép cả `/lessons/css` và `/lessons/html`, mỗi bài có tiêu đề riêng.",
            "Dùng object hoặc array ánh xạ slug sang tiêu đề. Tìm record theo slug, gọi `notFound()` nếu thiếu."
          ],
          [
            "Khi vào `/lessons/random`, màn hình nào xuất hiện?",
            "Hiện UI chưa tìm thấy theo ranh giới `not-found.js` đã khai báo."
          ],
          [
            "Tạo URL `/lessons/html/quiz`. File đặt ở đâu nếu quiz dùng cùng slug động?",
            "Tạo `app/lessons/[slug]/quiz/page.js`. Trong Page await params rồi lấy slug và kiểm tra record trước khi hiện quiz."
          ]
        ]
      },
      {
        "id": "05",
        "title": "Server Component và Client Component",
        "goal": "Quyết định logic nằm ở server hay trình duyệt rồi truyền props đúng ranh giới.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Page và layout App Router mặc định là Server Components. Chúng có thể đọc dữ liệu phía máy chủ và giảm JavaScript cần đưa về trình duyệt. Dùng `\"use client\"` ở module bắt đầu vùng tương tác cần state, listener hoặc API trình duyệt. Module nhập bên dưới ranh giới client có thể vào bundle client."
              },
              {
                "type": "image",
                "src": "media/rsc.webp",
                "caption": "Server đọc dữ liệu và gửi props cần hiển thị. Nút phía client quản lý tương tác cục bộ.",
                "width": 1400,
                "height": 330
              },
              {
                "type": "code",
                "label": "lib/lessons.js",
                "text": "export const lessons = [\n  { slug: \"html\", title: \"HTML ngữ nghĩa\", minutes: 25 },\n  { slug: \"css\", title: \"CSS Grid\", minutes: 35 },\n];"
              },
              {
                "type": "code",
                "label": "app/lessons/Toggle.js",
                "text": "\"use client\";\nimport { useState } from \"react\";\n\nexport default function Toggle({ title }) {\n  const [saved, setSaved] = useState(false);\n  return (\n    <button type=\"button\" aria-label={`Lưu ${title}`}\n      aria-pressed={saved} onClick={() => setSaved(value => !value)}>\n      {saved ? \"Đã lưu\" : \"Lưu\"}\n    </button>\n  );\n}"
              },
              {
                "type": "text",
                "text": "Ở `app/lessons/page.js`, nhập `lessons` từ `../../lib/lessons` và `Toggle` từ `./Toggle`. Dùng map tạo item có key `lesson.slug`, in tiêu đề, rồi đặt `<Toggle title={lesson.title} />`. Props qua ranh giới phải thuộc kiểu React hỗ trợ serialize."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Chia theo nơi có dữ liệu và tương tác"
              },
              {
                "type": "text",
                "text": "Trang danh sách đọc record ở server. Nó có thể chọn chỉ gửi title cho nút Toggle qua props. Button cần useState và onClick, nên là Client Component. HTML có thể đến từ server trước, JavaScript client sau đó gắn khả năng tương tác qua hydration."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Server Component",
                    "Tốt cho đọc nội dung và dữ liệu server. Tránh gọi window hoặc localStorage trong render server."
                  ],
                  [
                    "Client Component",
                    "Cần khi có state, browser API hoặc listener. Đặt `\"use client\"` trên cùng module."
                  ],
                  [
                    "Props qua ranh giới",
                    "Truyền dữ liệu React hỗ trợ serialize và đủ cho UI. Callback tùy ý ở server không truyền như props thông thường."
                  ],
                  [
                    "Hydration",
                    "React gắn sự kiện vào HTML ban đầu. Giá trị lần render đầu ở hai phía cần khớp."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-05.webp",
                "caption": "Nút Lưu nhận tiêu đề từ server và đổi aria-pressed khi bấm. Danh sách bài học giữ nguyên vì state nằm trong nút.",
                "width": 1479,
                "height": 287
              },
              {
                "type": "heading",
                "text": "Chọn nơi đặt một tính năng"
              },
              {
                "type": "text",
                "text": "Gạch dưới các lệnh dùng DB, file hoặc biến bí mật và giữ chúng ở server. Gạch dưới các chỗ dùng onClick, input hoặc viewport và đặt vào các vùng client nhỏ. Đọc localStorage trong effect sau mount, rồi cập nhật state. Nếu server cần giá trị lưu cho tài khoản, dùng DB hoặc cookie theo thiết kế phù hợp."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Hydration và dữ liệu bí mật"
              },
              {
                "type": "text",
                "text": "HTML ban đầu của Client Component vẫn có thể được tạo phía server. Hydration gắn logic React và listener vào HTML đã nhận. Nếu lần render đầu ở browser khác phía server, React có thể báo hydration mismatch. Render `Date.now()` hoặc đọc `localStorage` trực tiếp khi render có thể gây lệch. Đọc giá trị cần browser trong effect hoặc event handler."
              },
              {
                "type": "text",
                "text": "Đặt truy cập DB và bí mật trong module server. Biến có tiền tố `NEXT_PUBLIC_` có thể vào mã trình duyệt, thường được gắn lúc build. Chỉ gửi các trường client cần. Có thể đánh dấu module bằng `import \"server-only\"` để bắt lỗi nhập sai ranh giới."
              },
              {
                "type": "text",
                "text": "Danh sách đọc DB nên bắt đầu ở Server Component. Nút lưu, ô tìm kiếm và modal có thể là Client Component nhỏ. Khi server muốn truyền nội dung đã render cho phần bọc tương tác, có thể truyền qua `children` từ Server Component."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Đặt chức năng lọc tức thời theo phím gõ ở phía nào?",
            "Đưa input và logic state lọc vào Client Component. Nếu lọc cần DB, gửi query để server trả tập kết quả."
          ],
          [
            "Có nên truyền cả record chứa token xuống Toggle để lấy title?",
            "Chỉ truyền title và thuộc tính hiển thị cần thiết. Giữ token ở server."
          ],
          [
            "Nút Toggle có ghi lại sau reload không? Chọn một cách lưu có chủ đích.",
            "State ví dụ mất khi tải lại. Dùng localStorage cho thiết bị hiện tại hoặc lưu qua server cho tài khoản."
          ],
          [
            "Cần nhập từ khóa mà server phải tìm trong DB. Chia trách nhiệm thế nào?",
            "Input nhận gõ ở Client Component hoặc form. Server nhận query đã kiểm tra và truy vấn DB. Trang hoặc vùng kết quả nhận dữ liệu đã lọc, không đưa kết nối DB vào client."
          ]
        ]
      },
      {
        "id": "06",
        "title": "Đọc dữ liệu cache và trạng thái tải",
        "goal": "Lấy dữ liệu đúng phía, hiểu các lựa chọn render và xử lý lỗi khi tải.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Trang server có thể gọi trực tiếp hàm đọc dữ liệu hoặc DB. Gọi hàm chung tránh một lượt HTTP tới Route Handler của chính ứng dụng. Với dịch vụ bên ngoài, kiểm tra `response.ok` và dữ liệu trả về. Bài dùng cấu hình ở bài 1 với Cache Components tắt."
              },
              {
                "type": "code",
                "label": "Một loader phía server",
                "text": "export async function getCatalog(url) {\n  const response = await fetch(url, { next: { revalidate: 60 } });\n  if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`);\n  const data = await response.json();\n  if (!Array.isArray(data)) throw new Error(\"Catalog sai dạng\");\n  return data;\n}"
              },
              {
                "type": "text",
                "text": "Truyền URL của API JSON mà bạn kiểm soát. `cache: \"no-store\"` lấy dữ liệu theo từng yêu cầu. `cache: \"force-cache\"` yêu cầu Data Cache. `next: { revalidate: 60 }` cho phép làm mới theo thời gian. Chọn một chiến lược phù hợp, tránh ghép tùy chọn mâu thuẫn. Cache dữ liệu, render route và cache điều hướng có phạm vi khác nhau."
              },
              {
                "type": "text",
                "text": "Static phù hợp trang tương đối ổn định. Dynamic render theo yêu cầu phù hợp dữ liệu gắn user hoặc request. API như `cookies()` có ảnh hưởng tới cách route render. Trong dự án bật Cache Components, đọc hướng dẫn tương ứng trước khi dùng `\"use cache\"`."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Phân biệt tải dữ liệu, render và làm mới"
              },
              {
                "type": "text",
                "text": "Lấy dữ liệu là việc đọc resource từ API/DB. Render tạo UI từ kết quả. Cache giữ một kết quả để dùng lại theo chính sách. Mỗi lựa chọn nên dựa vào dữ liệu dành cho ai, thay đổi nhanh thế nào và mức trễ chấp nhận được."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`response.ok`",
                    "Kiểm tra HTTP thành công trước khi parse JSON. Dữ liệu có thể vẫn sai dạng và cần xác nhận."
                  ],
                  [
                    "`loading.js` và `Suspense`",
                    "Hiện fallback trong phần đang chờ. Với Suspense, có thể giữ phần khác khả dụng."
                  ],
                  [
                    "`error.js`",
                    "Ranh giới lỗi cho cây bên dưới. Ca không có record có thể dùng not-found hoặc empty UI tùy route."
                  ],
                  [
                    "`no-store`, `force-cache`, `revalidate`",
                    "Chọn chính sách cho fetch tùy thời điểm hoặc độ mới. Tập dùng mô hình khi Cache Components tắt."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-06.webp",
                "caption": "Bốn nhánh của luồng tải. Dữ liệu rỗng vẫn là kết quả hợp lệ; API lỗi đi qua ranh giới lỗi.",
                "width": 1400,
                "height": 316
              },
              {
                "type": "heading",
                "text": "Tạo ba phản hồi có chủ đích"
              },
              {
                "type": "text",
                "text": "Đặt API cục bộ trả `[{\"title\":\"HTML\"}]`, sau đó `[]`, rồi status 500. Ghi rõ UI mong đợi trước khi chạy. Với loading, dùng dữ liệu có độ trễ trong môi trường học và thử điều hướng mới để quan sát fallback."
              },
              {
                "type": "text",
                "text": "Nếu kết quả vừa sửa bị cũ, kiểm tra route chạy production chưa, nguồn dữ liệu nào được cache, và chỗ ghi có làm mới dữ liệu liên quan không."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Streaming và lỗi"
              },
              {
                "type": "code",
                "label": "app/lessons/loading.js",
                "text": "export default function Loading() {\n  return <p role=\"status\">Đang tải danh sách bài học…</p>;\n}"
              },
              {
                "type": "code",
                "label": "app/lessons/error.js",
                "text": "\"use client\";\n\nexport default function ErrorPage({ reset }) {\n  return (\n    <section>\n      <h2>Đọc danh sách thất bại</h2>\n      <button type=\"button\" onClick={() => reset()}>Thử lại</button>\n    </section>\n  );\n}"
              },
              {
                "type": "text",
                "text": "Dùng `Suspense` quanh vùng chậm khi phần còn lại có thể xuất hiện trước. Khi hai truy vấn độc lập, khởi động cả hai trước khi chờ bằng `Promise.all` nếu cần cả hai kết quả. List rỗng hợp lệ có thông báo rỗng. Quan sát cache bằng bản production vì lúc phát triển có cơ chế bổ sung."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Chọn cách fetch điểm số riêng theo phiên.",
            "Giữ phiên ở server, kiểm tra quyền và dùng `cache: \"no-store\"` hoặc truy vấn riêng theo request tùy nguồn."
          ],
          [
            "Catalog chung cập nhật mỗi phút, chọn cấu hình fetch.",
            "Dùng `next: { revalidate: 60 }` theo cấu hình bài này."
          ],
          [
            "Tạo ca phân biệt danh sách rỗng và lỗi từ API.",
            "API trả JSON `[]` với HTTP 200 để thấy empty state. API lỗi để kiểm tra error boundary."
          ],
          [
            "Bài học chung cập nhật hằng ngày còn điểm thi riêng theo người. Hai nguồn dùng cùng loại cache được không?",
            "Nên chọn theo yêu cầu độ mới và riêng tư. Catalog có thể cache theo thời gian; điểm thi cần kiểm tra phiên và đọc riêng theo người dùng ở server."
          ]
        ]
      },
      {
        "id": "07",
        "title": "Route Handler và cập nhật dữ liệu",
        "goal": "Tạo API JSON và hiểu các bước kiểm tra khi gửi thay đổi từ form.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`route.js` xuất từng phương thức HTTP như `GET` hay `POST` và dùng Request/Response. Đặt dưới `app/api` để URL rõ. Một segment không thể dùng `page.js` và `route.js` cho cùng đích. Dùng Route Handler khi browser hoặc dịch vụ cần gọi qua HTTP."
              },
              {
                "type": "code",
                "label": "app/api/lessons/route.js",
                "text": "import { lessons } from \"../../../lib/lessons\";\n\nexport function GET() {\n  return Response.json(lessons);\n}\n\nexport async function POST(request) {\n  let payload;\n  try {\n    payload = await request.json();\n  } catch {\n    return Response.json({ error: \"JSON không hợp lệ\" }, { status: 400 });\n  }\n  const title = typeof payload?.title === \"string\"\n    ? payload.title.trim() : \"\";\n  if (title.length < 2 || title.length > 80) {\n    return Response.json({ error: \"Tiêu đề cần 2–80 ký tự\" },\n      { status: 400 });\n  }\n  return Response.json({ title, preview: true });\n}"
              },
              {
                "type": "text",
                "text": "Route minh họa kiểm tra và trả kết quả xem trước. Mở `/api/lessons` để thấy GET. Cho app chạy ở cổng 3000 rồi dùng PowerShell:"
              },
              {
                "type": "code",
                "label": "PowerShell",
                "text": "$argsHttp = @{\n  Method = \"Post\"\n  Uri = \"http://localhost:3000/api/lessons\"\n  ContentType = \"application/json; charset=utf-8\"\n  Body = (@{ title = \"Luyện Next.js\" } | ConvertTo-Json)\n}\nInvoke-RestMethod @argsHttp"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo một yêu cầu POST qua Route Handler"
              },
              {
                "type": "text",
                "text": "Request có method POST, URL và JSON body. `request.json()` đọc body, nhưng có thể ném lỗi khi cú pháp sai. Sau đó kiểm tra title là chuỗi có độ dài chấp nhận được. Khi hợp lệ, ví dụ chỉ trả JSON xem trước; GET vẫn lấy danh sách ban đầu."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`export function GET()`",
                    "Đăng ký xử lý GET theo quy ước tệp route.js. Trình duyệt gõ URL dùng GET."
                  ],
                  [
                    "`POST(request)`",
                    "Đọc nội dung đã gửi từ client. Cần tách lỗi parse và lỗi validation."
                  ],
                  [
                    "`Response.json(data, { status })`",
                    "Tạo JSON response với status cụ thể. Mặc định thành công là 200."
                  ],
                  [
                    "Server Action",
                    "Phục vụ hành động UI. Nó có thể nhận FormData và trả trạng thái tới hook được dùng trong ví dụ."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-07.webp",
                "caption": "Phản hồi POST thật của mẫu Route Handler. Title hợp lệ cho preview, còn title rỗng cho HTTP 400.",
                "width": 1400,
                "height": 224
              },
              {
                "type": "heading",
                "text": "Thử nhánh rỗng và nhánh hợp lệ"
              },
              {
                "type": "text",
                "text": "Gửi `{ \"title\": \"   \" }`, nhìn status và thông báo. Gửi lại `{ \"title\": \"Luyện Next.js\" }` rồi mở danh sách GET để kiểm tra dữ liệu không tăng. Khi chuyển sang ghi thật, thêm kiểm tra phiên và quyền, lưu một lần và chọn mã status theo hợp đồng."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Server Actions cho form"
              },
              {
                "type": "text",
                "text": "Server Action là Server Function dùng cho hành động UI, chẳng hạn lưu form. Nó có thể lấy `FormData` từ `<form action={saveLesson}>`. Mỗi thao tác ghi thật cần đọc phiên, kiểm tra quyền với thao tác cụ thể, kiểm tra dữ liệu, ghi rồi làm mới dữ liệu. `revalidatePath(\"/lessons\")` là một cách làm mới route sau khi ghi."
              },
              {
                "type": "code",
                "label": "app/lessons/actions.js",
                "text": "\"use server\";\n\nexport async function validateLesson(_previousState, formData) {\n  const input = formData.get(\"title\");\n  const title = typeof input === \"string\" ? input.trim() : \"\";\n  if (title.length < 2 || title.length > 80) {\n    return { error: \"Tiêu đề cần 2–80 ký tự\" };\n  }\n  return { title };\n}"
              },
              {
                "type": "text",
                "text": "Trong Client Component, `const [state, action, pending] = useActionState(validateLesson, {});` nhận state từ action. Gắn `<form action={action}>`, cung cấp input có `name=\"title\"`, hiển thị `state.error` và trạng thái pending. Với API thật, dùng 201 khi đã tạo record và 404 khi tài nguyên không tồn tại."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thử POST với title rỗng và title hợp lệ.",
            "Title rỗng trả 400. Title hợp lệ trả 200 với `preview: true` vì ví dụ chưa tạo record."
          ],
          [
            "Một ứng dụng khác cần gọi endpoint công khai. Chọn Route Handler hay Server Action?",
            "Dùng Route Handler, định nghĩa phương thức, JSON, lỗi và quyền truy cập."
          ],
          [
            "Sau khi cập nhật DB bằng action, cần làm gì để danh sách cập nhật?",
            "Làm mới route hoặc tag dữ liệu liên quan rồi kiểm tra UI và record."
          ],
          [
            "Hai tình huống, server trả 400 với JSON sai cú pháp và với title rỗng. Làm sao biết sai ở bước nào?",
            "Đọc body lỗi, ví dụ “JSON không hợp lệ” đến từ catch khi parse; “Tiêu đề cần 2–80 ký tự” đến từ bước validation sau parse."
          ]
        ]
      },
      {
        "id": "08",
        "title": "Giao diện metadata ảnh và hiệu năng",
        "goal": "Dùng CSS Modules, metadata và ảnh có kích thước đúng trong Next.js.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "CSS Modules đặt tên class theo phạm vi module. Để reset, token và font chung, dùng `app/globals.css` được import trong root layout. Với thành phần dùng lại, tạo class CSS Module riêng. Dùng HTML ngữ nghĩa và focus như trong giáo trình HTML/CSS."
              },
              {
                "type": "code",
                "label": "app/lessons/page.module.css",
                "text": ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 1rem;\n}"
              },
              {
                "type": "code",
                "label": "app/lessons/page.js",
                "text": "import Link from \"next/link\";\nimport styles from \"./page.module.css\";\nimport { lessons } from \"../../lib/lessons\";\n\nexport const metadata = { title: \"Danh sách bài học\" };\n\nexport default function LessonsPage() {\n  return <main>\n    <h1>Danh sách bài học</h1>\n    <ul className={styles.grid}>\n      {lessons.map(lesson => <li key={lesson.slug}>\n        <Link href={`/lessons/${lesson.slug}`}>{lesson.title}</Link>\n      </li>)}\n    </ul>\n  </main>;\n}"
              },
              {
                "type": "text",
                "text": "Metadata có thể tĩnh hoặc lấy qua `generateMetadata` ở Server Page/Layout. Đặt title và description rõ ràng. Route động dùng cùng dữ liệu nguồn với trang để tránh mô tả sai. Kiểm tra tab và HTML khi mở URL trực tiếp."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc phần giao diện và tối ưu được gì"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`page.module.css` và `styles.grid`",
                    "CSS Modules tạo tên class riêng theo mô-đun. Dùng giá trị đã import để gắn class."
                  ],
                  [
                    "`globals.css`",
                    "Hợp với token màu, reset và kiểu cơ sở toàn app. Thường được import ở root layout."
                  ],
                  [
                    "`metadata` và `generateMetadata`",
                    "Khai báo dữ liệu trang tĩnh hoặc tính theo tham số động ở server."
                  ],
                  [
                    "`Image`, `width`, `height`, `sizes`, `alt`",
                    "Image tạo ảnh ưu tiên bố cục đúng. Width/height giúp chừa tỷ lệ, sizes giúp chọn nguồn, alt mô tả nội dung."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-08.webp",
                "caption": "Danh sách bài học với CSS Module. Ở cửa sổ hẹp các mục xếp theo cột; ở cửa sổ rộng lưới có thể đặt cạnh nhau.",
                "width": 1400,
                "height": 296
              },
              {
                "type": "heading",
                "text": "Đo một thay đổi nhỏ"
              },
              {
                "type": "text",
                "text": "Thử mở trang danh sách trên điện thoại mô phỏng 360px và desktop 960px. Trong Elements, nhìn class đã được sinh từ `styles.grid`. Sau đó đặt ảnh study ở đúng public, dùng Image và xem Network của bản production. Khi ảnh bị 404, kiểm tra URL; khi ảnh quá lớn, đối chiếu sizes và diện tích thực trước khi tăng nén."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Ảnh và JavaScript"
              },
              {
                "type": "text",
                "text": "Tạo ảnh `public/study.jpg` có kích thước như ví dụ hoặc sửa width và height theo ảnh thật. `next/image` hỗ trợ ảnh thích ứng và chừa vị trí. Với nguồn bên ngoài, khai báo `remotePatterns` trong cấu hình. Với `fill`, cha cần kích thước và position phù hợp. Thêm `sizes` khớp bố cục."
              },
              {
                "type": "code",
                "label": "Đoạn dùng trong một component",
                "text": "import Image from \"next/image\";\n\nexport default function StudyImage() {\n  return <Image src=\"/study.jpg\" width={640} height={360}\n    alt=\"Bàn học có laptop và sổ tay\"\n    sizes=\"(min-width: 768px) 640px, 100vw\"\n    style={{ maxWidth: \"100%\", height: \"auto\" }} />;\n}"
              },
              {
                "type": "text",
                "text": "Giữ client bundle nhỏ bằng ranh giới theo chức năng. Với component nặng chỉ mở khi cần, cân nhắc dynamic import rồi đo lại. Dùng Network, Lighthouse và Performance trong production để kiểm tra tài nguyên lớn, ảnh đầu trang và thao tác chậm."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Đổi title theo slug của trang chi tiết.",
            "Thêm `generateMetadata({ params })`, await params, tra slug và trả `{ title }`."
          ],
          [
            "Khi Next Image dùng `fill` nhưng ảnh vô hình, kiểm tra điều gì?",
            "Kiểm tra kích thước và position của cha, đường dẫn ảnh và phản hồi Network."
          ],
          [
            "Khi chỉ nút cần state, chọn ranh giới client ở đâu?",
            "Tách nút thành Client Component. Giữ Page ở server để hạn chế JS và truy cập dữ liệu đúng phía."
          ],
          [
            "Có hai file CSS Modules đều có class `.grid`. Thường class nào được dùng ở page?",
            "Page nhận class đã biến đổi từ đúng module mà nó import. Hai module có thể dùng cùng tên cục bộ mà vẫn được tách phạm vi."
          ]
        ]
      },
      {
        "id": "09",
        "title": "Phiên đăng nhập kiểm thử và triển khai",
        "goal": "Kiểm tra quyền ở tầng server và chạy bản production cục bộ.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Xác thực xác định người dùng là ai. Phân quyền xác định họ được đọc hoặc sửa dữ liệu nào. Chọn thư viện xác thực phù hợp với repo, cấu hình callback URL và bí mật theo tài liệu. Với session cookie, dùng HttpOnly, Secure trên HTTPS và SameSite phù hợp. Dùng cách thư viện hỗ trợ để bảo vệ thao tác ghi qua cookie."
              },
              {
                "type": "text",
                "text": "Kiểm tra quyền gần truy vấn, trong Route Handler và Server Action. Máy chủ xác minh phiên và quyền theo id đối tượng. Proxy có thể điều hướng sớm, còn dữ liệu nhạy cảm cần kiểm tra ở tầng truy cập. Giữ `.env.local` ngoài Git và cung cấp `.env.example` với tên biến hoặc giá trị mẫu."
              },
              {
                "type": "code",
                "label": "Lệnh chuẩn bị bản production",
                "text": "npx.cmd eslint .\nnpm.cmd run build\nnpm.cmd run start"
              },
              {
                "type": "text",
                "text": "Dừng dev server trước khi start nếu dùng cùng cổng. Build cần các biến được đọc lúc build, start cần biến dùng lúc chạy. Trên máy chủ tự quản, cấu hình HTTPS, biến môi trường, log và phiên bản Node. Static export phù hợp trang xuất sẵn. Action ghi và phiên đăng nhập cần môi trường chạy tương thích."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc một lần chạy production"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`npm run build`",
                    "Tạo bản tối ưu và kiểm tra có thể build. Output route cho biết cách mỗi route được xử lý ở bản đang chạy."
                  ],
                  [
                    "`npm run start`",
                    "Phục vụ bản đã build. Nếu sửa code sau build, cần build lại để nghiệm thu thay đổi."
                  ],
                  [
                    "Session",
                    "Đại diện trạng thái xác thực. Tầng server xác minh session trước khi thực hiện tác vụ."
                  ],
                  [
                    "Quyền theo tài nguyên",
                    "Kiểm tra id, chủ sở hữu hoặc role ở nơi xử lý dữ liệu. Một người đăng nhập vẫn có thể không có quyền sửa."
                  ],
                  [
                    "Biến môi trường",
                    "Giữ bí mật trên server. Chỉ đặt tiền tố NEXT_PUBLIC cho thông tin có thể hiển thị phía client."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-09.webp",
                "caption": "Đầu ra build của dự án mẫu với trang tĩnh, route động và API. Dùng production để kiểm tra hành vi khác với khi sửa nóng.",
                "width": 1400,
                "height": 335
              },
              {
                "type": "heading",
                "text": "Thử từ vai trò người dùng"
              },
              {
                "type": "text",
                "text": "Chạy build và start, mở đường dẫn chi tiết trực tiếp. Sau đó thử danh sách, slug sai và GET API. Nếu dự án đã có đăng nhập, thử với phiên thiếu, phiên của chủ và phiên của tài khoản khác. Ghi kỳ vọng cho từng ca: UI hiển thị gì, status mong đợi và dữ liệu lưu hay giữ nguyên."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra trước khi giao"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Unit test hàm lọc và chuẩn hóa dữ liệu. Test tích hợp endpoint qua HTTP. Dùng trình duyệt kiểm tra danh sách, trang chi tiết, 404 và màn hình hẹp."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Dùng hai tài khoản thử quyền đọc và sửa. Dùng phiên hết hạn kiểm tra UI quay về đăng nhập. Thử refresh trang riêng và link trực tiếp."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Đặt bí mật trên môi trường deploy. Chạy build, xem output route, start rồi mở URL. Nếu production lỗi dù dev chạy, kiểm tra biến môi trường, dịch vụ mạng, chữ hoa thường trong đường dẫn và cache."
              },
              {
                "type": "code",
                "label": "Kiểm tra endpoint từ Windows",
                "text": "Invoke-RestMethod -Uri http://localhost:3000/api/lessons"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Vì sao `NEXT_PUBLIC_DB_PASSWORD` sai cho mật khẩu DB?",
            "Tiền tố này dành cho giá trị có thể xuất hiện ở client. Dùng `DATABASE_URL` và đọc từ module server."
          ],
          [
            "Viết ba ca test quyền cho thao tác sửa tài nguyên.",
            "Chủ sở hữu sửa được. Tài khoản khác bị từ chối. Người chưa đăng nhập bị yêu cầu xác thực."
          ],
          [
            "Chạy bản production và quan sát route chi tiết với slug sai.",
            "Chạy build rồi start, mở `/lessons/random`. Kiểm tra nội dung not-found và liên kết quay lại."
          ],
          [
            "Bạn đổi biến môi trường công khai sau khi đã build nhưng vẫn thấy giá trị cũ ở browser. Kiểm tra gì?",
            "Kiểm tra biến có tiền tố NEXT_PUBLIC và được đóng vào bundle lúc build không. Cập nhật biến rồi tạo lại build nếu ứng dụng dùng cơ chế đó."
          ]
        ]
      },
      {
        "id": "10",
        "title": "Dự án cổng bài học",
        "goal": "Ghép routing, Server Components, tương tác và API vào bản demo chạy production.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Tạo trang `/lessons`, chi tiết `/lessons/[slug]` và `/api/lessons`. Thêm trường mô tả vào từng mục trong `lib/lessons.js`. Hiện tiêu đề và thời lượng. Dùng Link với slug đúng. Nút Toggle ghi dấu học trong state hoặc localStorage theo slug nếu cần lưu sau reload."
              },
              {
                "type": "code",
                "label": "Tìm bài dùng chung từ lib/lessons.js",
                "text": "export function findLesson(slug) {\n  return lessons.find(lesson => lesson.slug === slug);\n}"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Dùng danh sách ở bài 8 và thay route động ở bài 4 bằng `findLesson(slug)`. Render tiêu đề từ record, gọi `notFound()` nếu thiếu. Thêm `generateMetadata`."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Gắn nút từ bài 5 vào chi tiết. Giữ trang ở server và nút ở client. Nếu dùng localStorage, đọc khi đã mount và ghi trong sự kiện đổi trạng thái."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Thêm `loading.js`, `not-found.js` và `error.js` ở nơi cần. Tạm tạo lỗi trong dev để thấy fallback, rồi phục hồi trước khi build."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Giữ GET API làm dữ liệu công khai. Giữ POST xem trước hoặc mở rộng với DB, phiên và phân quyền. Viết README ghi Node, lệnh cài `npm ci`, URL và giới hạn demo."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Ghép cổng bài học theo một hợp đồng dữ liệu"
              },
              {
                "type": "text",
                "text": "Mỗi record có slug duy nhất, title, minutes và mô tả. Danh sách và chi tiết đọc từ một module để không lệch tên khóa. Link dẫn theo slug. Khi server không tìm thấy record, hiển thị trang báo thiếu và giữ nút quay lại danh sách."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`lib/lessons.js`",
                    "Nguồn dữ liệu hiện tại và hàm tìm theo slug. Có thể thay phần đọc bằng truy vấn async sau này."
                  ],
                  [
                    "`app/lessons/[slug]/page.js`",
                    "Đọc slug, chọn record, render nội dung. Metadata đọc cùng nguồn dữ liệu."
                  ],
                  [
                    "`Toggle`",
                    "Thành phần tương tác nhỏ, nhận dữ liệu vừa đủ. Dùng localStorage theo slug nếu muốn ghi nhớ bản demo trên máy."
                  ],
                  [
                    "`app/api/lessons/route.js`",
                    "Giao diện HTTP cho danh sách và POST xem trước. API cần có schema, status và auth khi ghi dữ liệu thật."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nextjs-10.webp",
                "caption": "Luồng demo từ danh sách sang chi tiết, có nút lưu trên trang. Một slug thiếu đi qua giao diện not-found thay vì tạo một bài rỗng.",
                "width": 1400,
                "height": 296
              },
              {
                "type": "heading",
                "text": "Tự kiểm tra từ dự án mới"
              },
              {
                "type": "text",
                "text": "Sau khi thêm record CSS hoặc Flexbox, kiểm tra Link trong danh sách, truy cập trực tiếp, metadata, thời lượng và fallback. Làm thử ngay ở bản production. Nếu muốn tiếp tục với TypeScript, chuyển một file component nhỏ, định nghĩa kiểu cho Lesson và props, rồi chạy lệnh type-check của dự án."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tiêu chí nghiệm thu"
              },
              {
                "type": "bullet",
                "text": "Mất gốc. Chạy ứng dụng, đọc cây tệp và tạo route đơn giản."
              },
              {
                "type": "bullet",
                "text": "Intern. Thêm bài và điều hướng tới chi tiết, xử lý slug sai, áp CSS Module."
              },
              {
                "type": "bullet",
                "text": "Fresher. Chứng minh build/start hoạt động, giải thích ranh giới server/client, kiểm tra endpoint và biết khi nào cần invalidation hoặc kiểm tra quyền."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm một bài có slug `flexbox`, rồi mở trực tiếp URL.",
            "Thêm record trong `lib/lessons.js`, mở `/lessons/flexbox` và kiểm tra liên kết lẫn metadata."
          ],
          [
            "Chuẩn bị một ca kiểm tra Toggle và một ca 404.",
            "Bấm nút và kiểm tra chữ cùng `aria-pressed`. Mở `/lessons/does-not-exist` để thấy trạng thái chưa tìm thấy."
          ],
          [
            "Giải thích nơi cần sửa khi chuyển dữ liệu trong mã sang Postgres.",
            "Thay module dữ liệu bằng truy vấn server có tham số, cập nhật hàm gọi async, bảo vệ biến môi trường và kiểm tra chiến lược làm mới."
          ],
          [
            "Nếu cùng title xuất hiện hai lần với slug khác nhau, lưu dấu đã học nên khóa theo gì?",
            "Dùng slug ổn định hoặc id riêng. Title có thể trùng hoặc đổi, nên dùng title sẽ gộp nhầm hai bài."
          ]
        ]
      }
    ],
    "sources": [
      [
        "Cài VS Code trên Windows",
        "https://code.visualstudio.com/docs/setup/windows",
        "Bộ cài theo tài khoản Windows và thiết lập PATH."
      ],
      [
        "Tải Cursor",
        "https://cursor.com/download",
        "Bộ cài theo hệ điều hành và kiến trúc."
      ],
      [
        "Tải Node.js",
        "https://nodejs.org/en/download",
        "Chọn một bản LTS còn hỗ trợ, đúng kiến trúc máy."
      ],
      [
        "React Learn",
        "https://react.dev/learn",
        "Component, state, sự kiện và effect."
      ],
      [
        "Cài Next.js",
        "https://nextjs.org/docs/app/getting-started/installation",
        "Yêu cầu môi trường và trình tạo ứng dụng."
      ],
      [
        "Server và Client Components",
        "https://nextjs.org/docs/app/getting-started/server-and-client-components",
        "Ranh giới thực thi, props và hydration."
      ],
      [
        "Caching khi tắt Cache Components",
        "https://nextjs.org/docs/app/guides/caching-without-cache-components",
        "Mô hình fetch và revalidation dùng trong tập này."
      ],
      [
        "Route Handlers",
        "https://nextjs.org/docs/app/getting-started/route-handlers",
        "Quy ước route.js và Request/Response."
      ],
      [
        "Xác thực trong Next.js",
        "https://nextjs.org/docs/app/guides/authentication",
        "Session, phân quyền và bảo vệ lớp dữ liệu."
      ],
      [
        "Deploy Next.js",
        "https://nextjs.org/docs/app/guides/deploying-to-platforms",
        "Yêu cầu môi trường chạy production."
      ],
      [
        "React Render và Commit",
        "https://react.dev/learn/render-and-commit",
        "Cách một cập nhật state trở thành thay đổi trên giao diện."
      ]
    ]
  },
  {
    "id": "nodejs",
    "title": "Node.js",
    "short": "Node.js",
    "description": "Bạn sẽ chạy JavaScript ngoài trình duyệt, xây REST API bằng Express 5, rồi lưu việc học trong PostgreSQL. Trước khi bắt đầu, hãy biết hàm, object, module và async/await. Đọc bài cài PostgreSQL khi đến bài kết nối dữ liệu.",
    "path": [
      [
        "Nhập môn · Bài 01–03",
        "Cài Node.js, làm quen npm, cấu hình và xử lý tệp."
      ],
      [
        "Intern · Bài 04–07",
        "Hiểu HTTP, tạo API CRUD, xử lý lỗi và nối PostgreSQL."
      ],
      [
        "Fresher · Bài 08–10",
        "Kiểm tra phân quyền, kiểm thử HTTP và hoàn thiện API có lưu dữ liệu."
      ]
    ],
    "lessons": [
      {
        "id": "01",
        "title": "Cài Node.js và hiểu môi trường chạy",
        "goal": "Chạy chương trình từ terminal, đọc tham số và phân biệt Node.js với JavaScript trong trình duyệt.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Node.js chạy JavaScript ngoài trình duyệt. Nó có module đọc tệp, tạo máy chủ HTTP và truy cập thông tin tiến trình. Node.js dùng V8 để chạy JavaScript và có event loop để xử lý I/O bất đồng bộ. Phần tính toán JavaScript dài vẫn có thể giữ luồng xử lý chính và làm yêu cầu khác phải đợi."
              },
              {
                "type": "heading",
                "text": "Cài đặt trên Windows"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Tải Node.js 24 LTS bản Windows Installer đúng x64 hoặc ARM64 từ nguồn chính thức. Giữ các lựa chọn Node.js, npm và PATH trong cài đặt. Mở lại cửa sổ terminal."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Cài VS Code Windows User Installer hoặc Cursor bản Windows. Tạo thư mục `node-study`, rồi dùng File → Open Folder và Terminal → New Terminal."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Chạy `node -v`, `npm.cmd -v` và `Get-Command node`. Nếu PowerShell chặn `npm.ps1`, gọi `npm.cmd`. Không thấy node thì kiểm tra PATH và mở lại ứng dụng."
              },
              {
                "type": "code",
                "label": "hello.mjs",
                "text": "const name = process.argv[2] ?? \"bạn\";\nconsole.log(`Xin chào ${name}`);\nconsole.log(\"Node:\", process.version);\nconsole.log(\"Thư mục làm việc:\", process.cwd());"
              },
              {
                "type": "code",
                "label": "PowerShell",
                "text": "node hello.mjs Minh"
              },
              {
                "type": "text",
                "text": "`process.argv[0]` là đường dẫn Node và `process.argv[1]` là tệp chương trình. Đối số đầu tiên người học truyền ở vị trí 2. Thư mục làm việc là nơi tiến trình được khởi động, có thể khác thư mục chứa script."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc lệnh chạy và đối số"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`node hello.mjs Minh`",
                    "node là tiến trình chạy, hello.mjs là script, Minh là đối số."
                  ],
                  [
                    "`process.argv`",
                    "Mảng gồm đường dẫn node, đường dẫn script và các đối số. Vị trí 2 là đối số đầu."
                  ],
                  [
                    "`process.cwd()`",
                    "Trả thư mục hiện tại của tiến trình. Đường dẫn tương đối thường tính từ đây."
                  ],
                  [
                    "`process.version`",
                    "Trả phiên bản Node đang chạy. Kiểm tra cùng Get-Command node nếu máy cài nhiều bản."
                  ],
                  [
                    "`?? \"bạn\"`",
                    "Dùng chữ bạn khi đối số là undefined hoặc null."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-01.webp",
                "caption": "Kết quả khi truyền một tên và khi bỏ đối số. Prompt xuất hiện lại vì script đã chạy xong.",
                "width": 1400,
                "height": 251
              },
              {
                "type": "heading",
                "text": "Quan sát mất hoặc thừa đối số"
              },
              {
                "type": "text",
                "text": "Gõ `node hello.mjs \"Minh An\"`, rồi bỏ nháy và thử lại. Không có nháy, shell tách Minh và An. In thêm `console.log(process.argv.slice(2));` để xem mảng đầu vào. Nếu Node báo không tìm thấy file, dùng `Get-Location` và `Get-ChildItem -Name` để kiểm tra đường dẫn."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Phân biệt chương trình kết thúc và máy chủ chờ"
              },
              {
                "type": "text",
                "text": "Script in thông tin có thể kết thúc ngay khi hết việc. Server giữ socket lắng nghe nên tiếp tục chạy. Dùng Ctrl+C để dừng tiến trình đang chạy trong terminal. Khi lỗi xảy ra, đọc tên lỗi, mã nếu có như `ENOENT`, và các dòng stack thuộc tệp bạn viết."
              },
              {
                "type": "text",
                "text": "Nếu cần biến cấu hình, Node.js đọc từ `process.env`. Các giá trị môi trường thường là chuỗi. Trạng thái thiếu cần được xử lý trước khi bắt đầu phục vụ. Chạy script từ đúng thư mục khi công cụ dựa vào đường dẫn tương đối."
              },
              {
                "type": "code",
                "label": "Mở REPL hoặc chạy lệnh nhanh",
                "text": "node\n# Trong REPL: 2 + 3\n# Gõ .exit để thoát\nnode -e \"console.log(process.platform)\""
              }
            ]
          }
        ],
        "exercises": [
          [
            "Chạy script với tên có dấu cách, rồi chạy không truyền tên.",
            "Chạy `node hello.mjs \"Minh An\"` rồi `node hello.mjs`. Lần sau dùng giá trị mặc định “bạn”."
          ],
          [
            "Từ thư mục cha, chạy `node .\\node-study\\hello.mjs`. Dự đoán `cwd()`.",
            "`cwd()` là thư mục cha đang mở trong terminal."
          ],
          [
            "`document.querySelector` có chạy được ngay trong script Node này không?",
            "Script Node bình thường không có DOM trình duyệt. Dùng DOM ở trang web hoặc môi trường kiểm thử có DOM."
          ],
          [
            "Với `node hello.mjs \"Minh An\" intern`, argv[2] và argv[3] là gì?",
            "Lần lượt là `\"Minh An\"` và `\"intern\"`. Nháy gom cả tên có khoảng trắng thành một đối số."
          ]
        ]
      },
      {
        "id": "02",
        "title": "npm module và cấu hình dự án",
        "goal": "Khởi tạo package, dùng ES Module và đọc cấu hình mà không đưa bí mật vào Git.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`npm init -y` tạo `package.json`. `npm install express@5` cài Express 5 và lưu vào dependencies. `npm install -D` dùng cho công cụ phát triển. `npm ci` cài theo lockfile đã commit và yêu cầu lockfile khớp package.json. Npm chạy các script như `npm run dev` từ package. Đọc script trước khi dùng một dự án mới."
              },
              {
                "type": "code",
                "label": "PowerShell trong node-study",
                "text": "npm.cmd init -y\nnpm.cmd pkg set type=module\nnpm.cmd pkg set \"scripts.start=node server.js\"\nnpm.cmd pkg set \"scripts.dev=node --watch server.js\"\nnpm.cmd pkg set \"scripts.test=node --test\""
              },
              {
                "type": "text",
                "text": "Với `\"type\": \"module\"`, tệp `.js` dùng `import`/ `export`. `.mjs` là ES Module bất kể type. `.cjs` dùng CommonJS với `require` và `module.exports`. Dùng `node:` trước tên built-in module, chẳng hạn `node:path`. Với tệp cục bộ, dùng đường dẫn tương đối như `./config.js`."
              },
              {
                "type": "code",
                "label": "config.js",
                "text": "export function getPort(raw = \"3000\") {\n  if (!/^\\d+$/.test(raw)) throw new Error(\"PORT cần là số nguyên\");\n  const port = Number(raw);\n  if (port < 1 || port > 65535) throw new Error(\"PORT ngoài phạm vi\");\n  return port;\n}"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc từng tệp và chọn lệnh phù hợp"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`package.json`",
                    "Khai báo tên, dependencies và scripts. `\"type\": \"module\"` hướng dẫn Node đọc .js như ES Module."
                  ],
                  [
                    "`package-lock.json`",
                    "Ghi phiên bản đã giải cho dependency tree để cài lặp ổn định."
                  ],
                  [
                    "`npm init`, `npm install`, `npm ci`",
                    "Tạo metadata, cài hoặc cập nhật gói, cài theo lockfile đã có."
                  ],
                  [
                    "`export`, `import`, `./`",
                    "Export công khai tên; import lấy tên; ./ trỏ module trong cùng thư mục."
                  ],
                  [
                    "`.env`, `process.env`, `--env-file`",
                    "Tệp env khai báo cặp khóa giá trị. Node nạp khi có flag; code đọc bằng process.env."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-02.webp",
                "caption": "Hai lần chạy config. PORT=3100 được chấp nhận. PORT=70000 bị dừng ở bước đọc cấu hình.",
                "width": 1400,
                "height": 251
              },
              {
                "type": "heading",
                "text": "Xác định lỗi do cấu hình hay do cổng"
              },
              {
                "type": "text",
                "text": "GetPort kiểm tra dạng chuỗi và miền hợp lệ. Việc này có thể qua với cổng 3000 nhưng mở server vẫn báo EADDRINUSE nếu tiến trình khác giữ cổng. Trường hợp đầu sửa env, trường hợp sau tìm tiến trình hoặc đổi cổng."
              },
              {
                "type": "text",
                "text": "Lưu `.env.example` với PORT mẫu. Nếu script chỉ gọi `node server.js`, tệp .env chưa được nạp tự động. Truyền flag hoặc khai báo biến trong môi trường chạy."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Biến môi trường và kiểm tra cấu hình"
              },
              {
                "type": "code",
                "label": "server.js tạm để thử cấu hình",
                "text": "import { getPort } from \"./config.js\";\n\nconst port = getPort(process.env.PORT);\nconsole.log(`Sẽ chạy trên cổng ${port}`);"
              },
              {
                "type": "text",
                "text": "Tạo `.env` có dòng `PORT=3100` và chạy `node --env-file=.env server.js`. Lệnh trong `package.json` chỉ dùng tệp env nếu bạn cấu hình hoặc truyền biến từ môi trường. Tạo `.gitignore` với `node_modules/` và `.env`. Có thể commit `.env.example` chứa cấu hình mẫu dùng để hướng dẫn."
              },
              {
                "type": "text",
                "text": "Các gói có phiên bản kiểu major.minor.patch. Với gói Express 5, mã nên dựa vào tài liệu major 5. Khi cập nhật gói, đọc thay đổi, chạy test và kiểm tra lockfile."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Đặt `PORT=4000` cho một lần chạy bằng PowerShell rồi gỡ biến.",
            "Chạy `$env:PORT=\"4000\"`, `npm.cmd start`, rồi `Remove-Item Env:PORT` trong terminal đó."
          ],
          [
            "Khi chuyển dự án cho bạn, những tệp nào giữ để cài đúng dependencies?",
            "Giữ `package.json` và `package-lock.json`. Người nhận chạy `npm.cmd ci`."
          ],
          [
            "Dự đoán kết quả cho `PORT=-1` và `PORT=70000`.",
            "`-1` lỗi “PORT cần là số nguyên” theo định dạng chữ số. `70000` lỗi ngoài phạm vi."
          ],
          [
            "Sau `npm ci`, vì sao ứng dụng vẫn có thể báo thiếu biến môi trường?",
            "Npm cài gói theo lockfile. Cần tự tạo env từ mẫu hoặc thiết lập biến trong môi trường rồi dùng lệnh chạy phù hợp."
          ]
        ]
      },
      {
        "id": "03",
        "title": "I/O file stream và event loop",
        "goal": "Đọc tệp bất đồng bộ, xử lý lỗi và chọn stream khi dữ liệu lớn.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "I/O gồm đọc hệ thống tệp, gọi mạng và truy vấn DB. Node.js cho phép bắt đầu công việc I/O rồi tiếp tục nhận việc trong khi chờ. Khi Promise hoàn thành, phần tiếp theo được lên lịch. API đồng bộ như `readFileSync` có thể phù hợp với script khởi tạo nhỏ. Trong xử lý HTTP có nhiều người dùng, ưu tiên dạng bất đồng bộ khi đọc tệp."
              },
              {
                "type": "code",
                "label": "read-notes.js",
                "text": "import { readFile } from \"node:fs/promises\";\n\nconst url = new URL(\"./notes.json\", import.meta.url);\ntry {\n  const text = await readFile(url, \"utf8\");\n  const notes = JSON.parse(text);\n  if (!Array.isArray(notes)) throw new Error(\"Dữ liệu cần là mảng\");\n  console.log(`Có ${notes.length} ghi chú`);\n} catch (error) {\n  console.error(\"Đọc ghi chú thất bại:\", error.code ?? error.message);\n  process.exitCode = 1;\n}"
              },
              {
                "type": "text",
                "text": "Tạo `notes.json` cạnh script với `[{\"title\":\"Ôn Node.js\"}]` rồi chạy `node read-notes.js`. `import.meta.url` giúp tìm tệp cạnh module bất kể terminal mở ở đâu. Thử đổi tên tệp để thấy `ENOENT` và sửa JSON thành dạng lỗi để thấy parser dừng."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc file, parse và tách thông báo lỗi"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`new URL(\"./notes.json\", import.meta.url)`",
                    "Tìm tệp cạnh module ngay cả khi chạy từ thư mục cha."
                  ],
                  [
                    "`readFile(url, \"utf8\")`",
                    "Đọc cả tệp, giải mã UTF-8 và trả Promise chứa chuỗi."
                  ],
                  [
                    "`JSON.parse(text)`",
                    "Chuyển chuỗi sang dữ liệu. Cú pháp sai có thể ném SyntaxError."
                  ],
                  [
                    "`createReadStream()`, `createWriteStream()`",
                    "Đọc và ghi theo chunk, phù hợp dữ liệu lớn."
                  ],
                  [
                    "`pipeline()`",
                    "Ghép nguồn, bước biến đổi và đích. Phối hợp backpressure và chuyển lỗi về nơi await."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-03.webp",
                "caption": "Kết quả với tệp đúng, tệp thiếu và JSON hỏng. Hai ca lỗi dừng ở hai bước khác nhau.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "Chọn API theo khối lượng và mục đích"
              },
              {
                "type": "text",
                "text": "Đọc danh sách JSON nhỏ bằng readFile giúp parse đơn giản. Với log lớn chỉ cần nén, dùng pipeline để không giữ toàn bộ log trong bộ nhớ. Khi tạo file output quan trọng, cân nhắc ghi vào tên tạm rồi đổi tên sau thành công."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Stream và backpressure"
              },
              {
                "type": "text",
                "text": "Đọc cả tệp nhỏ vào bộ nhớ giúp code đơn giản. Với tệp lớn, stream đọc và ghi theo chunk. Backpressure xảy ra khi đích xử lý chậm hơn nguồn. `pipeline` phối hợp luồng và truyền lỗi, giúp không dồn dữ liệu vào bộ nhớ vượt nhu cầu."
              },
              {
                "type": "code",
                "label": "gzip-notes.js",
                "text": "import { createReadStream, createWriteStream } from \"node:fs\";\nimport { pipeline } from \"node:stream/promises\";\nimport { createGzip } from \"node:zlib\";\n\nawait pipeline(\n  createReadStream(new URL(\"./notes.json\", import.meta.url)),\n  createGzip(),\n  createWriteStream(new URL(\"./notes-copy.json.gz\", import.meta.url))\n);"
              },
              {
                "type": "text",
                "text": "`Buffer` biểu diễn bytes. Encoding như UTF-8 ảnh hưởng cách chuyển bytes thành ký tự. Dùng timeout và giới hạn kích thước cho dữ liệu từ người dùng. Khi tải CPU lớn, cân nhắc Worker Threads hoặc job queue và đo bằng profiler."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Nếu chỉ cần đọc một tệp JSON 1KB, chọn API nào?",
            "Dùng `readFile` async với encoding UTF-8, rồi `JSON.parse`."
          ],
          [
            "Khi nén tệp log lớn, giải thích lợi ích của pipeline.",
            "Pipeline xử lý theo chunk và phối hợp backpressure, tránh phải đọc toàn bộ file cùng lúc."
          ],
          [
            "Đổi script đọc để phân biệt file thiếu với JSON lỗi.",
            "Xem `error.code === \"ENOENT\"` để biết file thiếu. Parser có thể ném `SyntaxError` khi JSON sai cú pháp."
          ],
          [
            "Sau khi sửa notes.json từ `[]` thành `{}`, lỗi nằm ở đọc tệp hay kiểm tra dữ liệu?",
            "Tệp đọc được và JSON hợp lệ. Array.isArray trả false và script báo dữ liệu cần là mảng."
          ]
        ]
      },
      {
        "id": "04",
        "title": "HTTP và máy chủ đầu tiên",
        "goal": "Đọc method, path và status, rồi gọi server từ terminal và trình duyệt.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "HTTP là giao thức yêu cầu và phản hồi. Request có method, đích, headers, đôi khi có body. Response có status, headers và body. `GET` đọc. `POST` thường tạo hoặc thực hiện hành động. `PATCH` sửa một phần. `DELETE` yêu cầu xóa. Dùng Content-Type để bên nhận hiểu JSON."
              },
              {
                "type": "image",
                "src": "media/http.webp",
                "caption": "Trình duyệt gửi GET /health. Server phản hồi 200, kiểu JSON và một object ngắn.",
                "width": 1400,
                "height": 305
              },
              {
                "type": "code",
                "label": "http-demo.js",
                "text": "import { createServer } from \"node:http\";\n\nconst server = createServer((req, res) => {\n  const { pathname } = new URL(req.url, \"http://localhost\");\n  const found = req.method === \"GET\" && pathname === \"/health\";\n  res.writeHead(found ? 200 : 404, {\n    \"Content-Type\": \"application/json; charset=utf-8\",\n  });\n  res.end(JSON.stringify(found ? { ok: true } : { error: \"Not found\" }));\n});\n\nserver.listen(3000, \"127.0.0.1\", () => {\n  console.log(\"http://127.0.0.1:3000/health\");\n});"
              },
              {
                "type": "text",
                "text": "Chạy `node http-demo.js`. Mở URL đã in và thử `/missing`. `new URL` tách pathname khỏi query string. Server buộc vào loopback để dùng trên máy. Nếu cổng bận, dừng server cũ hoặc đổi cổng rồi cập nhật URL."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Mổ xẻ một lần gửi HTTP"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`req.method` và `req.url`",
                    "Method mô tả hành động, URL mang path và có thể có query string."
                  ],
                  [
                    "`new URL(req.url, \"http://localhost\")`",
                    "Dùng base nếu req.url là đường dẫn tương đối. Pathname không gồm query."
                  ],
                  [
                    "`res.writeHead(200, {...})`",
                    "Đặt status và headers trước khi gửi nội dung."
                  ],
                  [
                    "`res.end(JSON.stringify(value))`",
                    "Chuyển object sang văn bản JSON và kết thúc phản hồi."
                  ],
                  [
                    "`127.0.0.1` và cổng",
                    "Interface loopback để học cục bộ. Cổng chọn máy chủ cụ thể trên máy."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-04.webp",
                "caption": "Hai phản hồi của máy chủ mẫu. Cùng Content-Type JSON nhưng status và body khác nhau.",
                "width": 1400,
                "height": 224
              },
              {
                "type": "heading",
                "text": "Tự đọc response theo thứ tự"
              },
              {
                "type": "text",
                "text": "Chạy `curl.exe -i` với hai URL. Đọc dòng HTTP, Content-Type, dòng trống rồi body. Thêm query `?check=1` và xác nhận pathname giữ nguyên. Nếu terminal báo cổng bận, kiểm tra tiến trình và sửa đúng URL tương ứng với cổng mới."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Mã trạng thái và kiểu dữ liệu"
              },
              {
                "type": "text",
                "text": "`200` yêu cầu thành công, `201` đã tạo, `204` thành công và không có body. `400` đầu vào không dùng được, `401` thiếu xác thực hợp lệ, `403` đã xác định danh tính nhưng bị cấm, `404` không tìm thấy. `409` trạng thái xung đột, `429` quá nhiều yêu cầu. `500` lỗi server không dự kiến."
              },
              {
                "type": "code",
                "label": "Một terminal khác",
                "text": "curl.exe -i http://127.0.0.1:3000/health\ncurl.exe -i \"http://127.0.0.1:3000/health?check=1\"\ncurl.exe -i http://127.0.0.1:3000/missing"
              },
              {
                "type": "text",
                "text": "REST thường dùng tài nguyên như `/api/tasks` và `/api/tasks/:id`. Giữ schema JSON ổn định. Dùng HTTPS khi ứng dụng thật đi qua mạng. Với JSON đầu vào, kiểm tra Content-Type, giới hạn kích thước và dữ liệu sau parse."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Gọi `GET /health?check=1` và dự đoán status.",
            "200 vì pathname vẫn là `/health`."
          ],
          [
            "Gọi `POST /health` với máy chủ mẫu và dự đoán kết quả thực tế.",
            "404 theo điều kiện hiện tại. API có thể chủ động trả 405 và header Allow khi path tồn tại nhưng method không hỗ trợ."
          ],
          [
            "Tạo thêm route `GET /version` trả JSON.",
            "Thêm nhánh trước fallback với `req.method === \"GET\" && pathname === \"/version\"` và JSON `{ version: \"1\" }`."
          ],
          [
            "Với GET /health?check=1, nếu kiểm tra `req.url === \"/health\"` thì kết quả khác gì?",
            "Req.url còn `?check=1` nên điều kiện sai. Kiểm tra pathname như mẫu sẽ nhận đúng route."
          ]
        ]
      },
      {
        "id": "05",
        "title": "Express routing middleware và API",
        "goal": "Tạo CRUD từng bước và tách app khỏi mã mở cổng để kiểm thử.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Express chuyển yêu cầu qua middleware theo thứ tự khai báo. Middleware có thể xử lý rồi gửi phản hồi, hoặc gọi `next()` để đi tiếp. Dùng `npm.cmd install express@5` tại dự án. Tệp này là bước tạo GET và POST với dữ liệu trong bộ nhớ."
              },
              {
                "type": "code",
                "label": "app.js",
                "text": "import express from \"express\";\nimport { randomUUID } from \"node:crypto\";\n\nexport const app = express();\nconst tasks = [];\napp.use(express.json({ limit: \"32kb\" }));\n\napp.get(\"/health\", (_req, res) => res.json({ ok: true }));\napp.get(\"/api/tasks\", (_req, res) => res.json(tasks));\n\napp.post(\"/api/tasks\", (req, res) => {\n  const title = typeof req.body?.title === \"string\"\n    ? req.body.title.trim() : \"\";\n  if (title.length < 2 || title.length > 80) {\n    return res.status(400).json({ error: \"Tiêu đề cần 2–80 ký tự\" });\n  }\n  const task = { id: randomUUID(), title, done: false };\n  tasks.push(task);\n  return res.status(201).location(`/api/tasks/${task.id}`).json(task);\n});"
              },
              {
                "type": "code",
                "label": "server.js thay tệp tạm ở bài 2",
                "text": "import { app } from \"./app.js\";\nimport { getPort } from \"./config.js\";\n\nconst port = getPort(process.env.PORT);\napp.listen(port, \"127.0.0.1\", () => console.log(`Cổng ${port}`));"
              },
              {
                "type": "text",
                "text": "Chạy `npm.cmd run dev`. Dữ liệu mảng mất khi tiến trình dừng. Dùng bản này để kiểm tra giao diện API, rồi đổi sang DB ở bài 7 khi cần lưu."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo request từ middleware đến record"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Client gửi POST với Content-Type JSON. Express.json parse body trong giới hạn đã đặt."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Express tìm handler khớp method và path. Handler kiểm tra title và gọi trim."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Handler sinh id, ghi vào mảng rồi trả 201 và Location. GET sau đó dùng đường dẫn trong Location để đọc lại record."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`app.use()`",
                    "Đăng ký middleware theo thứ tự. Parser phải nằm trước route cần body."
                  ],
                  [
                    "`app.get()`, `app.post()`",
                    "Đăng ký handler theo method và path. Params và body là hai nguồn khác nhau."
                  ],
                  [
                    "`res.status(201).location(...).json(task)`",
                    "Đặt status, Location và gửi JSON. Return giữ handler khỏi chạy tiếp sau khi gửi."
                  ],
                  [
                    "`app.js` và `server.js`",
                    "App đăng ký logic; server mở cổng. Test có thể import app và chọn cổng tạm."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-05.webp",
                "caption": "Phản hồi đã tạo task. Id trong body và phần cuối Location chỉ cùng một record.",
                "width": 1400,
                "height": 209
              },
              {
                "type": "heading",
                "text": "Kiểm tra dữ liệu bằng GET"
              },
              {
                "type": "text",
                "text": "Ghi id nhận được từ lệnh POST PowerShell. Mở `/api/tasks/<id>` với id thật. Khi dùng mảng, dữ liệu mất sau restart. Kiểm tra này phân biệt persistence với phản hồi đúng trong một phiên."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Route params, query và body"
              },
              {
                "type": "text",
                "text": "`req.params.id` đến từ mẫu route như `/api/tasks/:id`; `req.query` đến từ URL sau dấu hỏi; `req.body` do middleware parse. Ba nguồn có thể bị thiếu hoặc sai kiểu. Kiểm tra đầu vào trước khi xử lý. Nếu xây router riêng, mount bằng `app.use(\"/api/tasks\", router)` và đặt route gốc của router như `router.get(\"/\")`."
              },
              {
                "type": "code",
                "label": "Thêm vào app.js, bên dưới POST",
                "text": "app.get(\"/api/tasks/:id\", (req, res) => {\n  const task = tasks.find(item => item.id === req.params.id);\n  if (!task) return res.status(404).json({ error: \"Không thấy việc\" });\n  return res.json(task);\n});"
              },
              {
                "type": "code",
                "label": "PowerShell để tạo task",
                "text": "$body = @{ title = \"Đọc tài liệu Node.js\" } | ConvertTo-Json\n$paramsHttp = @{\n  Method = \"Post\"\n  Uri = \"http://127.0.0.1:3000/api/tasks\"\n  ContentType = \"application/json; charset=utf-8\"\n  Body = $body\n}\n$task = Invoke-RestMethod @paramsHttp\n$task"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tạo một task, mở URL chi tiết và kiểm tra `done`.",
            "Tạo bằng mẫu PowerShell. Mở `/api/tasks/<id>` với id nhận được. `done` là false."
          ],
          [
            "Gửi title chỉ có khoảng trắng.",
            "Nhận 400 vì sau trim title rỗng."
          ],
          [
            "Đọc tất cả task rồi khởi động lại server để kiểm tra phạm vi dữ liệu.",
            "GET danh sách có task đã tạo rồi trở về mảng rỗng sau khi restart."
          ],
          [
            "Sau khi bỏ middleware express.json, gửi body JSON hợp lệ. Handler mẫu phản hồi ra sao?",
            "Req.body chưa được parse. Kiểm tra title lấy chuỗi rỗng và trả 400 dù JSON client gửi hợp lệ."
          ]
        ]
      },
      {
        "id": "06",
        "title": "Validation cập nhật và xử lý lỗi",
        "goal": "Phân biệt dữ liệu sai, tài nguyên thiếu và lỗi hệ thống, rồi bổ sung PATCH và DELETE.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Kiểm tra schema đầu vào với kiểu, giới hạn độ dài, phạm vi giá trị và trường được phép. Với PATCH, cần phân biệt field thiếu với field có giá trị false. Ví dụ đầu tiên chỉ cập nhật `done`. Có thể dùng hàm nhỏ hoặc thư viện schema khi nhiều route dùng cùng hợp đồng."
              },
              {
                "type": "code",
                "label": "app.js sau các route của bài 5",
                "text": "app.patch(\"/api/tasks/:id\", (req, res) => {\n  if (typeof req.body?.done !== \"boolean\") {\n    return res.status(400).json({ error: \"done cần là boolean\" });\n  }\n  const task = tasks.find(item => item.id === req.params.id);\n  if (!task) return res.status(404).json({ error: \"Không thấy việc\" });\n  task.done = req.body.done;\n  return res.json(task);\n});\n\napp.delete(\"/api/tasks/:id\", (req, res) => {\n  const index = tasks.findIndex(item => item.id === req.params.id);\n  if (index < 0) return res.status(404).json({ error: \"Không thấy việc\" });\n  tasks.splice(index, 1);\n  return res.status(204).end();\n});"
              },
              {
                "type": "text",
                "text": "Dùng `Invoke-RestMethod` với Method Patch và body `'{\"done\":true}'` tới URL chi tiết. Với Delete, dùng `curl.exe -i -X DELETE <url>` để quan sát 204. Tạo task khác để thử lại. GET id đã xóa cần 404."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Chọn mã lỗi theo nơi phát hiện vấn đề"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "JSON sai cú pháp",
                    "Parser phát lỗi trước handler và chuyển vào middleware lỗi bốn đối số."
                  ],
                  [
                    "`done: \"false\"`",
                    "JSON đúng cú pháp nhưng sai kiểu boolean. PATCH trả 400."
                  ],
                  [
                    "Id không tồn tại",
                    "Dữ liệu đúng kiểu nhưng không tìm thấy record, trả 404 theo hợp đồng mẫu."
                  ],
                  [
                    "DELETE thành công",
                    "Trả 204 và gọi end. Response không có body."
                  ],
                  [
                    "Lỗi hệ thống",
                    "Log chi tiết đã lọc ở server. Trả 500 với thông báo thống nhất."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-06.webp",
                "caption": "Kết quả các ca PATCH và DELETE. Status 200, 400 và 204 phản ánh ba tình huống khác nhau.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "Quan sát thứ tự middleware"
              },
              {
                "type": "text",
                "text": "Đặt parser trước route. Đặt fallback 404 sau mọi route. Đặt middleware lỗi sau fallback và handler. Nếu khai báo route bên dưới fallback trả 404, request có thể kết thúc trước khi đến route mới."
              },
              {
                "type": "text",
                "text": "Với PATCH, thử cả true và false. Kiểm tra kiểu bằng typeof. Điều kiện `if (!req.body.done)` sẽ coi false như dữ liệu thiếu."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Middleware lỗi"
              },
              {
                "type": "text",
                "text": "Với Express 5, handler async trả Promise bị reject sẽ chuyển vào chuỗi lỗi. Middleware lỗi có bốn tham số và đặt cuối. Khi đã gửi headers, chuyển tiếp lỗi. Trả mã và thông báo ổn định cho client, ghi chi tiết phù hợp vào log nội bộ."
              },
              {
                "type": "code",
                "label": "Cuối app.js sau mọi route",
                "text": "app.use((_req, res) => res.status(404).json({ error: \"Route không có\" }));\n\napp.use((error, _req, res, next) => {\n  if (res.headersSent) return next(error);\n  if (error.type === \"entity.parse.failed\") {\n    return res.status(400).json({ error: \"JSON không hợp lệ\" });\n  }\n  if (error.type === \"entity.too.large\") {\n    return res.status(413).json({ error: \"Body quá lớn\" });\n  }\n  console.error(error);\n  return res.status(500).json({ error: \"Lỗi máy chủ\" });\n});"
              },
              {
                "type": "text",
                "text": "Dùng request id để nối các log của cùng yêu cầu. Khi tăng dữ liệu, thêm pagination và giới hạn tối đa mỗi trang. Danh sách lớn cần thứ tự sắp rõ và các trường công khai được chọn có chủ đích."
              }
            ]
          }
        ],
        "exercises": [
          [
            "PATCH với `{\"done\":\"false\"}` và `{\"done\":false}` khác nhau ra sao?",
            "Chuỗi `\"false\"` trả 400. Boolean false hợp lệ và cập nhật task nếu id tồn tại."
          ],
          [
            "JSON bị thiếu dấu ngoặc đóng được xử lý ở route hay middleware?",
            "Middleware parse JSON tạo lỗi trước route. Middleware lỗi chuyển thành 400."
          ],
          [
            "Giải thích mã khi xóa lần đầu và lần lặp với cùng id.",
            "Lần đầu trả 204, lần sau 404 theo hợp đồng ví dụ. Tài nguyên vẫn ở trạng thái đã xóa."
          ],
          [
            "Viết điều kiện chấp nhận cả giá trị boolean false.",
            "Dùng `typeof req.body?.done === \"boolean\"` cho nhánh hợp lệ. Nếu sai, trả 400 với mô tả đầu vào."
          ]
        ]
      },
      {
        "id": "07",
        "title": "PostgreSQL pool và transaction",
        "goal": "Kết nối DB qua biến môi trường, truyền tham số truy vấn và dùng cùng client trong giao dịch.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Sau khi làm bài 1 của giáo trình PostgreSQL, tạo database `node_study` trong Query Tool đang nối vào database quản trị. Mở Query Tool mới cho `node_study` rồi chạy câu lệnh dưới đây. Với học cục bộ có thể dùng role cài đặt để tạo bảng. Khi chạy API thật, cấp role riêng vừa đủ quyền."
              },
              {
                "type": "code",
                "label": "SQL trong database node_study",
                "text": "CREATE TABLE tasks (\n  id uuid PRIMARY KEY,\n  title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 80),\n  done boolean NOT NULL DEFAULT false\n);"
              },
              {
                "type": "text",
                "text": "Chạy `npm.cmd install pg`. Tạo `.env` với `DATABASE_URL=postgresql://postgres:MAT_KHAU@localhost:5432/node_study`. Thay mật khẩu bằng mật khẩu thật và mã hóa URL các ký tự đặc biệt trong phần mật khẩu. Mở tiến trình bằng `node --env-file=.env server.js`."
              },
              {
                "type": "code",
                "label": "db.js",
                "text": "import pg from \"pg\";\n\nconst connectionString = process.env.DATABASE_URL;\nif (!connectionString) throw new Error(\"Thiếu DATABASE_URL\");\nexport const pool = new pg.Pool({ connectionString });\n\nexport async function insertTask(id, title) {\n  const result = await pool.query(\n    \"INSERT INTO tasks(id, title) VALUES($1, $2) RETURNING *\",\n    [id, title]\n  );\n  return result.rows[0];\n}"
              },
              {
                "type": "text",
                "text": "Dùng `pool.query` cho câu lệnh độc lập. Tham số `$1`, `$2` nhận giá trị qua driver để tách dữ liệu khỏi cú pháp SQL. Tên cột động cần danh sách tên đã định trước. Mỗi tiến trình thường dùng một pool. Gắn listener `error` cho client rảnh trong pool để có thể ghi log và xử lý phù hợp."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đi từ route tới PostgreSQL"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`DATABASE_URL`",
                    "Xâu kết nối mô tả role, host, port và database. Ký tự đặc biệt trong mật khẩu cần mã hóa khi đặt trong URL."
                  ],
                  [
                    "`new pg.Pool(...)`",
                    "Tạo bộ kết nối có thể tái sử dụng. Pool.query phù hợp câu độc lập."
                  ],
                  [
                    "`$1`, `$2`",
                    "Điểm nhận giá trị. Driver truyền giá trị riêng, DB phân biệt dữ liệu và cú pháp."
                  ],
                  [
                    "`rows`, `rowCount`, `RETURNING`",
                    "Rows chứa bản ghi đầu ra. RowCount cho số hàng bị tác động. Returning chọn nội dung sau ghi."
                  ],
                  [
                    "`pool.connect()` và `release()`",
                    "Lấy một client cho cả transaction. Trả lại ở finally."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-07.webp",
                "caption": "Đường đi POST → validation → truy vấn có tham số → RETURNING → 201. Bí mật kết nối nằm ở server.",
                "width": 1400,
                "height": 257
              },
              {
                "type": "heading",
                "text": "Chuyển từng route và kiểm chứng persistence"
              },
              {
                "type": "text",
                "text": "Tạo schema rồi kiểm tra đúng kết nối. Chuyển GET list trước, sau đó POST, GET một, PATCH và DELETE. Sau khi chuyển xong, tạo task, restart Node và gọi GET lại. Nếu task vẫn có, đường ghi và đọc đang dùng nguồn bền vững."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Ghép vào CRUD và xử lý giao dịch"
              },
              {
                "type": "text",
                "text": "Đổi route POST thành async, gọi `insertTask(randomUUID(), title)` sau bước validation, bỏ `tasks.push`. Khi hoàn thành chuyển DB, sửa các route còn lại dùng pool và bỏ mảng cũ. Với id Postgres kiểu UUID, kiểm tra đúng định dạng trước khi truy vấn rồi trả 400 khi id sai dạng."
              },
              {
                "type": "code",
                "label": "Nhiều lệnh cần cam kết cùng nhau",
                "text": "const client = await pool.connect();\ntry {\n  await client.query(\"BEGIN\");\n  // Các lệnh liên quan phải gọi client.query(...).\n  await client.query(\"COMMIT\");\n} catch (error) {\n  await client.query(\"ROLLBACK\");\n  throw error;\n} finally {\n  client.release();\n}"
              },
              {
                "type": "text",
                "text": "Đọc `rows[0]` với SELECT một dòng. Với UPDATE và DELETE, dùng `rowCount` hoặc `RETURNING` để biết có record khớp. Khi triển khai, dùng migration có thứ tự và kiểm thử trên DB riêng."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Viết truy vấn lấy task theo id, tham số đặt ở đâu?",
            "Dùng `pool.query(\"SELECT id, title, done FROM tasks WHERE id = $1\", [id])`."
          ],
          [
            "Hai câu UPDATE cần cùng thành công. Dùng `pool.query` độc lập hay cùng client?",
            "Lấy một client, dùng BEGIN, hai `client.query`, rồi COMMIT hoặc ROLLBACK. Release trong finally."
          ],
          [
            "Route DELETE cần 404 nếu không có id. Đọc gì từ kết quả?",
            "Dùng `rowCount === 0` với DELETE có WHERE theo id."
          ],
          [
            "Trong cùng một giao dịch, vì sao `pool.query(\"BEGIN\")` rồi gọi pool.query cho các bước sau là không ổn?",
            "Mỗi lần gọi có thể dùng kết nối khác. Lấy một client rồi chạy BEGIN, các truy vấn và COMMIT hoặc ROLLBACK qua cùng client."
          ]
        ]
      },
      {
        "id": "08",
        "title": "Phân quyền CORS và vận hành an toàn",
        "goal": "Xác định lớp chịu trách nhiệm về quyền truy cập, dữ liệu bí mật và lỗi khi chạy thật.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Xác thực xác định danh tính. Phân quyền kiểm tra quyền với đối tượng cụ thể, ví dụ task thuộc tài khoản nào. Dùng giải pháp xác thực được duy trì, chuẩn hóa session/token và thời hạn. Với mật khẩu do hệ thống quản lý, dùng thư viện băm mật khẩu chuyên dụng theo hướng dẫn hiện hành. Giữ secret tại server, dùng HTTPS và tránh log mật khẩu, token, cookie hoặc thông tin cá nhân."
              },
              {
                "type": "text",
                "text": "Giữ owner trong schema nếu API nhiều người dùng. Sau khi lấy user id từ phiên hợp lệ, dùng nó trong truy vấn. Nếu thay đổi schema, tạo migration thêm cột `owner_id` và backfill phù hợp trước khi áp ràng buộc cho mọi dòng."
              },
              {
                "type": "code",
                "label": "Phần truy vấn sau khi đã xác thực phiên",
                "text": "const result = await pool.query(\n  \"SELECT id, title, done FROM tasks WHERE id = $1 AND owner_id = $2\",\n  [taskId, session.userId]\n);"
              },
              {
                "type": "text",
                "text": "Query có phạm vi theo owner giúp tránh gửi dữ liệu của tài khoản khác. Áp kiểm tra tương tự cho UPDATE và DELETE. Chọn chính sách 403 hoặc 404 nhất quán theo tài nguyên. Với session cookie, cấu hình HttpOnly, Secure trên HTTPS, SameSite phù hợp và phòng vệ CSRF cho thao tác ghi."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra quyền tại đúng vị trí"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Xác thực",
                    "Kiểm tra phiên hoặc token để xác định danh tính."
                  ],
                  [
                    "Phân quyền",
                    "Kiểm tra danh tính có được đọc hoặc sửa task cụ thể. Áp scope owner khi phù hợp."
                  ],
                  [
                    "CORS",
                    "Trình duyệt xem script có được đọc phản hồi khác origin. Route vẫn cần kiểm tra phiên và quyền."
                  ],
                  [
                    "Giới hạn và nhật ký",
                    "Giới hạn body, timeout, số yêu cầu. Log request id, status và lỗi đã lọc dữ liệu nhạy cảm."
                  ],
                  [
                    "Liveness và readiness",
                    "Liveness cho biết tiến trình còn chạy. Readiness kiểm tra đã sẵn sàng nhận tải, có thể phụ thuộc DB."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-08.webp",
                "caption": "Sơ đồ xử lý thao tác sửa. Phiên và quyền được xét trước khi dữ liệu thay đổi.",
                "width": 1400,
                "height": 257
              },
              {
                "type": "heading",
                "text": "Thử ba vai trò trên ứng dụng học tập"
              },
              {
                "type": "text",
                "text": "Dùng task của An. Yêu cầu không có phiên nhận 401 theo hợp đồng thông thường. Phiên Bình bị từ chối bằng 403 hoặc 404 tùy chính sách. Phiên An có thể sửa. Mỗi ca kiểm tra status, JSON và việc bản ghi có đổi hay không."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "CORS và độ ổn định"
              },
              {
                "type": "text",
                "text": "CORS là chính sách trình duyệt kiểm tra khi JavaScript đọc phản hồi khác origin. Ví dụ front-end ở cổng 3000, API ở cổng 4000 là hai origin. Cấu hình middleware CORS với origin được phép nếu cần. Với cookie, dùng origin cụ thể và cấu hình credentials nhất quán. Luôn giữ xác thực và phân quyền trong API."
              },
              {
                "type": "text",
                "text": "Giới hạn body, tốc độ request, timeout và kết nối DB. Thêm log có cấu trúc tối thiểu gồm method, route, status, độ trễ, request id và loại lỗi. Liveness hỏi tiến trình có chạy. Readiness có thể kiểm tra tiến trình nhận lưu lượng được, ví dụ ping DB với timeout."
              },
              {
                "type": "text",
                "text": "Khi nhận tín hiệu dừng từ môi trường deploy, đóng nhận kết nối mới, chờ yêu cầu hiện tại theo thời hạn rồi đóng pool. Theo dõi bộ nhớ, CPU, tỷ lệ lỗi và thời gian phản hồi. Chẩn đoán bằng dữ liệu đo và log trước khi tăng tài nguyên."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Front-end khác port bị lỗi CORS nhưng lệnh curl thành công. Giải thích.",
            "Trình duyệt kiểm tra CORS khi script truy cập khác origin. Curl không áp chính sách trình duyệt."
          ],
          [
            "Khi user gửi `owner_id` trong body, lấy owner thật từ đâu?",
            "Lấy danh tính đã xác thực từ session hoặc token do server kiểm tra, rồi áp vào truy vấn."
          ],
          [
            "Nêu hai thông tin tránh đưa vào log.",
            "Ví dụ mật khẩu và token phiên. Ghi request id, status và mã lỗi đã lọc thay thế."
          ],
          [
            "CORS đã đúng origin có đủ để bảo vệ thao tác PATCH task không?",
            "Vẫn cần xác thực và kiểm tra quyền theo id. CORS chỉ liên quan hành vi browser khi truy cập khác origin."
          ]
        ]
      },
      {
        "id": "09",
        "title": "Kiểm thử API log và gỡ lỗi",
        "goal": "Tách test logic và test HTTP, dùng cổng tạm và kiểm tra từng ca lỗi.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Unit test kiểm tra hàm như getPort hoặc validation. Integration test có thể khởi động Express trên cổng do hệ điều hành chọn và gửi request thật. Test DB nên dùng database riêng và migration giống môi trường mục tiêu. Khi dự án lưu dữ liệu, kiểm soát dữ liệu mỗi ca để test chạy lặp lại."
              },
              {
                "type": "code",
                "label": "app.test.js chạy với app.js bài 5–6",
                "text": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { once } from \"node:events\";\nimport { app } from \"./app.js\";\n\ntest(\"API health và lỗi đầu vào\", async t => {\n  const server = app.listen(0, \"127.0.0.1\");\n  t.after(() => new Promise((resolve, reject) => {\n    server.close(error => error ? reject(error) : resolve());\n  }));\n  await once(server, \"listening\");\n  const base = `http://127.0.0.1:${server.address().port}`;\n  const health = await fetch(base + \"/health\");\n  assert.equal(health.status, 200);\n  assert.deepEqual(await health.json(), { ok: true });\n  const bad = await fetch(base + \"/api/tasks\", {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ title: \"\" }),\n  });\n  assert.equal(bad.status, 400);\n  assert.equal(typeof (await bad.json()).error, \"string\");\n});"
              },
              {
                "type": "text",
                "text": "Chạy `npm.cmd test`. Nếu app dùng DB ở bài 7, truyền biến test riêng. Dùng `node --env-file=.env.test --test` và đảm bảo tệp đó trỏ database test. Với test kéo dài, kiểm tra pool, socket hoặc timer chưa được dọn."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc ca kiểm thử HTTP mẫu"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`test(name, fn)`",
                    "Chạy một ca và báo tên khi fail. Hàm có thể async."
                  ],
                  [
                    "`app.listen(0, ...)`",
                    "Hệ điều hành chọn cổng còn trống, tránh đụng cổng của dev server."
                  ],
                  [
                    "`once(server, \"listening\")`",
                    "Chờ server sẵn sàng trước khi gọi fetch."
                  ],
                  [
                    "`assert.equal()` và `assert.deepEqual()`",
                    "So status hoặc nội dung object như JSON của health."
                  ],
                  [
                    "`t.after()` và `server.close()`",
                    "Dọn tiến trình sau test. Khi dùng DB, đóng pool và quản lý dữ liệu test riêng."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-09.webp",
                "caption": "Kết quả chạy test cục bộ. Ca health kiểm tra status và JSON; ca lỗi gửi title rỗng để kiểm tra validation.",
                "width": 1400,
                "height": 209
              },
              {
                "type": "heading",
                "text": "Thêm ca tạo và xóa có thể chạy lặp"
              },
              {
                "type": "text",
                "text": "Mỗi ca tạo dữ liệu của mình. POST cung cấp id, test GET id đó rồi DELETE. Tránh hard-code id của lần chạy trước. Khi fail, nhìn actual, expected và URL. Tách ca validation khỏi ca tích hợp DB để tìm tầng gây lỗi nhanh."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Từ lỗi HTTP tới nguồn lỗi"
              },
              {
                "type": "text",
                "text": "Ghi lại yêu cầu và JSON tối thiểu để tái hiện trên chính ứng dụng. So status và body với đặc tả. Lần theo request id trong log. Kiểm tra input, truy vấn và lỗi gốc. Dùng breakpoint cục bộ bằng VS Code/Cursor hoặc Node Inspector. Khi gặp DB chậm, đo thời gian pool chờ và thời gian truy vấn riêng."
              },
              {
                "type": "text",
                "text": "Các ca nên có thành công, đầu vào sai, thiếu tài nguyên và lỗi dịch vụ. Khi endpoint dùng quyền, thử người sở hữu, người khác và chưa đăng nhập. Đặt script test và CI để chạy lặp với `npm ci`. Trước khi deploy, kiểm tra migration, role DB, env và endpoint readiness."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thêm assert để route không có trả 404.",
            "Gọi `await fetch(base + \"/missing\")` rồi assert `response.status === 404`."
          ],
          [
            "Kiểm tra `getPort(\"3000\")` và `getPort(\"70000\")` bằng assert.",
            "Dùng `assert.equal(getPort(\"3000\"), 3000)` và `assert.throws(() => getPort(\"70000\"))`."
          ],
          [
            "Khi test bị treo dù assert xanh, tìm hai tài nguyên cần đóng.",
            "Kiểm tra HTTP server và pool PostgreSQL. Timer hoặc stream chưa đóng cũng có thể giữ tiến trình."
          ],
          [
            "Test GET đúng status 200 nhưng JSON trả thiếu done. Thêm assert nào?",
            "Parse JSON rồi kiểm tra `assert.equal(typeof item.done, \"boolean\")` hoặc so trực tiếp giá trị với kỳ vọng của bài."
          ]
        ]
      },
      {
        "id": "10",
        "title": "Dự án API quản lý việc học",
        "goal": "Hoàn thiện API CRUD có lưu dữ liệu, tài liệu chạy và ca kiểm thử tối thiểu.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "step",
                "n": 1,
                "text": "Ghép bộ route từ bài 5–6. Chuyển tất cả route sang Postgres theo bài 7. Dùng bảng `tasks` trong file migration `001_tasks.sql` và ghi cách chạy trong README."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Dùng các câu SQL tham số bên dưới. Giữ validation, status code và lỗi nhất quán. Cột `id` là UUID do ứng dụng tạo."
              },
              {
                "type": "code",
                "label": "SQL tham khảo cho bốn route còn lại",
                "text": "SELECT id, title, done FROM tasks ORDER BY id;\nSELECT id, title, done FROM tasks WHERE id = $1;\nUPDATE tasks SET done = $2 WHERE id = $1 RETURNING id, title, done;\nDELETE FROM tasks WHERE id = $1;"
              },
              {
                "type": "step",
                "n": 3,
                "text": "Kiểm tra luồng tạo → đọc một → đánh dấu xong → đọc danh sách → xóa. Khởi động lại để kiểm tra dữ liệu hợp lệ còn sau restart. Thêm list pagination nếu cần nhiều task và quy ước sort cho client."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Ghi cách cài `npm ci`, cấu hình env, chạy migration, khởi động app và chạy test. Khi nối frontend, cân nhắc phục vụ cùng origin hoặc cấu hình CORS. Đưa xác thực và quyền sở hữu vào trước khi dùng cho nhiều người."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra hợp đồng trước khi nối giao diện"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`POST /api/tasks`",
                    "Nhận title, trả 201, id và Location."
                  ],
                  [
                    "`GET /api/tasks` và `GET /api/tasks/:id`",
                    "Trả danh sách hoặc record. Id hợp lệ nhưng thiếu trả 404."
                  ],
                  [
                    "`PATCH /api/tasks/:id`",
                    "Nhận boolean done, chạy UPDATE tham số và trả record mới."
                  ],
                  [
                    "`DELETE /api/tasks/:id`",
                    "Trả 204 khi xóa thành công; thiếu record trả 404 theo hợp đồng mẫu."
                  ],
                  [
                    "Migration và kết nối",
                    "Schema được tạo trước. App đọc DATABASE_URL lúc chạy. Test nên dùng database riêng."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/nodejs-10.webp",
                "caption": "Bảng nghiệm thu theo vòng đời của task. Đối chiếu status và trạng thái record ở từng bước.",
                "width": 1400,
                "height": 316
              },
              {
                "type": "heading",
                "text": "Chuẩn hóa đầu ra khi chuyển giao"
              },
              {
                "type": "text",
                "text": "Đặt bảng hợp đồng ở README, kèm request đúng và sai cho mỗi thao tác ghi. Ghi rõ chế độ lưu trong mảng hay DB. Khi nối giao diện, hiển thị pending hoặc lỗi; chỉ cập nhật danh sách sau khi server xác nhận. Kiểm tra reload và restart như hai ca khác nhau."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tiêu chí nghiệm thu"
              },
              {
                "type": "bullet",
                "text": "Mất gốc. Chạy server, gọi health, biết nơi đọc status và JSON."
              },
              {
                "type": "bullet",
                "text": "Intern. Tạo, đọc, sửa và xóa record. Giải thích validation và mã lỗi. Kiểm tra log khi DB không kết nối."
              },
              {
                "type": "bullet",
                "text": "Fresher. Thêm integration test cho tạo và xóa, chia lớp theo độ phức tạp của repo, dùng migration và role thấp quyền thích hợp, chuẩn bị deploy và cách dọn kết nối."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Sắp xếp danh sách theo thời điểm tạo mới nhất thay vì UUID.",
            "Thêm cột `created_at timestamptz NOT NULL DEFAULT now()` qua migration, rồi `ORDER BY created_at DESC, id DESC`."
          ],
          [
            "Viết ca test POST thành công rồi GET và DELETE cùng id.",
            "POST title hợp lệ, assert 201, đọc id trong JSON. GET id assert 200. DELETE assert 204, GET lại assert 404."
          ],
          [
            "Khi môi trường production thiếu DATABASE_URL, chương trình nên biểu hiện ra sao?",
            "Dừng lúc đọc cấu hình với thông báo thiếu biến, ghi lỗi phù hợp và để môi trường chạy báo tiến trình không sẵn sàng."
          ],
          [
            "PATCH trả 200 nhưng GET lại thấy trạng thái cũ. Kiểm tra hai nơi nào?",
            "Kiểm tra UPDATE dùng đúng id, DB và RETURNING. Kiểm tra GET đọc cùng DB và đúng nguồn dữ liệu, ví dụ route đã bỏ mảng cũ chưa."
          ]
        ]
      }
    ],
    "sources": [
      [
        "Cài VS Code trên Windows",
        "https://code.visualstudio.com/docs/setup/windows",
        "Bộ cài theo tài khoản Windows và thiết lập PATH."
      ],
      [
        "Tải Cursor",
        "https://cursor.com/download",
        "Bộ cài theo hệ điều hành và kiến trúc."
      ],
      [
        "Tải Node.js",
        "https://nodejs.org/en/download",
        "Chọn một bản LTS còn hỗ trợ, đúng kiến trúc máy."
      ],
      [
        "Node.js Asynchronous Work",
        "https://nodejs.org/en/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
        "Giải thích I/O đồng bộ và bất đồng bộ."
      ],
      [
        "Express 5 Error Handling",
        "https://expressjs.com/en/guide/error-handling/",
        "Middleware lỗi và handler trả Promise."
      ],
      [
        "Express Production Security",
        "https://expressjs.com/en/advanced/best-practice-security/",
        "Các thiết lập bảo vệ ứng dụng khi chạy thật."
      ],
      [
        "node-postgres Queries",
        "https://node-postgres.com/features/queries",
        "Tham số hóa truy vấn."
      ],
      [
        "node-postgres Transactions",
        "https://node-postgres.com/features/transactions",
        "Giữ cùng client trong toàn bộ giao dịch."
      ],
      [
        "Node.js Test Runner",
        "https://nodejs.org/api/test.html",
        "Khởi chạy và tổ chức test tích hợp."
      ],
      [
        "Node.js Command-line API",
        "https://nodejs.org/api/cli.html",
        "Cờ CLI, dòng lệnh và thiết lập biến môi trường."
      ]
    ]
  },
  {
    "id": "postgresql",
    "title": "PostgreSQL",
    "short": "PostgreSQL",
    "description": "Bạn sẽ tự cài PostgreSQL 18, tạo cơ sở dữ liệu học viên và khóa học, viết truy vấn và kiểm tra dữ liệu khi nhiều kết nối hoạt động cùng lúc. Có thể học song song với JavaScript và dùng kết quả cho API trong tập Node.js.",
    "path": [
      [
        "Mất gốc · Bài 01–03",
        "Kết nối, thiết kế bảng, kiểu dữ liệu, khóa và SELECT."
      ],
      [
        "Intern · Bài 04–06",
        "Thay đổi dữ liệu, JOIN và viết báo cáo phân nhóm."
      ],
      [
        "Fresher · Bài 07–10",
        "Kiểm tra giao dịch, index, quyền và phục hồi bản sao lưu."
      ]
    ],
    "lessons": [
      {
        "id": "01",
        "title": "Cài PostgreSQL và kết nối trên Windows",
        "goal": "Cài PostgreSQL 18, tạo database và chạy được câu SQL đầu tiên.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "PostgreSQL là hệ quản trị cơ sở dữ liệu quan hệ. Server giữ dữ liệu và thực hiện truy vấn. pgAdmin là giao diện quản trị. `psql` là công cụ dòng lệnh. Database chứa các schema, chẳng hạn `public`. Schema nhóm các đối tượng như bảng và view. Trong bảng, mỗi hàng biểu diễn một record, còn mỗi cột có kiểu dữ liệu."
              },
              {
                "type": "heading",
                "text": "Cài đặt"
              },
              {
                "type": "step",
                "n": 1,
                "text": "Mở trang Windows installers của PostgreSQL và theo liên kết installer EDB. Chọn PostgreSQL 18 cho Windows. Giữ Database Server, pgAdmin và Command Line Tools. Với các bài này có thể bỏ qua Stack Builder."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Lưu lại mật khẩu của role `postgres`. Giữ cổng 5432 nếu còn trống. Nếu chọn cổng khác, dùng cổng đó trong mọi kết nối. Chạy pgAdmin và mở server được đăng ký trong cây Servers. Nếu cần tự đăng ký, dùng host `localhost`, port đã chọn, maintenance database `postgres`, username `postgres` và mật khẩu đã đặt."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Mở Query Tool trên database `postgres`. Chạy riêng `CREATE DATABASE web_study;`. Refresh danh sách Databases, mở Query Tool mới từ database `web_study`."
              },
              {
                "type": "code",
                "label": "Chạy trong Query Tool của web_study",
                "text": "SELECT current_database(), current_user, version();\nSELECT 2 + 3 AS result;"
              },
              {
                "type": "text",
                "text": "Kết quả cần có `web_study` và giá trị 5. Mật khẩu khóa giao diện pgAdmin, nếu có, khác mật khẩu role DB. Nếu kết nối bị từ chối, kiểm tra dịch vụ PostgreSQL, host và port. Nếu xác thực thất bại, kiểm tra role và mật khẩu. Nếu Query Tool chạy nhầm database, dùng `current_database()` để xác nhận."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Nhìn đúng tầng trước khi chạy SQL"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Server và kết nối",
                    "Tiến trình PostgreSQL lắng nghe tại host và port. pgAdmin hoặc psql kết nối với role có quyền."
                  ],
                  [
                    "Database",
                    "Vùng dữ liệu được chọn cho cả kết nối. Query Tool đang mở có thể vẫn nối vào database cũ sau khi tạo database mới."
                  ],
                  [
                    "Schema và bảng",
                    "Schema là nhóm tên, như public. Bảng có hàng, cột và ràng buộc. `public.students` ghi rõ schema và tên bảng."
                  ],
                  [
                    "Role `postgres`",
                    "Role quản trị thường được tạo khi cài. Dùng để khởi tạo cục bộ rồi học cách cấp role riêng ở bài 9."
                  ],
                  [
                    "SQL và lệnh psql",
                    "`SELECT ...;` đi tới server. `\\conninfo` là lệnh của psql và không chạy như SQL trong Query Tool."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-01.webp",
                "caption": "Kết quả truy vấn kiểm tra database và phép cộng. Xem tên database trước khi chạy schema hoặc seed.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "Dò từ thông báo lỗi về nguyên nhân"
              },
              {
                "type": "text",
                "text": "Nếu “connection refused”, kiểm tra dịch vụ, host và cổng. Nếu “password authentication failed”, kiểm tra role/mật khẩu. Nếu câu SQL chạy nhưng báo bảng không tồn tại, kiểm tra database hiện tại, schema và tên bảng. Sau khi chạy script, xem tab Messages rồi mở Data Output để đọc dữ liệu. Đóng Query Tool cũ và mở đúng database khi làm bài mới."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Kết nối bằng psql và lưu tệp SQL"
              },
              {
                "type": "code",
                "label": "PowerShell",
                "text": "& \"C:\\Program Files\\PostgreSQL\\18\\bin\\psql.exe\" -h localhost -p 5432 -U postgres -d web_study"
              },
              {
                "type": "text",
                "text": "Nếu cài ở thư mục khác, thay đường dẫn bằng nơi có `psql.exe`. Nếu đã cấu hình PATH, có thể gọi `psql` trực tiếp. Tại dấu nhắc SQL, dùng `\\conninfo` xem kết nối, `\\dt` xem bảng và `\\q` thoát. Dấu chấm phẩy kết thúc câu SQL. Các lệnh bắt đầu bằng gạch ngược là lệnh riêng của psql."
              },
              {
                "type": "text",
                "text": "Dùng VS Code hoặc Cursor để lưu `.sql` trong thư mục dự án. Cài một trong hai trình soạn thảo từ nguồn tải chính thức. Với Query Tool có thể mở script đã lưu và chọn đoạn muốn chạy. Khi dùng psql, tham số `-f` đọc tệp. Bài 2 sẽ tạo bộ dữ liệu để dùng xuyên suốt."
              },
              {
                "type": "code",
                "label": "Chạy tệp từ terminal nếu psql có trong PATH",
                "text": "psql -h localhost -U postgres -d web_study -v ON_ERROR_STOP=1 -f .\\schema.sql"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Dùng câu SQL kiểm tra mình đang học trong database nào.",
            "Chạy `SELECT current_database();`. Kết quả mong đợi là `web_study`."
          ],
          [
            "Nếu cài cổng 5433, thay đổi gì khi gọi psql?",
            "Dùng `-p 5433` và đặt port 5433 trong pgAdmin."
          ],
          [
            "Vì sao tạo database xong vẫn không thấy bảng đã tạo nếu dùng cửa sổ cũ?",
            "Query Tool đang gắn với kết nối cũ. Mở Query Tool cho đúng database và kiểm tra lại bằng `current_database()`."
          ],
          [
            "Mở hai Query Tool, một vào postgres và một vào web_study. Viết câu SQL để phân biệt chúng.",
            "Dùng `SELECT current_database() AS database, current_user AS role;` trong cả hai. Cột database sẽ đổi theo kết nối, role có thể giống nhau."
          ]
        ]
      },
      {
        "id": "02",
        "title": "Bảng kiểu dữ liệu và ràng buộc",
        "goal": "Tạo mô hình học viên và khóa học, rồi giữ dữ liệu hợp lệ bằng constraints.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`integer` là số nguyên, `numeric(p,s)` phù hợp số thập phân chính xác, `text` lưu văn bản, `boolean` lưu đúng/sai. `date` lưu ngày. `timestamptz` phù hợp thời điểm có ý nghĩa xuyên múi giờ, giá trị được hiển thị theo múi giờ phiên. `NULL` biểu diễn thiếu hoặc chưa biết. Khóa chính nhận diện một hàng, khóa ngoại bảo vệ quan hệ."
              },
              {
                "type": "text",
                "text": "Các dòng dưới dùng lại trong cả tập. Sau schema, chạy bộ seed ở trang thực hành đúng một lần trên database mới để kết quả những bài sau khớp."
              },
              {
                "type": "code",
                "label": "schema.sql trong database web_study",
                "text": "CREATE TABLE students (\n  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name text NOT NULL,\n  email text NOT NULL UNIQUE\n);\n\nCREATE TABLE courses (\n  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  title text NOT NULL,\n  fee numeric(12, 2) NOT NULL CHECK (fee >= 0)\n);\n\nCREATE TABLE enrollments (\n  student_id integer REFERENCES students(id),\n  course_id integer REFERENCES courses(id),\n  enrolled_at timestamptz NOT NULL DEFAULT now(),\n  score numeric(5, 2) CHECK (score BETWEEN 0 AND 100),\n  PRIMARY KEY (student_id, course_id)\n);"
              },
              {
                "type": "text",
                "text": "Chạy một lần trên database trống. `GENERATED ALWAYS AS IDENTITY` tạo id khi chèn. `NOT NULL` bắt buộc có giá trị, `UNIQUE` bảo đảm email khác nhau. `CHECK` có thể cho giá trị NULL đi qua nếu kết quả là unknown. Score được để NULL khi chưa có điểm. Khóa chính ghép trong enrollments cấm một người đăng ký cùng khóa hai lần."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Từ bảng tính sang ba bảng quan hệ"
              },
              {
                "type": "text",
                "text": "Nếu gom tên người, email, tên khóa, phí và điểm vào một bảng, đổi email của An có thể phải sửa nhiều hàng. Tách students lưu người, courses lưu khóa, enrollments giữ quan hệ đăng ký. Đăng ký có điểm riêng vì điểm phụ thuộc cả người lẫn khóa. Cặp khóa ngoại vừa nối hàng, vừa ngăn một đăng ký trỏ đến dữ liệu chưa tồn tại."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`PRIMARY KEY` và `IDENTITY`",
                    "Khóa chính định danh hàng. Identity tự cấp giá trị khi chèn nhưng không thay thế ràng buộc uniqueness."
                  ],
                  [
                    "`FOREIGN KEY` hoặc `REFERENCES`",
                    "Yêu cầu id tham chiếu tồn tại trong bảng cha. Quan hệ nhiều-nhiều dùng bảng nối."
                  ],
                  [
                    "`NOT NULL`, `UNIQUE`, `CHECK`",
                    "Buộc có dữ liệu, bảo vệ giá trị duy nhất, kiểm tra điều kiện nghiệp vụ."
                  ],
                  [
                    "`numeric(5,2)`",
                    "Tối đa năm chữ số, trong đó hai chữ số phần lẻ. Dùng CHECK bổ sung miền điểm từ 0 đến 100."
                  ],
                  [
                    "`DEFAULT now()` và `NULL`",
                    "Điền thời điểm nếu bỏ cột ngày. Điểm NULL dùng khi chưa có điểm."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-02.webp",
                "caption": "Dữ liệu seed của bảng enrollments. Cặp student_id và course_id phân biệt từng dòng. NULL phải được đọc là chưa chấm.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "Chọn kiểu trước khi nhập"
              },
              {
                "type": "text",
                "text": "Tên người nên dùng text. Phí cần số chính xác dùng numeric. Nhập ngày giờ cần quan tâm ý nghĩa theo múi giờ. Với email, UNIQUE trong mẫu bảo đảm giá trị đang lưu không trùng theo quy tắc so sánh hiện tại; hệ thống cần không phân biệt hoa thường thì chuẩn hóa hoặc đặt ràng buộc tương ứng."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Quan hệ và dữ liệu mẫu"
              },
              {
                "type": "image",
                "src": "media/erd.webp",
                "caption": "Một học viên có thể có nhiều đăng ký, một khóa có thể có nhiều đăng ký. Bảng enrollments nối hai phía.",
                "width": 1400,
                "height": 340
              },
              {
                "type": "code",
                "label": "seed.sql chạy một lần sau schema trên DB mới",
                "text": "INSERT INTO students(name, email) VALUES\n  ('An', 'an@example.com'), ('Bình', 'binh@example.com'),\n  ('Chi', 'chi@example.com');\nINSERT INTO courses(title, fee) VALUES\n  ('HTML CSS', 500000), ('JavaScript', 700000), ('SQL', 0);\nINSERT INTO enrollments(student_id, course_id, score) VALUES\n  (1, 1, 82), (1, 2, NULL), (2, 1, 76);"
              },
              {
                "type": "text",
                "text": "Seed dựa vào id 1, 2, 3 trên database mới, chưa có lần chèn trước đó. Dữ liệu thật nên kết nối qua khóa đã tra hoặc `RETURNING`. Tránh lặp email và tên khóa trong enrollments, vì khi tên đổi thì chỉ cần cập nhật bảng gốc. Giữ cột phí ở courses để phản ánh phí hiện hành. Lưu số tiền đã thanh toán tại bảng giao dịch nếu cần lịch sử."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Thử thêm điểm 101 vào một đăng ký mới. Ràng buộc nào từ chối?",
            "`CHECK (score BETWEEN 0 AND 100)` từ chối điểm 101."
          ],
          [
            "Thêm cùng cặp (1, 1) lần hai. Điều gì xảy ra?",
            "Khóa chính ghép từ chối cặp trùng."
          ],
          [
            "Học viên Chi chưa có đăng ký có hợp lệ không?",
            "Hợp lệ. Bảng students chứa Chi và bảng enrollments có thể chưa có hàng tương ứng."
          ],
          [
            "Thêm đăng ký (9, 1) khi students chưa có id 9. Điều kiện nào từ chối?",
            "Khóa ngoại enrollments.student_id từ chối vì id 9 chưa có trong students."
          ]
        ]
      },
      {
        "id": "03",
        "title": "SELECT điều kiện NULL và phân trang",
        "goal": "Chọn cột, lọc, sắp xếp và đọc đúng dữ liệu chưa biết.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`SELECT` chọn biểu thức hoặc cột. `FROM` chỉ nguồn dữ liệu. `WHERE` giữ hàng có biểu thức đúng. `ORDER BY` tạo thứ tự. `LIMIT` giới hạn hàng. Khi không có ORDER BY, hệ quản trị có thể trả hàng theo bất kỳ thứ tự nào. Chọn các cột cần dùng để giao diện API và báo cáo rõ hơn."
              },
              {
                "type": "code",
                "label": "Chạy sau schema và seed",
                "text": "SELECT id, title, fee\nFROM courses\nWHERE fee BETWEEN 0 AND 700000\nORDER BY fee DESC, id ASC\nLIMIT 2;"
              },
              {
                "type": "text",
                "text": "Kết quả là JavaScript rồi HTML CSS. `BETWEEN` gồm cả hai đầu. `IN` so với tập giá trị, `ILIKE` tìm mẫu không phân biệt hoa thường theo collation. Với LIKE hoặc ILIKE, `%` khớp chuỗi bất kỳ, `_` khớp một ký tự. Dùng ngoặc khi kết hợp AND và OR để ý định rõ."
              },
              {
                "type": "code",
                "label": "Xem các lượt chưa có điểm",
                "text": "SELECT student_id, course_id, score,\n       COALESCE(score::text, 'Chưa chấm') AS display_score\nFROM enrollments\nWHERE score IS NULL\nORDER BY student_id, course_id;"
              },
              {
                "type": "text",
                "text": "So sánh `score = NULL` cho unknown, nên dùng `IS NULL` hoặc `IS NOT NULL`. `COALESCE` lấy đối số khác NULL đầu tiên. Giữ điểm NULL trong dữ liệu và dùng chuỗi hiển thị riêng để tránh hiểu điểm chưa chấm là 0."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo dấu thứ tự xử lý truy vấn"
              },
              {
                "type": "text",
                "text": "Với mẫu lọc khóa học, PostgreSQL lấy hàng từ courses, bỏ hàng không đạt WHERE, chọn cột hiển thị, sắp theo phí/id rồi giới hạn hai hàng trả về. Thứ tự xử lý logic giúp hiểu vì sao tên alias trong SELECT thường chưa dùng được ở WHERE cùng cấp."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`SELECT id, title, fee` và `AS`",
                    "Chọn các cột cần thấy. AS tạo tên hiển thị, ví dụ `fee AS course_fee`."
                  ],
                  [
                    "`WHERE`, `AND`, `OR`",
                    "Giữ hàng đạt điều kiện. AND yêu cầu cả hai vế; OR yêu cầu ít nhất một vế đúng."
                  ],
                  [
                    "`ORDER BY fee DESC, id ASC`",
                    "Phí giảm dần. Khi bằng phí, id tăng dần để kết quả ổn định."
                  ],
                  [
                    "`LIMIT` và `OFFSET`",
                    "Lấy số hàng tối đa và bỏ một số hàng đầu theo thứ tự đã chọn."
                  ],
                  [
                    "`IS NULL` và `COALESCE`",
                    "Is null kiểm tra thiếu dữ liệu. Coalesce chọn giá trị thay thế ở đầu ra."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-03.webp",
                "caption": "Kết quả SELECT theo đúng thứ tự trên seed. LIMIT 2 lấy JavaScript và HTML CSS sau khi sắp theo phí giảm dần.",
                "width": 1400,
                "height": 224
              },
              {
                "type": "heading",
                "text": "Thử từng mệnh đề"
              },
              {
                "type": "text",
                "text": "Chạy SELECT ban đầu không có WHERE, ORDER BY và LIMIT. Thêm từng dòng theo thứ tự. Sau khi thay `score = NULL` bằng `score IS NULL`, kiểm tra lần nữa để thấy dòng chưa chấm. Dùng SELECT cột hiển thị riêng khi muốn biến nhãn NULL, giữ dữ liệu gốc cho phép tính."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tìm kiếm và phân trang"
              },
              {
                "type": "code",
                "label": "Hai truy vấn tham khảo",
                "text": "SELECT id, title FROM courses\nWHERE title ILIKE '%sql%'\nORDER BY id;\n\nSELECT id, title, fee FROM courses\nORDER BY id\nLIMIT 2 OFFSET 2;"
              },
              {
                "type": "text",
                "text": "`LIMIT/OFFSET` dễ dùng cho danh sách nhỏ. Luôn có order ổn định, thêm cột khóa để phá hòa nếu sort theo phí hoặc thời gian. Offset lớn có thể chậm và dữ liệu chèn giữa các lượt có thể làm lệch trang. Với thứ tự theo id, có thể chuyển sang `WHERE id > 2 ORDER BY id LIMIT 2`; giá trị 2 là id cuối trang trước."
              },
              {
                "type": "text",
                "text": "Dùng `CASE WHEN ... THEN ... ELSE ... END` để tạo nhãn theo điều kiện. Dùng toán tử và cast phù hợp khi đổi kiểu. Với điều kiện ngày trên timestamp, dùng khoảng nửa mở `>= ngày đầu` và `< ngày sau` để gồm đủ ngày theo múi giờ nghiệp vụ."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Lấy các khóa học miễn phí.",
            "`SELECT id, title FROM courses WHERE fee = 0 ORDER BY id;`"
          ],
          [
            "Lấy những lượt đã có điểm từ 80 trở lên.",
            "`SELECT * FROM enrollments WHERE score >= 80 ORDER BY student_id;`. Trên seed có điểm 82."
          ],
          [
            "Tạo cột `fee_label` có “Miễn phí” hoặc “Có phí”.",
            "Dùng `CASE WHEN fee = 0 THEN 'Miễn phí' ELSE 'Có phí' END AS fee_label`."
          ],
          [
            "`ORDER BY fee ASC, id ASC LIMIT 1` trả khóa nào trên seed?",
            "SQL vì có phí 0, thấp nhất. Id là tiêu chí phụ nếu có nhiều khóa cùng phí."
          ]
        ]
      },
      {
        "id": "04",
        "title": "INSERT UPDATE DELETE và UPSERT",
        "goal": "Thêm, sửa và xóa dữ liệu có điều kiện, kiểm tra hàng bị tác động.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`INSERT` nên ghi rõ cột. DEFAULT lấy giá trị cấu hình hoặc bỏ cột để DB tự điền. `UPDATE` và `DELETE` dùng WHERE để giới hạn hàng. Trước khi sửa nhiều dữ liệu, chạy SELECT với cùng điều kiện. `RETURNING` cho thấy record vừa thay đổi và thuận tiện lấy id."
              },
              {
                "type": "code",
                "label": "Thử thay đổi rồi bỏ để giữ bộ seed",
                "text": "BEGIN;\nINSERT INTO students(name, email)\nVALUES ('Dũng', 'dung@example.com')\nRETURNING id, name;\n\nUPDATE enrollments\nSET score = 90\nWHERE student_id = 1 AND course_id = 2\nRETURNING *;\n\nDELETE FROM enrollments\nWHERE student_id = 2 AND course_id = 1\nRETURNING student_id, course_id;\nROLLBACK;"
              },
              {
                "type": "text",
                "text": "SELECT sau rollback sẽ thấy điểm ban đầu và đăng ký của Bình vẫn tồn tại. Sequence cấp identity có thể nhảy số kể cả sau rollback. Id dùng để nhận diện hàng và không cần liên tục."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc câu lệnh ghi như một thay đổi có kiểm soát"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`INSERT INTO ... VALUES ...`",
                    "Tạo hàng mới. Thứ tự giá trị theo danh sách cột. Giữ tên cột rõ ràng."
                  ],
                  [
                    "`UPDATE ... SET ... WHERE ...`",
                    "Thay cột của các hàng đạt điều kiện. Chạy SELECT cùng WHERE trước khi ghi."
                  ],
                  [
                    "`DELETE ... WHERE ...`",
                    "Gỡ các hàng phù hợp. Không có WHERE sẽ xóa tất cả hàng trong bảng đích nếu ràng buộc cho phép."
                  ],
                  [
                    "`RETURNING`",
                    "Hiện hàng đã tác động, thường lấy id vừa tạo hoặc tên hàng vừa xóa."
                  ],
                  [
                    "`ON CONFLICT` và `EXCLUDED`",
                    "Quyết định hành vi khi khóa trùng. Excluded là hàng đề nghị chèn."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-04.webp",
                "caption": "Kết quả trước, trong và sau một giao dịch thử. UPDATE thấy điểm 90 trong giao dịch; rollback trả dữ liệu về NULL.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "Thử ghi trong phạm vi nhỏ"
              },
              {
                "type": "text",
                "text": "Dùng `BEGIN`, chạy dự đoán SELECT, rồi chạy UPDATE RETURNING. So số lượng hàng với dự đoán. Dùng ROLLBACK để giữ seed. Đổi WHERE sang điều kiện không có hàng để xem RETURNING rỗng. Khi viết migration, giữ bản thử riêng và ghi thứ tự lệnh để có thể thực hiện lại."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Xử lý trùng và thay đổi schema"
              },
              {
                "type": "code",
                "label": "Chấm lại đúng cặp học viên và khóa học",
                "text": "BEGIN;\nINSERT INTO enrollments (student_id, course_id, score)\nVALUES (1, 1, 88)\nON CONFLICT (student_id, course_id)\nDO UPDATE SET score = EXCLUDED.score\nRETURNING *;\nROLLBACK;"
              },
              {
                "type": "text",
                "text": "`EXCLUDED` là hàng đề nghị chèn. `DO NOTHING` hữu ích khi bản trùng có thể bỏ qua theo hợp đồng. Dùng UPSERT khi việc cập nhật record hiện tại là hành vi mong muốn. Khi một UPDATE không đổi hàng nào, kiểm tra id và điều kiện."
              },
              {
                "type": "text",
                "text": "DDL thay đổi schema, chẳng hạn `ALTER TABLE students ADD COLUMN created_at timestamptz`. Với database đang dùng, tạo migration có thứ tự, thử trên bản sao, chuẩn bị backfill trước khi siết constraint. Foreign key mặc định có thể từ chối xóa bản ghi cha còn con. Chọn `ON DELETE CASCADE` khi nghiệp vụ xác định con nên bị xóa cùng cha."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Tăng phí của khóa JavaScript thêm 100000 trong transaction thử nghiệm.",
            "`BEGIN; UPDATE courses SET fee = fee + 100000 WHERE id = 2 RETURNING fee; ROLLBACK;`"
          ],
          [
            "Đổi điểm của đúng cặp (2, 1) thành 80 và xem record.",
            "`UPDATE enrollments SET score = 80 WHERE student_id = 2 AND course_id = 1 RETURNING *;` Thử trong transaction rồi rollback để giữ seed."
          ],
          [
            "Muốn chèn quan hệ có thể đã tồn tại, giữ điểm cũ nếu trùng. Viết cú pháp.",
            "Thêm `ON CONFLICT (student_id, course_id) DO NOTHING` sau danh sách VALUES."
          ],
          [
            "Với seed, `UPDATE enrollments SET score = 80 WHERE course_id = 1` ảnh hưởng bao nhiêu hàng?",
            "Hai hàng, của An và Bình ở khóa HTML CSS. Muốn sửa một người cần thêm student_id vào WHERE."
          ]
        ]
      },
      {
        "id": "05",
        "title": "JOIN và đọc kết quả nhiều bảng",
        "goal": "Ghép bảng theo khóa, giữ được học viên chưa đăng ký và tránh nhân hàng ngoài dự kiến.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`INNER JOIN` trả cặp hàng khớp. `LEFT JOIN` giữ mọi hàng bên trái, đặt NULL cho cột bên phải khi thiếu. `RIGHT JOIN` giữ bên phải, `FULL JOIN` giữ cả hai. `CROSS JOIN` tạo mọi tổ hợp. Luôn nêu rõ quan hệ và dự đoán số hàng trước khi thêm JOIN."
              },
              {
                "type": "code",
                "label": "Danh sách mọi học viên và khóa đã đăng ký",
                "text": "SELECT s.name, c.title, e.score\nFROM students AS s\nLEFT JOIN enrollments AS e ON e.student_id = s.id\nLEFT JOIN courses AS c ON c.id = e.course_id\nORDER BY s.id, c.id;"
              },
              {
                "type": "text",
                "text": "Bộ seed cho hai hàng An, một hàng Bình và một hàng Chi với title NULL. Một học viên có thể liên kết nhiều lượt đăng ký, nên một hàng trong students có thể hiện nhiều lần. Dùng INNER JOIN cả hai chỗ để chỉ lấy học viên có đăng ký."
              },
              {
                "type": "heading",
                "text": "Điều kiện ON và WHERE"
              },
              {
                "type": "text",
                "text": "`LEFT JOIN enrollments e ON e.student_id = s.id AND e.score >= 80` giữ học viên không có điểm từ 80, với cột e là NULL. Nếu chuyển `e.score >= 80` vào WHERE sau JOIN, các hàng có NULL bị loại. Chọn vị trí theo ý định của báo cáo."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Dùng bảng kết quả để hiểu JOIN"
              },
              {
                "type": "text",
                "text": "Bắt đầu từ students. Vì LEFT JOIN giữ phía trái, Chi vẫn có một hàng với thông tin đăng ký là NULL. An có hai đăng ký nên có hai hàng. Khi nối thêm courses, mỗi đăng ký tìm tên khóa qua course_id."
              },
              {
                "type": "table",
                "rows": [
                  [
                    "Alias `s`, `e`, `c`",
                    "Tên ngắn của bảng trong truy vấn. Viết `s.id` để phân biệt id với c.id."
                  ],
                  [
                    "`INNER JOIN`",
                    "Chỉ giữ cặp khớp khóa ở hai phía."
                  ],
                  [
                    "`LEFT JOIN`",
                    "Giữ mọi hàng trái và điền NULL ở phía phải khi không có hàng khớp."
                  ],
                  [
                    "`ON` và `WHERE`",
                    "ON xác định cặp khớp. WHERE lọc kết quả sau JOIN. Với LEFT JOIN, vị trí điều kiện có thể loại mất hàng NULL."
                  ],
                  [
                    "`NOT EXISTS`",
                    "Kiểm tra không có bản ghi con đạt điều kiện. Phù hợp bài tìm học viên chưa đăng ký."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-05.webp",
                "caption": "Kết quả LEFT JOIN trên seed. Có bốn dòng và Chi vẫn xuất hiện với khóa học và điểm là NULL.",
                "width": 1400,
                "height": 316
              },
              {
                "type": "heading",
                "text": "Dự đoán khi đổi loại JOIN"
              },
              {
                "type": "text",
                "text": "Đổi cả hai LEFT JOIN sang JOIN. Dự đoán còn ba hàng vì Chi bị loại. Khôi phục LEFT JOIN và thêm `AND e.score >= 80` ở ON đầu tiên để thấy Bình vẫn có một hàng nhưng điểm NULL. Dời điều kiện đó xuống WHERE để quan sát Bình bị loại."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tìm hàng không có bản ghi con"
              },
              {
                "type": "code",
                "label": "Học viên chưa đăng ký khóa nào",
                "text": "SELECT s.id, s.name\nFROM students AS s\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM enrollments AS e\n  WHERE e.student_id = s.id\n)\nORDER BY s.id;"
              },
              {
                "type": "text",
                "text": "Kết quả là Chi. `EXISTS` chỉ hỏi có hàng phù hợp. Khi cần đếm sau khi ghép nhiều bảng con, có thể tổng hợp mỗi bảng con trước khi JOIN để tránh nhân chéo. `DISTINCT` loại hàng trùng theo tập cột chọn, nhưng hãy xem quan hệ nguồn trước khi thêm."
              },
              {
                "type": "code",
                "label": "Lượt đăng ký đã chấm",
                "text": "SELECT s.name, c.title, e.score\nFROM enrollments AS e\nJOIN students AS s ON s.id = e.student_id\nJOIN courses AS c ON c.id = e.course_id\nWHERE e.score IS NOT NULL\nORDER BY e.score DESC, s.id;"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Danh sách đầu tiên có bao nhiêu hàng với seed?",
            "Bốn hàng. An có hai, Bình có một, Chi có một hàng bù NULL."
          ],
          [
            "Lấy khóa học chưa có đăng ký nào.",
            "Từ courses, dùng `WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.course_id = courses.id)`. Seed trả SQL."
          ],
          [
            "Cần danh sách mọi học viên và chỉ nối đăng ký điểm từ 80. Đặt điều kiện điểm ở đâu?",
            "Đặt `AND e.score >= 80` trong ON của LEFT JOIN với enrollments."
          ],
          [
            "Khi nối nhầm `e.course_id = s.id` thay vì `e.student_id = s.id`, tại sao kết quả có thể vẫn có dòng?",
            "Hai cột đều là số và một số giá trị tình cờ bằng nhau. Câu SQL hợp lệ nhưng quan hệ sai. Đối chiếu khóa ngoại và dữ liệu mong đợi thay vì chỉ xem có kết quả không."
          ]
        ]
      },
      {
        "id": "06",
        "title": "Tổng hợp CTE và hàm cửa sổ",
        "goal": "Viết báo cáo theo khóa, theo dõi số lượng điểm NULL và xếp hạng trong từng nhóm.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "`COUNT(*)` đếm hàng. `COUNT(score)` đếm giá trị score khác NULL. `AVG(score)` bỏ NULL. `GROUP BY` gom hàng theo khóa. `WHERE` lọc hàng trước khi gom, `HAVING` lọc nhóm sau khi gom."
              },
              {
                "type": "code",
                "label": "Thống kê theo khóa học gồm khóa chưa có lượt đăng ký",
                "text": "SELECT c.id, c.title,\n       count(e.student_id) AS enrolled,\n       count(e.score) AS graded,\n       round(avg(e.score), 2) AS average_score\nFROM courses AS c\nLEFT JOIN enrollments AS e ON e.course_id = c.id\nGROUP BY c.id, c.title\nORDER BY c.id;"
              },
              {
                "type": "text",
                "text": "HTML CSS có 2 đăng ký, 2 bài đã chấm, trung bình 79. JavaScript có 1 đăng ký, 0 bài đã chấm và trung bình NULL. SQL có 0 và 0. Dùng `count(e.student_id)` để hàng bù của LEFT JOIN không biến thành một đăng ký."
              },
              {
                "type": "heading",
                "text": "Tách bước bằng CTE"
              },
              {
                "type": "code",
                "label": "Khóa có ít nhất hai đăng ký",
                "text": "WITH totals AS (\n  SELECT course_id, count(*) AS enrolled\n  FROM enrollments\n  GROUP BY course_id\n)\nSELECT c.title, t.enrolled\nFROM totals AS t JOIN courses AS c ON c.id = t.course_id\nWHERE t.enrolled >= 2;"
              },
              {
                "type": "text",
                "text": "CTE đặt tên cho kết quả trung gian trong một câu SQL. Với điều kiện ngay trong truy vấn nhóm, có thể dùng `HAVING count(*) >= 2`. Subquery phù hợp khi trung gian dùng ngắn hoặc chỉ cần EXISTS."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đếm số lượt và kiểm tra ý nghĩa của NULL"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`COUNT(*)`",
                    "Đếm mọi hàng của kết quả đầu vào, kể cả hàng bù do LEFT JOIN."
                  ],
                  [
                    "`COUNT(e.score)` và `AVG(e.score)`",
                    "Bỏ NULL, nên lượt chưa chấm vẫn là đăng ký nhưng không góp vào trung bình."
                  ],
                  [
                    "`GROUP BY` và `HAVING`",
                    "Group By gom theo khóa. Having kiểm tra điều kiện sau tổng hợp."
                  ],
                  [
                    "CTE với `WITH`",
                    "Đặt tên cho một bước trong câu truy vấn, ví dụ tổng lượt theo course."
                  ],
                  [
                    "`OVER (PARTITION BY ... ORDER BY ...)`",
                    "Tính window trên từng nhóm mà vẫn giữ từng hàng."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-06.webp",
                "caption": "Báo cáo trên seed. HTML CSS có 2 đăng ký, 2 điểm và trung bình 79. JavaScript có 1 đăng ký chưa có điểm.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "So GROUP BY với window"
              },
              {
                "type": "text",
                "text": "Nếu cần mỗi khóa đúng một dòng tổng, GROUP BY phù hợp. Khi cần từng học viên và hạng của họ trong khóa, giữ từng hàng và dùng dense_rank. Nếu hai người cùng điểm, dense_rank cho cùng hạng; row_number luôn cấp vị trí riêng. Lọc theo hạng ở truy vấn ngoài sau khi tính window."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Window function giữ từng hàng"
              },
              {
                "type": "code",
                "label": "Xếp hạng điểm trong từng khóa",
                "text": "SELECT course_id, student_id, score,\n       dense_rank() OVER (\n         PARTITION BY course_id ORDER BY score DESC\n       ) AS position\nFROM enrollments\nWHERE score IS NOT NULL\nORDER BY course_id, position, student_id;"
              },
              {
                "type": "text",
                "text": "`PARTITION BY` chia hàng theo khóa cho window. `dense_rank` dùng cùng hạng khi đồng điểm và không bỏ số hạng sau đó. `rank` có thể bỏ số sau khi đồng hạng. `row_number` luôn tăng từng hàng, nên bổ sung tie-breaker nếu muốn thứ tự xác định. Muốn lọc theo kết quả window, bọc truy vấn lại bằng CTE hoặc subquery."
              },
              {
                "type": "text",
                "text": "`UNION ALL` ghép kết quả có số cột và kiểu tương thích, giữ trùng. `UNION` loại kết quả giống nhau, có chi phí xử lý thêm. Dùng tên cột và kiểu dữ liệu nhất quán ở hai phía."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Vì sao `COUNT(*)` ở truy vấn LEFT JOIN cho khóa SQL có thể ra 1?",
            "LEFT JOIN tạo một hàng bù NULL. `COUNT(*)` đếm hàng đó, còn `COUNT(e.student_id)` bỏ giá trị NULL."
          ],
          [
            "Lấy khóa có điểm trung bình từ 80 sau khi nhóm.",
            "Thêm `HAVING avg(e.score) >= 80` sau GROUP BY và trước ORDER BY."
          ],
          [
            "Lấy tất cả học viên đồng hạng nhất trong mỗi khóa.",
            "Đặt truy vấn `dense_rank` trong CTE, rồi `SELECT * FROM ranked WHERE position = 1`."
          ],
          [
            "Muốn coi học viên chưa chấm là 0 trong một báo cáo riêng, dùng biểu thức nào và cần ghi rõ điều gì?",
            "Dùng `AVG(COALESCE(e.score, 0))` trên các lượt đăng ký thật. Ghi rõ quy ước chưa chấm tính như 0, và tránh đưa hàng bù của LEFT JOIN vào mẫu số."
          ]
        ]
      },
      {
        "id": "07",
        "title": "Transaction đồng thời và tính nhất quán",
        "goal": "Gom thao tác thành một đơn vị và quan sát tác động giữa hai kết nối.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Transaction nhóm nhiều lệnh để cam kết cùng nhau hoặc bỏ thay đổi. Atomicity là tính thực hiện toàn bộ hoặc không. Consistency giữ các bất biến và ràng buộc được thiết kế. Isolation mô tả khả năng quan sát giữa giao dịch. Durability giữ thay đổi đã commit theo cam kết hệ thống. PostgreSQL mặc định Read Committed, mỗi câu lệnh đọc ảnh chụp dữ liệu đã commit tại lúc bắt đầu câu."
              },
              {
                "type": "image",
                "src": "media/tx.webp",
                "caption": "Kết nối A cập nhật nhưng chưa commit. B đọc giá trị đã commit trước đó, rồi thấy giá trị mới ở câu SELECT tiếp theo sau COMMIT.",
                "width": 1400,
                "height": 355
              },
              {
                "type": "code",
                "label": "Kết nối A, database web_study",
                "text": "BEGIN;\nUPDATE enrollments SET score = 90\nWHERE student_id = 1 AND course_id = 1;\n-- Chưa chạy COMMIT. Chuyển sang kết nối B."
              },
              {
                "type": "code",
                "label": "Kết nối B, database web_study",
                "text": "SELECT score FROM enrollments WHERE student_id = 1 AND course_id = 1;\n-- Sau khi A COMMIT, chạy lại câu này ở Read Committed."
              },
              {
                "type": "text",
                "text": "B thấy 82 nếu seed giữ nguyên, rồi 90 sau commit. Nếu A rollback, B vẫn thấy 82. Nếu commit khi thực hành, có thể đặt lại 82 sau khi quan sát. B sẽ chờ nếu cũng muốn UPDATE chính hàng A đang khóa. Giữ giao dịch ngắn để giảm thời gian giữ khóa."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Theo dõi hai phiên trên cùng một hàng"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`BEGIN`, `COMMIT`, `ROLLBACK`",
                    "Bắt đầu, cam kết, hoặc hủy nhóm thay đổi của phiên hiện tại."
                  ],
                  [
                    "Read Committed",
                    "Câu SELECT mới đọc snapshot mới. Thay đổi chưa commit của phiên khác chưa xuất hiện trong ví dụ."
                  ],
                  [
                    "MVCC",
                    "PostgreSQL dùng nhiều phiên bản hàng để việc đọc có thể tiếp tục trong lúc có giao dịch đang sửa."
                  ],
                  [
                    "Khóa hàng",
                    "UPDATE hoặc SELECT FOR UPDATE có thể giữ khóa đến khi giao dịch kết thúc."
                  ],
                  [
                    "Savepoint",
                    "Mốc trong transaction để có thể quay lại một phần công việc."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-07.webp",
                "caption": "Mốc quan sát của A và B. Sau COMMIT ở A, câu SELECT tiếp theo ở B thấy giá trị đã đổi.",
                "width": 1400,
                "height": 355
              },
              {
                "type": "heading",
                "text": "Tổ chức cuộc thử không khóa lẫn nhau ngoài ý muốn"
              },
              {
                "type": "text",
                "text": "Dùng hai cửa sổ Query Tool thật sự có hai kết nối, xác nhận bằng `SELECT pg_backend_pid();`. A chạy BEGIN và UPDATE. B chỉ SELECT để thấy điểm cũ. Sau khi A commit, B đọc lại thấy điểm mới. Để thử chờ khóa, B có thể thử UPDATE cùng hàng trong kết nối riêng, rồi để A commit/rollback; tránh bỏ giao dịch đang mở khi rời máy."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Xử lý tranh chấp"
              },
              {
                "type": "text",
                "text": "MVCC quản lý các phiên bản hàng để nhiều thao tác đọc và ghi cùng tồn tại. `SELECT ... FOR UPDATE` khóa hàng cần đọc trước khi quyết định cập nhật, đặt trong transaction ngắn. Khi phù hợp, gộp kiểm tra và cập nhật trong một câu, chẳng hạn giảm số lượng còn trống với `WHERE available > 0`, rồi xem `RETURNING` có hàng hay không."
              },
              {
                "type": "text",
                "text": "Repeatable Read giữ ảnh chụp ổn định theo giao dịch. Serializable yêu cầu kết quả tương đương một thứ tự tuần tự, có thể hủy giao dịch xung đột. Với lỗi serialization hoặc deadlock, ứng dụng có thể thử lại cả transaction với giới hạn và chính sách phù hợp. Giữ thứ tự khóa ổn định khi cập nhật nhiều hàng."
              },
              {
                "type": "code",
                "label": "Lưu mốc trong transaction",
                "text": "BEGIN;\nSAVEPOINT before_grade;\nUPDATE enrollments SET score = 95 WHERE student_id = 1 AND course_id = 1;\nROLLBACK TO SAVEPOINT before_grade;\nCOMMIT;"
              },
              {
                "type": "text",
                "text": "Khi một lệnh lỗi trong transaction, psql thường báo transaction đang bị hủy với các lệnh tiếp theo. Dùng ROLLBACK cho toàn bộ hoặc quay lại savepoint đã tạo nếu nghiệp vụ còn cho phép tiếp tục."
              }
            ]
          }
        ],
        "exercises": [
          [
            "B thấy gì trước khi A commit trong ví dụ?",
            "B thấy giá trị đã commit trước đó, 82 với seed."
          ],
          [
            "Hai thao tác thay đổi nhiều bảng cần cùng thành công. Nêu các lệnh bọc.",
            "BEGIN, chạy các lệnh, rồi COMMIT nếu thành công hoặc ROLLBACK nếu lỗi."
          ],
          [
            "`ROLLBACK TO SAVEPOINT` trong ví dụ giữ điểm ở bao nhiêu?",
            "Giữ giá trị trước UPDATE trong transaction đó, là 82 nếu bạn đã phục hồi seed."
          ],
          [
            "A chưa commit, B thử UPDATE chính hàng A đã sửa. PostgreSQL có thể làm gì?",
            "B thường chờ khóa hàng của A được giải phóng hoặc gặp timeout nếu đã cấu hình. Sau khi A kết thúc, kiểm tra lại kết quả theo lệnh của B."
          ]
        ]
      },
      {
        "id": "08",
        "title": "Index EXPLAIN và tối ưu truy vấn",
        "goal": "Đọc kế hoạch truy vấn, chọn index theo truy cập thực và kiểm tra chi phí đánh đổi.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Index hỗ trợ tìm hàng và sắp thứ tự trong một số truy vấn. B-tree phù hợp nhiều phép so sánh bằng và theo khoảng. PRIMARY KEY và UNIQUE có index hỗ trợ. Foreign key phía con không tự tạo index. Index cần dung lượng và chi phí bảo trì khi ghi."
              },
              {
                "type": "code",
                "label": "Tìm đăng ký theo khóa và thứ tự thời gian",
                "text": "CREATE INDEX enrollments_course_time_idx\nON enrollments (course_id, enrolled_at DESC);\n\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT student_id, score\nFROM enrollments\nWHERE course_id = 1\nORDER BY enrolled_at DESC\nLIMIT 20;"
              },
              {
                "type": "text",
                "text": "Bảng mẫu nhỏ có thể vẫn dùng Seq Scan. Planner chọn theo ước tính chi phí và thống kê. `EXPLAIN` cho kế hoạch ước tính. `EXPLAIN ANALYZE` thực thi câu lệnh và đo thực. Thận trọng với UPDATE hoặc DELETE vì biến thể ANALYZE có thể thật sự sửa dữ liệu. Ví dụ trên chỉ đọc."
              },
              {
                "type": "text",
                "text": "Index ghép theo `(course_id, enrolled_at)` phù hợp nhiều truy vấn lọc course_id và lấy thời gian. Thứ tự cột liên quan điều kiện lọc và order. Kiểm tra bằng dữ liệu có quy mô đại diện. Dùng `ANALYZE` sau đợt nạp dữ liệu lớn khi cần thống kê mới."
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc kế hoạch từ dưới lên"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`Seq Scan`",
                    "Quét bảng theo kế hoạch. Có thể tốt hơn index nếu bảng nhỏ hoặc cần phần lớn dữ liệu."
                  ],
                  [
                    "`Index Scan`",
                    "Dùng index tìm vị trí hàng. Các điều kiện và thứ tự ảnh hưởng khả năng dùng."
                  ],
                  [
                    "`cost`, `rows`, `actual`",
                    "Cost là ước tính của planner. Rows dự đoán số hàng. Actual xuất hiện khi thực thi với ANALYZE."
                  ],
                  [
                    "`BUFFERS`, `loops`",
                    "Buffers báo trang được đọc hoặc dùng lại. Loops cho số lần node chạy, cần xét khi đọc thời gian."
                  ],
                  [
                    "Index ghép",
                    "Đặt cột lọc thường gặp và thứ tự truy cập theo dạng truy vấn. So sánh trước và sau trên tập dữ liệu đại diện."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-08.webp",
                "caption": "Đầu ra EXPLAIN của truy vấn với bộ seed nhỏ. Không nên kết luận index hỏng chỉ vì kế hoạch chọn Seq Scan.",
                "width": 1400,
                "height": 293
              },
              {
                "type": "heading",
                "text": "Đặt giả thuyết và đo lại"
              },
              {
                "type": "text",
                "text": "Cần lấy 20 đăng ký mới nhất của một khóa. Giả thuyết index (course_id, enrolled_at DESC) giúp đọc theo thứ tự và dừng sớm. So EXPLAIN ANALYZE trước/sau trên dữ liệu đại diện. Nếu estimated rows lệch nhiều, xem thống kê và phân bố dữ liệu. Giữ đúng SELECT khi so, tránh thay hai yếu tố cùng lúc."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Đọc kế hoạch cụ thể"
              },
              {
                "type": "text",
                "text": "`Seq Scan` quét bảng. `Index Scan` dùng index để xác định vị trí hàng. `Bitmap Heap Scan` gom vị trí trước khi đọc hàng. Chênh lệch lớn giữa estimated rows và actual rows có thể liên quan tới thống kê hoặc phân bố dữ liệu. `loops` là số lần node chạy. Theo dõi thời gian, buffer và số hàng để xác định nút cần tối ưu."
              },
              {
                "type": "text",
                "text": "Với ORDER BY và LIMIT, index phù hợp có thể giảm sắp xếp và đọc sớm đủ hàng. Với tìm kiếm contains như `ILIKE '%sql%'`, B-tree đơn giản thường không giúp theo cách tương tự. Tùy điều kiện, có thể tìm hiểu `pg_trgm` và GIN. Partial index lưu tập con phù hợp điều kiện. Chỉ thêm sau khi xem truy vấn thực và đo lại."
              },
              {
                "type": "code",
                "label": "Index biểu thức cho cách tra email",
                "text": "CREATE INDEX students_email_lower_idx ON students (lower(email));\n\nEXPLAIN SELECT id, name\nFROM students WHERE lower(email) = 'an@example.com';"
              }
            ]
          }
        ],
        "exercises": [
          [
            "Khóa chính enrollments đã là (student_id, course_id). Vì sao thêm index bắt đầu bằng course_id?",
            "Index mới khớp trực tiếp dạng truy vấn đi từ course_id và cần sắp theo thời gian."
          ],
          [
            "Bảng có ba dòng vẫn chọn Seq Scan. Có phải index hỏng?",
            "Không. Quét bảng nhỏ có thể rẻ hơn đọc qua index."
          ],
          [
            "Chạy gì để so kế hoạch và số liệu đọc trước/sau khi thêm index?",
            "Dùng `EXPLAIN (ANALYZE, BUFFERS)` cho cùng SELECT với dữ liệu đại diện, so scan, hàng ước tính/thực và buffer."
          ],
          [
            "Một truy vấn lọc gần như mọi hàng. Vì sao Seq Scan có thể hợp lý?",
            "Đọc một lượt bảng thường ít chi phí hơn tra index rồi đọc nhiều hàng rải rác. Chọn kế hoạch theo dữ liệu và đo thời gian/buffer thực tế."
          ]
        ]
      },
      {
        "id": "09",
        "title": "Role sao lưu và tích hợp ứng dụng",
        "goal": "Tạo quyền tối thiểu cho công việc, sao lưu database và kiểm tra phục hồi.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "text",
                "text": "Cấp quyền qua role. Dùng role quản trị để migration và role ứng dụng vừa đủ thao tác. Schema và bảng có quyền riêng. Khi cấp cho role chỉ đọc, cấp CONNECT database, USAGE schema và SELECT trên bảng dự kiến. Quyền mặc định của đối tượng tạo sau có thể cần cấu hình riêng theo role tạo."
              },
              {
                "type": "code",
                "label": "Chạy bằng role quản trị trên web_study",
                "text": "CREATE ROLE study_reader NOLOGIN;\nGRANT CONNECT ON DATABASE web_study TO study_reader;\nGRANT USAGE ON SCHEMA public TO study_reader;\nGRANT SELECT ON students, courses, enrollments TO study_reader;"
              },
              {
                "type": "text",
                "text": "Gán role nhóm trên cho một login riêng khi cần. Quản lý mật khẩu qua công cụ hoặc secret manager. Ứng dụng dùng truy vấn tham số, ví dụ `WHERE id = $1` và gọi driver với `[id]`. Connection pool giới hạn kết nối. Transaction nhiều câu dùng một client đến khi commit/rollback."
              },
              {
                "type": "heading",
                "text": "Sao lưu và khôi phục thử"
              },
              {
                "type": "text",
                "text": "Chạy công cụ từ thư mục `bin` của PostgreSQL hoặc khi đã có PATH. Tạo database đích mới như `web_study_restore` trong Query Tool của database quản trị. Chạy lệnh bên dưới ở nơi có quyền tạo file. Giữ bản sao lưu vì có thể chứa dữ liệu cá nhân."
              },
              {
                "type": "code",
                "label": "PowerShell",
                "text": "pg_dump -h localhost -U postgres -Fc -f web_study.dump web_study\npg_restore -h localhost -U postgres --exit-on-error -d web_study_restore web_study.dump"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Phân biệt quyền theo đối tượng và thao tác phục hồi"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`CONNECT`",
                    "Cho phép role kết nối database, còn tùy thiết lập xác thực máy chủ."
                  ],
                  [
                    "`USAGE` trên schema",
                    "Cho phép nhìn và tham chiếu tên trong schema. Quyền đọc bảng cấp riêng."
                  ],
                  [
                    "`SELECT`, `INSERT`, `UPDATE`, `DELETE`",
                    "Quyền ở bảng theo thao tác. Role báo cáo thường chỉ cần SELECT."
                  ],
                  [
                    "`pg_dump -Fc`",
                    "Xuất bản sao logic định dạng custom cho pg_restore."
                  ],
                  [
                    "`pg_restore -d ... --exit-on-error`",
                    "Khôi phục vào database đích, dừng rõ khi gặp lỗi."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-09.webp",
                "caption": "Sơ đồ sao lưu và khôi phục thử. Đích kiểm tra là database khác tên, rồi so số hàng và chạy báo cáo.",
                "width": 1400,
                "height": 257
              },
              {
                "type": "heading",
                "text": "Nghiệm thu một bản khôi phục"
              },
              {
                "type": "text",
                "text": "Trước khi chạy restore, kiểm tra tên đích là web_study_restore. Sau khi khôi phục, so count của ba bảng và chạy view hoặc báo cáo ở bài 6. Dùng role có quyền dự kiến để kiểm tra truy cập. Nếu dữ liệu đúng nhưng role thiếu, kiểm tra quy trình tạo role và cấp quyền của môi trường, vì bản dump theo database không sao lưu toàn bộ cấu hình cấp cụm."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Kiểm tra dữ liệu và migration"
              },
              {
                "type": "text",
                "text": "Kết nối database restore, chạy `SELECT current_database();` và so số hàng của ba bảng. Thử mở báo cáo đã học. `pg_dump` sao lưu logic một database. Role và cấu hình cấp cụm có quy trình riêng. Hệ thống cần khôi phục theo thời điểm có chiến lược khác, như base backup và lưu WAL."
              },
              {
                "type": "text",
                "text": "Giữ file migration theo thứ tự, ví dụ `001_schema.sql`, `002_add_index.sql`. Tách seed mẫu khỏi dữ liệu thật. Kiểm tra thời gian khóa của DDL và kích thước bảng. Sau thay đổi lớn, xem lại thống kê. PostgreSQL dùng autovacuum để dọn phiên bản hàng đã hết hiệu lực và hỗ trợ duy trì thống kê."
              },
              {
                "type": "code",
                "label": "Kiểm tra quyền trong phiên quản trị thử nghiệm",
                "text": "SET ROLE study_reader;\nSELECT count(*) FROM public.courses;\nRESET ROLE;"
              },
              {
                "type": "text",
                "text": "Role thử đọc được bảng. Một kết nối ứng dụng mới nên ghi rõ database, role, SSL theo môi trường, giới hạn pool và timeout. Nếu cấp quyền ghi có dùng sequence riêng, kiểm tra quyền cần thiết theo thao tác và schema thật."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Cho một login đã tạo được hưởng quyền đọc.",
            "Với login có tên `study_login`, dùng `GRANT study_reader TO study_login;`."
          ],
          [
            "Sau restore, xác nhận hai điều nào để tránh đọc nhầm dữ liệu cũ?",
            "Xem `current_database()` là `web_study_restore`, rồi đối chiếu số hàng hoặc chạy báo cáo mong đợi."
          ],
          [
            "String do người dùng nhập nên đi vào SQL qua đâu?",
            "Truyền qua tham số của driver, ví dụ `pool.query(sql, [value])`."
          ],
          [
            "Role mới có SELECT trên public.courses nhưng truy vấn báo permission denied for schema public. Thiếu quyền gì?",
            "Role cần USAGE trên schema public ngoài SELECT trên bảng, và cần quyền kết nối nếu môi trường hạn chế CONNECT."
          ]
        ]
      },
      {
        "id": "10",
        "title": "Dự án quản lý đăng ký học",
        "goal": "Hoàn thiện schema, CRUD và báo cáo có thể khởi tạo lại trên một database mới.",
        "sections": [
          {
            "title": "Kiến thức nền",
            "blocks": [
              {
                "type": "step",
                "n": 1,
                "text": "Lưu schema bài 2 trong `001_schema.sql` và seed trong `seed.sql`. Viết README mô tả cách tạo database cục bộ và chạy file. Đặt câu lệnh tạo index riêng trong `002_indexes.sql`."
              },
              {
                "type": "step",
                "n": 2,
                "text": "Viết truy vấn danh sách khóa, danh sách học viên chưa đăng ký và thống kê số lượt, số lượt đã chấm, điểm trung bình theo khóa. Dùng seed để đối chiếu kết quả bài 5–6."
              },
              {
                "type": "step",
                "n": 3,
                "text": "Viết thao tác đăng ký có xử lý cặp trùng theo nghiệp vụ. Bổ sung cập nhật điểm theo cặp id và dùng RETURNING. Thử giao dịch có một câu lỗi, xem thay đổi được rollback."
              },
              {
                "type": "step",
                "n": 4,
                "text": "Tạo role chỉ đọc, thử báo cáo và cố gắng ghi từ tài khoản kiểm thử để xác nhận bị từ chối. Dùng database restore để thử bản sao lưu. So kế hoạch của một truy vấn trước và sau khi bật index trên dữ liệu đại diện."
              },
              {
                "type": "code",
                "label": "Báo cáo có thể lưu dưới dạng view",
                "text": "CREATE VIEW course_progress AS\nSELECT c.id, c.title,\n       count(e.student_id) AS enrolled,\n       count(e.score) AS graded,\n       round(avg(e.score), 2) AS average_score\nFROM courses AS c\nLEFT JOIN enrollments AS e ON e.course_id = c.id\nGROUP BY c.id, c.title;"
              }
            ]
          },
          {
            "title": "Giải thích ví dụ",
            "blocks": [
              {
                "type": "heading",
                "text": "Ghép ba tệp SQL và ba báo cáo"
              },
              {
                "type": "table",
                "rows": [
                  [
                    "`001_schema.sql`",
                    "Tạo bảng, khóa, điều kiện và schema dự án. Chạy trước seed."
                  ],
                  [
                    "`seed.sql`",
                    "Dữ liệu thử có Chi chưa đăng ký, JavaScript chưa chấm và HTML CSS có hai lượt chấm."
                  ],
                  [
                    "`002_indexes.sql`",
                    "Tạo index từ dạng truy vấn đã đo. Đặt tên và thứ tự chạy rõ ràng."
                  ],
                  [
                    "`course_progress`",
                    "View tạo báo cáo 0, NULL và số trung bình đúng cho mỗi khóa."
                  ],
                  [
                    "Kiểm tra sau restore",
                    "Chạy báo cáo trên DB đích, thử role báo cáo và so với kỳ vọng đã ghi."
                  ]
                ]
              },
              {
                "type": "image",
                "src": "media/postgresql-10.webp",
                "caption": "Kết quả của view cuối dự án. Tập dữ liệu có đủ ca đã chấm, chưa chấm và chưa đăng ký để dò lỗi tổng hợp.",
                "width": 1400,
                "height": 270
              },
              {
                "type": "heading",
                "text": "Thử tái lập từ database trống"
              },
              {
                "type": "text",
                "text": "Tạo database mới. Chạy schema, seed và index theo thứ tự rồi mở Query Tool đúng database. Chạy SELECT trên view, đối chiếu 2/2 ở HTML CSS, 1/0 ở JavaScript và 0/0 ở SQL. Bổ sung một đăng ký mới và xem báo cáo thay đổi ra sao. Dùng rollback cho lần thử nếu cần giữ kỳ vọng seed."
              }
            ]
          },
          {
            "title": "Thực hành từng bước",
            "blocks": [
              {
                "type": "heading",
                "text": "Tiêu chí nghiệm thu"
              },
              {
                "type": "bullet",
                "text": "Mất gốc. Kết nối đúng DB, tạo bảng và chạy SELECT có điều kiện."
              },
              {
                "type": "bullet",
                "text": "Intern. Giải thích khóa ghép, NULL và LEFT JOIN. Giữ seed có thể lập lại trên database trống."
              },
              {
                "type": "bullet",
                "text": "Fresher. Trình bày ràng buộc bảo vệ dữ liệu, kiểm tra đồng thời, chọn index từ truy vấn, thiết lập role và phục hồi backup."
              }
            ]
          }
        ],
        "exercises": [
          [
            "Viết báo cáo lấy khóa có số lượt đăng ký lớn hơn số lượt đã chấm từ view.",
            "`SELECT * FROM course_progress WHERE enrolled > graded ORDER BY id;`. Seed trả JavaScript."
          ],
          [
            "Thêm cách bảo vệ trước trường hợp nhập điểm sai và cùng người đăng ký hai lần.",
            "Giữ CHECK 0 đến 100, khóa chính ghép và kiểm tra ở giao diện. Với đăng ký lặp, dùng `ON CONFLICT` theo hợp đồng nghiệp vụ."
          ],
          [
            "Viết quy trình nghiệm thu bản dump khi chuyển database sang máy thử.",
            "Tạo database trống khác tên, restore với dừng khi lỗi, xác minh database đang kết nối, kiểm đếm bảng, chạy báo cáo và thử quyền đọc."
          ],
          [
            "View thường có tự thấy bản ghi enrollment vừa thêm không? Vì sao?",
            "Có khi truy vấn view ở giao dịch thấy thay đổi đã được commit phù hợp với isolation. View thường lưu câu truy vấn, khác materialized view giữ một kết quả cần refresh."
          ]
        ]
      }
    ],
    "sources": [
      [
        "Cài VS Code trên Windows",
        "https://code.visualstudio.com/docs/setup/windows",
        "Bộ cài theo tài khoản Windows và thiết lập PATH."
      ],
      [
        "Tải Cursor",
        "https://cursor.com/download",
        "Bộ cài theo hệ điều hành và kiến trúc."
      ],
      [
        "PostgreSQL Windows Installer",
        "https://www.postgresql.org/download/windows/",
        "Nguồn cài PostgreSQL, pgAdmin và công cụ dòng lệnh."
      ],
      [
        "PostgreSQL 18 Tutorial",
        "https://www.postgresql.org/docs/18/tutorial.html",
        "Tạo bảng, truy vấn, join, tổng hợp và transaction."
      ],
      [
        "PostgreSQL 18 Concurrency Control",
        "https://www.postgresql.org/docs/18/mvcc.html",
        "Isolation, MVCC, khóa tường minh và deadlock."
      ],
      [
        "PostgreSQL 18 Using EXPLAIN",
        "https://www.postgresql.org/docs/18/using-explain.html",
        "Đọc kế hoạch truy vấn và số liệu thực thi."
      ],
      [
        "PostgreSQL 18 Backup and Restore",
        "https://www.postgresql.org/docs/18/backup.html",
        "Các lựa chọn sao lưu và khôi phục."
      ],
      [
        "node-postgres Queries",
        "https://node-postgres.com/features/queries",
        "Kết nối thông qua driver và truyền tham số SQL."
      ]
    ]
  }
];
