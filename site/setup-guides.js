const text = value => ({ type: 'text', text: value });
const heading = value => ({ type: 'heading', text: value });
const code = (label, value) => ({ type: 'code', label, text: value });
const table = (rows, headers) => ({ type: 'table', rows, headers });
const steps = (...items) => items.map((value, index) => ({ type: 'step', n: index + 1, text: value }));
const links = (...items) => ({ type: 'setup-links', items });

const vscode = ['Cài VS Code trên Windows', 'https://code.visualstudio.com/docs/setup/windows'];
const cursor = ['Tải Cursor', 'https://cursor.com/download'];
const marketplace = ['Cách cài extension trong VS Code', 'https://code.visualstudio.com/docs/configure/extensions/extension-marketplace'];
const node = ['Tải Node.js LTS', 'https://nodejs.org/en/download/'];
const nodeReleases = ['Lịch hỗ trợ Node.js', 'https://nodejs.org/en/about/previous-releases'];
const postgres = ['Tải PostgreSQL cho Windows', 'https://www.postgresql.org/download/windows/'];

const catalog = {
  prettier: {
    name: 'Prettier – Code formatter', id: 'esbenp.prettier-vscode',
    use: 'Căn dòng và thụt lề HTML, CSS, JavaScript, JSX, JSON. Dùng làm trình định dạng chung cho dự án.',
    check: 'Mở một tệp, nhấn Shift+Alt+F và đối chiếu cách xuống dòng.',
  },
  server: {
    name: 'Live Server', id: 'ritwickdey.LiveServer',
    use: 'Mở trang tĩnh qua HTTP cục bộ và tự tải lại khi lưu HTML hoặc CSS.',
    check: 'Nhấp phải vào index.html, chọn Open with Live Server. Sửa tiêu đề, lưu và xem tab trình duyệt cập nhật.',
  },
  preview: {
    name: 'Live Preview', id: 'ms-vscode.live-server',
    use: 'Xem trang tĩnh ngay trong VS Code. Đây là lựa chọn thay cho Live Server nếu bạn thích xem cạnh mã.',
    check: 'Mở HTML rồi tìm lệnh Live Preview trong Ctrl+Shift+P.',
  },
  htmlhint: {
    name: 'HTMLHint', id: 'HTMLHint.vscode-htmlhint',
    use: 'Kiểm tra HTML theo quy tắc như trùng ID hoặc cấu trúc thẻ. Dùng từ bài HTML ngữ nghĩa.',
    check: 'Mở Problems bằng Ctrl+Shift+M để đọc lỗi. Khi dự án có .htmlhintrc, kiểm tra theo quy tắc của dự án.',
  },
  stylelint: {
    name: 'Stylelint', id: 'stylelint.vscode-stylelint',
    use: 'Kiểm tra CSS theo quy tắc chung của nhóm. Cài khi bắt đầu làm với dự án có Stylelint và tệp cấu hình của nó.',
    check: 'Mở thư mục gốc, cài dependencies của repo, rồi xem Problems khi sửa styles.css.',
  },
  editorconfig: {
    name: 'EditorConfig', id: 'EditorConfig.EditorConfig',
    use: 'Áp dụng các quy ước về thụt lề, kiểu xuống dòng và mã hóa từ tệp .editorconfig.',
    check: 'Mở repo có .editorconfig rồi xem Spaces và LF/CRLF trên thanh trạng thái.',
  },
  eslint: {
    name: 'ESLint', id: 'dbaeumer.vscode-eslint',
    use: 'Phát hiện vấn đề trong JavaScript, JSX hoặc TypeScript theo quy tắc của dự án. Repo cần có gói ESLint và cấu hình phù hợp.',
    check: 'Mở thư mục có package.json và eslint.config.*. Cài dependencies rồi xem lỗi trong Problems.',
  },
  errorlens: {
    name: 'Error Lens', id: 'usernamehw.errorlens',
    use: 'Hiện chẩn đoán ngay cuối dòng, tiện khi tập đọc lỗi từ JavaScript hoặc ESLint.',
    check: 'Mở một tệp có lỗi cú pháp. Đọc thông báo cạnh dòng lỗi rồi so với bảng Problems.',
  },
  tailwind: {
    name: 'Tailwind CSS IntelliSense', id: 'bradlc.vscode-tailwindcss',
    use: 'Gợi ý utility class và xem trước CSS. Chỉ cần khi repo thực sự dùng Tailwind.',
    check: 'Sau khi cài gói Tailwind của repo, gõ tên class trong JSX và kiểm tra gợi ý.',
  },
  playwright: {
    name: 'Playwright Test for VS Code', id: 'ms-playwright.playwright',
    use: 'Chạy và gỡ lỗi bài kiểm thử tương tác trên trình duyệt trong dự án đã thiết lập Playwright.',
    check: 'Mở bảng Testing và chạy một test của repo có Playwright.',
  },
  rest: {
    name: 'REST Client', id: 'humao.rest-client',
    use: 'Gửi request HTTP từ tệp .http, đọc status, header và JSON cạnh mã nguồn. Dùng khi vào phần API.',
    check: 'Chạy server cục bộ rồi bấm Send Request trên một request trong tệp .http.',
  },
  github: {
    name: 'GitHub Pull Requests', id: 'GitHub.vscode-pull-request-github',
    use: 'Đọc và review pull request trong VS Code. Hữu ích khi làm nhóm trên GitHub.',
    check: 'Mở repo đã clone, đăng nhập tài khoản GitHub qua VS Code và mở danh sách pull request.',
  },
  powershell: {
    name: 'PowerShell', id: 'ms-vscode.PowerShell',
    use: 'Gợi ý lệnh và debug script .ps1. Terminal PowerShell tích hợp vẫn dùng được ngay với các lệnh trong giáo trình.',
    check: 'Mở script .ps1 và kiểm tra gợi ý cho Get-ChildItem.',
  },
  pgsql: {
    name: 'PostgreSQL', id: 'ms-ossdata.vscode-pgsql',
    use: 'Kết nối PostgreSQL đã chạy, duyệt bảng và thực thi truy vấn SQL từ VS Code.',
    check: 'Kết nối web_study trên localhost, chạy SELECT current_database(); và xem kết quả.',
  },
  sqltools: {
    name: 'SQLTools', id: 'mtxr.sqltools',
    use: 'Một lựa chọn khác để quản lý kết nối và truy vấn. Đối với PostgreSQL, cài kèm driver bên dưới.',
    check: 'Chọn Add New Connection, chọn PostgreSQL và thử kết nối.',
  },
  sqlpg: {
    name: 'SQLTools PostgreSQL/Cockroach Driver', id: 'mtxr.sqltools-driver-pg',
    use: 'Bổ sung trình điều khiển PostgreSQL cho SQLTools. Cài theo cặp nếu chọn SQLTools.',
    check: 'Sau khi cài cả hai, PostgreSQL xuất hiện trong danh sách loại kết nối.',
  },
};

