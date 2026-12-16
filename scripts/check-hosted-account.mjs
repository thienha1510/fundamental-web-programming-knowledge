// Explicit, opt-in live test. Creates one clearly named QA learner account.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { courses } from '../site/curriculum.js';
import { practicesFor } from '../site/practices.js';
import { quizFor } from '../site/quizzes.js';
import { examFor } from '../site/exams.js';

if (!process.env.HOSTED_SITE_URL) throw new Error('Set HOSTED_SITE_URL to explicitly run against a deployed site. This test creates a QA learner.');
const base = new URL(process.env.HOSTED_SITE_URL);
if (base.protocol !== 'https:' && base.hostname !== '127.0.0.1') throw new Error('Use HTTPS or a local test server.');
const username = 'qa.sync.' + Date.now().toString(36);
const password = randomBytes(24).toString('base64url');
const course = courses.find(course => course.id === 'javascript');
const errors = [], activities = [];
const browser = await chromium.launch();
let first, second;
function observe(page) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().endsWith('/api/learner/activity') && response.request().method() === 'POST') activities.push(response.status());
  });
}
async function noAdminLinks(page) {
  const links = await page.locator('a[href]').evaluateAll(links => links
    .map(link => new URL(link.href)).filter(url => /(?:^|\/)(?:admin|dashboard)(?:\/|\.|$)/i.test(url.pathname))
    .map(url => url.href));
  assert.deepEqual(links, [], 'Learner pages must not link to administration');
}
async function login(page) {
  await expect(page.locator('#access-title')).toHaveText('Đăng nhập học viên', { timeout: 30_000 });
  await noAdminLinks(page);
  await expect(page.locator('[name=password]')).toHaveAttribute('type', 'password');
  await page.locator('[name=username]').fill(username);
  await page.locator('[name=password]').fill(password);
  await page.locator('#access-submit').click();
  try {
    await expect(page.locator('#account-trigger')).toBeVisible({ timeout: 45_000 });
  } catch (error) {
    const url = new URL(page.url());
    console.error(JSON.stringify({ failedLogin: { origin: url.origin, path: url.pathname, queryKeys: [...url.searchParams.keys()], body: (await page.locator('body').innerText()).slice(0, 350) } }));
    throw error;
  }
  assert.equal(new URL(page.url()).origin, base.origin);
  assert.ok(!page.url().includes('code='), 'One-time login code removed from URL');
  await noAdminLinks(page);
}
async function snapshot(page) {
  return page.evaluate(async () => {
    const { pagesFetch } = await import('./admin/assets/pages-session.js');
    const response = await pagesFetch('/api/learner/progress');
    if (!response.ok) throw Error('Progress status ' + response.status);
    return response.json();
  });
}
async function grade(page, task, selector, key) {
  await page.locator(selector).click();
  await page.locator('.lab textarea').fill(task.solution.js);
  const synced = page.waitForResponse(response => response.url().endsWith('/api/learner/progress') &&
    response.request().method() === 'POST' && response.request().postDataJSON()?.scores?.some(score => score.key === key && score.value === 100));
  await page.locator('.run-button').click();
  assert.equal((await synced).status(), 200);
  await expect(page.locator(selector)).toContainText('100%');
}
try {
  first = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await first.newPage(); observe(page);
  let releaseScript;
  const scriptReady = new Promise(resolve => { releaseScript = resolve; });
  await page.route('**/assets/access.js', async route => { await scriptReady; await route.continue(); });
  await page.goto(new URL('#/javascript/01', base).href, { waitUntil: 'commit' });
  await expect(page.locator('#access-title')).toHaveText('Đăng nhập học viên', { timeout: 30_000 });
  await expect(page.locator('#access-submit')).toBeDisabled();
  await page.locator('[name=username]').fill(username);
  await page.locator('[name=password]').fill(password);
  const beforeReady = page.url();
  await page.locator('[name=password]').press('Enter');
  assert.equal(page.url(), beforeReady, 'Enter cannot submit a native form before the script is ready');
  releaseScript();
  await expect(page.locator('#access-submit')).toBeEnabled();
  await noAdminLinks(page);
  await page.locator('#access-mode-button').click();
  await page.locator('[name=displayName]').fill('QA kiểm thử đồng bộ');
  await page.locator('[name=username]').fill(username);
  await page.locator('[name=password]').fill(password);
  await page.locator('[name=confirmPassword]').fill(password + 'x');
  await page.locator('#access-submit').click();
  assert.ok(await page.locator('[name=confirmPassword]').evaluate(input => input.validity.customError));
  await page.locator('[name=confirmPassword]').fill(password);
  await page.locator('#access-submit').click();
  await expect(page.locator('#access-success')).toContainText('Đăng ký thành công', { timeout: 30_000 });
  await expect(page.locator('#access-title')).toHaveText('Đăng nhập học viên');
  assert.equal((await first.cookies()).filter(cookie => cookie.name.endsWith('wf_learner')).length, 0);
  await page.locator('[name=password]').fill(password + 'incorrect');
  await page.locator('#access-submit').click();
  await expect(page.locator('#access-error')).toBeVisible();
  await login(page);
  console.log('Online registration, password confirmation, explicit login and wrong-password rejection passed.');

  for (const id of ['01', '02', '03']) {
    await page.goto(new URL('#/javascript/' + id, base).href, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main h1')).toHaveText(course.lessons.find(lesson => lesson.id === id).title);
    await expect(page.locator('#guided-lab')).toBeVisible();
    await noAdminLinks(page);
    const tasks = practicesFor('javascript', id);
    for (const [index, task] of tasks.entries()) await grade(page, task, '[data-task="' + index + '"]', 'javascript/' + id + '/' + task.id + '/' + (task.revision ?? 1));
    const quiz = quizFor('javascript', id);
    const key = 'javascript/' + id + '/quiz';
    const synced = page.waitForResponse(response => response.url().endsWith('/api/learner/progress') && response.request().method() === 'POST' && response.request().postDataJSON()?.scores?.some(score => score.key === key));
    await page.locator('.quiz [name=choice][value="' + quiz.choices.indexOf(quiz.solution) + '"]').check();
    await page.locator('.quiz [type=submit]').click();
    assert.equal((await synced).status(), 200);
  }
  await page.goto(new URL('#/javascript/test/1', base).href, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.exam-form')).toBeVisible();
  const exam = examFor('javascript', '1');
  for (const [index, question] of exam.questions.entries()) {
    await page.locator('[data-question="' + index + '"]').click();
    await page.locator('.exam-question [name=answer][value="' + question.solution + '"]').check();
  }
  const quizSynced = page.waitForResponse(response => response.url().endsWith('/api/learner/progress') && response.request().method() === 'POST' && response.request().postDataJSON()?.scores?.some(score => score.key === 'javascript/test/1/quiz' && score.value === 20));
  await page.locator('.exam-submit').click();
  assert.equal((await quizSynced).status(), 200);
  for (const [index, task] of exam.tasks.entries()) await grade(page, task, '[data-exam-task="' + index + '"]', 'javascript/test/1/' + (index + 1));
  const expected = await snapshot(page);
  assert.equal(Object.keys(expected.scores).length, 15);
  assert.ok(activities.length >= 4 && activities.every(status => status === 200));
  console.log('Nine lesson exercises, three lesson quizzes, an exam quiz and two exam exercises persisted through the public API.');

  second = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobile = await second.newPage(); observe(mobile);
  await mobile.goto(base.href, { waitUntil: 'domcontentloaded' });
  await login(mobile);
  const remote = await snapshot(mobile);
  assert.deepEqual(remote.scores, expected.scores, 'Clean browser receives all server results');
  assert.equal(remote.user.id, expected.user.id);
  await mobile.goto(new URL('#/javascript/04', base).href, { waitUntil: 'domcontentloaded' });
  await expect(mobile.locator('#guided-lab')).toBeVisible();
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await mobile.locator('#account-trigger').click();
  await expect(mobile.locator('#account-name')).toContainText(username);
  await noAdminLinks(mobile);
  await mkdir(new URL('../test-results/', import.meta.url), { recursive: true });
  await mobile.screenshot({ path: fileURLToPath(new URL('../test-results/hosted-account-mobile.png', import.meta.url)), fullPage: true });
  await mobile.locator('#account-dialog .dialog-close').click();
  const denied = await mobile.evaluate(async () => {
    const { pagesFetch } = await import('./admin/assets/pages-session.js');
    return (await pagesFetch('/api/admin/dashboard')).status;
  });
  assert.equal(denied, 401);
  await mobile.reload({ waitUntil: 'domcontentloaded' });
  await expect(mobile.locator('#account-trigger')).toBeVisible({ timeout: 30_000 });
  assert.deepEqual((await snapshot(mobile)).scores, expected.scores);
  await mobile.locator('#account-trigger').click();
  await mobile.locator('#account-logout').click();
  await expect(mobile.locator('#access-title')).toHaveText('Đăng nhập học viên', { timeout: 30_000 });
  await noAdminLinks(mobile);
  await mobile.goto(base.href, { waitUntil: 'domcontentloaded' });
  await expect(mobile.locator('#access-title')).toHaveText('Đăng nhập học viên', { timeout: 30_000 });
  await page.locator('#account-trigger').click();
  await page.locator('#account-logout').click();
  await expect(page.locator('#access-title')).toHaveText('Đăng nhập học viên', { timeout: 30_000 });
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ site: base.href, testLearner: username, syncedScores: 15, activity: 'passed', independentBrowser: 'passed', reload: 'passed', logout: 'passed', learnerAdminAccess: denied, errors }));
} finally { await browser.close(); }
