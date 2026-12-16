import { any, call, directive, exported, expression as eq, fn, hasExpression as has, imports, jsx, name, nodes, property, returns, variable } from './code-analysis.js';

const hasJsx = (...args) => jsx(...args).length > 0;
const loading = [r => fn(r), r => hasJsx(exported(r), 'p', { role: 'status' }, 'Đang tải bài học…')];
const awaited = (r, code) => any(r, n => n.type === 'AwaitExpression' && eq(n.argument, code));
const titleProps = r => any(exported(r), n => ['ObjectPattern'].includes(n.type) && n.properties.some(p => name(p.key) === 'title'));
const state = (r, initial) => variable(r, '[title, setTitle]', `useState(${initial})`);
const onChange = r => jsx(r, 'input', { value: '{title}' }).some(n => {
  const handler = n.openingElement.attributes.find(a => a.name?.name === 'onChange')?.value?.expression;
  const event = handler?.params?.[0]?.name;
  return event && has(handler.body, `setTitle(${event}.target.value)`);
});
const notFound = (r, field) => any(r, n => n.type === 'IfStatement' && eq(n.test, `!${field}`) && call(n.consequent, 'notFound').length > 0);
const dynamicPage = (r, loader, value, heading = value) => [
  fn(r, 'default', true), awaited(r, 'params'),
  awaited(r, `${loader}(slug)`) || has(r, `${loader}(slug)`), notFound(r, value),
  hasJsx(exported(r), 'h1', {}, `{${heading}}`),
];