function extensions(start, later) {
  return {
    type: 'setup-extensions',
    entries: [
      ...start.map(key => ({ ...catalog[key], when: 'Bắt đầu' })),
      ...later.map(key => ({ ...catalog[key], when: 'Khi cần' })),
    ],
  };
}

function editorSetup(folder, purpose) {
  return [
    heading('Cài VS Code và mở thư mục'),
    ...steps(
      'Trong Windows mở Settings → System → About. Xem System type để chọn bộ cài x64 hoặc ARM64 phù hợp.',
      'Mở liên kết cài VS Code bên dưới, tải Windows User Installer. Chạy tệp .exe, chọn I accept the agreement, rồi Next. Giữ thư mục cài mặc định.',
      'Tại phần Additional Tasks, giữ Add to PATH nếu có. Tùy chọn Open with Code thêm lệnh mở nhanh trong File Explorer. Chọn Install → Finish, rồi mở Visual Studio Code từ Start.',
      'Tạo thư mục ' + folder + ' trong Documents. Trong VS Code chọn File → Open Folder, chọn đúng thư mục rồi bấm Select Folder. Explorer bên trái cần hiện tên thư mục. ' + purpose,
      'Nếu dùng Cursor, tải Windows Installer đúng kiến trúc từ trang Cursor rồi mở cùng thư mục bằng File → Open Folder. Tìm extension theo ID trong Extensions của Cursor. Các ảnh chụp và tên menu bên dưới dùng VS Code.',
    ),
    links(vscode, cursor),
  ];
}

