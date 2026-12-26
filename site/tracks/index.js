import { environments, taskFor } from './native-author.js';
import { nativeLessons, nativeExams, insertionDemo } from './native-tasks.js';
import { sqlLessons, sqlExams } from './sql-tasks.js';
import { nativeTopics, languageNotes, sqlTopics } from './native-topics.js';
import { nativeBank, sqlBank } from './questions.js';

const text = value => ({ type: 'text', text: value });
const heading = value => ({ type: 'heading', text: value });
const code = (label, value) => ({ type: 'code', label, text: value });
const table = (headers, rows) => ({ type: 'table', headers, rows });
const links = (...items) => ({ type: 'setup-links', items });
const steps = (...values) => values.map((value, index) => ({ type: 'step', n: index + 1, text: value }));
const vsCode = ['Cài VS Code trên Windows', 'https://code.visualstudio.com/docs/setup/windows'];
const extension = (name, id, use, check) => ({
  type: 'setup-extensions', entries: [{ name, id, use, check, when: 'Bắt đầu' }],
});

const tools = {
  csharp: [
    ...steps(
      'Mở Settings → System → About và xem System type để chọn x64 hoặc Arm64. Cài VS Code nếu máy chưa có.',
      'Tải .NET 10 SDK cho Windows, mở bộ cài và bấm Install. SDK cung cấp lệnh tạo và build dự án. Mở lại VS Code sau khi cài.',
      'Mở Extensions bằng Ctrl+Shift+X và tìm Microsoft C# Dev Kit theo ID bên dưới. Mở PowerShell và kiểm tra dotnet --info. Danh sách SDK cần có bản 10.x.',
      'Chạy ba lệnh bên dưới. VS Code mở thư mục cs-study qua File → Open Folder. Đặt mã ví dụ vào Program.cs rồi chạy lại dotnet run.',
    ),
    links(vsCode, ['Cài .NET trên Windows', 'https://learn.microsoft.com/en-us/dotnet/core/install/windows']),
    extension('C# Dev Kit', 'ms-dotnettools.csdevkit', 'Quản lý dự án C# và đặt breakpoint.', 'Mở Program.cs trong thư mục có tệp .csproj.'),
    code('PowerShell · Tạo dự án console', 'dotnet --list-sdks\ndotnet new console -o cs-study\nSet-Location cs-study\ndotnet run'),
  ],
  cpp: [
    ...steps(
      'Trên Windows x64, cài MSYS2 theo hướng dẫn chính thức. Mở MSYS2 UCRT64 và chạy lệnh cài GCC ở dưới. Nếu trình cài yêu cầu mở lại terminal trong khi cập nhật, mở lại UCRT64 rồi tiếp tục.',
      'Cài C/C++ extension trong VS Code bằng Ctrl+Shift+X và tìm đúng ID. Trong Windows, mở Edit environment variables for your account, chọn Path → Edit → New và thêm C:\\msys64\\ucrt64\\bin nếu dùng đường dẫn mặc định.',
      'Mở lại VS Code, chọn File → Open Folder với thư mục cpp-study, tạo main.cpp. Chạy g++ --version trong PowerShell để xác nhận compiler đã vào PATH.',
      'Dán ví dụ sau vào main.cpp. Biên dịch, rồi chạy tệp .exe theo khối lệnh bên dưới. Nếu bước biên dịch có lỗi, sửa lỗi đầu tiên rồi build lại.',
    ),
    links(vsCode, ['Tải MSYS2', 'https://www.msys2.org/'], ['Cấu hình GCC trong VS Code', 'https://code.visualstudio.com/docs/cpp/config-mingw']),
    extension('C/C++', 'ms-vscode.cpptools', 'Gợi ý tên, định vị khai báo và debug C++. GCC vẫn được cài bằng MSYS2.', 'Mở main.cpp, chọn compiler g++.exe và thử gợi ý khi gõ std::.'),
    code('MSYS2 UCRT64 · Cài GCC', 'pacman -Syu\npacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain'),
  ],
  java: [
    ...steps(
      'Cài VS Code. Tải Eclipse Temurin JDK 25 LTS cho Windows và đúng kiến trúc máy. Mở bộ cài MSI.',
      'Giữ Add to PATH. Có thể bật Set JAVA_HOME để dùng với công cụ dự án. Mở terminal mới rồi chạy java -version và javac -version; cả hai cần trỏ vào JDK đã chọn.',
      'Trong VS Code mở Extensions bằng Ctrl+Shift+X, cài Extension Pack for Java. Tạo thư mục java-study và mở bằng File → Open Folder.',
      'Tạo Main.java, dán ví dụ rồi lưu. Chạy javac Main.java để biên dịch và java Main để chạy lớp. Nếu báo sai tên lớp, đối chiếu chính xác chữ hoa Main.',
    ),
    links(vsCode, ['Cài Eclipse Temurin', 'https://adoptium.net/installation'], ['Java trong VS Code', 'https://code.visualstudio.com/docs/languages/java']),
    extension('Extension Pack for Java', 'vscjava.vscode-java-pack', 'Gộp gợi ý cú pháp, trình gỡ lỗi và công cụ dự án Java.', 'Mở Main.java và dùng Run hoặc Debug tại hàm main.'),
  ],
  sql: [
    ...steps(
      'Để học trên website, mở tab SQL. Mỗi lượt chạy thực hành tạo dữ liệu mẫu mới cho students, courses và enrollments.',
      'Nếu học cục bộ trên Windows, tải PostgreSQL từ trang chính thức, giữ PostgreSQL Server, pgAdmin và Command Line Tools. Ghi cổng đã chọn và đặt mật khẩu riêng cho role postgres.',
      'Mở pgAdmin, kết nối localhost với cổng đã chọn. Mở Query Tool của database học tập và chạy SELECT 12 * 5 AS minutes; để thử kết nối. Dùng bản dữ liệu mẫu trong mục tự luyện trước khi chạy các truy vấn còn lại.',
    ),
    links(['Trình cài PostgreSQL cho Windows', 'https://www.postgresql.org/download/windows/'], ['Mục cài đặt PostgreSQL trên website', '#/postgresql/01']),
    extension('PostgreSQL', 'ms-ossdata.vscode-pgsql', 'Tùy chọn kết nối PostgreSQL từ VS Code. Có thể dùng pgAdmin trong các bài.', 'Chạy SELECT current_database(); và xác nhận tên database trong kết quả.'),
  ],
};

