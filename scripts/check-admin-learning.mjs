import assert from 'node:assert/strict';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { courses } from '../site/curriculum.js';
import { practicesFor } from '../site/practices.js';
import { examFor } from '../site/exams.js';
import { quizFor } from '../site/quizzes.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const adminSource = resolve(root, process.env.ADMIN_SOURCE_DIR ?? '../../web-programming-knowledge-admin');
const { createApp } = await import(pathToFileURL(resolve(adminSource, 'server.mjs')).href);
const credentials = { username: 'qa-admin', password: 'test-admin-learning-password' };
const server = await createApp({ DATABASE_PATH: ':memory:', LEARNING_SITE: resolve(root, 'site'),
  ADMIN_USERNAME: credentials.username, ADMIN_PASSWORD: credentials.password });
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
const base = origin + '/learn/';
let browser;
const errors = [];
async function login(page, account) {
  await page.goto(base);
  await expect(page.locator('#access-title')).toHaveText('Đăng nhập học viên');
  await page.locator('[name=username]').fill(account.username);
  await page.locator('[name=password]').fill(account.password);
  await page.locator('#access-submit').click();
  await expect(page.locator('#account-trigger')).toBeVisible();
}
async function noAdminLinks(page) {
  assert.deepEqual(await page.locator('a[href]').evaluateAll(links => links.map(link => new URL(link.href))
    .filter(url => /(?:^|\/)(?:admin|dashboard)(?:\/|\.|$)/i.test(url.pathname)).map(url => url.href)), []);
}
async function visibleSolution(page, task) {
  await expect(page.locator('.lab-solution')).toBeVisible();
  const blocks = page.locator('.lab-solution .lesson-code pre code');
  await expect(blocks).toHaveCount(Object.keys(task.starter).length);
  assert.deepEqual(await blocks.allTextContents(), Object.keys(task.starter).map(language => task.solution[language]));
  await expect(page.locator('.solution-button')).toBeHidden();
  await expect(page.locator('.use-solution')).toBeVisible();
  assert.equal(await page.locator('.hint-list > li').count(), task.hints.length);
  const layout = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
    overflowing: [...document.querySelectorAll('main *')].filter(node => node.getBoundingClientRect().right > innerWidth + 1)
      .slice(0, 10).map(node => ({ tag: node.tagName, class: node.className })) }));
  assert.ok(layout.scrollWidth <= layout.width, 'Answer content must fit the viewport: ' + task.title + ' ' + page.url() + ' ' + JSON.stringify(layout));
}
try {
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  await login(page, credentials);
  const before = await (await context.request.get(origin + '/api/learner/progress')).json();
  assert.equal(before.user.role, 'admin');
  assert.deepEqual(before.scores, {});
  let checked = 0;
  let solutions = 0;
  const expandedKinds = new Set();
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const course of courses) {
      await page.goto(base + '#/' + course.id);
      await expect(page.locator('#course-lessons')).toBeVisible();
      await noAdminLinks(page);
      for (const lesson of course.lessons) {
        await page.goto(base + '#/' + course.id + '/' + lesson.id);
        await expect(page.locator('main h1')).toHaveText(lesson.title);
        await expect(page.locator('#guided-lab')).toBeVisible();
        assert.equal(await page.locator('#locked-title').count(), 0);
        await expect(page.locator('.lesson-end nav a.button-primary')).toBeVisible();
        assert.equal(await page.locator('.lesson-end nav button[disabled]').count(), 0);
        const quiz = quizFor(course.id, lesson.id);
        await expect(page.locator('.lesson-quiz-answer')).toContainText(quiz.solution.replaceAll('`', ''));
        assert.equal(await page.locator('.book-answer').count(), lesson.exercises.length);
        assert.equal(await page.locator('.book-exercises details').count(), 0);
        for (const [index, task] of practicesFor(course.id, lesson.id).entries()) {
          await page.locator('[data-task="' + index + '"]').click();
          await visibleSolution(page, task);
          solutions++;
          if (width === 1280 && !expandedKinds.has(task.kind)) {
            expandedKinds.add(task.kind);
            await page.locator('.lab-expand').click();
            await expect(page.locator('.lab-dialog .lab-solution')).toBeVisible();
            await page.locator('.lab-close').click();
            await page.locator('.reset-button').click();
            await visibleSolution(page, task);
          }
        }
        await noAdminLinks(page);
        checked++;
      }
      for (const level of ['1', '2', '3']) {
        await page.goto(base + '#/' + course.id + '/test/' + level);
        await expect(page.locator('.exam-form')).toBeVisible();
        await expect(page.locator('.exam-continue')).toBeVisible();
        const exam = examFor(course.id, level);
        const answerKey = page.locator('.admin-exam-answers > ol > li');
        await expect(answerKey).toHaveCount(exam.questions.length);
        for (const [index, question] of exam.questions.entries()) {
          await expect(answerKey.nth(index).locator('.admin-answer')).toContainText(question.choices[question.solution]);
        }
        await page.locator('[data-question="19"]').click();
        const question = exam.questions[19];
        await expect(page.locator('.exam-question-answer')).toContainText(question.choices[question.solution]);
        for (const [index, task] of exam.tasks.entries()) {
          await page.locator('[data-exam-task="' + index + '"]').click();
          await visibleSolution(page, task);
          solutions++;
        }
        assert.equal(await page.locator('#locked-title').count(), 0);
        await noAdminLinks(page);
        checked++;
      }
    }
  }
  const after = await (await context.request.get(origin + '/api/learner/progress')).json();
  assert.deepEqual(after.scores, {}, 'Opening all courses must not manufacture scores or completion');
  const uses = [
    { course: 'html-css', lesson: '01', width: 1280 },
    { course: 'javascript', lesson: '01', width: 1280, expanded: true },
    { course: 'postgresql', lesson: '01', width: 1280 },
    { course: 'nextjs', lesson: '01', width: 1280 },
    { course: 'javascript', exam: '1', width: 390 },
    { course: 'postgresql', exam: '1', width: 390 },
  ];
  for (const use of uses) {
    const task = use.exam ? examFor(use.course, use.exam).tasks[0] : practicesFor(use.course, use.lesson)[0];
    const route = use.course + (use.exam ? '/test/' + use.exam : '/' + use.lesson);
    const key = use.exam ? route + '/1' : route + '/' + task.id + '/' + (task.revision ?? 1);
    await page.setViewportSize({ width: use.width, height: 900 });
    await page.goto(base + '#/' + route);
    await page.locator(use.exam ? '[data-exam-task="0"]' : '[data-task="0"]').click();
    const languages = Object.keys(task.starter);
    if (languages.length > 1) await page.locator('[data-file="' + languages.at(-1) + '"]').click();
    await page.locator('.lab textarea').fill('/* draft before using the answer */');
    if (use.expanded) await page.locator('.lab-expand').click();
    const saved = page.waitForResponse(response => response.url().endsWith('/api/learner/progress') &&
      response.request().method() === 'POST' && response.request().postDataJSON()?.scores?.some(score => score.key === key && score.value === 100), { timeout: 45000 });
    await page.locator('.use-solution').click();
    await expect(page.locator('.lab-score strong')).toHaveText('100%', { timeout: 45000 });
    assert.equal((await saved).status(), 200);
    await expect(page.locator('.use-solution')).toBeEnabled();
    for (const language of languages) {
      await page.locator('[data-file="' + language + '"]').click();
      await expect(page.locator('.lab textarea')).toHaveValue(task.solution[language]);
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (use.expanded) await page.locator('.lab-close').click();
  }
  await page.reload();
  await expect(page.locator('.exam-form')).toBeVisible();
  await page.locator('[data-exam-task="0"]').click();
  await expect(page.locator('.lab textarea')).toHaveValue(examFor('postgresql', '1').tasks[0].solution.sql);
  await page.locator('#account-trigger').click();
  await expect(page.locator('#account-heading')).toHaveText('Tài khoản quản trị');
  await expect(page.locator('#account-access')).toContainText('Đã mở toàn bộ bài học và bài kiểm tra');
  await page.locator('#account-logout').click();
  await expect(page.locator('#access-title')).toHaveText('Đăng nhập học viên');

  const learnerContext = await browser.newContext();
  const learner = { username: 'qa-student', password: 'test-student-password', confirmPassword: 'test-student-password' };
  assert.equal((await learnerContext.request.post(origin + '/api/auth/learner/register', { data: learner })).status(), 201);
  const learnerPage = await learnerContext.newPage();
  learnerPage.on('pageerror', error => errors.push(error.message));
  await login(learnerPage, learner);
  const student = await (await learnerContext.request.get(origin + '/api/learner/progress')).json();
  assert.equal(student.user.role, 'learner');
  await learnerPage.evaluate(profile => localStorage.setItem('web-foundations-v1-account-' + profile,
    JSON.stringify({ role: 'admin', user: { role: 'admin' } })), student.profile);
  for (const route of ['javascript/10', 'javascript/test/3']) {
    await learnerPage.goto(base + '#/' + route);
    await learnerPage.reload();
    await expect(learnerPage.locator('#locked-title')).toBeVisible();
    await noAdminLinks(learnerPage);
  }
  await learnerPage.goto(base + '#/javascript/01');
  await expect(learnerPage.locator('#guided-lab')).toBeVisible();
  await expect(learnerPage.locator('.lab-solution')).toBeHidden();
  await expect(learnerPage.locator('.solution-button')).toBeHidden();
  assert.equal(await learnerPage.locator('.use-solution').count(), 0);
  assert.equal(await learnerPage.locator('.lesson-quiz-answer, .book-answer').count(), 0);
  assert.equal(await learnerPage.locator('.book-exercises details[open]').count(), 0);
  const completed = {};
  for (const id of ['01', '02', '03']) for (const task of practicesFor('javascript', id)) {
    completed['javascript/' + id + '/' + task.id] = { best: 100, attempted: true, revision: task.revision ?? 1 };
  }
  await learnerPage.evaluate(({ profile, labs }) => localStorage.setItem('web-foundations-v1-account-' + profile,
    JSON.stringify({ labs, role: 'admin', user: { role: 'admin' } })), { profile: student.profile, labs: completed });
  await learnerPage.goto(base + '#/javascript/test/1');
  await learnerPage.reload();
  await expect(learnerPage.locator('.exam-form')).toBeVisible();
  assert.equal(await learnerPage.locator('.admin-exam-answers, .exam-question-answer').count(), 0);
  await expect(learnerPage.locator('.lab-solution')).toBeHidden();
  assert.equal(await learnerPage.locator('.use-solution').count(), 0);
  assert.equal((await learnerContext.request.post(origin + '/api/auth/admin/login', { data: learner })).status(), 401);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ adminRoutes: checked, modelSolutions: solutions, viewports: [1280, 390], emptyScoresPreserved: true,
    useSolution: uses.length, draftReload: 'passed', learnerGates: 'preserved', logout: 'passed', errors }));
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