const extensionSetup = [
  heading('Cài extension theo đúng ID'),
  ...steps(
    'Nhấn Ctrl+Shift+X để mở Extensions. Mỗi mục bên dưới có ID dạng `publisher.extension`. Gõ `@id:` liền trước ID để tìm chính xác, ví dụ `@id:esbenp.prettier-vscode`.',
    'Mở kết quả, đối chiếu tên nhà phát hành và ID với liên kết Marketplace, rồi chọn Install. Bấm Reload nếu trình soạn thảo yêu cầu.',
    'Tìm `@installed` trong Extensions để xem các mục đã cài. Dùng nút Manage của từng extension để tắt riêng trong workspace hoặc gỡ khi đổi công cụ.',
  ),
  links(marketplace),
];

const prettierSetup = [
  heading('Định dạng khi lưu bằng Prettier'),
  ...steps(
    'Mở một tệp cần định dạng, ví dụ `index.html` hoặc `main.js`. Nhấn Ctrl+Shift+P, chọn Format Document With… → Configure Default Formatter → Prettier – Code formatter.',
    'Nhấn Ctrl+, để vào Settings. Chọn Workspace để áp dụng trong thư mục dự án, tìm Format On Save rồi bật. Sửa thụt lề một dòng và nhấn Ctrl+S để kiểm tra.',
    'Nếu dự án đã có định dạng riêng, đọc `.prettierrc` hoặc hướng dẫn của repo trước khi chỉnh. Chọn cùng một trình định dạng cho mỗi loại tệp để việc lưu không tạo chênh lệch liên tục.',
  ),
];

function nodeSetup() {
  return [
    heading('Cài Node.js 24 LTS và npm'),
    ...steps(
      'Tải Node.js 24 LTS (bản cập nhật mới nhất của dòng 24) theo liên kết Node.js. Chọn Windows Installer (.msi) và kiến trúc đã kiểm tra ở Windows.',
      'Mở tệp .msi, bấm Next, chấp nhận điều khoản và giữ thư mục mặc định. Trên màn hình chọn thành phần, giữ Node.js runtime, npm package manager và Add to PATH. Bộ công cụ biên dịch native là tùy chọn cho các gói có yêu cầu riêng.',
      'Bấm Install và Finish. Đóng các cửa sổ terminal cũ. Nếu VS Code đã mở trước khi cài, thoát VS Code rồi mở lại để lấy PATH mới.',
      'Trong VS Code chọn Terminal → New Terminal. Ở menu cạnh nút dấu cộng, có thể chọn PowerShell. Chạy các lệnh kiểm tra bên dưới, mỗi lệnh một dòng.',
    ),
    code('PowerShell · Kiểm tra Node và npm', 'node -v\nnpm.cmd -v\nGet-Command node | Select-Object -ExpandProperty Source'),
    text('Dòng đầu hiển thị `v24.x.y`, dòng thứ hai là phiên bản npm, dòng cuối là đường dẫn `node.exe`. `npm.cmd` gọi npm qua launcher Windows nếu PowerShell chặn `npm.ps1`. Nếu lệnh không nhận, mở lại VS Code và kiểm tra lại thành phần PATH trong bộ cài.'),
    links(node, nodeReleases),
  ];
}

function gitSetup() {
  return [
    heading('Cài Git khi làm dự án nhóm'),
    ...steps(
      'Mở trang Git for Windows bên dưới, chọn Standalone Installer theo x64 hoặc ARM64. Chạy bộ cài. Ở phần chọn PATH, chọn chế độ dùng Git trong terminal và phần mềm khác.',
      'Đóng rồi mở lại VS Code. Chạy `git --version`. Trong thư mục có Git, mở Source Control bằng Ctrl+Shift+G để xem những tệp được thay đổi.',
    ),
    links(['Git for Windows', 'https://git-scm.com/install/windows']),
  ];
}