const seed = [
  'CREATE TABLE students (id integer PRIMARY KEY, name text NOT NULL, email text NOT NULL UNIQUE);',
  'CREATE TABLE courses (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, title text NOT NULL, fee numeric(12,2) NOT NULL CHECK (fee >= 0));',
  'CREATE TABLE enrollments (student_id integer REFERENCES students(id), course_id integer REFERENCES courses(id), score numeric(5,2) CHECK (score BETWEEN 0 AND 100), PRIMARY KEY(student_id,course_id));',
  "INSERT INTO students VALUES (1,'An','an@example.com'),(2,'Bình','binh@example.com'),(3,'Chi','chi@example.com');",
  "INSERT INTO courses(title,fee) VALUES ('HTML CSS',500000),('JavaScript',700000),('SQL',0);",
  'INSERT INTO enrollments VALUES (1,1,82),(1,2,NULL),(2,1,76);',
  'CREATE VIEW course_progress AS SELECT c.id,c.title,COUNT(e.student_id) AS enrolled,COUNT(e.score) AS graded FROM courses c LEFT JOIN enrollments e ON c.id=e.course_id GROUP BY c.id,c.title;',
].join('\n\n');

const paths = [
  ['Mất gốc · Bài 01–03', 'Cài công cụ, chạy ví dụ và xử lý dữ liệu cơ bản.'],
  ['Intern · Bài 04–06', 'Cấu trúc chương trình và các bài toán dữ liệu nhiều bước.'],
  ['Fresher · Bài 07–10', 'Thuật toán, chất lượng mã, kiểm thử và dự án.'],
];
const sqlPath = [
  ['Mất gốc · Bài 01–03', 'Học SELECT, WHERE, NULL, CASE và phân trang.'],
  ['Intern · Bài 04–06', 'Nối bảng, tổng hợp, thêm, sửa và xóa có kiểm chứng.'],
  ['Fresher · Bài 07–10', 'Hàm cửa sổ, CTE đệ quy, transaction, index và báo cáo.'],
];

