import { drawArt, visualReport, runJavaScript, runPostgres, sqlMatch, sqlDifferences, inspectStructure } from './engines.js';
import { passingScore } from './practices.js';
import { codeBlock, escapeHTML, highlight, inline } from './present.js';
import { icon } from './icons.js';

const limit = 24000;
const languageName = { html: 'index.html', css: 'styles.css', js: 'main.js', sql: 'query.sql' };
const labels = { visual: 'Độ giống hình ảnh', js: 'Ca kiểm tra đúng', sql: 'Độ khớp kết quả SQL', structure: 'Tiêu chí đạt' };

function tabs(languages, filename) {
  return languages.map((name, index) =>
    '<button type="button" class="file-tab" data-file="' + name + '" aria-pressed="' +
    (index === 0) + '">' + escapeHTML(filename ?? languageName[name]) + '</button>').join('');
}

function outputLayer(visual, name, label) {
  return visual
    ? '<canvas class="comparison-' + name + '" width="480" height="280" role="img" aria-label="' + label + '"></canvas>'
    : '<div class="result-layer comparison-' + name + '" aria-label="' + label + '"></div>';
}

function shell(exercise, languages, revealAnswers) {
  const visual = exercise.kind === 'visual';
  const note = exercise.native
    ? 'Website kiểm tra các tiêu chí mã nguồn. Tải tệp và chạy trên máy để kiểm chứng kết quả bằng bộ biên dịch của ngôn ngữ.'
    : visual ? 'Khung có kích thước cố định và chấm các vùng có nội dung. Hãy thử thay đổi rồi kéo để so hình.'
    : exercise.kind === 'sql' ? 'PostgreSQL chạy trong trình duyệt. Mỗi lượt dùng lại dữ liệu mẫu từ đầu và so tên cột, thứ tự, giá trị các hàng.'
    : exercise.kind === 'structure'
      ? 'Bài này kiểm tra cấu trúc tệp theo các tiêu chí của đề. Bạn có thể chạy dự án hoặc lệnh thật trong môi trường cục bộ.'
      : 'Các ca chạy với dữ liệu mẫu trong trình duyệt. Dùng return để đưa giá trị về cho bộ kiểm tra.';
  return '<div class="practice-heading"><div><span class="practice-label">' + escapeHTML(exercise.difficulty) + '</span><h4>' +
    escapeHTML(exercise.title) + '</h4><p>' + inline(exercise.instruction) + '</p></div>' +
    '<button type="button" class="button button-secondary lab-expand" aria-haspopup="dialog">' +
    icon('expand') + 'Mở rộng</button></div><div class="lab-dock"><div class="lab-workspace">' +
    '<div class="lab"><section class="lab-editor" aria-label="Trình soạn thảo">' +
      '<header><div class="file-tabs" role="group" aria-label="Tệp bài tập">' + tabs(languages, exercise.filename) +
      '</div><span class="editor-label">' + icon('code') + 'Mã bài làm</span></header>' +
      '<div class="lab-editor-body"><pre aria-hidden="true" class="line-numbers">1</pre>' +
      '<div class="lab-text"><pre class="editor-highlight" aria-hidden="true"></pre>' +
      '<textarea aria-label="Mã bài tập" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="' +
      limit + '"></textarea></div></div><div class="editor-status">' +
      '<span class="editor-position">Dòng 1, cột 1</span><span class="editor-shortcut">Ctrl / ⌘ + Enter để kiểm tra</span></div>' +
      '<footer><button type="button" class="button button-primary run-button">' + icon('play') +
      (exercise.native ? 'Kiểm tra mã' : 'Chạy &amp; kiểm tra') + '</button>' +
      (revealAnswers ? '<button type="button" class="button button-secondary use-solution" title="Thay mã của tất cả tệp bằng lời giải và chạy kiểm tra">Dùng lời giải</button>' : '') +
      '<button type="button" class="button button-secondary reset-button">' + icon('reset') + 'Đặt lại mã</button></footer>' +
    '</section><section class="lab-output" aria-label="Kết quả bài tập">' +
      '<header><span>Kết quả</span><div class="view-buttons" role="group" aria-label="Chế độ xem">' +
      '<button type="button" class="view-button" data-view="actual" aria-pressed="' + !visual + '">Bài làm</button>' +
      '<button type="button" class="view-button" data-view="target" aria-pressed="' + visual + '">Mẫu</button>' +
      '<button type="button" class="view-button" data-view="compare" aria-pressed="false">So sánh</button></div></header>' +
      '<div class="preview-wrap"><div class="comparison" data-mode="' + (visual ? 'target' : 'actual') + '">' +
        outputLayer(visual, 'target', 'Kết quả mẫu') + outputLayer(visual, 'actual', 'Kết quả của bạn') +
        (visual ? '<canvas class="comparison-diff" aria-hidden="true" hidden></canvas>' : '') +
        '<div class="comparison-line" aria-hidden="true"></div><button type="button" class="comparison-handle" role="slider" ' +
          'aria-label="Kéo ranh giới so sánh" aria-valuemin="0" aria-valuemax="100" aria-valuenow="55" ' +
          'aria-valuetext="55% bài làm" aria-orientation="horizontal"></button>' +
        (visual ? '<div class="comparison-tags" aria-hidden="true"><span>Bài làm</span><span>Mẫu</span></div>' : '') + '</div>' +
      '<label class="compare-control" ' + (visual ? '' : 'hidden') + '><span aria-hidden="true">Mẫu</span>' +
      '<span class="visually-hidden">Kéo để so sánh bài làm với mẫu</span><input type="range" min="0" max="100" value="55" aria-valuetext="55% bài làm">' +
      '<span aria-hidden="true">Bài làm</span></label>' +
      '<div class="lab-summary"><div class="lab-score"><span>' + labels[exercise.kind] + '</span><strong>–</strong></div>' +
      '<div class="lab-meter" style="--lab-minimum:' + (exercise.minimum ?? passingScore) +
      '%"><progress aria-label="' + labels[exercise.kind] + '" max="100" value="0"></progress><span aria-hidden="true"></span></div>' +
      '<p class="lab-status" role="status"></p><p class="solution-criteria"></p>' +
      '<div class="lab-feedback" hidden><h5>Phần cần chỉnh</h5>' +
      (visual ? '<button type="button" class="button button-secondary diff-button" aria-pressed="false">Tô vùng khác mẫu</button>' : '') +
      '<div class="lab-findings"></div></div>' +
      '<button type="button" class="button button-secondary solution-button" hidden aria-expanded="false">Xem mã lời giải</button></div>' +
    '</div></section></div>' +
    '<p class="practice-note">' + note + '</p>' +
    (exercise.native ? '<details class="practice-hint native-run"><summary>Chạy trên máy và đối chiếu</summary>' +
      '<p>Lưu mã trong thư mục học đã tạo ở bài 01. Khi dùng C#, đặt Program.cs cạnh tệp .csproj.</p>' +
      (exercise.native.prepare ? '<p>' + escapeHTML(exercise.native.prepare) + '</p>' : '') +
      '<button type="button" class="button button-secondary native-download">Tải ' + escapeHTML(exercise.filename) + '</button>' +
      codeBlock('PowerShell · Lệnh chạy', exercise.native.cli) +
      codeBlock('Các dòng mong đợi', exercise.native.expected) + '</details>' : '') +
    (exercise.revision ? '<p class="practice-note">Bài này đã cập nhật hợp đồng đầu vào. Nếu bản nháp cũ còn khai báo export/loadLessons không nhận URL, sao chép để giữ lại rồi chọn Đặt lại mã và làm theo đề mới.</p>' : '') +
    (exercise.hints.length ? '<section class="hint-steps" aria-label="Gợi ý từng bước">' +
    '<div class="hint-head"><h5>' + icon('spark') + 'Gợi ý từng bước</h5><button type="button" class="button button-secondary next-hint"></button></div>' +
    '<ol class="hint-list" aria-live="polite" aria-relevant="additions"></ol></section>' : '') +
    (exercise.kind === 'js' && (!exercise.assessment || revealAnswers)
      ? '<details class="practice-hint"' + (revealAnswers ? ' open' : '') + '><summary>Ca kiểm tra</summary><ul>' +
        exercise.tests.map(test => '<li><code>' + escapeHTML(test.expression) + '</code></li>').join('') + '</ul></details>' : '') +
    '<div class="lab-solution" hidden></div></div></div>' +
    '<dialog class="lab-dialog" aria-label="Thực hành tương tác"><div class="dialog-header"><h2>' +
    escapeHTML(exercise.title) + '</h2><button type="button" class="icon-button lab-close" aria-label="Thu gọn khu thực hành">' +
    icon('close') + '</button></div><div class="lab-dialog-body"></div></dialog>';
}