const guides = {
  'html-css': [
    ...editorSetup('web-study', 'Trong Explorer, chọn New File và đặt tên index.html. Tạo thêm styles.css bên cạnh.'),
    text('Nếu tạo tệp qua File Explorer, trên Windows 11 chọn View → Show → File name extensions để kiểm tra `index.html`. Nếu thấy `index.html.txt`, sửa đuôi tệp rồi mở lại bằng VS Code.'),
    ...extensionSetup,
    heading('Extension cho HTML và CSS'),
    extensions(['prettier', 'server'], ['preview', 'htmlhint', 'stylelint', 'editorconfig', 'github']),
    text('VS Code đã có HTML/CSS IntelliSense và Emmet. Trong `index.html`, gõ `!` rồi chọn gợi ý Emmet để sinh khung HTML. Trong `styles.css`, thử gõ `background-` rồi chọn gợi ý thuộc tính.'),
    links(['HTML trong VS Code', 'https://code.visualstudio.com/docs/languages/html'], ['CSS trong VS Code', 'https://code.visualstudio.com/docs/languages/css'], ['Emmet trong VS Code', 'https://code.visualstudio.com/docs/languages/emmet']),
    ...prettierSetup,
    heading('Mở trang và kiểm tra CSS'),
    ...steps(
      'Sao chép ví dụ HTML đầu tiên bên dưới vào `index.html`. Trong `head`, thêm dòng liên kết stylesheet ở khối mã kế tiếp.',
      'Trong `styles.css` gõ `body { background: #edf2eb; color: #18362a; }`. Nhấn Ctrl+S ở cả hai tệp.',
      'Trong Explorer của VS Code, nhấp phải `index.html` → Open with Live Server. Trình duyệt mở một địa chỉ cục bộ, ví dụ `http://127.0.0.1:5500/index.html`. Nếu dùng Live Preview, mở bản xem trước trong VS Code.',
      'Đổi màu nền rồi lưu lại. Khi nền đổi, trình duyệt đã đọc đúng tệp CSS. Nếu trang hiện 404, mở cả thư mục `web-study` và khởi động từ `index.html`. Nếu không thấy Open with Live Server, kiểm tra extension đã bật trong workspace và tệp có đuôi .html.',
    ),
    code('Thêm dòng này trong head của index.html', '<link rel="stylesheet" href="./styles.css">'),
    text('Bạn cũng có thể nhấp đúp `index.html` trong File Explorer để mở bằng Edge hoặc Chrome, rồi nhấn Ctrl+R sau khi lưu. Mở F12 → Network để tìm `styles.css` nếu giao diện chưa đổi.'),
    heading('Tệp HTML đầu tiên'),
  ],
  javascript: [
    ...editorSetup('js-study', 'Tạo tệp main.js ở cấp ngoài cùng.'),
    ...nodeSetup(),
    ...extensionSetup,
    heading('Extension cho JavaScript'),
    extensions(['prettier'], ['eslint', 'server', 'errorlens', 'editorconfig']),
    ...prettierSetup,
    heading('Chạy chương trình và tìm lỗi'),
    ...steps(
      'Dán ví dụ bên dưới vào `main.js` rồi lưu. Trong terminal, `Get-Location` cần kết thúc bằng `js-study` và `Get-ChildItem -Name` cần hiện `main.js`.',
      'Chạy `node main.js`. Hai dòng console phải xuất hiện trong terminal. Nếu báo không tìm thấy `main.js`, chọn đúng thư mục hoặc đối chiếu tên tệp, rồi chạy lại.',
      'Khi học DOM hoặc Fetch, dùng Edge hoặc Chrome và mở F12 → Console. Bài dùng module có thể chạy với Live Server từ `index.html`. Đặt breakpoint ngay cạnh số dòng trong VS Code khi chạy bằng Node Debugger.',
    ),
    links(['Gỡ lỗi Node trong VS Code', 'https://code.visualstudio.com/docs/nodejs/nodejs-debugging']),
    heading('Chương trình JavaScript đầu tiên'),
  ],
  nextjs: [
    ...editorSetup('web-projects', 'Đây là thư mục cha. Lệnh tạo Next.js sẽ tự sinh thư mục con study-next.'),
    ...nodeSetup(),
    heading('Tạo dự án theo cấu hình giáo trình'),
    text('Chạy dòng tạo dự án đầu tiên bên dưới trong `web-projects`. Nếu npm hỏi cài `create-next-app@16`, chấp nhận khi tên gói đúng. Trong màn hình cấu hình, chọn No, customize settings, rồi dùng các lựa chọn sau khi xuất hiện.'),
    table([
      ['TypeScript', 'No. Các ví dụ trong giáo trình dùng JavaScript.'],
      ['Linter', 'ESLint. Dự án tạo ra sẽ có cấu hình để extension ESLint sử dụng.'],
      ['Tailwind CSS, React Compiler', 'No cho cả hai. Các ví dụ dùng CSS thông thường.'],
      ['Use src/ directory', 'No. Các đường dẫn ví dụ bắt đầu bằng app/ ở thư mục gốc.'],
      ['App Router', 'Yes. Thư mục app/ quyết định các đường dẫn của website.'],
      ['Cache Components và import alias', 'Giữ Cache Components tắt nếu mục này được hỏi. Giữ alias mặc định @/*.'],
    ], ['Câu hỏi của bộ tạo dự án', 'Chọn để theo giáo trình']),
    code('PowerShell · Tạo và chạy study-next', 'npx.cmd create-next-app@16 study-next --use-npm\ncd study-next\nnpm.cmd run dev'),
    text('Đợi cài xong dependencies, rồi chạy hai dòng cuối trong khối mã. Khi mở lại dự án vào ngày khác, dùng File → Open Folder để mở thẳng `study-next`. Explorer cần hiện `app`, `package.json` và `eslint.config.mjs`.'),
    links(['Cài đặt App Router', 'https://nextjs.org/docs/app/getting-started/installation'], ['create-next-app CLI', 'https://nextjs.org/docs/app/api-reference/cli/create-next-app']),
    ...extensionSetup,
    heading('Extension cho Next.js'),
    extensions(['prettier', 'eslint'], ['rest', 'tailwind', 'playwright', 'editorconfig', 'github']),
    ...prettierSetup,
    text('Live Server phục vụ tệp tĩnh. Để chạy các page, layout và Route Handler của Next.js, giữ terminal chạy `npm.cmd run dev`. Dùng đúng địa chỉ Local mà terminal in ra.'),
    heading('Kiểm tra trang đang chạy'),
  ],
  nodejs: [
    ...editorSetup('node-study', 'Tạo tệp hello.mjs bằng nút New File trong Explorer.'),
    ...nodeSetup(),
    ...extensionSetup,
    heading('Extension cho Node.js và API'),
    extensions(['prettier'], ['eslint', 'rest', 'errorlens', 'powershell', 'editorconfig']),
    ...prettierSetup,
    heading('Kiểm tra debugger và gọi API khi đến bài HTTP'),
    ...steps(
      'Mở `hello.mjs`. Sau khi điền ví dụ bên dưới, bấm vào lề trái bên cạnh số dòng để đặt breakpoint, rồi chọn Run → Start Debugging. Nếu được hỏi môi trường, chọn Node.js. Khi dừng ở breakpoint, xem Variables hoặc Debug Console.',
      'Từ bài HTTP, chạy server của bài trong terminal. Cài REST Client, tạo `requests.http` và ghi một dòng request bên dưới. Thay URL bằng đúng đường dẫn và cổng mà server đang chạy.',
      'Nhấn Send Request phía trên request. Đọc mã HTTP, headers và body ở bảng phản hồi. Nếu kết nối bị từ chối, kiểm tra server còn chạy và cổng đã đúng.',
    ),
    code('requests.http · Ví dụ cho bài HTTP', 'GET http://127.0.0.1:3000/health'),
    links(['Debugger Node tích hợp', 'https://code.visualstudio.com/docs/nodejs/nodejs-debugging']),
    ...gitSetup(),
    heading('Chạy hello.mjs bằng terminal'),
    text('Lưu ví dụ dưới đây thành `hello.mjs`. Chạy từ thư mục `node-study` để Node tìm được tệp. Kiểm tra terminal in lời chào, phiên bản và đường dẫn thư mục.'),
  ],
  postgresql: [
    heading('Cài PostgreSQL 18 trên Windows'),
    ...steps(
      'Từ trang PostgreSQL Windows, đi theo liên kết bộ cài EDB. Chọn bản PostgreSQL 18 cho Windows tương thích với máy. Chạy tệp cài đặt và chọn Next.',
      'Giữ thư mục cài mặc định nếu được. Trong Select Components, chọn PostgreSQL Server, pgAdmin 4 và Command Line Tools. Stack Builder dùng để bổ sung gói, có thể bỏ qua trong giáo trình.',
      'Giữ đường dẫn Data Directory mặc định nếu đây là bản cài mới. Ở màn hình Password, đặt mật khẩu cho role `postgres` và cất vào trình quản lý mật khẩu. Nếu đã có database cũ, chọn riêng dữ liệu cho bản cài mới theo cấu hình máy.',
      'Giữ Port `5432` nếu trống. Nếu bộ cài yêu cầu cổng khác, ghi lại và dùng cổng đó ở mọi bước kết nối. Giữ locale mặc định cho môi trường học rồi bấm Next để chạy cài đặt.',
      'Chọn Finish. Mở SQL Shell (psql) hoặc pgAdmin 4 từ Start. Trong Services, dịch vụ PostgreSQL cần ở trạng thái Running để máy khách kết nối.',
    ),
    links(postgres, ['Trình cài Windows của EDB', 'https://www.enterprisedb.com/docs/supported-open-source/postgresql/installing/windows/']),
    heading('Kết nối và tạo database bằng pgAdmin'),
    ...steps(
      'Trong pgAdmin, mở cây Servers. Nếu server đã được đăng ký, mở nó và nhập mật khẩu role postgres. Nếu chưa, nhấp phải Servers → Register → Server.',
      'Ở tab General đặt tên hiển thị `PostgreSQL local`. Ở tab Connection, điền theo bảng bên dưới, bấm Save, rồi mở cây Databases.',
      'Nhấp phải database mặc định `postgres` → Query Tool. Nhập riêng câu `CREATE DATABASE web_study WITH TEMPLATE template0 ENCODING \'UTF8\';` rồi bấm Execute. UTF8 lưu được chữ Việt. Nếu `web_study` đã có, chuyển sang database đó và kiểm tra encoding trước khi học.',
      'Refresh Databases, nhấp phải `web_study` → Query Tool. Chạy hai câu truy vấn kiểm tra ở cuối phần này. Xem kết quả trong Data Output và trạng thái thực thi trong Messages.',
    ),
    table([
      ['Host name/address', 'localhost'],
      ['Port', '5432 hoặc cổng bạn đã chọn khi cài'],
      ['Maintenance database', 'postgres để kết nối và tạo web_study lần đầu'],
      ['Username', 'postgres'],
      ['Password', 'Mật khẩu role postgres đã đặt trong trình cài'],
    ], ['Trường trong pgAdmin', 'Giá trị môi trường học']),
    links(['Giao diện pgAdmin', 'https://www.pgadmin.org/docs/pgadmin4/latest/user_interface.html'], ['Query Tool trong pgAdmin', 'https://www.pgadmin.org/docs/pgadmin4/latest/query_tool.html']),
    heading('Kiểm tra bằng SQL Shell'),
    text('Trong Start, mở SQL Shell (psql). Nhập server `localhost`, database `web_study`, port đã chọn và username `postgres`. Gõ mật khẩu khi được hỏi. Mật khẩu có thể không hiện ký tự trong terminal. Sau khi thấy prompt, thử `\\conninfo` để xác nhận kết nối và `\\q` để thoát.'),
    text('Nếu PowerShell chưa nhận lệnh `psql`, dùng SQL Shell từ Start hoặc gọi trực tiếp `psql.exe` trong thư mục `bin` nơi đã cài PostgreSQL. Nếu kết nối sai cổng, so với Port bạn đã chọn thay vì dùng mặc định.'),
    ...editorSetup('sql-study', 'Tạo check.sql để lưu truy vấn kiểm tra, sau đó có thể mở tệp từ Query Tool.'),
    ...extensionSetup,
    heading('Extension cho PostgreSQL'),
    extensions(['pgsql'], ['sqltools', 'sqlpg', 'editorconfig']),
    text('Để chạy trực tiếp bằng extension PostgreSQL, mở Ctrl+Shift+P → PGSQL: Add New Connection. Chọn Password, điền localhost, cổng đã đặt, username postgres và database web_study. Sau khi kết nối, mở truy vấn SQL từ cây kết nối và chạy `SELECT current_database();`. Chọn một trong hai bộ PostgreSQL hoặc SQLTools.'),
    links(['Kết nối PostgreSQL từ VS Code', 'https://learn.microsoft.com/en-us/azure/postgresql/development/vs-code-extension/connections'], ['Hướng dẫn SQLTools', 'https://vscode-sqltools.mteixeira.dev/en/getting-started/']),
    heading('Kiểm tra đúng database'),
  ],
};

