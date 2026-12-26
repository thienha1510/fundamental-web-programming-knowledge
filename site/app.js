import { trackRubric } from './tracks/index.js';
import { courses } from './curriculum.js';
import { passingScore, practicesFor } from './practices.js';
import { examFor, examPassed, readExamRecord } from './exams.js';
import { examMarkup, wireExam } from './exam-page.js';
import { quizFor } from './quizzes.js';
import { mountPractice } from './lab.js';
import { codeBlock, escapeHTML as esc, highlight, inline } from './present.js';
import { icon } from './icons.js';
import { projectCode } from './project-reader.js';
import { projectRubrics } from './study-resources.js';
import { managedAccount } from './managed-account.js';

const main = document.querySelector('#main');
const desktopOutline = document.querySelector('#desktop-outline');
const mobileOutline = document.querySelector('#mobile-outline');
const tabs = document.querySelector('#course-tabs');
const progress = document.querySelector('#header-progress');
const searchDialog = document.querySelector('#search-dialog');
const outlineDialog = document.querySelector('#outline-dialog');
const imageDialog = document.querySelector('#image-dialog');
const searchQuery = document.querySelector('#search-query');
const searchResults = document.querySelector('#search-results');
const searchCaption = document.querySelector('#search-caption');
const searchKeys = document.querySelector('#search-keys');
const progressDialog = document.querySelector('#progress-dialog');
const themeToggle = document.querySelector('#theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

const icons = { 'html-css': '</>', javascript: 'JS', nextjs: 'N', nodejs: '⟶', postgresql: 'PG', csharp: 'C#', cpp: 'C++', java: 'JV', sql: 'SQL' };
const heroInfo = {
  csharp: { title: 'C#', summary: 'Làm quen .NET, viết chương trình console, luyện đệ quy, OOP và dữ liệu.', file: 'Program.cs',
    result: '10', code: 'static int SumTo(int n) {\n  if (n == 0) return 0;\n  return n + SumTo(n - 1);\n}\nConsole.WriteLine(SumTo(4));' },
  cpp: { title: 'C++', summary: 'Biên dịch với GCC, sử dụng STL, học thuật toán và quản lý tài nguyên.', file: 'main.cpp',
    result: '3 phần tử', code: 'std::vector<int> scores{9, 6, 8};\nstd::sort(scores.begin(), scores.end());\nstd::cout << scores.size();' },
  java: { title: 'Java', summary: 'Học JDK, lớp và interface, collection, thuật toán và ứng dụng console.', file: 'Main.java',
    result: 'Đã thêm một việc', code: 'Queue<String> tasks = new ArrayDeque<>();\ntasks.add("Luyện Java");\nSystem.out.println(tasks.remove());' },
  sql: { title: 'SQL', summary: 'Luyện truy vấn từ SELECT đến JOIN, hàm cửa sổ, cây đệ quy và báo cáo dữ liệu.', file: 'query.sql',
    result: 'Thống kê theo khóa', code: 'SELECT course_id, COUNT(*) AS total\nFROM enrollments\nGROUP BY course_id\nORDER BY course_id;' },

  'html-css': {
    title: 'HTML & CSS',
    summary: 'Từ trang web đầu tiên đến giao diện thích ứng. Học cách viết HTML có ngữ nghĩa, tạo bố cục bằng CSS và kiểm tra kết quả ngay trong trình duyệt.',
    file: 'index.html', result: 'Trang đầu tiên',
    code: '<main class="web">\n  <h1>Trang đầu tiên</h1>\n  <p>Tôi đang học HTML.</p>\n</main>',
  },
  javascript: {
    title: 'JavaScript',
    summary: 'Viết chương trình đầu tiên, làm việc với dữ liệu, sự kiện và API. Dùng danh sách việc học để luyện DOM, bất đồng bộ và kiểm thử.',
    file: 'main.js', result: '["HTML"]',
    code: 'const done = lessons\n  .filter(lesson => lesson.done)\n  .map(lesson => lesson.title);\nconsole.log(done);',
  },
  nextjs: {
    title: 'Next.js',
    summary: 'Từ component React đến cổng bài học App Router. Làm quen với trang, điều hướng, dữ liệu phía server và phiên bản production.',
    file: 'app/lessons/page.js', result: '/lessons/html',
    code: 'export default async function Page() {\n  const lessons = await getLessons();\n  return <LessonList items={lessons} />;\n}',
  },
  nodejs: {
    title: 'Node.js',
    summary: 'Chạy JavaScript ngoài trình duyệt, đọc tệp, xử lý HTTP và xây REST API quản lý việc học bằng Express.',
    file: 'app.js', result: '200 OK',
    code: 'app.get("/health", (_req, res) => {\n  res.json({ ok: true });\n});\n\n// GET /health',
  },
  postgresql: {
    title: 'PostgreSQL',
    summary: 'Tạo bảng, truy vấn dữ liệu và viết báo cáo. Thực hành với cơ sở dữ liệu đăng ký khóa học ngay trên trình duyệt.',
    file: 'query.sql', result: '2 khóa học',
    code: 'SELECT title, fee\nFROM courses\nORDER BY fee DESC, id ASC\nLIMIT 2;',
  },
};

const lookup = new Map(courses.map(course => [course.id, course]));
const lessonIndex = courses.flatMap(course => course.lessons.map(lesson => ({ course, lesson })));
const guestKey = 'web-foundations-v1';
const account = await managedAccount();
const storageKey = account ? guestKey + '-account-' + account.storageId : guestKey;
const state = loadState();
const lessonFilters = new Map();
let route = { course: courses[0], lesson: null };
let lessonController;
let toastTimer;
let searchMatches = [];
let searchSelection = -1;

function loadState() {
  const keys = new Set(lessonIndex.map(({ course, lesson }) => lessonKey(course, lesson)));
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(storageKey) ?? '{}') ?? {};
  } catch {
    // Start with an empty profile if browser storage is unavailable.
  }
  const valid = values => Array.isArray(values) ? [...new Set(values.filter(key => keys.has(key)))] : [];
  const labs = new Map();
  const completed = new Set();
  const checks = new Map();
  const remote = account?.scores ?? {};
  for (const { course, lesson } of lessonIndex) {
    const key = lessonKey(course, lesson);
    const quiz = Math.max(stored.checks?.[key] === 1 ? 1 : stored.checks?.[key] === 0 ? 0 : -1,
      remote[key + '/quiz'] ?? -1);
    if (quiz >= 0) checks.set(key, quiz);
    const practices = practicesFor(course.id, lesson.id);
    for (const task of practices) {
      const taskKey = key + '/' + task.id;
      const entry = stored.labs?.[taskKey] ?? (task.id === 'legacy' ? stored.labs?.[key] : null);
      const synced = remote[taskKey + '/' + (task.revision ?? 1)];
      if (Number.isInteger(synced) || (entry && typeof entry === 'object')) {
        const current = !task.revision || entry?.revision === task.revision;
        const best = current && Number.isFinite(entry?.best) ? Math.max(0, Math.min(100, entry.best)) : 0;
        const attempted = synced !== undefined || (current && entry?.attempted === true) || best > 0;
        labs.set(taskKey, { ...entry, best: Math.max(best, synced ?? 0), attempted, revision: task.revision ?? 1 });
      }
    }
    if (practices.every(task => labs.get(key + '/' + task.id)?.best >= passingScore)) completed.add(key);
  }
  const exams = new Map();
  for (const course of courses) {
    for (const level of groupsFor(course)) {
      const key = examKey(course, level);
      const prefix = course.id + '/test/' + level.id + '/';
      const quiz = remote[prefix + 'quiz'];
      const practical = [remote[prefix + '1'], remote[prefix + '2']];
      if (!stored.exams?.[key] && quiz === undefined && practical.every(value => value === undefined)) continue;
      const entry = readExamRecord(stored.exams?.[key]);
      if (quiz !== undefined) {
        entry.quizBest = Math.max(entry.quizBest, quiz);
        entry.quizAttempted = true;
      }
      practical.forEach((value, index) => {
        if (value !== undefined) entry.tasks[index] = { ...entry.tasks[index],
          best: Math.max(entry.tasks[index]?.best ?? 0, value), attempted: true };
      });
      exams.set(key, entry);
    }
  }
  return {
    completed, exams, checks,
    saved: new Set(valid(stored.saved)),
    recent: valid(stored.recent),
    theme: ['light', 'dark'].includes(stored.theme) ? stored.theme : null,
    labs,
  };
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      saved: [...state.saved],
      recent: state.recent,
      theme: state.theme,
      labs: Object.fromEntries(state.labs),
      exams: Object.fromEntries(state.exams),
      checks: Object.fromEntries(state.checks),
    }));
  } catch {
    // Learning remains available when local storage is restricted.
  }
}

