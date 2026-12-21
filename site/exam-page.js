import { examPassed, examScores, questionCount, quizMinimum, taskMinimums } from './exams.js';
import { icon } from './icons.js';
import { mountPractice } from './lab.js';
import { escapeHTML as esc } from './present.js';

export function examMarkup({ title, track, courseHref, previousHref, nextHref, nextTitle, rubric = [] }) {
  return '<article class="exam-page"><header class="exam-hero"><div class="breadcrumb"><a href="' + courseHref + '">' +
    esc(track) + '</a>' + icon('chevron') + '<span>Kiểm tra cuối trình độ</span></div><h1 tabindex="-1">' +
    esc(title) + '</h1><p>Hoàn thành cả phần trắc nghiệm và hai bài thực hành để ' +
    (nextTitle ? 'mở trình độ ' + esc(nextTitle) : 'hoàn thành giáo trình') + '.</p>' +
    '<div class="exam-metrics" aria-label="Kết quả tốt nhất"></div></header>' +
    '<section class="exam-section" aria-labelledby="exam-quiz-title"><header class="exam-section-head"><div><h2 id="exam-quiz-title">Trắc nghiệm</h2>' +
    '<p>Chọn một đáp án cho mỗi câu. Có thể quay lại trước khi nộp.</p></div><span class="exam-answered" role="status"></span></header>' +
    '<div class="exam-question-nav" role="group" aria-label="Đi đến câu hỏi"></div>' +
    '<form class="exam-form"><fieldset class="exam-question"></fieldset><div class="exam-quiz-actions">' +
    '<div class="exam-question-actions"><button type="button" class="button button-secondary" data-question-step="-1">' +
    icon('prev') + 'Câu trước</button><button type="button" class="button button-secondary" data-question-step="1">Câu sau' +
    icon('arrow') + '</button></div><button type="submit" class="button button-primary exam-submit">Nộp trắc nghiệm</button>' +
    '<button type="button" class="button button-secondary exam-retry" hidden>' + icon('reset') + 'Làm lại trắc nghiệm</button></div>' +
    '<p class="exam-quiz-message" role="status"></p></form></section>' +
    '<section class="exam-section exam-practice" aria-labelledby="exam-practice-title"><header class="exam-section-head"><div><h2 id="exam-practice-title">' +
    'Thực hành</h2><p>Chạy và kiểm tra từng bài để lưu điểm.</p></div></header>' +
    '<div class="practice-picker exam-task-picker" role="group" aria-label="Chọn bài thực hành kiểm tra"></div><div class="practice-stage"></div></section>' +
    '<details class="project-source"><summary>Nghiệm thu thêm bằng dự án chạy thật</summary><p>' +
    'Điểm này đánh giá các bài trong giáo trình. Phần chấm browser không khởi động đầy đủ Next.js/Express hay PostgreSQL server. ' +
    'Đối chiếu mã mẫu và tiêu chí ở bài 10 để ôn các năng lực dưới đây.</p><ul>' +
    rubric.map(([name, criterion]) => '<li><strong>' + esc(name) + '</strong>: ' + esc(criterion) + '</li>').join('') + '</ul></details>' +
    '<footer class="exam-footer"><p class="exam-outcome" role="status"></p><nav aria-label="Chuyển bài">' +
    '<a class="button button-secondary" href="' + previousHref + '">' + icon('prev') + 'Bài vừa học</a>' +
    '<a class="button button-primary exam-continue" hidden href="' + nextHref + '">' +
    (nextTitle ? 'Học ' + esc(nextTitle) : 'Về giáo trình') + icon('arrow') + '</a></nav></footer></article>';
}