const metadata = {
  csharp: ['C#', 'Viết ứng dụng console .NET, học OOP, đệ quy, thuật toán và xử lý dữ liệu.', [
    ['C# Language Tour', 'https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/', 'Kiểu dữ liệu, lớp, interface và thư viện.'],
    ['.NET CLI', 'https://learn.microsoft.com/en-us/dotnet/core/tools/', 'Lệnh xây dựng và chạy ứng dụng.'],
  ]],
  cpp: ['C++', 'Từ chương trình C++20 đến OOP, STL, đệ quy, thuật toán và quản lý tài nguyên.', [
    ['C++ trong VS Code', 'https://code.visualstudio.com/docs/languages/cpp', 'Biên dịch, gợi ý mã và gỡ lỗi.'],
    ['C++ Reference', 'https://en.cppreference.com/w/cpp', 'Ngôn ngữ và thư viện chuẩn.'],
  ]],
  java: ['Java', 'Dựng môi trường JDK, học OOP, collections, đệ quy, thuật toán và kiểm thử.', [
    ['Learn Java', 'https://dev.java/learn/', 'Hướng dẫn ngôn ngữ, collection và môi trường Java.'],
    ['VS Code Java', 'https://code.visualstudio.com/docs/languages/java', 'Cài extension và chạy chương trình.'],
  ]],
  sql: ['SQL', 'Học SQL từ truy vấn đầu tiên đến báo cáo, cửa sổ, cây đệ quy và transaction. Các ví dụ dùng PostgreSQL.', [
    ['PostgreSQL 18 · SQL Tutorial', 'https://www.postgresql.org/docs/18/tutorial.html', 'SQL căn bản, bảng và truy vấn.'],
    ['WITH và CTE đệ quy', 'https://www.postgresql.org/docs/18/queries-with.html', 'Truy vấn nhiều bước và duyệt cây.'],
  ]],
};
const languageQuiz = {
  csharp: {
    0: 'Lệnh nào chạy dự án console C# trong thư mục có .csproj?|dotnet run|javac Main.java|g++ main.cpp',
    2: 'Trong C#, thuộc tính nào đọc độ dài của int[]?|Length|length()|Count() luôn bắt buộc',
    4: 'Trong C#, khai báo nào dùng để bảo vệ trường của lớp?|private|virtual|public luôn luôn',
    5: 'Cặp từ khóa nào hỗ trợ đa hình trong lớp C#?|virtual và override|struct và using|namespace và readonly',
    8: 'Để thêm giá trị vào Queue<int> trong C#, dùng gì?|Enqueue|Push|Pop',
  },
  cpp: {
    0: 'Trong bài C++ trên Windows, g++ tạo ra đầu ra nào?|Tệp chương trình main.exe|JVM bytecode Main.class|Tệp dự án .csproj',
    2: 'Ký hiệu & trong const std::vector<int>& có vai trò gì?|Truyền tham chiếu chỉ đọc, tránh sao chép vector|Chuyển vector thành số nguyên|Yêu cầu vector có đúng một phần tử',
    4: 'Quyền truy cập mặc định của thành viên class C++ là gì?|private|public|protected',
    5: 'Từ khóa nào giúp phương thức C++ điều phối động qua kiểu cơ sở?|virtual|namespace|constexpr',
    8: 'std::queue đọc phần tử đầu bằng gì?|front()|back() luôn đúng|push()',
  },
  java: {
    0: 'Tệp nào sinh ra khi chạy javac Main.java thành công?|Main.class|main.exe|Program.cs',
    2: 'Trong Java, cú pháp nào đọc độ dài int[]?|values.length|values.Length|values.size()',
    4: 'Tên constructor Java quan hệ thế nào với tên lớp?|Cùng tên lớp|Luôn là init|Luôn là main',
    5: 'Java dùng từ khóa nào để hiện thực interface?|implements|imports|package',
    8: 'Khi Java dùng deque như stack, cặp thao tác nào phù hợp?|push và pop|println và parseInt|sort và clear',
  },
};

const questionSlots = [0, 8, 15, 3, 10, 16, 2, 6, 13, 18];
function levelIndex(index) {
  return index < 3 ? 0 : index < 6 ? 1 : 2;
}

function parseQuestion(line) {
  const [prompt, correct, wrongA, wrongB] = line.split('|');
  return [prompt, correct, wrongA, wrongB, 'Đáp án là “' + correct + '”. Đối chiếu với phần kiến thức và kết quả chạy mẫu.'];
}