function syncExam(course, exam, record) {
  if (!account) return;
  const prefix = course.id + '/test/' + exam.id + '/';
  if (record.quizAttempted) account.save(prefix + 'quiz', record.quizBest);
  record.tasks.forEach((task, index) => {
    if (task?.attempted) account.save(prefix + (index + 1), Math.floor(task.best));
  });
}

function syncStoredScores() {
  for (const { course, lesson } of lessonIndex) {
    const key = lessonKey(course, lesson);
    if (state.checks.has(key)) account.save(key + '/quiz', state.checks.get(key));
    for (const task of practicesFor(course.id, lesson.id)) {
      const taskKey = key + '/' + task.id;
      const result = state.labs.get(taskKey);
      if (result?.attempted) account.save(taskKey + '/' + (task.revision ?? 1), Math.floor(result.best));
    }
  }
  for (const course of courses) {
    for (const exam of groupsFor(course)) {
      const record = state.exams.get(examKey(course, exam));
      if (record) syncExam(course, exam, record);
    }
  }
  account.flush();
}

function href(course, step) {
  const base = '#/' + course.id;
  if (!step) return base;
  return base + (step.kind === 'exam' ? '/test/' : '/') + step.id;
}

function lessonKey(course, lesson) {
  return course.id + '/' + lesson.id;
}
const isComplete = (course, lesson) => state.completed.has(lessonKey(course, lesson));

function examKey(course, level) {
  return course.id + '/' + level.id;
}

function stepDone(course, step) {
  return step.kind === 'exam' ? examPassed(state.exams.get(examKey(course, step))) : isComplete(course, step);
}

function stepsFor(course) {
  return groupsFor(course).flatMap(group => [...group.lessons, group]);
}

function firstUnfinished(course) {
  return stepsFor(course).find(step => !stepDone(course, step));
}

function prerequisite(course, step) {
  if (account?.user.role === 'admin') return null;
  const sequence = stepsFor(course);
  const index = sequence.findIndex(item => item.id === step.id && item.kind === step.kind);
  return sequence.slice(0, index).find(item => !stepDone(course, item));
}

const isLocked = (course, step) => Boolean(prerequisite(course, step));
const countCourse = course => course.lessons.filter(lesson => isComplete(course, lesson)).length;
const trackIcon = course => '<span class="track-icon" data-track="' + course.id + '" aria-hidden="true">' + esc(icons[course.id]) + '</span>';

