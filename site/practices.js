const cardHTML = (label, title, body) =>
  '<article class="card">\n  <p class="label">' + label + '</p>\n  <h1>' + title +
  '</h1>\n  <p>' + body + '</p>\n</article>';

const cardCSS = '.card { margin: 20px auto; max-width: 350px; padding: 26px; background: white; border: 1px solid #cbd5f5; border-radius: 20px; }\n.card h1 { margin: 6px 0 10px; font-size: 30px; color: #17243c; }\n.card p { margin: 0; }\n.label { color: #5845bc; font-size: 13px; font-weight: bold; }';
const visual = (title, instruction, markup, styles, originalMarkup, originalStyles, hint, width = 480) => ({
  kind: 'visual',
  title,
  instruction,
  hint,
  width,
  starter: { html: originalMarkup, css: originalStyles },
  solution: { html: markup, css: styles },
});

const js = (title, instruction, name, args, body, tests, hint) => ({
  kind: 'js',
  title,
  instruction,
  hint,
  starter: { js: 'function ' + name + '(' + args + ') {\n  // Viết lời giải tại đây.\n}' },
  solution: { js: 'function ' + name + '(' + args + ') {\n' + body + '\n}' },
  tests: tests.map(([expression, expected]) => ({ expression, expected })),
});

const sql = (title, instruction, solution, columns, rows, hint, starter = '-- Viết truy vấn ở đây.\nSELECT 1;') => ({
  kind: 'sql', title, instruction, hint,
  starter: { sql: starter },
  solution: { sql: solution },
  expected: { columns, rows },
});

const dashboard = '<main class="dashboard">\n  <article>Bài học</article>\n  <aside>Tiến độ</aside>\n</main>';
const dashboardBase = '.dashboard { display: grid; gap: 12px; }\narticle, aside { padding: 22px 18px; border-radius: 12px; font-weight: bold; }\narticle { background: #e1d9ff; }\naside { background: #c7f3e2; }';
const notes = '<main>\n  <p id="intro" class="note">Quy tắc ưu tiên</p>\n  <p class="note">Ghi chú tiếp theo</p>\n</main>';