// Rules inspect parsed nodes, not substrings in comments or string literals.
// They check this exercise's contract; runnable projects provide integration tests.
export const semanticChecks = {
  'Truyền props vào component': [r => fn(r) && titleProps(r), r => jsx(exported(r), 'article').some(n => hasJsx(n, 'h2', {}, '{title}'))],
  'Render danh sách JSX có key': [r => hasJsx(exported(r), 'ul'), r => call(exported(r), 'lessons.map').length > 0,
    r => call(exported(r), 'lessons.map').some(c => {
      const item = c.arguments[0]?.params?.[0]?.name;
      return item && hasJsx(c.arguments[0].body, 'li', { key: `{${item}.id}` });
    }), r => call(exported(r), 'lessons.map').some(c => {
      const item = c.arguments[0]?.params?.[0]?.name;
      return item && hasJsx(c.arguments[0].body, 'li', {}, `{${item}.title}`);
    })],
  'Input được React điều khiển': [r => directive(r, 'use client'), r => state(r, '""'), r => hasJsx(exported(r), 'input', { value: '{title}' }), onChange],
  'Tạo liên kết App Router': [r => imports(r, 'next/link', 'default'), r => hasJsx(exported(r), 'Link', { href: '/lessons' }, 'Bài học')],
  'Xử lý trang động và 404': [r => fn(r, 'default', true), r => awaited(r, 'params') && has(r, 'slug'), r => has(r, 'findLessonTitle(slug)'), r => notFound(r, 'title'), r => hasJsx(exported(r), 'h1', {}, '{title}')],
  'Khai báo Client Component': [r => directive(r, 'use client'), r => imports(r, 'react', 'useState')],
  'Truyền dữ liệu qua ranh giới client': [r => !directive(r, 'use client') && fn(r, 'default', true),
    r => awaited(exported(r), 'loadLesson()'), r => hasJsx(exported(r), 'Bookmark', { id: '{id}', title: '{title}' })],
  'Màn chờ theo route': loading,
  'Route Handler GET': [r => fn(r, 'GET'), r => returns(exported(r, 'GET'), 'Response.json({status: "ok"})')],
  'Thêm metadata tĩnh': [r => Boolean(exported(r, 'metadata')), r => eq(property(exported(r, 'metadata'), 'title'), '"Bài học"'), r => eq(property(exported(r, 'metadata'), 'description'), '"Lộ trình web"')],
  'Cấu hình ảnh bài học': [r => imports(r, 'next/image', 'default'), r => hasJsx(exported(r), 'Image', { src: '/grid.webp', alt: 'Lưới CSS' }), r => hasJsx(exported(r), 'Image', { width: '{480}', height: '{280}' })],
  'Sinh metadata theo bài đang mở': [r => fn(r, 'generateMetadata', true), r => awaited(exported(r, 'generateMetadata'), 'params') && awaited(exported(r, 'generateMetadata'), 'loadLesson(slug)'),
    r => any(exported(r, 'generateMetadata'), n => n.type === 'ReturnStatement' && eq(property(n.argument, 'title'), 'lesson?.title ?? "Không tìm thấy bài"')),
    r => any(exported(r, 'generateMetadata'), n => n.type === 'ReturnStatement' && eq(property(n.argument, 'description'), 'lesson?.summary ?? ""'))],
  'Xuất hàm từ module': [r => fn(r, 'add'), r => exported(r, 'add')?.params?.length === 2,
    r => returns(exported(r, 'add'), 'a + b') || returns(exported(r, 'add'), 'b + a')],
  'Phân tách module theo dự án': [r => imports(r, 'node:fs/promises', 'readFile'), r => imports(r, './config.js', 'getPort'), r => fn(r, 'loadConfig', true),
    r => awaited(exported(r, 'loadConfig'), 'readFile(file, "utf8")'), r => returns(exported(r, 'loadConfig'), '({text, port: getPort(rawPort)})')],
  'Đọc tệp bất đồng bộ': [r => imports(r, 'node:fs/promises', 'readFile'), r => variable(r, 'text', 'await readFile("notes.txt", "utf8")')],
  'Nối stream bằng pipeline': [r => imports(r, 'node:fs', 'createReadStream') && imports(r, 'node:fs', 'createWriteStream'), r => imports(r, 'node:stream/promises', 'pipeline'),
    r => awaited(r, 'pipeline(createReadStream("input.txt"), createWriteStream("output.txt"))')],
  'Máy chủ JSON đầu tiên': [r => imports(r, 'node:http', 'createServer'), r => call(r, 'createServer').some(c => c.arguments[0]?.params?.length === 2),
    r => call(r, 'res.writeHead').some(c => eq(c.arguments[0], '200') && c.arguments[1]?.properties?.some(p => String(name(p.key)).toLowerCase() === 'content-type' && p.value.value === 'application/json')),
    r => has(r, 'res.end(JSON.stringify({ok:true}))'), r => has(r, 'server.listen(3000)')],
  'Định nghĩa tuyến Express': [r => call(r, 'app.get').some(c => eq(c.arguments[0], '"/health"')), r => has(r, 'res.json({ok:true})')],
  'Đọc JSON trước router': [r => has(r, 'app.use(express.json())'), r => {
    const json = call(r, 'app.use').find(c => eq(c.arguments[0], 'express.json()'));
    const router = call(r, 'app.use').find(c => eq(c.arguments[0], '"/api"') && eq(c.arguments[1], 'router'));
    return Boolean(json && router && json.start < router.start);
  }],
  'Kiểm thử với node:test': [r => imports(r, 'node:test', 'default'), r => imports(r, 'node:assert/strict', 'default'), r => call(r, 'test').some(c => eq(c.arguments[0], '"tổng"') && has(c.arguments[1], 'assert.equal(2 + 3, 5)'))],
  'Viết component theo dõi điểm': [r => directive(r, 'use client'), r => imports(r, 'react', 'useState'), r => fn(r) && titleProps(r), r => variable(r, '[points, setPoints]', 'useState(0)'),
    r => hasJsx(exported(r), 'h2', {}, '{title}'), r => jsx(exported(r), 'button', {}, '{points}').some(n => {
      const handler = n.openingElement.attributes.find(a => a.name?.name === 'onClick')?.value?.expression;
      return call(handler, 'setPoints').some(c => {
        const updater = c.arguments[0]; const parameter = updater?.params?.[0]?.name;
        return parameter && (eq(updater.body, `${parameter} + 1`) || returns(updater.body, `${parameter} + 1`));
      });
    })],
  'Trang chờ theo segment': [r => fn(r), r => hasJsx(exported(r), 'p', { role: 'status' }, 'Đang tải lộ trình…')],
  'Trang động hiển thị dữ liệu': [r => dynamicPage(r, 'loadTrack', 'track', 'track.title')[0], r => awaited(r, 'params'), r => awaited(r, 'loadTrack(slug)'), r => notFound(r, 'track'),
    r => hasJsx(exported(r), 'Link', { href: '/tracks' }), r => hasJsx(exported(r), 'h1', {}, '{track.title}')],
  'Metadata và ảnh cho trang lộ trình': [r => Boolean(exported(r, 'metadata')), r => eq(property(exported(r, 'metadata'), 'title'), '"Kế hoạch học"'), r => eq(property(exported(r, 'metadata'), 'description'), '"Theo dõi tiến độ"'),
    r => hasJsx(exported(r), 'Image', { src: '/plan.webp', alt: 'Lịch học' }), r => hasJsx(exported(r), 'Image', { width: '{640}', height: '{360}' })],
};
