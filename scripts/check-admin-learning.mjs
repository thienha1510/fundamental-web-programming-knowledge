import assert from 'node:assert/strict';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { courses } from '../site/curriculum.js';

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
        await noAdminLinks(page);
        checked++;
      }
      for (const level of ['1', '2', '3']) {
        await page.goto(base + '#/' + course.id + '/test/' + level);
        await expect(page.locator('.exam-form')).toBeVisible();
        await expect(page.locator('.exam-continue')).toBeVisible();
        assert.equal(await page.locator('#locked-title').count(), 0);
        await noAdminLinks(page);
        checked++;
      }
    }
  }
  const after = await (await context.request.get(origin + '/api/learner/progress')).json();
  assert.deepEqual(after.scores, {}, 'Opening all courses must not manufacture scores or completion');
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
  assert.equal((await learnerContext.request.post(origin + '/api/auth/admin/login', { data: learner })).status(), 401);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ adminRoutes: checked, viewports: [1280, 390], emptyScoresPreserved: true,
    learnerGates: 'preserved', logout: 'passed', errors }));
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