const html = {
  '01': visual(
    'Tạo trang chào mừng', 'Viết một tiêu đề cấp 1 “Trang đầu tiên” và đoạn “Tôi đang học HTML.” trong thẻ article. Kéo thanh so sánh để đối chiếu từng vùng.',
    '<article class="card">\n  <h1>Trang đầu tiên</h1>\n  <p>Tôi đang học HTML.</p>\n</article>', cardCSS,
    '<article class="card">\n  <!-- Thêm h1 và p vào đây. -->\n</article>', cardCSS,
    'CSS đã được chuẩn bị. Trong tab HTML, thử thêm cặp thẻ mở và đóng cho h1 và p.',
  ),
  '02': visual(
    'Dựng bố cục có ngữ nghĩa', 'Tạo header và nav với hai liên kết “Tổng quan” và “Bài học”. Trong main, thêm section id="lessons", tiêu đề “Lộ trình của tôi” và danh sách hai mục HTML, CSS.',
    '<header>\n  <nav><a href="#">Tổng quan</a> <a href="#lessons">Bài học</a></nav>\n</header>\n<main>\n  <section id="lessons">\n    <h1>Lộ trình của tôi</h1>\n    <ul><li>HTML</li><li>CSS</li></ul>\n  </section>\n</main>',
    'header { background: #242053; padding: 16px; border-radius: 10px; }\na { color: #fff; margin-right: 18px; }\nmain { margin-top: 16px; padding: 18px; background: #fff; border-radius: 10px; }\nh1 { margin: 0 0 10px; }\nul { margin-bottom: 0; }',
    '<!-- Thêm header, nav, main và danh sách. -->',
    'header { background: #242053; padding: 16px; border-radius: 10px; }\na { color: #fff; margin-right: 18px; }\nmain { margin-top: 16px; padding: 18px; background: #fff; border-radius: 10px; }\nh1 { margin: 0 0 10px; }\nul { margin-bottom: 0; }',
    'Nav nằm trong header. Liên kết thứ hai trỏ tới #lessons. Mỗi mục nằm trong một li.',
  ),
  '03': visual(
    'Viết form đăng ký', 'Tạo label “Email đăng ký”, input email bắt buộc và nút submit “Gửi đăng ký” bên trong form. Nối label với input qua for và id.',
    '<form>\n  <label for="email">Email đăng ký</label>\n  <input id="email" name="email" type="email" required>\n  <button type="submit">Gửi đăng ký</button>\n</form>',
    'form { margin: 15px auto; max-width: 320px; background: white; padding: 22px; border: 1px solid #cbd5f5; border-radius: 12px; }\nlabel, input, button { display: block; font: inherit; }\nlabel { font-weight: bold; }\ninput { box-sizing: border-box; width: 100%; height: 38px; margin: 8px 0 12px; border-radius: 6px; border: 1px solid #9baed1; }\nbutton { color: white; padding: 8px 14px; border: 0; border-radius: 7px; background: #5741c1; }',
    '<form>\n  <!-- Tạo nhãn, trường email và nút. -->\n</form>',
    'form { margin: 15px auto; max-width: 320px; background: white; padding: 22px; border: 1px solid #cbd5f5; border-radius: 12px; }\nlabel, input, button { display: block; font: inherit; }\nlabel { font-weight: bold; }\ninput { box-sizing: border-box; width: 100%; height: 38px; margin: 8px 0 12px; border-radius: 6px; border: 1px solid #9baed1; }\nbutton { color: white; padding: 8px 14px; border: 0; border-radius: 7px; background: #5741c1; }',
    'Đặt for="email" trên label, id="email" và name="email" trên input.',
  ),
  '04': visual(
    'Tạo màu theo class và id', 'Cả hai đoạn dùng chữ trắng và padding 16px. Đặt nền #24796a cho class note và nền #5741c1 riêng cho intro.',
    notes, '.note { padding: 16px; color: white; background: #24796a; border-radius: 9px; }\n#intro { background: #5741c1; }',
    notes, '.note { padding: 16px; border-radius: 9px; }',
    'Dùng .note để chọn cả hai và #intro để chọn đoạn đầu.',
  ),
  '05': visual(
    'Đo đúng bề rộng của hộp', 'Dùng border-box để thẻ có bề rộng ngoài 240px, padding 16px và viền 2px #5741c1. Đặt nền #ded6ff.',
    '<article class="card">Nội dung thẻ</article>',
    '.card { box-sizing: border-box; width: 240px; padding: 16px; border: 2px solid #5741c1; background: #ded6ff; }',
    '<article class="card">Nội dung thẻ</article>', '.card { width: 240px; }',
    'Box-sizing điều khiển width có bao gồm cả padding và border hay không.',
  ),
  '06': visual(
    'Xếp bốn thẻ thành lưới', 'Dùng Grid có hai cột bằng nhau. Đặt khoảng giữa các thẻ là 12px.',
    '<div class="cards">\n  <article>HTML</article><article>CSS</article>\n  <article>JavaScript</article><article>SQL</article>\n</div>',
    '.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }\narticle { padding: 20px; border-radius: 10px; background: #ded6ff; font-weight: bold; }',
    '<div class="cards">\n  <article>HTML</article><article>CSS</article>\n  <article>JavaScript</article><article>SQL</article>\n</div>',
    'article { padding: 20px; border-radius: 10px; background: #ded6ff; font-weight: bold; }',
    'Dùng display: grid và grid-template-columns trên .cards. Mỗi article là một item.',
  ),
  '07': visual(
    'Đổi số cột theo khung hiển thị', 'Giữ một cột mặc định. Từ bề rộng 400px, đổi thành hai cột 2fr và 1fr. Khung mẫu dùng 480px.',
    dashboard,
    dashboardBase + '\n@media (min-width: 400px) {\n  .dashboard { grid-template-columns: 2fr 1fr; }\n}',
    dashboard, dashboardBase,
    'Media query nên bao quanh quy tắc đổi grid-template-columns cho .dashboard.',
  ),
  '08': visual(
    'Tạo biến thể nút phụ', 'Giữ nút “Lưu” nền tím #5741c1. Làm nút “Xem trước” có nền trắng, chữ và viền màu tím. Giữ viền focus cho cả hai.',
    '<button class="button">Lưu</button>\n<button class="button secondary">Xem trước</button>',
    '.button { color: white; background: #5741c1; border: 1px solid #5741c1; padding: 10px 16px; font: bold 16px Arial; border-radius: 9px; margin-right: 8px; }\n.button:focus-visible { outline: 3px solid #14223a; outline-offset: 3px; }\n.secondary { background: white; color: #5741c1; }',
    '<button class="button">Lưu</button>\n<button class="button secondary">Xem trước</button>',
    '.button { color: white; background: #5741c1; border: 1px solid #5741c1; padding: 10px 16px; font: bold 16px Arial; border-radius: 9px; margin-right: 8px; }\n.button:focus-visible { outline: 3px solid #14223a; outline-offset: 3px; }',
    'Khai báo biến thể .secondary sau class .button để thay hai giá trị riêng.',
  ),
};