export function trackQuiz(course, index) {
  if (!(course in metadata)) return undefined;
  const topic = levelIndex(index);
  const preferredSql = [2,9,17,0,10,15,3,7,14,18][index];
  const lines = (course === 'sql' ? sqlBank : nativeBank)[topic].split('\n');
  return parseQuestion(languageQuiz[course]?.[index] ?? lines[course === 'sql' ? preferredSql : questionSlots[index]]);
}

export function trackExam(course, index) {
  if (!(course in metadata)) return undefined;
  if (course === 'sql') return { bank: sqlBank[index], tasks: sqlExams[index] };
  const lines = nativeBank[index].split('\n');
  const updates = [[0,14],[11,18],[12]][index];
  const keys = [[0,2],[4,5],[8]][index];
  updates.forEach((line, i) => { lines[line] = languageQuiz[course][keys[i]]; });
  return { bank: lines.join('\n'), tasks: nativeExams[index].map(spec => taskFor(course, spec, true)) };
}

export function trackTasks(course, index) {
  if (course === 'sql') return sqlLessons[index];
  if (environments[course]) return nativeLessons[index]?.map(spec => taskFor(course, spec));
}

function examplesOf(task) {
  if (task.native) return task.native.expected;
  const pretty = value => value === null ? 'NULL' : String(value);
  return task.expected.columns.join(' · ') + '\n' + task.expected.rows.map(row => row.map(pretty).join(' · ')).join('\n');
}