function resultList(values) {
  return '<ol class="result-lines">' + values.map((value, index) =>
    '<li><b>' + (index + 1) + '</b>' + escapeHTML(value) + '</li>').join('') + '</ol>';
}

function showValue(value) {
  if (value === undefined) return 'Không có';
  if (value === null) return 'NULL';
  return typeof value === 'string' ? value : JSON.stringify(value);
}

function differenceList(items) {
  return '<ol class="finding-list">' + items.slice(0, 8).map(item => '<li><strong>' + escapeHTML(item.label) +
    '</strong><dl><div><dt>Bài làm</dt><dd>' + escapeHTML(showValue(item.actual)) +
    '</dd></div><div><dt>Mẫu</dt><dd>' + escapeHTML(showValue(item.expected)) + '</dd></div></dl></li>').join('') +
    '</ol>' + (items.length > 8 ? '<p>Và ' + (items.length - 8) + ' khác biệt khác.</p>' : '');
}

function checklistScore(checks, missing) {
  return checks.length ? Math.floor(100 * (checks.length - missing.length) / checks.length) : 100;
}

function checklist(items) {
  return '<ul class="result-lines structure-checks">' + items.map(({ label, passed }) =>
    '<li><strong>' + (passed ? 'Đạt' : 'Cần sửa') + '</strong> ' + escapeHTML(label) + '</li>').join('') + '</ul>';
}