export function wireExam(root, exam, record, { save, signal, notify, onPass, allowNavigation = false, revealAnswers = false }) {
  const metrics = root.querySelector('.exam-metrics');
  const questionNav = root.querySelector('.exam-question-nav');
  const answerCount = root.querySelector('.exam-answered');
  const form = root.querySelector('.exam-form');
  const field = root.querySelector('.exam-question');
  const message = root.querySelector('.exam-quiz-message');
  const submit = root.querySelector('.exam-submit');
  const retry = root.querySelector('.exam-retry');
  const questionSteps = [...root.querySelectorAll('[data-question-step]')];
  const picker = root.querySelector('.exam-task-picker');
  const stage = root.querySelector('.practice-stage');
  const outcome = root.querySelector('.exam-outcome');
  const nextLink = root.querySelector('.exam-continue');
  if (revealAnswers) {
    const key = document.createElement('section');
    key.className = 'exam-section admin-exam-answers';
    key.innerHTML = '<h2>Đáp án trắc nghiệm · Quản trị</h2><ol>' + exam.questions.map(question =>
      '<li><strong>' + esc(question.prompt) + '</strong><p class="admin-answer">Đáp án: ' +
      esc(question.choices[question.solution]) + '</p></li>').join('') + '</ol>';
    root.querySelector('.exam-practice').before(key);
  }
  const currentQuizScore = () => exam.questions.filter((question, index) => record.answers[index] === question.solution).length;
  const labels = ['Trắc nghiệm', 'Thực hành trung bình', 'Thực hành khó'];
  const requirements = [quizMinimum, ...taskMinimums];
  let alreadyPassed = examPassed(record);
  let selectedTask = exam.tasks.findIndex((task, index) => (record.tasks[index]?.best ?? 0) < task.minimum);
  if (selectedTask < 0) selectedTask = 0;
  let taskController;

  metrics.innerHTML = labels.map(label => '<div class="exam-metric"><strong>' + label +
    '</strong><span class="exam-metric-score"></span><span class="exam-metric-status"></span></div>').join('');
  const metricItems = [...metrics.children];
  questionNav.innerHTML = exam.questions.map((_, index) => '<button type="button" data-question="' +
    index + '">' + (index + 1) + '</button>').join('');
  const questionButtons = [...questionNav.querySelectorAll('button')];
  picker.innerHTML = exam.tasks.map((task, index) => '<button type="button" class="practice-choice" data-exam-task="' + index +
    '" aria-pressed="false"><span class="practice-level">' + esc(task.difficulty) + ' · Từ ' + task.minimum +
    '%</span><strong>' + esc(task.title) + '</strong><span class="practice-best"></span></button>').join('');
  const taskButtons = [...picker.querySelectorAll('button')];

  function updateResults() {
    examScores(record).forEach((score, index) => {
      const item = metricItems[index];
      const unit = index === 0 ? '/' + questionCount : '%';
      const passed = score >= requirements[index];
      item.classList.toggle('passed', passed);
      item.querySelector('.exam-metric-score').textContent = score + unit;
      item.querySelector('.exam-metric-status').textContent = (passed ? 'Đạt' : 'Cần') + ' ≥ ' + requirements[index] + unit;
    });
    exam.tasks.forEach((task, index) => {
      const button = taskButtons[index];
      const score = record.tasks[index]?.best ?? 0;
      const passed = score >= task.minimum;
      button.setAttribute('aria-pressed', String(index === selectedTask));
      button.classList.toggle('practice-passed', passed);
      button.querySelector('.practice-best').textContent = (passed ? 'Đạt · ' : 'Tốt nhất · ') + score + '%';
    });
    const passed = examPassed(record);
    nextLink.hidden = !passed && !allowNavigation;
    const text = passed ? 'Đã vượt qua bài kiểm tra.' : 'Cần đạt đủ ba ngưỡng điểm để vượt qua bài kiểm tra.';
    if (outcome.textContent !== text) outcome.textContent = text;
    if (passed && !alreadyPassed) {
      alreadyPassed = true;
      onPass();
    }
  }

  function updateAnswers() {
    const answered = record.answers.filter(answer => answer !== null).length;
    answerCount.textContent = answered + '/' + questionCount + ' câu đã chọn';
    questionButtons.forEach((button, index) => {
      const selected = record.question === index;
      const right = exam.questions[index].solution === record.answers[index];
      const marked = record.answers[index] !== null;
      button.classList.toggle('answered', marked);
      button.classList.toggle('incorrect', record.submitted && !right);
      button.setAttribute('aria-label', 'Câu ' + (index + 1) +
        (record.submitted ? right ? ', đúng' : ', chưa đúng' : marked ? ', đã chọn' : ', chưa chọn'));
      if (selected) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    submit.hidden = record.submitted;
    retry.hidden = !record.submitted;
    if (record.submitted) {
      const score = currentQuizScore();
      message.textContent = score + '/' + questionCount + ' câu đúng trong lượt này. ' +
        (score >= quizMinimum ? 'Đã đạt phần trắc nghiệm.' : 'Xem các câu chưa đúng, rồi chọn làm lại.');
    } else {
      message.textContent = '';
    }
  }

  function showQuestion(moveFocus = false) {
    const { prompt, choices, solution } = exam.questions[record.question];
    const choice = record.answers[record.question];
    field.innerHTML = '<legend tabindex="-1"><span>Câu ' + (record.question + 1) + '/' + questionCount +
      '</span>' + esc(prompt) + '</legend>' + choices.map((label, index) => '<label><input type="radio" name="answer" value="' +
      index + '"' + (choice === index ? ' checked' : '') + (record.submitted ? ' disabled' : '') + '><span>' + esc(label) +
      '</span></label>').join('') +
      (revealAnswers ? '<p class="admin-answer exam-question-answer"><strong>Đáp án: </strong>' + esc(choices[solution]) + '</p>' : '') +
      (record.submitted ? '<p class="exam-answer-result">' + (solution === choice ? 'Câu này đúng.' : 'Câu này chưa đúng.') + '</p>' : '');
    questionSteps[0].disabled = record.question === 0;
    questionSteps[1].disabled = record.question === questionCount - 1;
    updateAnswers();
    if (moveFocus) field.querySelector('legend').focus();
  }

  function goToQuestion(index) {
    record.question = index;
    showQuestion(true);
    save();
  }

  root.addEventListener('click', event => {
    const question = event.target.closest('[data-question]');
    const step = event.target.closest('[data-question-step]');
    if (question) goToQuestion(Number(question.dataset.question));
    if (step) goToQuestion(record.question + Number(step.dataset.questionStep));
  }, { signal });

  form.addEventListener('change', event => {
    if (record.submitted || event.target.name !== 'answer') return;
    record.answers[record.question] = Number(event.target.value);
    updateAnswers();
    save();
  }, { signal });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (record.submitted) return;
    const firstBlank = record.answers.indexOf(null);
    if (firstBlank !== -1) {
      goToQuestion(firstBlank);
      message.textContent = 'Hãy chọn đáp án cho đủ ' + questionCount + ' câu trước khi nộp.';
      return;
    }
    record.submitted = true;
    record.quizAttempted = true;
    record.quizBest = Math.max(record.quizBest, currentQuizScore());
    save();
    showQuestion(true);
    updateResults();
  }, { signal });

  retry.addEventListener('click', () => {
    record.submitted = false;
    record.answers.fill(null);
    goToQuestion(0);
  }, { signal });

  function selectTask(index) {
    taskController?.abort();
    taskController = new AbortController();
    selectedTask = index;
    updateResults();
    mountPractice(stage, exam.tasks[index], {
      revealAnswers,
      stored: record.tasks[index],
      save: value => {
        record.tasks[index] = value;
        save();
        updateResults();
      },
      signal: taskController.signal,
      notify,
    });
  }

  taskButtons.forEach((button, index) => button.addEventListener('click', () => {
    if (selectedTask !== index) selectTask(index);
  }, { signal }));
  signal.addEventListener('abort', () => taskController?.abort(), { once: true });
  showQuestion();
  selectTask(selectedTask);
}