function applyTheme() {
  const theme = state.theme ?? (systemTheme.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#141e19' : '#f6f7f1';
  themeToggle.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.title = theme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
}

function remember(course, lesson) {
  const key = lessonKey(course, lesson);
  if (state.recent[0] === key) return;
  state.recent = [key, ...state.recent.filter(item => item !== key)];
  persist();
}

function meter(course, count) {
  return '<progress max="' + course.lessons.length + '" value="' + count +
    '" aria-label="Tiến độ ' + esc(course.title) + '"></progress>';
}

function readRoute() {
  const parts = location.hash.slice(1).split('/').filter(Boolean);
  const course = lookup.get(parts[0]) ?? courses[0];
  const exam = parts[1] === 'test' ? groupsFor(course).find(level => level.id === parts[2]) : null;
  return { course, exam, lesson: course.lessons.find(lesson => lesson.id === parts[1]) ?? null };
}

function groupsFor(course) {
  return course.path.map(([label], index) => {
    const range = label.match(/(\d+)\D+(\d+)$/);
    const first = range ? Number(range[1]) - 1 : index * 3;
    const last = range ? Number(range[2]) : (index === 2 ? 10 : first + 3);
    const level = label.split('·')[0].trim();
    return { id: String(index + 1), label: level, kind: 'exam', title: 'Kiểm tra · ' + level, lessons: course.lessons.slice(first, last) };
  });
}

function outlineExam(course, exam, selected) {
  const locked = isLocked(course, exam);
  const done = stepDone(course, exam);
  return '<li><a class="outline-link outline-exam' + (locked ? ' outline-locked' : '') +
    '" href="' + href(course, exam) + '"' + (selected?.kind === 'exam' && selected.id === exam.id ? ' aria-current="page"' : '') +
    '><span class="outline-number" aria-hidden="true">' + icon(locked ? 'lock' : done ? 'check' : 'clipboard') +
    '</span><span>Kiểm tra cuối trình độ<span class="visually-hidden"> ' + esc(exam.label) +
    (locked ? ', đang khóa' : done ? ', đã đạt' : '') + '</span></span></a></li>';
}

function outline(course, selected, isDesktop) {
  const count = countCourse(course);
  return (isDesktop ? '<h2 class="outline-title">' + icon('layers') + 'Lộ trình học</h2>' : '') +
    '<div class="outline-course"><p class="outline-course-name">' + trackIcon(course) + esc(course.title) + '</p>' +
    '<div class="side-progress">' + meter(course, count) + '<span>' + count + '/' + course.lessons.length +
    ' bài hoàn thành</span></div></div>' +
    '<nav aria-label="Bài học và bài kiểm tra">' + groupsFor(course).map(group =>
      '<div class="outline-group"><h3>' + esc(group.label) + '</h3><ul class="outline-lessons">' + group.lessons.map(lesson => {
        const done = isComplete(course, lesson);
        const locked = isLocked(course, lesson);
        return '<li><a class="outline-link' + (locked ? ' outline-locked' : '') + '" href="' + href(course, lesson) + '"' +
          (selected?.id === lesson.id ? ' aria-current="page"' : '') + '><span class="outline-number' + (!locked && done ? ' complete' : '') +
          '"><span aria-hidden="true">' + (locked ? icon('lock') : done ? '✓' : lesson.id) + '</span>' +
          (locked ? '<span class="visually-hidden">Đang khóa. </span>' : done ? '<span class="visually-hidden">Đã hoàn thành. </span>' : '') + '</span>' +
          '<span>' + esc(lesson.title) + '</span>' +
          (state.saved.has(lessonKey(course, lesson)) ? icon('bookmark', 'outline-bookmark') : '') + '</a></li>';
      }).join('') + outlineExam(course, group, selected) + '</ul></div>').join('') + '</nav>';
}

function renderNavigation() {
  const { course, lesson, exam } = route;
  desktopOutline.innerHTML = outline(course, lesson ?? exam, true);
  if (outlineDialog.open) mobileOutline.innerHTML = outline(course, lesson ?? exam, false);
  tabs.innerHTML = courses.map(item => '<a class="track-tab" href="' + href(item) + '"' +
    (course.id === item.id ? ' aria-current="page"' : '') + '>' + trackIcon(item) + esc(item.short) + '</a>').join('');
  progress.innerHTML = icon('chart') + '<span>' + state.completed.size + '/' + lessonIndex.length + '</span>';
  progress.setAttribute('aria-label', 'Tiến độ, ' + state.completed.size + ' trên ' + lessonIndex.length + ' bài');
  if (progressDialog.open) renderProgress();
}

function renderProgress() {
  document.querySelector('#progress-content').innerHTML =
    '<p class="progress-total"><strong>' + state.completed.size + '</strong> / ' + lessonIndex.length + ' bài hoàn thành</p>' +
    '<ul class="progress-list">' + courses.map(course => {
      const count = countCourse(course);
      const exams = groupsFor(course).filter(level => stepDone(course, level)).length;
      return '<li><a href="' + href(course) + '">' + trackIcon(course) + '<span><strong>' + esc(course.short) +
        '</strong>' + meter(course, count) + '</span><small>' + count + '/' + course.lessons.length +
        ' bài · ' + exams + '/3 kiểm tra</small>' +
        icon('chevron') + '</a></li>';
    }).join('') + '</ul><p class="dialog-note">' + (account
      ? 'Điểm và tiến độ được đồng bộ theo tài khoản. Bản nháp và bài đã lưu ở trình duyệt này.'
      : 'Dữ liệu học tập được lưu trên trình duyệt này.') + '</p>';
}

const filterNames = { all: 'Tất cả', current: 'Đang học', saved: 'Đã lưu', complete: 'Hoàn thành' };

function bookmarkButton(course, lesson, labeled) {
  const saved = state.saved.has(lessonKey(course, lesson));
  const text = saved ? 'Đã lưu bài' : 'Lưu bài';
  return '<button type="button" class="' + (labeled ? 'button button-secondary' : 'icon-button card-save') +
    '" data-save="' + lesson.id + '" aria-pressed="' + saved + '" aria-label="' +
    (labeled ? 'Lưu bài này' : 'Lưu bài ' + lesson.id + ' ' + esc(lesson.title)) +
    '" title="' + text + '">' + icon('bookmark') + (labeled ? '<span>' + text + '</span>' : '') + '</button>';
}

function courseCards(course, filter) {
  const visible = course.lessons.filter(lesson => {
    const key = lessonKey(course, lesson);
    if (filter === 'saved') return state.saved.has(key);
    if (filter === 'complete') return state.completed.has(key);
    if (filter === 'current') return state.recent.includes(key) && !state.completed.has(key);
    return true;
  });
  if (!visible.length) {
    const notes = {
      current: 'Mở một bài để tiếp tục học từ danh sách này.',
      saved: 'Dùng biểu tượng đánh dấu để lưu những bài bạn muốn xem lại.',
      complete: 'Đạt từ 90% ở cả ba bài thực hành để hoàn thành một bài học.',
    };
    return '<p class="filter-empty">' + esc(notes[filter]) + '</p>';
  }
  return visible.map(lesson => {
    const done = isComplete(course, lesson);
    const started = state.recent.includes(lessonKey(course, lesson));
    const locked = isLocked(course, lesson);
    const kind = Number(lesson.id) === 10 ? 'Dự án' : '3 bài thực hành';
    return '<article class="lesson-tile"><a class="lesson-card' + (done ? ' card-completed' : '') + (locked ? ' card-locked' : '') +
      '" href="' + href(course, lesson) + '"><div class="card-top"><span class="card-number">' +
      (done ? icon('check') + '<span class="visually-hidden">Bài ' + lesson.id + '</span>' : lesson.id) + '</span>' +
      '<span class="card-kind">' + (locked ? 'Đang khóa' : done ? 'Đã hoàn thành' : started ? 'Đang học' : kind) + '</span></div><h3>' +
      esc(lesson.title) + '</h3><p>' + inline(lesson.goal) + '</p><span class="card-arrow">' +
      (locked ? 'Điều kiện mở bài' : done ? 'Ôn tập' : started ? 'Tiếp tục' : 'Mở bài') + ' ' + icon(locked ? 'lock' : 'upRight') +
      '</span></a>' + bookmarkButton(course, lesson, false) + '</article>';
  }).join('');
}

function courseExams(course) {
  return '<section aria-labelledby="course-exams"><header class="section-head"><div><h2 id="course-exams">Kiểm tra theo trình độ</h2>' +
    '<p>20 câu trắc nghiệm và 2 bài thực hành mỗi đề</p></div></header><div class="exam-grid">' +
    groupsFor(course).map(level => {
      const locked = isLocked(course, level);
      const passed = stepDone(course, level);
      return '<a class="exam-card" href="' + href(course, level) + '"><span class="exam-card-icon">' +
        icon(locked ? 'lock' : passed ? 'check' : 'clipboard') + '</span><div><strong>' + esc(level.label) +
        '</strong><span>' + (locked ? 'Đang khóa' : passed ? 'Đã vượt qua' : 'Có thể làm bài') + '</span></div>' +
        icon('chevron') + '</a>';
    }).join('') + '</div></section>';
}

function coursePage(course) {
  const next = firstUnfinished(course);
  const first = next ?? course.lessons[0];
  const data = heroInfo[course.id];
  const count = countCourse(course);
  const started = state.recent.some(key => key.startsWith(course.id + '/'));
  const filter = lessonFilters.get(course.id) ?? 'all';
  return '<section class="hero" data-track="' + course.id + '" aria-labelledby="course-title">' +
    '<div class="hero-copy"><div class="hero-kicker">' + trackIcon(course) + 'Giáo trình lập trình web</div>' +
    '<h1 id="course-title" tabindex="-1">' + esc(data.title) + '</h1><p>' + esc(data.summary) + '</p>' +
    '<div class="hero-actions"><a class="button button-bright" href="' + href(course, first) + '">' +
    (!next ? 'Ôn tập từ đầu' : next.kind === 'exam' ? 'Làm bài kiểm tra' : started || count ? 'Tiếp tục học' : 'Bắt đầu học') +
    icon('arrow') + '</a><span class="hero-count">' + icon('book') + course.lessons.length +
    ' bài · 1 dự án</span></div></div>' +
    '<div class="hero-visual" aria-hidden="true"><div class="hero-orbit"></div><div class="hero-code">' +
    '<div class="hero-code-head">' + icon('file') + '<span>' + esc(data.file) + '</span><i></i><i></i></div><div class="hero-code-body">' +
    '<pre class="hero-lines">' + data.code.split('\n').map((_, i) => i + 1).join('\n') +
    '</pre><pre>' + highlight(data.code) + '</pre></div></div><div class="hero-output"><span class="hero-signal">' +
    icon('play') + '</span><div><small>Kết quả</small><strong>' + esc(data.result) + '</strong></div></div></div></section>' +
    '<section aria-labelledby="course-lessons"><header class="section-head"><div><h2 id="course-lessons">Các bài học</h2>' +
    '<p>' + count + ' / ' + course.lessons.length + ' bài hoàn thành</p></div><div class="course-filters" role="group" aria-label="Lọc bài học">' +
    Object.entries(filterNames).map(([key, label]) => '<button type="button" data-filter="' + key + '" aria-pressed="' +
      (key === filter) + '">' + label + '</button>').join('') + '</div></header>' +
    '<div class="lesson-grid" id="lesson-grid">' + courseCards(course, filter) + '</div></section>' +
    courseExams(course) +
    '<details class="sources"><summary>Tài liệu tham khảo</summary><ul>' +
    course.sources.map(([name, url, description]) => '<li><a href="' + esc(url) + '" rel="noopener noreferrer" target="_blank">' +
      esc(name) + '</a>. ' + esc(description) + '</li>').join('') + '</ul></details>';
}

function setupExtensions(entries) {
  const market = 'https://marketplace.visualstudio.com/items?itemName=';
  return '<ul class="setup-extensions">' + entries.map(({ name, id, use, check, when }) =>
    '<li><div class="setup-extension-head"><h4><a href="' + market + encodeURIComponent(id) +
    '" target="_blank" rel="noopener noreferrer">' + esc(name) + '</a></h4><span>' + esc(when) +
    '</span></div><p class="setup-id"><code>' + esc(id) + '</code></p><p>' + inline(use) +
    '</p><p><strong>Thử</strong> · ' + inline(check) + '</p></li>').join('') + '</ul>';
}

function readingBlocks(blocks) {
  const elements = [];
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    if (block.type === 'text') elements.push('<p>' + inline(block.text) + '</p>');
    if (block.type === 'heading') elements.push('<h3>' + inline(block.text) + '</h3>');
    if (block.type === 'setup-extensions') elements.push(setupExtensions(block.entries));
    if (block.type === 'setup-links') elements.push('<ul class="setup-links" aria-label="Tài liệu chính thức">' +
      block.items.map(([label, url]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(label) + '</a></li>').join('') + '</ul>');
    if (block.type === 'code') elements.push(codeBlock(block.label, block.text));
    if (block.type === 'project-code') elements.push(projectCode(block.project, block.path));
    if (block.type === 'study-links') elements.push('<ul class="study-links">' + block.items.map(item =>
      '<li><a href="' + esc(item.href) + '"' + (item.download ? ' download' : '') + '>' + esc(item.label) + '</a></li>').join('') + '</ul>');
    if (block.type === 'step' || block.type === 'bullet') {
      const tag = block.type === 'step' ? 'ol' : 'ul';
      const start = block.type === 'step' && block.n !== 1 ? ' start="' + block.n + '"' : '';
      const items = [block.text];
      while (blocks[index + 1]?.type === block.type) {
        index++;
        items.push(blocks[index].text);
      }
      elements.push('<' + tag + start + '>' + items.map(item => '<li>' + inline(item) + '</li>').join('') + '</' + tag + '>');
    }
    if (block.type === 'table') elements.push(
      '<div class="term-table"><table><thead><tr>' +
      (block.headers ?? ['Cú pháp hoặc thuật ngữ', 'Tác dụng trong ví dụ']).map(label =>
        '<th scope="col">' + esc(label) + '</th>').join('') + '</tr></thead><tbody>' +
      block.rows.map(row => '<tr>' + row.map(cell => '<td>' + inline(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
    if (block.type === 'image') elements.push(
      '<figure class="lesson-figure"><button type="button" data-expand aria-label="Phóng to hình minh họa"><img src="' +
      esc(block.src) + '" width="' + block.width + '" height="' + block.height + '" loading="lazy" decoding="async" alt="' +
      esc(block.caption) + '"><span class="figure-expand">' + icon('expand') + '</span></button><figcaption>' +
      inline(block.caption) + '</figcaption></figure>');
  }
  return elements.join('');
}

function quizMarkup(quiz) {
  return '<form class="quiz"><div class="quiz-kicker">' + icon('spark') + 'Trắc nghiệm</div><fieldset><legend>' +
    esc(quiz.question) + '</legend>' +
    quiz.choices.map((choice, index) => '<label><input type="radio" name="choice" value="' + index +
      '" required><span>' + esc(choice) + '</span></label>').join('') +
    '</fieldset><button type="submit" class="button button-primary">Kiểm tra câu trả lời</button><p class="quiz-feedback" role="status"></p>' +
    (account?.user.role === 'admin' ? '<aside class="admin-answer lesson-quiz-answer"><strong>Đáp án: </strong>' + inline(quiz.solution) +
      '<p>' + inline(quiz.explanation) + '</p></aside>' : '') + '</form>';
}

function endingExam(course, lesson) {
  return groupsFor(course).find(level => level.lessons.at(-1).id === lesson.id);
}

function lessonFooter(course, lesson) {
  const { id } = lesson;
  const previous = course.lessons[Number(id) - 2];
  const exam = endingExam(course, lesson);
  const next = exam ?? course.lessons[Number(id)];
  const label = exam ? 'Kiểm tra cuối trình độ' : 'Bài tiếp';
  const complete = isComplete(course, lesson);
  const canContinue = !isLocked(course, next);
  return '<p class="lesson-completion">' + icon(complete ? 'check' : canContinue ? 'arrow' : 'lock') +
    (complete ? 'Đã hoàn thành bài học' : canContinue ? 'Quyền quản trị cho phép chuyển bài ngay.' : 'Cần đạt từ 90% ở cả ba bài thực hành') +
    '</p><nav aria-label="Chuyển bài">' +
    (previous ? '<a class="button button-secondary" href="' + href(course, previous) + '">' + icon('prev') + 'Bài trước</a>' : '') +
    (canContinue
      ? '<a class="button button-primary" href="' + href(course, next) + '" title="' + esc(next.title) + '">' + label + ' ' + icon('arrow') + '</a>'
      : '<button type="button" class="button button-secondary" disabled>' + icon('lock') + label + ' đang khóa</button>') +
    '</nav>';
}

function lockedPage(course, step, required) {
  const test = required.kind === 'exam';
  const context = step.kind === 'exam' ? 'Kiểm tra cuối trình độ' : 'Bài ' + step.id;
  const reason = test ? 'Vượt qua bài kiểm tra trình độ ' + esc(required.label) + ' để tiếp tục.'
    : 'Đạt từ 90% ở cả ba bài thực hành của bài ' + required.id + ' để tiến tiếp trong lộ trình.';
  const action = test ? 'Làm bài kiểm tra · ' + esc(required.label) : 'Học bài ' + required.id + ' · ' + esc(required.title);
  return '<section class="locked-page" aria-labelledby="locked-title"><div class="breadcrumb"><a href="' +
    href(course) + '">' + trackIcon(course) + esc(course.short) + '</a>' + icon('chevron') + '<span>' + context +
    '</span></div><div class="locked-mark">' + icon('lock') + '</div><h1 id="locked-title" tabindex="-1">' +
    esc(step.title) + '</h1><p>' + reason + '</p><a class="button button-primary" href="' + href(course, required) + '">' +
    action + icon('arrow') + '</a></section>';
}

function showExam(course, exam, signal) {
  const key = examKey(course, exam);
  const next = groupsFor(course)[Number(exam.id)];
  const record = state.exams.get(key) ?? readExamRecord();
  main.innerHTML = examMarkup({
    title: exam.title,
    rubric: projectRubrics[course.id] ?? trackRubric(course.id),
    track: course.short,
    courseHref: href(course),
    previousHref: href(course, exam.lessons.at(-1)),
    nextHref: href(course, next?.lessons[0]),
    nextTitle: next?.label,
  });
  wireExam(main, examFor(course.id, exam.id), record, {
    allowNavigation: account?.user.role === 'admin',
    revealAnswers: account?.user.role === 'admin',
    save: () => {
      state.exams.set(key, record);
      persist();
      syncExam(course, exam, record);
      account?.flush();
    },
    signal,
    notify,
    onPass: () => {
      renderNavigation();
      notify(next ? 'Đã mở khóa trình độ ' + next.label + '.' : 'Đã vượt qua bài kiểm tra cuối giáo trình.');
    },
  });
}

function lessonPage(course, lesson, quiz) {
  const partId = (section, index) => section.id ?? 'part-' + index;
  return '<article class="lesson-article"><header class="lesson-hero"><div class="lesson-brow">' +
    '<div class="breadcrumb"><a href="' + href(course) + '">' + trackIcon(course) +
    esc(course.short) + '</a>' + icon('chevron') + '<span>Bài ' + lesson.id + ' / ' +
    course.lessons.length + '</span></div><div class="lesson-tools">' + bookmarkButton(course, lesson, true) +
    '<button type="button" class="icon-button" data-share aria-label="Sao chép liên kết bài học" title="Sao chép liên kết">' +
    icon('link') + '</button></div></div><h1 tabindex="-1">' + esc(lesson.title) + '</h1><p>' + inline(lesson.goal) +
    '</p>' + (lesson.sections.some(section => section.id === 'setup')
      ? '<button class="button button-secondary setup-jump" type="button" data-jump="setup">Cài đặt và extension ' + icon('down') + '</button>' : '') +
    '</header><div class="reading-navigation"><div class="reading-controls"><nav class="jump-links" aria-label="Đi đến phần trong bài">' +
    lesson.sections.map((section, i) =>
      '<button type="button" data-jump="' + partId(section, i) + '">' + esc(section.title) + '</button>').join('') +
      '<button type="button" data-jump="exercises">Bài tập</button></nav>' +
      '<button class="practice-jump" type="button" data-jump="practice">Thực hành ' + icon('down') + '</button></div>' +
      '<progress class="reading-meter" value="0" max="100" aria-label="Tiến độ đọc bài"></progress></div><div class="lesson-content">' +
    lesson.sections.map((section, i) => '<section class="reading-part" id="' + partId(section, i) + '" aria-labelledby="heading-' + i +
      '"><h2 id="heading-' + i + '" tabindex="-1"><span aria-hidden="true">0' + (i + 1) + '</span>' +
      esc(section.title) + '</h2><div class="reading-body">' +
      readingBlocks(section.blocks) + '</div></section>').join('') +
    '<section class="exercise-section" id="exercises" aria-labelledby="exercise-title"><h2 id="exercise-title" tabindex="-1">' +
    '<span aria-hidden="true">' + String(lesson.sections.length + 1).padStart(2, '0') + '</span>Bài tập</h2>' +
    '<p class="exercise-lead">Kiểm tra kiến thức, sau đó thử tự giải các câu trong giáo trình.</p>' +
    quizMarkup(quiz) +
    '<section class="book-exercises"><h3>Tự luyện theo giáo trình</h3><ol>' + lesson.exercises.map(([question, answer], i) =>
      '<li><p><strong>' + (i + 1) + '.</strong> ' + inline(question) + '</p>' + (account?.user.role === 'admin'
        ? '<div class="admin-answer book-answer"><strong>Đáp án</strong><p>' + inline(answer) + '</p></div>'
        : '<details><summary>Xem đáp án</summary><p>' + inline(answer) + '</p></details>') + '</li>').join('') + '</ol></section>' +
    '<section class="practice" id="practice" aria-labelledby="practice-title"><header class="practice-overview"><div>' +
    '<h3 id="practice-title" tabindex="-1">Thực hành</h3><p>' + (account?.user.role === 'admin'
      ? 'Quyền quản trị · Lời giải hiển thị sẵn, có thể chuyển bài ngay.'
      : 'Đạt từ 90% ở cả ba bài để mở khóa ' + (endingExam(course, lesson) ? 'bài kiểm tra cuối trình độ.' : 'bài tiếp theo.')) + '</p></div>' +
    '<span class="practice-count" role="status"></span></header><div class="practice-picker" role="group" aria-label="Chọn bài thực hành"></div>' +
    '<div class="practice-stage"></div><div class="practice-actions"><button type="button" class="button button-primary practice-next" hidden></button></div></section></section></div>' +
    '<footer class="lesson-end">' + lessonFooter(course, lesson) + '</footer></article>';
}

function trackReading(signal) {
  const article = main.querySelector('.lesson-article');
  const sections = [...article.querySelectorAll('.reading-part, .exercise-section, #practice')];
  const navigation = article.querySelector('.reading-navigation');
  const buttons = [...navigation.querySelectorAll('[data-jump]')];
  const bar = article.querySelector('.reading-meter');
  let frame = 0;
  let selected = null;
  function update() {
    frame = 0;
    const header = document.querySelector('.site-header').offsetHeight;
    const offset = header + navigation.offsetHeight + 18;
    const bounds = article.getBoundingClientRect();
    const available = Math.max(1, bounds.height - innerHeight + offset);
    bar.value = Math.round(Math.max(0, Math.min(1, (header - bounds.top) / available)) * 100);
    const active = (sections.findLast(section => section.getBoundingClientRect().top <= offset) ?? sections[0]).id;
    if (active === selected) return;
    selected = active;
    for (const button of buttons) {
      if (button.dataset.jump === active) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { passive: true, signal });
  const observe = new ResizeObserver(schedule);
  observe.observe(article);
  signal.addEventListener('abort', () => {
    observe.disconnect();
    cancelAnimationFrame(frame);
  }, { once: true });
  schedule();
}

function wireLesson(course, lesson, quiz, signal) {
  const form = main.querySelector('.quiz');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const selected = new FormData(form).get('choice');
    if (selected === null) return;
    const right = quiz.choices[Number(selected)] === quiz.solution;
    const feedback = form.querySelector('.quiz-feedback');
    feedback.textContent = right ? 'Đúng. ' + quiz.explanation : 'Chưa đúng. Hãy đối chiếu ví dụ trong bài và thử lại.';
    feedback.className = 'quiz-feedback ' + (right ? 'correct' : 'try-again');
    const key = lessonKey(course, lesson);
    const score = Number(right);
    if (score > (state.checks.get(key) ?? -1)) {
      state.checks.set(key, score);
      persist();
      account?.save(key + '/quiz', score);
      account?.flush();
    }
  });
  form.addEventListener('change', () => { form.querySelector('.quiz-feedback').textContent = ''; });

  wirePractice(course, lesson, signal);
  trackReading(signal);
}

function wirePractice(course, lesson, signal) {
  const tasks = practicesFor(course.id, lesson.id);
  const key = lessonKey(course, lesson);
  const stage = main.querySelector('.practice-stage');
  const picker = main.querySelector('.practice-picker');
  const count = main.querySelector('.practice-count');
  const next = main.querySelector('.practice-next');
  const taskKey = task => key + '/' + task.id;
  const best = task => state.labs.get(taskKey(task))?.best ?? 0;
  const passed = task => best(task) >= passingScore;
  let selected = tasks.findIndex(task => !passed(task));
  if (selected < 0) selected = 0;
  let practiceController;
  picker.innerHTML = tasks.map((task, index) => '<button type="button" class="practice-choice" data-task="' + index +
    '" aria-pressed="false"><span class="practice-level">Bài ' + (index + 1) + ' · ' + task.difficulty + '</span>' +
    '<strong>' + esc(task.title) + '</strong><span class="practice-best"></span></button>').join('');
  const buttons = [...picker.querySelectorAll('button')];

  function nextPractice() {
    const after = tasks.findIndex((task, index) => index > selected && !passed(task));
    return after >= 0 ? after : tasks.findIndex(task => !passed(task));
  }

  function updateProgress() {
    const total = tasks.filter(passed).length;
    const nextIndex = nextPractice();
    next.hidden = !passed(tasks[selected]) || nextIndex < 0;
    if (!next.hidden) next.innerHTML = 'Làm bài thực hành ' + (nextIndex + 1) + icon('arrow');
    const label = total + '/' + tasks.length + ' bài đạt';
    if (count.textContent !== label) count.textContent = label;
    buttons.forEach((button, index) => {
      const task = tasks[index];
      button.setAttribute('aria-pressed', String(index === selected));
      button.classList.toggle('practice-passed', passed(task));
      const status = button.querySelector('.practice-best');
      const message = passed(task) ? 'Đạt · ' + best(task) + '%' : best(task) ? 'Tốt nhất · ' + best(task) + '%' : 'Chưa đạt';
      if (status.textContent !== message) status.textContent = message;
    });
    if (total === tasks.length && !isComplete(course, lesson)) {
      state.completed.add(key);
      main.querySelector('.lesson-end').innerHTML = lessonFooter(course, lesson);
      renderNavigation();
      notify(endingExam(course, lesson) ? 'Đã mở khóa bài kiểm tra cuối trình độ.' : 'Đã mở khóa bài học tiếp theo.');
    }
  }

  function mount() {
    practiceController?.abort();
    practiceController = new AbortController();
    const task = tasks[selected];
    const id = taskKey(task);
    updateProgress();
    mountPractice(stage, task, {
      revealAnswers: account?.user.role === 'admin',
      stored: state.labs.get(id),
      save: value => {
        state.labs.set(id, value);
        persist();
        updateProgress();
        if (value.attempted) {
          account?.save(id + '/' + (task.revision ?? 1), Math.floor(value.best));
          account?.flush();
        }
      },
      signal: practiceController.signal,
      notify,
    });
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    if (selected === index) return;
    selected = index;
    mount();
  }, { signal }));
  next.addEventListener('click', () => {
    const index = nextPractice();
    if (index < 0) return;
    selected = index;
    mount();
    buttons[index].focus();
  }, { signal });
  signal.addEventListener('abort', () => practiceController?.abort(), { once: true });
  mount();
}

function render(moveFocus = false) {
  lessonController?.abort();
  lessonController = new AbortController();
  route = readRoute();
  const { course, lesson, exam } = route;
  const step = lesson ?? exam;
  const required = step && prerequisite(course, step);
  if (lesson && !required) remember(course, lesson);
  if (step && !required) account?.visit(course.id + (exam ? '/test/' : '/') + step.id);
  renderNavigation();
  document.title = (step?.title ?? course.short) + ' · Web Foundations';
  if (!step) main.innerHTML = coursePage(course);
  else if (required) main.innerHTML = lockedPage(course, step, required);
  else if (exam) showExam(course, exam, lessonController.signal);
  else {
    const quiz = quizFor(course.id, lesson.id);
    main.innerHTML = lessonPage(course, lesson, quiz);
    wireLesson(course, lesson, quiz, lessonController.signal);
  }
  if (moveFocus) {
    clearTimeout(toastTimer);
    document.querySelector('#toast').hidden = true;
    window.scrollTo(0, 0);
    main.querySelector('h1').focus({ preventScroll: true });
  }
  requestAnimationFrame(() => {
    const active = tabs.querySelector('[aria-current]');
    if (active) {
      const viewport = tabs.getBoundingClientRect();
      const selected = active.getBoundingClientRect();
      if (selected.left < viewport.left) tabs.scrollLeft += selected.left - viewport.left - 4;
      if (selected.right > viewport.right) tabs.scrollLeft += selected.right - viewport.right + 4;
    }
    const activeLesson = desktopOutline.querySelector('[aria-current]');
    if (activeLesson && activeLesson.offsetTop > desktopOutline.scrollTop + desktopOutline.clientHeight - 50) {
      desktopOutline.scrollTop = activeLesson.offsetTop - 140;
    }
  });
}

function normalize(text) {
  return text.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();
}

const searchIndex = lessonIndex.map(({ course, lesson }) => {
  const label = normalize(lesson.title);
  const subject = normalize(course.title + ' ' + course.short);
  const terms = lesson.sections.flatMap(section => section.blocks.flatMap(block => {
    if (block.type === 'heading') return [block.text];
    if (block.type === 'table') return block.rows.map(([term]) => term);
    if (block.type === 'setup-extensions') return block.entries.map(entry => entry.name + ' ' + entry.id);
    return [];
  }));
  return { course, lesson, label, subject, text: normalize(label + ' ' + subject + ' ' + lesson.goal + ' ' + terms.join(' ')) };
});
const searchByKey = new Map(searchIndex.map(item => [lessonKey(item.course, item.lesson), item]));

function selectSearch(index, scroll = true) {
  searchSelection = index;
  const children = [...searchResults.children];
  children.forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
  const option = children[index];
  if (option) {
    searchQuery.setAttribute('aria-activedescendant', option.id);
    if (scroll) {
      if (option.offsetTop < searchResults.scrollTop) searchResults.scrollTop = option.offsetTop;
      const bottom = option.offsetTop + option.offsetHeight - searchResults.clientHeight;
      if (bottom > searchResults.scrollTop) searchResults.scrollTop = bottom;
    }
  } else searchQuery.removeAttribute('aria-activedescendant');
}

function refreshSearch() {
  const query = normalize(searchQuery.value);
  const words = query.split(' ').filter(Boolean);
  const recent = !words.length && state.recent.length > 0;
  const score = item => (item.label.includes(query) ? 8 : 0) + words.reduce((total, word) =>
    total + (item.label.includes(word) ? 4 : item.subject.includes(word) ? 2 : 0), 0);
  const candidates = words.length
    ? searchIndex.filter(item => words.every(word => item.text.includes(word))).sort((left, right) => score(right) - score(left))
    : recent ? state.recent.map(key => searchByKey.get(key)) : searchIndex;
  searchMatches = candidates.slice(0, 12);
  searchCaption.textContent = words.length
    ? candidates.length ? 'Tìm thấy ' + candidates.length + ' bài học' : 'Không tìm thấy bài học phù hợp.'
    : recent ? 'Bài vừa mở' : 'Bài học';
  searchResults.innerHTML = searchMatches.map(({ course, lesson }, index) =>
    '<div id="search-option-' + index + '" role="option" aria-selected="false" data-search-option="' +
    index + '">' + trackIcon(course) + '<span><strong>' + esc(lesson.title) +
    '</strong><small>' + esc(course.short) + ' · Bài ' + lesson.id + (isLocked(course, lesson) ? ' · Đang khóa' : '') + '</small></span>' + icon(isLocked(course, lesson) ? 'lock' : 'arrow') + '</div>').join('');
  searchResults.scrollTop = 0;
  searchResults.hidden = !searchMatches.length;
  searchQuery.setAttribute('aria-expanded', String(Boolean(searchMatches.length)));
  selectSearch(searchMatches.length ? 0 : -1, false);
}

function openSearchMatch(index) {
  const match = searchMatches[index];
  if (!match) return;
  searchDialog.close();
  const target = href(match.course, match.lesson);
  if (location.hash === target) main.querySelector('h1').focus();
  else location.hash = target;
}

function openSearch() {
  if (searchDialog.open) return;
  refreshSearch();
  searchDialog.showModal();
  searchQuery.focus();
  searchQuery.select();
}

function notify(message) {
  const toast = document.querySelector('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

async function copy(text, success = 'Đã sao chép mã.') {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      notify(success);
      return;
    }
  } catch {
    // Allow an explicit fallback on browsers with clipboard restrictions.
  }
  const active = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.className = 'visually-hidden';
  document.body.append(field);
  field.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { /* Clipboard can be unavailable. */ }
  field.remove();
  active?.focus();
  notify(copied ? success : 'Trình duyệt chưa cho phép sao chép.');
}

function updateFilters(button) {
  const filter = button.dataset.filter;
  lessonFilters.set(route.course.id, filter);
  main.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const grid = document.querySelector('#lesson-grid');
  grid.innerHTML = courseCards(route.course, filter);
  const count = grid.querySelectorAll('.lesson-card').length;
  notify(count ? 'Đang hiển thị ' + count + ' bài.' : 'Danh sách hiện chưa có bài.');
}

function toggleBookmark(button) {
  const lesson = route.course.lessons.find(item => item.id === button.dataset.save);
  if (!lesson) return;
  const key = lessonKey(route.course, lesson);
  const saved = !state.saved.has(key);
  if (saved) state.saved.add(key);
  else state.saved.delete(key);
  persist();
  renderNavigation();
  if (!route.lesson && lessonFilters.get(route.course.id) === 'saved' && !saved) {
    document.querySelector('#lesson-grid').innerHTML = courseCards(route.course, 'saved');
    (main.querySelector('.card-save') ?? main.querySelector('[data-filter="saved"]')).focus();
  } else {
    const label = saved ? 'Đã lưu bài' : 'Lưu bài';
    button.setAttribute('aria-pressed', String(saved));
    button.title = label;
    const text = button.querySelector('span');
    if (text) text.textContent = label;
  }
  notify(saved ? 'Đã lưu bài học.' : 'Đã bỏ lưu bài học.');
}

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView({ block: 'start' });
});
document.querySelector('#search-trigger').addEventListener('click', openSearch);
document.querySelector('#search-trigger').innerHTML = icon('search') + '<span>Tìm bài học</span><kbd>' +
  (/Mac/.test(navigator.platform) ? '⌘ K' : 'Ctrl K') + '</kbd>';