function sqlTable({ columns, rows }) {
  if (!columns.length) return '<p class="result-empty">Truy vấn chưa trả về cột dữ liệu.</p>';
  const value = item => item === null ? '<code>NULL</code>' : escapeHTML(item);
  return '<div class="sql-output"><table><thead><tr>' +
    columns.map(column => '<th scope="col">' + escapeHTML(column) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row =>
      '<tr>' + row.map(cell => '<td>' + value(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}

export function mountPractice(container, exercise, { stored, save, signal, notify, revealAnswers = false }) {
  const minimum = exercise.minimum ?? passingScore;
  const languages = Object.keys(exercise.starter);
  const draft = { ...exercise.starter };
  for (const language of languages) {
    if (typeof stored?.draft?.[language] === 'string') draft[language] = stored.draft[language].slice(0, limit);
  }
  let best = Number.isFinite(stored?.best) ? Math.min(100, Math.max(0, stored.best)) : 0;
  let attempted = stored?.attempted === true || best > 0;
  let language = languages[0];
  let runController;
  let previewTimer;
  let generation = 0;
  let solutionVisible = revealAnswers;
  let editingStarted = false;
  const fileViews = new Map();
  const visual = exercise.kind === 'visual';
  container.innerHTML = shell(exercise, languages, revealAnswers);
  const editor = container.querySelector('textarea');
  container.querySelector('.native-download')?.addEventListener('click', () => {
    const file = URL.createObjectURL(new Blob([draft.js], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = file;
    link.download = exercise.filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(file), 1000);
  });
  const numbers = container.querySelector('.line-numbers');
  const syntax = container.querySelector('.editor-highlight');
  const editorPosition = container.querySelector('.editor-position');
  const runButton = container.querySelector('.run-button');
  const solutionButton = container.querySelector('.solution-button');
  const solution = container.querySelector('.lab-solution');
  const status = container.querySelector('.lab-status');
  const criteria = container.querySelector('.solution-criteria');
  const scoreFrame = container.querySelector('.lab-score');
  const scoreNode = scoreFrame.querySelector('strong');
  const meter = container.querySelector('.lab-meter progress');
  const compare = container.querySelector('.comparison');
  const target = compare.querySelector('.comparison-target');
  const actual = compare.querySelector('.comparison-actual');
  const slider = container.querySelector('input[type="range"]');
  const sliderControl = slider.closest('label');
  const handle = compare.querySelector('.comparison-handle');
  let dragging;
  function endDrag() {
    if (!dragging) return;
    const { target, id } = dragging;
    dragging = null;
    if (target.hasPointerCapture(id)) target.releasePointerCapture(id);
  }
  const workspace = container.querySelector('.lab-workspace');
  const dock = container.querySelector('.lab-dock');
  const dialog = container.querySelector('.lab-dialog');
  const expand = container.querySelector('.lab-expand');
  const overlay = compare.querySelector('.comparison-diff');
  const feedback = container.querySelector('.lab-feedback');
  const findings = container.querySelector('.lab-findings');
  const diffButton = container.querySelector('.diff-button');
  const hintList = container.querySelector('.hint-list');
  const hintButton = container.querySelector('.next-hint');
  let revealed = revealAnswers ? exercise.hints.length
    : Math.min(exercise.hints.length, Math.max(0, Math.floor(Number(stored?.revealed) || 0)));
  let diffOn = false;
  const snapshot = () => ({ draft: { ...draft }, best, attempted, revealed, revision: exercise.revision ?? 1 });
  const filename = name => exercise.filename ?? languageName[name];

  function addHint(index) {
    const item = document.createElement('li');
    item.innerHTML = '<strong>Bước ' + (index + 1) + ' · ' +
      ['Nhận diện', 'Triển khai', 'Kiểm tra'][index] + '</strong><p>' + inline(exercise.hints[index]) + '</p>';
    hintList.append(item);
  }

  function updateHintButton() {
    if (!hintButton) return;
    hintButton.textContent = revealed === exercise.hints.length ? 'Đã mở hết gợi ý'
      : 'Mở gợi ý ' + (revealed + 1) + '/' + exercise.hints.length;
    hintButton.setAttribute('aria-disabled', String(revealed === exercise.hints.length));
  }

  for (let i = 0; i < revealed; i++) addHint(i);
  updateHintButton();
  hintButton?.addEventListener('click', () => {
    if (revealed >= exercise.hints.length) return;
    addHint(revealed++);
    updateHintButton();
    save(snapshot());
  });

  function showFeedback(score, content) {
    feedback.hidden = score >= minimum || !content;
    findings.innerHTML = feedback.hidden ? '' : content;
    if (overlay) {
      overlay.hidden = feedback.hidden || !diffOn;
      diffButton.setAttribute('aria-pressed', String(!overlay.hidden));
      diffButton.textContent = overlay.hidden ? 'Tô vùng khác mẫu' : 'Ẩn vùng khác mẫu';
    }
  }

  diffButton?.addEventListener('click', () => {
    diffOn = !diffOn;
    overlay.hidden = !diffOn;
    diffButton.setAttribute('aria-pressed', String(diffOn));
    diffButton.textContent = diffOn ? 'Ẩn vùng khác mẫu' : 'Tô vùng khác mẫu';
  });

  function setMessage(message, problem = false) {
    if (status.textContent !== message) status.textContent = message;
    status.classList.toggle('error', problem);
  }

  function updateUnlock() {
    const unlocked = best >= minimum;
    solutionButton.hidden = revealAnswers || exercise.assessment || !unlocked;
    if (revealAnswers) {
      criteria.textContent = 'Quyền quản trị · Lời giải và gợi ý hiển thị sẵn.';
    } else if (exercise.assessment) {
      criteria.textContent = 'Yêu cầu từ ' + minimum + '%. Tốt nhất ' + best + '%.';
    } else {
      criteria.textContent = unlocked ? 'Mã lời giải đã mở. Kết quả tốt nhất ' + best + '%.' : 'Đạt ' + minimum + '% để mở mã lời giải.';
    }
  }

  function showScore(score, message, countAttempt = true) {
    scoreNode.textContent = score + '%';
    meter.value = score;
    scoreFrame.classList.toggle('reached', score >= minimum);
    if (countAttempt && (!attempted || score > best)) {
      attempted = true;
      best = Math.max(best, score);
      save(snapshot());
    }
    updateUnlock();
    setMessage(message);
  }

  function pendingScore() {
    scoreNode.textContent = '–';
    scoreFrame.classList.remove('reached');
    meter.value = 0;
    showFeedback(100, '');
  }

  function setView(mode) {
    if (mode !== 'compare') endDrag();
    compare.dataset.mode = mode;
    container.querySelectorAll('[data-view]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.view === mode)));
    sliderControl.hidden = !visual && mode !== 'compare';
  }

  function showDraft() {
    editor.value = draft[language];
    const view = fileViews.get(language);
    editor.setSelectionRange(view?.start ?? 0, view?.end ?? 0);
    editor.scrollTop = view?.top ?? 0;
    editor.scrollLeft = view?.left ?? 0;
    editor.setAttribute('aria-label', 'Mã ' + filename(language));
    container.querySelectorAll('[data-file]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.file === language)));
    refreshEditor();
  }

  function syncScroll() {
    if (editor.clientWidth) syntax.style.width = editor.clientWidth + 'px';
    if (editor.clientHeight) syntax.style.height = editor.clientHeight + 'px';
    syntax.scrollTop = editor.scrollTop;
    syntax.scrollLeft = editor.scrollLeft;
    numbers.scrollTop = editor.scrollTop;
  }

  function updatePosition() {
    const before = editor.value.slice(0, editor.selectionStart);
    const line = before.split('\n').length;
    const column = editor.selectionStart - before.lastIndexOf('\n');
    editorPosition.textContent = 'Dòng ' + line + ', cột ' + column;
  }

  function refreshEditor() {
    const lines = editor.value.split('\n').length;
    numbers.textContent = Array.from({ length: lines }, (_, index) => index + 1).join('\n');
    syntax.innerHTML = highlight(editor.value) + '\n';
    syncScroll();
    updatePosition();
  }

  const firstTarget = visual
    ? drawArt(target, exercise.solution.html, exercise.solution.css, exercise.width).catch(error => error)
    : Promise.resolve(null);
  if (exercise.kind === 'js') target.innerHTML = resultList(exercise.tests.map(test => JSON.stringify(test.expected)));
  if (exercise.kind === 'sql') target.innerHTML = sqlTable(exercise.expected);
  if (exercise.kind === 'structure') target.innerHTML = checklist(exercise.checks.map(([label]) => ({ label, passed: true })));
  if (!visual) actual.innerHTML = '<p class="result-empty">Chạy mã để xem kết quả của bạn.</p>';

  async function run(explicit) {
    const current = ++generation;
    runController?.abort();
    runController = new AbortController();
    const activeSignal = runController.signal;
    const source = { ...draft };
    runButton.disabled = !visual;
    if (!visual) setMessage(exercise.kind === 'sql' ? 'Đang chạy PostgreSQL…' : 'Đang kiểm tra…');
    try {
      if (visual) {
        const canvas = document.createElement('canvas');
        const previewIssue = await firstTarget;
        if (previewIssue) throw previewIssue;
        await drawArt(canvas, source.html, source.css, exercise.width);
        if (current !== generation || signal.aborted) return;
        const report = visualReport(canvas, target, overlay);
        actual.width = canvas.width;
        actual.height = canvas.height;
        actual.getContext('2d').drawImage(canvas, 0, 0);
        const areas = report.regions.slice(0, 4).map(region => '<li>' + region.name +
          ' <span>· ' + region.pixels.toLocaleString('vi-VN') + ' điểm ảnh</span></li>').join('');
        const checks = [
          ...(exercise.checks ? inspectStructure(source.css, exercise) : []),
          ...(exercise.markupChecks ? inspectStructure(source.html, { format: 'html', checks: exercise.markupChecks }) : []),
        ];
        const missing = checks.filter(check => !check.passed);
        const score = Math.min(report.score, checklistScore(checks, missing));
        diffButton.hidden = !areas;
        const details = [
          areas ? '<p>Vùng lệch nhiều nhất (đỏ khi bật lớp đánh dấu)</p><ol class="region-list">' + areas + '</ol>' : '',
          missing.length ? '<ul class="region-list">' + missing.map(check => '<li>' + escapeHTML(check.label) + '</li>').join('') + '</ul>' : '',
        ].join('');
        showFeedback(score, details);
        const changed = languages.some(name => source[name] !== exercise.starter[name]);
        showScore(score, score >= minimum ? 'Đã đạt ngưỡng bài tập.' :
          'Xem phần cần chỉnh trong kết quả.', explicit || (!exercise.assessment && changed));
        if (explicit && areas && score < minimum) setView('compare');
      } else if (exercise.kind === 'js') {
        const results = await runJavaScript(source.js, exercise.tests, activeSignal);
        if (current !== generation || signal.aborted) return;
        const passed = results.filter(result => result.passed).length;
        actual.innerHTML = resultList(results.map(result => result.actual));
        const score = Math.floor(100 * passed / results.length);
        const incorrect = results.flatMap((result, index) => result.passed ? [] : [{
          label: 'Ca ' + (index + 1) + ' · ' + exercise.tests[index].expression,
          actual: result.actual, expected: JSON.stringify(exercise.tests[index].expected),
        }]);
        showFeedback(score, differenceList(incorrect));
        showScore(score, 'Đúng ' + passed + '/' + results.length + ' ca kiểm tra.');
      } else if (exercise.kind === 'structure') {
        const checks = inspectStructure(Object.values(source)[0], exercise);
        const passed = checks.filter(check => check.passed).length;
        const score = Math.floor(100 * passed / checks.length);
        actual.innerHTML = checklist(checks);
        showFeedback(score, '<ul class="region-list">' + checks.filter(check => !check.passed).map(check =>
          '<li>' + escapeHTML(check.label) + '</li>').join('') + '</ul>');
        showScore(score, 'Đạt ' + passed + '/' + checks.length + ' tiêu chí.');
      } else {
        const output = await runPostgres(source.sql, activeSignal);
        if (current !== generation || signal.aborted) return;
        actual.innerHTML = sqlTable(output);
        const differences = sqlDifferences(output, exercise.expected);
        const checks = exercise.checks ? inspectStructure(source.sql, exercise) : [];
        const missing = checks.filter(check => !check.passed);
        const score = Math.min(sqlMatch(output, exercise.expected), checklistScore(checks, missing));
        showFeedback(score, differenceList([
          ...missing.map(check => ({ label: check.label, actual: 'Chưa đạt', expected: 'Đạt tiêu chí SQL trong đề' })),
          ...differences,
        ]));
        showScore(score, output.truncated ? 'Hiện 60 hàng đầu.' : 'Kết quả có ' + output.rows.length + ' hàng.');
      }
      if (explicit && compare.dataset.mode === 'target') setView('actual');
    } catch (error) {
      if (current === generation && !signal.aborted && error.name !== 'AbortError') {
        if (!visual) actual.innerHTML = '<p class="result-empty">Chưa có kết quả cho lượt này.</p>';
        pendingScore();
        setMessage(visual ? 'Không vẽ được khung kết quả. Kiểm tra HTML/CSS rồi chạy lại.' : error.message, true);
      }
    } finally {
      if (current === generation) runButton.disabled = false;
    }
  }

  function schedulePreview() {
    clearTimeout(previewTimer);
    if (visual) previewTimer = setTimeout(() => run(false), 160);
  }

  showDraft();
  const observeEditor = new ResizeObserver(syncScroll);
  observeEditor.observe(editor);
  updateUnlock();
  function applySplit() {
    setView('compare');
    compare.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% bài làm');
    handle.setAttribute('aria-valuenow', slider.value);
    handle.setAttribute('aria-valuetext', slider.value + '% bài làm');
  }
  slider.addEventListener('input', applySplit);
  function usePointer(event) {
    const area = compare.getBoundingClientRect();
    if (!area.width) return;
    slider.value = String(Math.max(0, Math.min(100, Math.round(100 * (event.clientX - area.left - (dragging?.offset ?? 0)) / area.width))));
    applySplit();
  }
  compare.addEventListener('pointerdown', event => {
    if (compare.dataset.mode !== 'compare' || event.button !== 0 || !event.isPrimary || dragging) return;
    if (!visual && !event.target.closest('.comparison-handle')) return;
    event.preventDefault();
    const target = event.target.closest('.comparison-handle') ?? compare;
    const area = compare.getBoundingClientRect();
    const offset = target === handle ? event.clientX - area.left - area.width * Number(slider.value) / 100 : 0;
    dragging = { target, id: event.pointerId, offset };
    target.setPointerCapture(event.pointerId);
    if (target === handle) handle.focus({ preventScroll: true });
    usePointer(event);
  });
  compare.addEventListener('pointermove', event => {
    if (dragging?.id === event.pointerId) usePointer(event);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) compare.addEventListener(type, event => {
    if (dragging?.id === event.pointerId) endDrag();
  });
  handle.addEventListener('keydown', event => {
    const increment = event.shiftKey ? 10 : 1;
    const value = Number(slider.value);
    const keys = { ArrowLeft: value - increment, ArrowDown: value - increment, ArrowRight: value + increment,
      ArrowUp: value + increment, PageDown: value - 10, PageUp: value + 10, Home: 0, End: 100 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    slider.value = String(Math.max(0, Math.min(100, keys[event.key])));
    applySplit();
  });
  editor.addEventListener('scroll', syncScroll);
  editor.addEventListener('select', updatePosition);
  editor.addEventListener('click', updatePosition);
  editor.addEventListener('keyup', updatePosition);
  editor.addEventListener('input', () => {
    draft[language] = editor.value;
    refreshEditor();
    if (visual && !editingStarted && compare.dataset.mode === 'target') setView('compare');
    editingStarted = true;
    generation++;
    runController?.abort();
    runButton.disabled = false;
    if (!visual) setMessage('Mã đã thay đổi. Chạy lại để kiểm tra.');
    pendingScore();
    save(snapshot());
    schedulePreview();
  });
  editor.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      clearTimeout(previewTimer);
      run(true);
    }
  });
  container.addEventListener('click', event => {
    const file = event.target.closest('[data-file]');
    const view = event.target.closest('[data-view]');
    if (file && file.dataset.file !== language) {
      fileViews.set(language, {
        start: editor.selectionStart, end: editor.selectionEnd,
        top: editor.scrollTop, left: editor.scrollLeft,
      });
      language = file.dataset.file;
      showDraft();
    }
    if (view) setView(view.dataset.view);
  }, { signal });
  runButton.addEventListener('click', () => {
    clearTimeout(previewTimer);
    run(true);
  });
  const useSolution = container.querySelector('.use-solution');
  useSolution?.addEventListener('click', async () => {
    clearTimeout(previewTimer);
    generation++;
    runController?.abort();
    for (const name of languages) draft[name] = exercise.solution[name];
    editingStarted = true;
    fileViews.clear();
    showDraft();
    save(snapshot());
    pendingScore();
    setView('actual');
    setMessage('Đang chạy lời giải…');
    useSolution.disabled = true;
    useSolution.setAttribute('aria-busy', 'true');
    try {
      await run(true);
    } finally {
      if (!signal.aborted) {
        useSolution.disabled = false;
        useSolution.removeAttribute('aria-busy');
      }
    }
  });
  container.querySelector('.reset-button').addEventListener('click', () => {
    generation++;
    runController?.abort();
    Object.assign(draft, exercise.starter);
    fileViews.clear();
    showDraft();
    save(snapshot());
    pendingScore();
    runButton.disabled = false;
    if (!visual) actual.innerHTML = '<p class="result-empty">Chạy mã để xem kết quả của bạn.</p>';
    setMessage('Đã khôi phục mã khởi đầu.');
    notify('Đã đặt lại mã bài tập.');
    schedulePreview();
  });
  solutionButton.addEventListener('click', () => {
    if (exercise.assessment || best < minimum) return;
    solutionVisible = !solutionVisible;
    showSolution();
  });
  function showSolution() {
    solution.hidden = !solutionVisible;
    solutionButton.setAttribute('aria-expanded', String(solutionVisible));
    solutionButton.textContent = solutionVisible ? 'Ẩn mã lời giải' : 'Xem mã lời giải';
    if (solutionVisible && !solution.childElementCount) {
      solution.innerHTML = languages.map(name => codeBlock(filename(name) + ' · Lời giải', exercise.solution[name])).join('');
    }
  }
  showSolution();
  expand.addEventListener('click', () => {
    dialog.querySelector('.lab-dialog-body').append(workspace);
    dialog.showModal();
    syncScroll();
    dialog.querySelector('.lab-close').focus();
  });
  dialog.querySelector('.lab-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    dock.append(workspace);
    syncScroll();
    if (!signal.aborted) expand.focus();
  });
  signal.addEventListener('abort', () => {
    endDrag();
    observeEditor.disconnect();
    clearTimeout(previewTimer);
    runController?.abort();
    if (dialog.open) dialog.close();
  }, { once: true });
  if (visual) run(false);
}