const javascript = {
  '01': js('Tính số giờ cuối tuần', 'Hàm doubleHours(hours) trả về số giờ nhân hai. Dùng return để kết quả có thể được kiểm tra.',
    'doubleHours', 'hours', '  return hours * 2;',
    [['doubleHours(2)', 4], ['doubleHours(3)', 6], ['doubleHours(0)', 0]], 'Toán tử * nhân hai số.'),
  '02': js('Chuẩn hóa số phút', 'Đổi chuỗi sau khi trim thành số hữu hạn, không âm. Trả null khi chuỗi rỗng hoặc số sai.',
    'normalizeMinutes', 'raw', '  const text = raw.trim();\n  const minutes = Number(text);\n  return text && Number.isFinite(minutes) && minutes >= 0 ? minutes : null;',
    [['normalizeMinutes(" 25 ")', 25], ['normalizeMinutes("0")', 0], ['normalizeMinutes(" ")', null], ['normalizeMinutes("-3")', null], ['normalizeMinutes("abc")', null]], 'Kiểm tra chuỗi rỗng trước vì Number("") trả 0.'),
  '03': js('Tính tổng thời gian hợp lệ', 'Cộng các giá trị là số hữu hạn và lớn hơn 0 trong danh sách sessions đã cho.',
    'totalMinutes', 'sessions', '  let total = 0;\n  for (const minutes of sessions) {\n    if (Number.isFinite(minutes) && minutes > 0) total += minutes;\n  }\n  return total;',
    [['totalMinutes([25, 0, 15, -2, 20])', 60], ['totalMinutes([])', 0], ['totalMinutes([NaN, "10", 5])', 5]], 'Khởi tạo tổng bằng 0 và lặp qua từng giá trị bằng for...of.'),
  '04': js('Lấy tiêu đề việc đã xong', 'Trả mảng tiêu đề của task có done bằng true. Giữ thứ tự đầu vào.',
    'completedTitles', 'tasks', '  return tasks.filter(task => task.done === true).map(task => task.title);',
    [['completedTitles([{title:"CSS",done:true},{title:"JS",done:false}])', ['CSS']], ['completedTitles([])', []], ['completedTitles([{title:"A",done:true},{title:"B",done:true}])', ['A','B']]], 'Filter chọn các object. Map đổi mỗi object thành chuỗi title.'),
  '05': js('Viết closure đếm độc lập', 'createCounter(start) trả một hàm tăng biến đếm đã khởi tạo từ start lên 1 rồi trả giá trị.',
    'createCounter', 'start = 0', '  let count = start;\n  return () => {\n    count += 1;\n    return count;\n  };',
    [['(() => { const next = createCounter(10); return [next(), next()]; })()', [11,12]], ['(() => { const a = createCounter(); const b = createCounter(); return [a(), a(), b()]; })()', [1,2,1]]], 'Giữ biến đếm trong hàm tạo và trả một hàm có thể gọi lại.'),
  '08': js('Kiểm tra phản hồi JSON', 'Với đối số là Response, trả Promise của JSON khi response.ok đúng. Nếu HTTP lỗi, trả Promise giải quyết thành null.',
    'readResult', 'response', '  return response.ok ? response.json() : Promise.resolve(null);',
    [['readResult(new Response(' + JSON.stringify(JSON.stringify({ title: 'CSS' })) + '))', { title: 'CSS' }], ['readResult(new Response("{}", {status:404}))', null]], 'Xem response.ok trước khi đọc body. Ca test dùng Response tạo tại chỗ.'),
  '09': js('Viết hàm để kiểm thử ranh giới', 'Giữ chuỗi đã trim khi dài từ 2 đến 80 ký tự, trả null nếu sai kiểu hoặc sai độ dài.',
    'normalizeTitle', 'raw', '  if (typeof raw !== "string") return null;\n  const title = raw.trim();\n  return title.length >= 2 && title.length <= 80 ? title : null;',
    [['normalizeTitle(" CSS ")', 'CSS'], ['normalizeTitle("A")', null], ['normalizeTitle("a".repeat(80))', 'a'.repeat(80)], ['normalizeTitle("a".repeat(81))', null], ['normalizeTitle(7)', null]], 'Thử cả 80 và 81 ký tự, cùng một giá trị không phải chuỗi.'),
  '10': js('Đổi trạng thái theo id', 'Trả một mảng mới. Chỉ đảo done của task khớp id và giữ dữ liệu đầu vào.',
    'toggleDone', 'tasks, id', '  return tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);',
    [['toggleDone([{id:1,done:false}], 1)', [{id:1,done:true}]], ['toggleDone([{id:1,done:true}], 7)', [{id:1,done:true}]], ['(() => { const tasks = [{id:1,done:false}]; toggleDone(tasks, 1); return tasks[0].done; })()', false]], 'Dùng map và spread ở phần tử cần đổi.'),
};