document.querySelector('#outline-toggle').innerHTML = icon('sidebar') + '<span>Lộ trình</span>';
document.querySelector('.search-field').insertAdjacentHTML('afterbegin', icon('search'));
searchKeys.hidden = !matchMedia('(pointer: fine)').matches;
progress.addEventListener('click', () => { renderProgress(); progressDialog.showModal(); });
if (account) {
  const accountButton = document.querySelector('#account-trigger');
  const accountDialog = document.querySelector('#account-dialog');
  const password = document.querySelector('#account-password');
  const hostedApi = document.querySelector('meta[name="wf-pages-api"]')?.content;
  if (hostedApi) password.href = new URL('/security?role=learner', hostedApi).href;
  const logout = document.querySelector('#account-logout');
  const status = document.querySelector('#account-sync');
  accountButton.hidden = false;
  accountButton.innerHTML = icon('user') + '<span>Tài khoản</span>';
  document.querySelector('#account-name').textContent = account.user.displayName + ' · @' + account.user.username;
  if (account.user.role === 'admin') {
    accountButton.setAttribute('aria-label', 'Tài khoản quản trị');
    document.querySelector('#account-heading').textContent = 'Tài khoản quản trị';
    const access = document.querySelector('#account-access');
    access.textContent = 'Quản trị viên · Đã mở toàn bộ bài học và bài kiểm tra. Đáp án và lời giải hiển thị sẵn.';
    access.hidden = false;
  }
  accountButton.addEventListener('click', () => accountDialog.showModal());
  document.querySelector('#account-retry').addEventListener('click', async () => {
    if (await account.flush()) status.textContent = 'Điểm và hoạt động đã được đồng bộ.';
  });
  logout.addEventListener('click', async () => {
    logout.disabled = true;
    try { await account.logout(); }
    catch (error) { status.textContent = error.message; }
    finally { logout.disabled = false; }
  });
  syncStoredScores();
}
themeToggle.addEventListener('click', () => {
  state.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  persist();
});
systemTheme.addEventListener('change', () => { if (!state.theme) applyTheme(); });
document.querySelector('#outline-toggle').addEventListener('click', () => {
  mobileOutline.innerHTML = outline(route.course, route.lesson ?? route.exam, false);
  outlineDialog.showModal();
});
searchQuery.addEventListener('input', refreshSearch);
searchQuery.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'Enter' && searchSelection >= 0) {
    event.preventDefault();
    openSearchMatch(searchSelection);
  }
  if (['ArrowDown', 'ArrowUp'].includes(event.key) && searchMatches.length) {
    event.preventDefault();
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    selectSearch((searchSelection + delta + searchMatches.length) % searchMatches.length);
  }
});
searchResults.addEventListener('click', event => {
  const option = event.target.closest('[data-search-option]');
  if (option) openSearchMatch(Number(option.dataset.searchOption));
});
searchDialog.addEventListener('close', () => searchQuery.setAttribute('aria-expanded', 'false'));
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!document.querySelector('dialog[open]')) openSearch();
  }
});
for (const dialog of document.querySelectorAll('dialog')) {
  const close = dialog.querySelector('.dialog-close');
  close.innerHTML = icon('close');
  close.addEventListener('click', () => dialog.close());
  if (dialog !== imageDialog) dialog.addEventListener('click', event => {
    if (event.target.closest('a[href^="#/"]')) dialog.close();
  });
}
main.addEventListener('click', event => {
  const jump = event.target.closest('[data-jump]');
  const copyButton = event.target.closest('[data-copy]');
  const imageButton = event.target.closest('[data-expand]');
  const filter = event.target.closest('[data-filter]');
  const bookmark = event.target.closest('[data-save]');
  if (jump) {
    const section = document.getElementById(jump.dataset.jump);
    const header = document.querySelector('.site-header').offsetHeight;
    const navigation = main.querySelector('.reading-navigation').offsetHeight;
    section.querySelector('h2, h3').focus({ preventScroll: true });
    window.scrollTo(0, window.scrollY + section.getBoundingClientRect().top - header - navigation - 12);
  }
  if (copyButton) copy(copyButton.closest('.lesson-code').querySelector('code').textContent);
  if (event.target.closest('[data-share]')) copy(location.href.split('#')[0] + href(route.course, route.lesson), 'Đã sao chép liên kết bài học.');
  if (filter) updateFilters(filter);
  if (bookmark) toggleBookmark(bookmark);
  if (imageButton) {
    const source = imageButton.querySelector('img');
    const zoom = source.cloneNode();
    zoom.removeAttribute('loading');
    zoom.removeAttribute('width');
    zoom.removeAttribute('height');
    const caption = document.createElement('figcaption');
    caption.textContent = source.alt;
    document.querySelector('#enlarged-image').replaceChildren(zoom, caption);
    imageDialog.showModal();
  }
});
window.addEventListener('hashchange', () => render(true));
applyTheme();
render();