export function setupFor(courseId) {
  return guides[courseId];
}


const applicationSetups = {
  nextRoute: [
    heading('Thử Route Handler bằng REST Client'),
    text('Mở dự án Next.js trong VS Code và chạy `npm.cmd run dev`. Cài REST Client từ danh sách extension ở bài 01, tạo `requests.http` rồi dán ví dụ. Đổi cổng nếu terminal in ra một URL Local khác.'),
    code('requests.http · Đọc và gửi dữ liệu', 'GET http://localhost:3000/api/lessons\n\n###\n\nPOST http://localhost:3000/api/lessons\nContent-Type: application/json; charset=utf-8\n\n{"title":"Luyện Next.js"}'),
    text('Chọn Send Request ở trên từng request. GET trả danh sách bài, POST hợp lệ trả `200` kèm `preview: true`. Hãy giữ một dòng trống giữa header Content-Type và JSON.'),
  ],
  express: [
    heading('Cài Express 5 trong thư mục Node.js'),
    ...steps(
      'Mở Terminal → New Terminal tại thư mục dự án. Dùng `Get-ChildItem -Name` kiểm tra có `package.json`. Nếu chưa có, dùng `npm.cmd init -y` để tạo, rồi `npm.cmd pkg set type=module` để chạy ví dụ `import`.',
      'Chạy `npm.cmd install express@5`. Sau khi cài, chạy `npm.cmd ls express` và tìm dòng `express@5.x.y`. Kiểm tra Express có trong dependencies của `package.json`.',
      'Sau khi tạo các tệp trong ví dụ, chạy server trong terminal và thử `GET /health` bằng REST Client hoặc trình duyệt. Nếu thông báo thiếu gói Express, chạy lệnh kiểm tra tại thư mục chứa `package.json`.',
    ),
  ],
  nodePostgres: [
    heading('Chuẩn bị PostgreSQL và gói pg'),
    ...steps(
      'Nếu chưa có PostgreSQL, mở giáo trình PostgreSQL, Bài 01 để cài server và pgAdmin. Kết nối đến server local bằng cổng đã chọn.',
      'Trong pgAdmin mở Query Tool của database `postgres`. Chạy riêng `CREATE DATABASE node_study WITH TEMPLATE template0 ENCODING \'UTF8\';`, rồi mở Query Tool của database `node_study` và chạy mẫu tạo bảng bên dưới.',
      'Quay lại VS Code. Trong terminal tại thư mục có `package.json`, chạy `npm.cmd install pg` rồi `npm.cmd ls pg` để kiểm tra gói đã được cài.',
      'Đặt `DATABASE_URL` trong `.env` và thêm dòng `.env` vào `.gitignore`. Dùng đúng tên database và cổng local. Chuỗi kết nối mẫu ở phần sau cho biết chỗ thay giá trị trên máy.',
    ),
  ],
};

export function applicationSetupFor(key) {
  return applicationSetups[key];
}