const lessons = '[{slug:"html", title:"HTML ngữ nghĩa"},{slug:"css", title:"CSS Grid"}]';
const nextjs = {
  '02': js('Tính nhãn từ props', 'Viết hàm lessonLabel(done) trả “Đã học” khi done là true và “Chưa học” khi là false. Bài chạy hàm JavaScript độc lập.',
    'lessonLabel', 'done', '  return done ? "Đã học" : "Chưa học";',
    [['lessonLabel(true)', 'Đã học'], ['lessonLabel(false)', 'Chưa học']], 'Trong JSX, cùng biểu thức có thể được đặt trong dấu ngoặc nhọn.'),
  '04': js('Tìm bài theo tham số slug', 'Từ danh sách và slug, trả title đúng hoặc null. Bài mô phỏng bước tra dữ liệu sau await params.',
    'findLessonTitle', 'lessons, slug', '  return lessons.find(lesson => lesson.slug === slug)?.title ?? null;',
    [['findLessonTitle(' + lessons + ', "html")', 'HTML ngữ nghĩa'], ['findLessonTitle(' + lessons + ', "css")', 'CSS Grid'], ['findLessonTitle(' + lessons + ', "missing")', null]], 'Dùng find so sánh slug. Trang thật có thể gọi notFound khi nhận null.'),
  '07': js('Kiểm tra title cho Route Handler', 'Chuẩn hóa title của payload. Trả object { title, preview: true } khi title dài 2–80 ký tự, trả null nếu sai.',
    'previewLesson', 'payload', '  const title = typeof payload?.title === "string" ? payload.title.trim() : "";\n  if (title.length < 2 || title.length > 80) return null;\n  return { title, preview: true };',
    [['previewLesson({title:"  Học Next.js  "})', {title:'Học Next.js',preview:true}], ['previewLesson({title:" "})', null], ['previewLesson(null)', null]], 'Tách kiểm tra dữ liệu khỏi cách tạo Response.'),
};

const nodejs = {
  '02': js('Đọc số cổng hợp lệ', 'Trả port kiểu số nguyên giữa 1 và 65535 nếu raw chỉ có chữ số. Trả null cho chuỗi không hợp lệ.',
    'parsePort', 'raw', '  if (!/^\\d+$/.test(raw)) return null;\n  const port = Number(raw);\n  return port >= 1 && port <= 65535 ? port : null;',
    [['parsePort("3000")',3000], ['parsePort("65535")',65535], ['parsePort("70000")',null], ['parsePort("-1")',null], ['parsePort("1.5")',null]], 'Kiểm tra chuỗi trước, rồi đổi sang số và kiểm tra phạm vi.'),
  '04': js('Xác định đường dẫn HTTP', 'Trả pathname của URL bắt đầu bằng dấu /. Client có thể gửi một query string.',
    'requestPath', 'requestUrl', '  return new URL(requestUrl, "http://localhost").pathname;',
    [['requestPath("/health?check=1")','/health'], ['requestPath("/api/tasks?id=3")','/api/tasks'], ['requestPath("/")','/']], 'URL cần một base khi input là đường dẫn tương đối.'),
  '06': js('Kiểm tra body PATCH', 'Trả true nếu payload có thuộc tính done kiểu boolean. Hai giá trị true và false đều hợp lệ.',
    'isValidPatch', 'body', '  return typeof body?.done === "boolean";',
    [['isValidPatch({done:true})',true], ['isValidPatch({done:false})',true], ['isValidPatch({done:"false"})',false], ['isValidPatch(null)',false]], 'Dùng typeof thay cho kiểm tra truthy.'),
};

