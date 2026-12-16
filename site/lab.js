import { drawArt, visualMatch, runJavaScript, runPostgres, sqlMatch } from './engines.js';
import { codeBlock, escapeHTML, highlight, inline } from './present.js';
import { icon } from './icons.js';

const minimum = 90;
const limit = 24000;
const languageName = { html: 'index.html', css: 'styles.css', js: 'main.js', sql: 'query.sql' };
const labels = { visual: 'Độ giống hình ảnh', js: 'Ca kiểm tra đúng', sql: 'Độ khớp kết quả SQL' };

function tabs(languages) {
  return languages.map((name, index) =>
    '<button type="button" class="file-tab" data-file="' + name + '" aria-pressed="' +
    (index === 0) + '">' + languageName[name] + '</button>').join('');
}

function outputLayer(visual, name, label) {
  return visual
    ? '<canvas class="comparison-' + name + '" width="480" height="280" role="img" aria-label="' + label + '"></canvas>'
    : '<div class="result-layer comparison-' + name + '" aria-label="' + label + '"></div>';
}

function shell(exercise, languages) {
  const visual = exercise.kind === 'visual';
  const note = visual ? 'Khung có kích thước cố định và chấm các vùng có nội dung. Hãy thử thay đổi rồi kéo để so hình.'
    : exercise.kind === 'sql' ? 'PostgreSQL chạy trong trình duyệt. Mỗi lượt dùng lại dữ liệu mẫu từ đầu và so tên cột, thứ tự, giá trị các hàng.'
    : 'Các ca chạy với dữ liệu mẫu trong trình duyệt. Dùng return để đưa giá trị về cho bộ kiểm tra.';
  return '<div class="practice-heading"><div><span class="practice-label">Thực hành tương tác</span><h3>' +
    escapeHTML(exercise.title) + '</h3><p>' + inline(exercise.instruction) + '</p></div>' +
    '<button type="button" class="button button-secondary lab-expand" aria-haspopup="dialog">' +
    icon('expand') + 'Mở rộng</button></div><div class="lab-dock"><div class="lab-workspace">' +
    '<div class="lab"><section class="lab-editor" aria-label="Trình soạn thảo">' +
      '<header><div class="file-tabs" role="group" aria-label="Tệp bài tập">' + tabs(languages) +
      '</div><span class="editor-label">' + icon('code') + 'Mã bài làm</span></header>' +
      '<div class="lab-editor-body"><pre aria-hidden="true" class="line-numbers">1</pre>' +
      '<div class="lab-text"><pre class="editor-highlight" aria-hidden="true"></pre>' +
      '<textarea aria-label="Mã bài tập" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="' +
      limit + '"></textarea></div></div><div class="editor-status">' +
      '<span class="editor-position">Dòng 1, cột 1</span><span class="editor-shortcut">Ctrl / ⌘ + Enter để chạy</span></div>' +
      '<footer><button type="button" class="button button-primary run-button">' + icon('play') + 'Chạy &amp; kiểm tra</button>' +
      '<button type="button" class="button button-secondary reset-button">' + icon('reset') + 'Đặt lại mã</button></footer>' +
    '</section><section class="lab-output" aria-label="Kết quả bài tập">' +
      '<header><span>Kết quả</span><div class="view-buttons" role="group" aria-label="Chế độ xem">' +
      '<button type="button" class="view-button" data-view="actual" aria-pressed="' + !visual + '">Bài làm</button>' +
      '<button type="button" class="view-button" data-view="target" aria-pressed="' + visual + '">Mẫu</button>' +
      '<button type="button" class="view-button" data-view="compare" aria-pressed="false">So sánh</button></div></header>' +
      '<div class="preview-wrap"><div class="comparison" data-mode="' + (visual ? 'target' : 'actual') + '">' +
        outputLayer(visual, 'target', 'Kết quả mẫu') + outputLayer(visual, 'actual', 'Kết quả của bạn') +
        '<div class="comparison-line" aria-hidden="true"></div>' +
        (visual ? '<div class="comparison-tags" aria-hidden="true"><span>Bài làm</span><span>Mẫu</span></div>' : '') + '</div>' +
      '<label class="compare-control" ' + (visual ? '' : 'hidden') + '><span aria-hidden="true">Mẫu</span>' +
      '<span class="visually-hidden">Kéo để so sánh bài làm với mẫu</span><input type="range" min="0" max="100" value="55" aria-valuetext="55% bài làm">' +
      '<span aria-hidden="true">Bài làm</span></label>' +
      '<div class="lab-summary"><div class="lab-score"><span>' + labels[exercise.kind] + '</span><strong>–</strong></div>' +
      '<div class="lab-meter"><progress aria-label="' + labels[exercise.kind] + '" max="100" value="0"></progress><span aria-hidden="true"></span></div>' +
      '<p class="lab-status" role="status"></p><p class="solution-criteria">Đạt 90% để mở mã lời giải.</p>' +
      '<button type="button" class="button button-secondary solution-button" hidden aria-expanded="false">Xem mã lời giải</button></div>' +
    '</div></section></div>' +
    '<p class="practice-note">' + note + '</p>' +
    '<details class="practice-hint"><summary>Gợi ý</summary><p>' + inline(exercise.hint) + '</p></details>' +
    (exercise.kind === 'js'
      ? '<details class="practice-hint"><summary>Ca kiểm tra</summary><ul>' +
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

function sqlTable({ columns, rows }) {
  if (!columns.length) return '<p class="result-empty">Truy vấn chưa trả về cột dữ liệu.</p>';
  const value = item => item === null ? '<code>NULL</code>' : escapeHTML(item);
  return '<div class="sql-output"><table><thead><tr>' +
    columns.map(column => '<th scope="col">' + escapeHTML(column) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row =>
      '<tr>' + row.map(cell => '<td>' + value(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}

export function mountPractice(container, exercise, { stored, save, signal, notify }) {
  const languages = Object.keys(exercise.starter);
  const draft = { ...exercise.starter };
  for (const language of languages) {
    if (typeof stored?.draft?.[language] === 'string') draft[language] = stored.draft[language].slice(0, limit);
  }
  let best = Number.isFinite(stored?.best) ? Math.min(100, Math.max(0, stored.best)) : 0;
  let language = languages[0];
  let runController;
  let previewTimer;
  let generation = 0;
  let solutionVisible = false;
  let editingStarted = false;
  const fileViews = new Map();
  const visual = exercise.kind === 'visual';
  container.innerHTML = shell(exercise, languages);
  const editor = container.querySelector('textarea');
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
  const workspace = container.querySelector('.lab-workspace');
  const dock = container.querySelector('.lab-dock');
  const dialog = container.querySelector('.lab-dialog');
  const expand = container.querySelector('.lab-expand');
  const snapshot = () => ({ draft: { ...draft }, best });

  function setMessage(message, problem = false) {
    if (status.textContent !== message) status.textContent = message;
    status.classList.toggle('error', problem);
  }

  function updateUnlock() {
    const unlocked = best >= minimum;
    solutionButton.hidden = !unlocked;
    criteria.textContent = unlocked ? 'Mã lời giải đã mở. Kết quả tốt nhất ' + best + '%.' : 'Đạt 90% để mở mã lời giải.';
  }

  function showScore(score, message) {
    scoreNode.textContent = score + '%';
    meter.value = score;
    scoreFrame.classList.toggle('reached', score >= minimum);
    if (score > best) {
      best = score;
      save(snapshot());
    }
    updateUnlock();
    setMessage(message);
  }

  function pendingScore() {
    scoreNode.textContent = '–';
    scoreFrame.classList.remove('reached');
    meter.value = 0;
  }

  function setView(mode) {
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
    editor.setAttribute('aria-label', 'Mã ' + languageName[language]);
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
        const score = visualMatch(canvas, target);
        actual.width = canvas.width;
        actual.height = canvas.height;
        actual.getContext('2d').drawImage(canvas, 0, 0);
        showScore(score, 'Kéo thanh so sánh để quan sát phần cần chỉnh.');
      } else if (exercise.kind === 'js') {
        const results = await runJavaScript(source.js, exercise.tests, activeSignal);
        if (current !== generation || signal.aborted) return;
        const passed = results.filter(result => result.passed).length;
        actual.innerHTML = resultList(results.map(result => result.actual));
        showScore(Math.floor(100 * passed / results.length), 'Đúng ' + passed + '/' + results.length + ' ca kiểm tra.');
      } else {
        const output = await runPostgres(source.sql, activeSignal);
        if (current !== generation || signal.aborted) return;
        actual.innerHTML = sqlTable(output);
        showScore(sqlMatch(output, exercise.expected), output.truncated ? 'Hiện 60 hàng đầu.' : 'Kết quả có ' + output.rows.length + ' hàng.');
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
  }
  slider.addEventListener('input', applySplit);
  if (visual) {
    const usePointer = event => {
      const area = compare.getBoundingClientRect();
      slider.value = String(Math.round(100 * (event.clientX - area.left) / area.width));
      applySplit();
    };
    compare.addEventListener('pointerdown', event => {
      if (compare.dataset.mode !== 'compare' || event.button !== 0) return;
      compare.setPointerCapture(event.pointerId);
      usePointer(event);
    });
    compare.addEventListener('pointermove', event => {
      if (compare.hasPointerCapture(event.pointerId)) usePointer(event);
    });
  }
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
  });
  runButton.addEventListener('click', () => {
    clearTimeout(previewTimer);
    run(true);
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
    if (best < minimum) return;
    solutionVisible = !solutionVisible;
    solution.hidden = !solutionVisible;
    solutionButton.setAttribute('aria-expanded', String(solutionVisible));
    solutionButton.textContent = solutionVisible ? 'Ẩn mã lời giải' : 'Xem mã lời giải';
    if (solutionVisible && !solution.childElementCount) {
      solution.innerHTML = languages.map(name => codeBlock(languageName[name] + ' · Lời giải', exercise.solution[name])).join('');
    }
  });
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
    observeEditor.disconnect();
    clearTimeout(previewTimer);
    runController?.abort();
    if (dialog.open) dialog.close();
  }, { once: true });
  if (visual) run(false);
}