function makeLesson(id, topic, index) {
  const [title, goal, foundation, explanation, pitfall] = topic;
  const env = environments[id];
  const tasks = trackTasks(id, index);
  const example = tasks[0];
  const quiz = trackQuiz(id, index);
  const snip = Object.values(example.solution)[0];
  const walkthrough = [];
  if (env && index === 3) walkthrough.push(
    heading('Truy vết stack với sumTo(3)'),
    table(['Lời gọi', 'Khi quay lại'], [['sumTo(0)', '0 là ca cơ sở'], ['sumTo(1)', '1 + 0 = 1'], ['sumTo(2)', '2 + 1 = 3'], ['sumTo(3)', '3 + 3 = 6']]),
  );
  if (env && index === 6) walkthrough.push(
    heading('Hiểu sắp xếp chèn trước khi gọi thư viện'),
    text('Tiền tố đứng trước i đã được sắp. Giữ key ở vị trí i, dịch các mục lớn hơn sang phải rồi chèn key. So sánh các bước trên dãy 5, 2, 4, 1.'),
    table(['Lượt', 'Tiền tố sau khi chèn'], [['Chèn 2', '2, 5'], ['Chèn 4', '2, 4, 5'], ['Chèn 1', '1, 2, 4, 5']]),
    code(env.file + ' · Sắp xếp chèn', taskFor(id, insertionDemo).solution.js),
    text('Mỗi lượt có thể dịch nhiều mục. Trường hợp xấu tốn O(n²), bản sao đầu vào dùng O(n) bộ nhớ. Nếu mảng đã tăng, việc kiểm tra chỉ đi qua mảng một lượt.'),
  );
  if (!env && index === 7) walkthrough.push(
    heading('Theo dõi từng lượt của cây cha-con'),
    table(['Vòng', 'Các id mới'], [['Neo depth 0', '1'], ['Nối depth 1', '2, 3'], ['Nối depth 2', '4'], ['Nối depth 3', 'Không còn hàng, dừng']]),
  );
  const firstSetup = index === 0 ? [{ id: 'setup', title: 'Cài đặt và extension', blocks: tools[id] }] : [];
  const run = env
    ? [text('Lưu nguyên ví dụ thành `' + env.file + '`. Các dòng kiểm tra ở hàm vào sẽ in kết quả theo thứ tự đầu vào.'), code('PowerShell · Chạy ví dụ', env.cli)]
    : [text('Chạy truy vấn trong khung thực hành hoặc pgAdmin với dữ liệu của bài 01. Các bảng mẫu ban đầu được nạp lại cho mỗi lượt chạy trên website.')];
  return {
    id: String(index + 1).padStart(2, '0'), title, goal,
    sections: [
      ...firstSetup,
      { title: 'Kiến thức và ví dụ', blocks: [
        text(foundation), text(explanation), ...(env ? [text(languageNotes[id][index])] : []),
        heading('Ví dụ có đầu ra để kiểm tra'), code(env?.file ?? 'query.sql', snip), ...run,
        code('Đầu ra mong đợi', examplesOf(example)), text(pitfall), ...walkthrough,
      ] },
      { id: 'guided-lab', title: 'Tự luyện và đối chiếu', blocks: [
        text(index ? 'Ôn bài trước nếu chưa đọc được ví dụ. Dự đoán kết quả trước khi chạy.' : 'Bắt đầu với các bước Cài đặt và extension ở đầu bài.'),
        ...steps(
          'Chạy nguyên ví dụ một lần để tạo mốc so sánh. Sau đó mở khung Thực hành và chọn “' + tasks[1].title + '”.',
          tasks[1].instruction,
          env ? 'Dùng nút tải tệp để biên dịch trên máy. So từng dòng với đầu ra mong đợi trong khung. Nếu sai, kiểm tra dữ liệu biên hoặc theo dõi biến qua từng lượt.' :
            'Chạy truy vấn và đối chiếu tên cột, thứ tự và giá trị. Tách từng bước SELECT, FROM, WHERE rồi thêm mệnh đề còn lại nếu gặp lỗi.',
        ),
        ...(id === 'sql' && !index ? [heading('Tạo bộ dữ liệu mẫu trên máy'), text('Chạy script sau một lần trong database học tập mới trước khi thử các truy vấn dùng bảng mẫu.'), code('setup.sql', seed)] : []),
        ...(env && index === 7 ? [text('Để thử đọc tệp, tạo `score.txt` có số 25 ở thư mục chạy chương trình; giữ tên `missing.txt` chưa tồn tại để kiểm tra nhánh lỗi.')] : []),
        ...(index === 9 ? [heading('Nghiệm thu dự án'), text(env
          ? 'Giữ hợp đồng của cả ba hàm. Tập hợp các hàm vào một file riêng, tạo các ca rỗng, toàn dữ liệu lỗi và giá trị đúng biên. Chạy lại sau mỗi sửa đổi và ghi kết quả.'
          : 'Lưu các truy vấn báo cáo thành ba tệp .sql. Chạy lại trên dữ liệu mẫu mới. Chứng minh báo cáo giữ đủ ba học viên và số lượt chưa chấm đúng ở từng người.')] : []),
      ] },
    ],
    exercises: [
      [quiz[0], quiz[1] + '.'],
      ['Giải thích lại bằng lời của bạn nội dung chính của bài “' + title + '”.', foundation],
      ['Với ví dụ “' + example.title + '”, dự đoán và đối chiếu đầu ra theo đúng thứ tự.', examplesOf(example).replaceAll('\n', ' / ')],
      ['Tự làm “' + tasks[1].title + '” và ghi kết quả thử với mẫu.', tasks[1].hints.join(' → ') + ' Kết quả: ' + examplesOf(tasks[1]).replaceAll('\n', ' / ')],
      ['Với “' + tasks[2].title + '”, nêu cách xử lý ca dễ sai trước khi viết mã.', tasks[2].hints.join(' → ') + ' Kết quả: ' + examplesOf(tasks[2]).replaceAll('\n', ' / ')],
    ],
  };
}

export const extraCourses = Object.entries(metadata).map(([id, [title, description, sources]]) => ({
  id, title, short: title, description, path: id === 'sql' ? sqlPath : paths, sources,
  lessons: (id === 'sql' ? sqlTopics : nativeTopics).map((topic, index) => makeLesson(id, topic, index)),
}));

export function trackRubric(course) {
  if (!(course in metadata)) return undefined;
  return course === 'sql' ? [
    ['Kết quả', 'Báo cáo giữ học viên chưa đăng ký và đối chiếu số đếm trên dữ liệu mẫu.'],
    ['Tính đúng khi ghi', 'Dùng điều kiện có khóa, xác nhận thay đổi và thử rollback.'],
  ] : [
    ['Biên dịch và chạy', 'Tải mã, chạy bằng đúng bộ công cụ và so từng dòng đầu ra mẫu.'],
    ['Kiểm tra thuật toán', 'Thử thêm dữ liệu rỗng, điểm biên, phần tử trùng và trường hợp lớn hơn.'],
    ['Thiết kế', 'Giữ logic riêng khỏi I/O, kiểm tra trạng thái đối tượng và tài nguyên.'],
  ];
}