const postgresql = {
  '01': sql('Chạy câu SELECT đầu tiên', 'Dùng SQL để tính 2 + 3 và đặt tên cột là result.',
    'SELECT 2 + 3 AS result;', ['result'], [[5]], 'Đặt tên cho biểu thức qua AS.'),
  '02': sql('Kiểm tra dữ liệu seed', 'Lấy student_id, course_id và score từ enrollments. Sắp theo student_id rồi course_id tăng dần.',
    'SELECT student_id, course_id, score\nFROM enrollments\nORDER BY student_id, course_id;', ['student_id','course_id','score'], [[1,1,'82.00'],[1,2,null],[2,1,'76.00']], 'Cột điểm chưa chấm mang giá trị NULL.'),
  '03': sql('Lọc khóa học và giới hạn kết quả', 'Chọn id, title, fee ở courses. Lấy hai khóa phí cao nhất và phá hòa bằng id tăng dần.',
    'SELECT id, title, fee\nFROM courses\nORDER BY fee DESC, id ASC\nLIMIT 2;', ['id','title','fee'], [[2,'JavaScript','700000.00'],[1,'HTML CSS','500000.00']], 'Sắp xếp xong mới dùng LIMIT 2.'),
  '04': sql('Cập nhật điểm và đọc kết quả', 'Đặt score bằng 90 cho student_id 1 và course_id 2. Dùng RETURNING để lấy cả hai id và score.',
    'UPDATE enrollments\nSET score = 90\nWHERE student_id = 1 AND course_id = 2\nRETURNING student_id, course_id, score;', ['student_id','course_id','score'], [[1,2,'90.00']], 'Giới hạn bằng cả hai trường khóa và dùng RETURNING.'),
  '05': sql('Giữ học viên chưa đăng ký', 'Lấy name, title, score cho tất cả học viên, kể cả Chi. Sắp theo students.id, courses.id.',
    'SELECT s.name, c.title, e.score\nFROM students AS s\nLEFT JOIN enrollments AS e ON e.student_id = s.id\nLEFT JOIN courses AS c ON c.id = e.course_id\nORDER BY s.id, c.id;',
    ['name','title','score'], [['An','HTML CSS','82.00'],['An','JavaScript',null],['Bình','HTML CSS','76.00'],['Chi',null,null]], 'Dùng hai LEFT JOIN để giữ hàng phía students khi thiếu đăng ký.'),
  '06': sql('Đếm lượt học theo khóa', 'Trả về title, enrolled, graded cho tất cả khóa. Đếm đăng ký và điểm đã chấm, đổi số đếm sang integer bằng ::int và sắp theo id khóa.',
    'SELECT c.title, COUNT(e.student_id)::int AS enrolled,\n       COUNT(e.score)::int AS graded\nFROM courses AS c\nLEFT JOIN enrollments AS e ON e.course_id = c.id\nGROUP BY c.id, c.title\nORDER BY c.id;',
    ['title','enrolled','graded'], [['HTML CSS',2,2],['JavaScript',1,0],['SQL',0,0]], 'COUNT(cột) bỏ NULL. Dùng LEFT JOIN để giữ khóa chưa có học viên.'),
  '10': sql('Tra báo cáo khóa chưa chấm hết', 'View course_progress đã có sẵn. Lấy title, enrolled và graded khi enrolled lớn hơn graded, đổi hai số đếm sang integer.',
    'SELECT title, enrolled::int, graded::int\nFROM course_progress\nWHERE enrolled > graded\nORDER BY title;', ['title','enrolled','graded'], [['JavaScript',1,0]], 'Lọc trên view bằng WHERE enrolled > graded.'),
};

const tracks = { 'html-css': html, javascript, nextjs, nodejs, postgresql };

export function practiceFor(course, lesson) {
  return tracks[course]?.[lesson] ?? null;
}
