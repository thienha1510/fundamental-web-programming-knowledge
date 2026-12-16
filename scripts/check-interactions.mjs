import { chromium, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { practicesFor } from '../site/practices.js';
import { examFor } from '../site/exams.js';

const listener = createServer();
await new Promise(r => listener.listen(0, '127.0.0.1', r));
const port = listener.address().port;
await new Promise(r => listener.close(r));
const root = fileURLToPath(new URL('../', import.meta.url));
const server = spawn(process.execPath, ['scripts/serve.mjs'], { cwd: root, env: { ...process.env, PORT: String(port) }, stdio: 'ignore', windowsHide: true });
const base = `http://127.0.0.1:${port}/fundamental-web-programming-knowledge/`;
let browser;
const errors = [];
async function open(page, course) {
  await page.goto(base + '#/' + course + '/01');
  await page.locator('.comparison').waitFor();
  await page.locator('[data-view="compare"]').click();
  await page.locator('.comparison-handle').scrollIntoViewIfNeeded();
}
async function drag(page, fraction, touch = false) {
  const handle = page.locator('.comparison-handle');
  await handle.scrollIntoViewIfNeeded();
  const h = await handle.boundingBox(), box = await page.locator('.comparison').boundingBox();
  const start = { x: h.x + h.width / 2, y: h.y + h.height / 2 };
  const end = { x: box.x + box.width * fraction, y: start.y };
  if (touch) {
    const session = await page.context().newCDPSession(page);
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] });
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{x:(start.x+end.x)/2,y:start.y}] });
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [end] });
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await session.detach();
  } else {
    await page.mouse.move(start.x, start.y); await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 8 }); await page.mouse.up();
  }
  const value = Number(await page.locator('.compare-control input').inputValue());
  assert.ok(Math.abs(value - Math.max(0, Math.min(100, fraction * 100))) <= 2, `Drag ${fraction}: ${value}`);
  await expect(handle).toHaveAttribute('aria-valuenow', String(value));
  if (!touch) { await page.mouse.move(box.x + box.width / 2, start.y); assert.equal(Number(await page.locator('.compare-control input').inputValue()), value); }
}
try {
  for (let i=0;i<40;i++) { try { if ((await fetch(base)).ok) break; } catch {} await new Promise(r=>setTimeout(r,100)); }
  browser = await chromium.launch({ headless: true });
  await mkdir(new URL('../test-results/',import.meta.url),{recursive:true});
  for (const touch of [false, true]) {
    const context = await browser.newContext(touch ? { viewport:{width:390,height:844}, isMobile:true, hasTouch:true } : {viewport:{width:1280,height:900}});
    const page = await context.newPage(); page.on('pageerror',e=>errors.push(e.message));
    for (const course of ['html-css','javascript','postgresql','nextjs']) {
      await open(page, course);
      await drag(page,.8,touch); await drag(page,.2,touch);
      if (!touch) {
        const handle=page.locator('.comparison-handle'); await handle.focus();
        await page.keyboard.press('Home'); await expect(handle).toHaveAttribute('aria-valuenow','0');
        await page.keyboard.press('End'); await expect(handle).toHaveAttribute('aria-valuenow','100');
        await page.keyboard.press('ArrowLeft'); await expect(handle).toHaveAttribute('aria-valuenow','99');
        await page.keyboard.press('Home'); await page.keyboard.press('PageUp'); await expect(handle).toHaveAttribute('aria-valuenow','10');
        await drag(page,1.2); await drag(page,-.2);
        // Pointer cancellation must not leave the comparison stuck in a drag.
        await page.locator('.compare-control input').fill('55'); await page.locator('.compare-control input').dispatchEvent('input');
      }
      await page.locator('.lab-expand').click(); await expect(page.locator('.lab-dialog')).toBeVisible();
      await drag(page,.7,touch);
      if(course==='javascript') await page.screenshot({path:fileURLToPath(new URL(`../test-results/comparison-${touch?'touch':'desktop'}.png`,import.meta.url))});
      await page.locator('.lab-close').click(); await expect(page.locator('.lab-dialog')).not.toBeVisible();
      await page.locator('[data-view="target"]').click(); await expect(page.locator('.comparison-handle')).not.toBeVisible();
      await page.locator('[data-view="actual"]').click(); await expect(page.locator('.comparison-handle')).not.toBeVisible();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await context.close();
    console.log(`${touch?'Touch':'Mouse/keyboard'}: visual, JS, SQL, structure, dialog and endpoints passed.`);
  }
  const context=await browser.newContext({viewport:{width:1280,height:900}});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'#/html-css/02');await expect(page.locator('#locked-title')).toBeVisible();
  await page.goto(base+'#/html-css/01');await page.locator('.practice-picker').waitFor();
  for(const [index,task] of practicesFor('html-css','01').entries()){
    await page.locator(`[data-task="${index}"]`).click();
    await page.locator('.lab textarea').fill(task.solution.html);
    await page.locator('.run-button').click();
    await expect(page.locator('.lab-score strong')).toHaveText('100%',{timeout:15000});
  }
  await expect(page.locator('.practice-count')).toHaveText('3/3 bài đạt');
  await page.goto(base+'#/html-css/02');await expect(page.locator('#guided-lab')).toBeVisible();
  await page.goto(base+'#/html-css/01');await expect(page.locator('.lab textarea')).toHaveValue(practicesFor('html-css','01')[0].solution.html);
  await page.locator('.lab textarea').fill('<p>Sai mẫu</p>');await page.locator('.run-button').click();
  await expect(page.locator('.lab-score strong')).not.toHaveText('100%');
  await page.reload();await expect(page.locator('.lab textarea')).toHaveValue('<p>Sai mẫu</p>');
  await expect(page.locator('.solution-button')).toBeVisible();
  await page.locator('.reset-button').click();await expect(page.locator('.lab textarea')).toHaveValue(practicesFor('html-css','01')[0].starter.html);
  await page.locator('[data-save="01"]').click();
  await page.locator('#theme-toggle').click();const theme=await page.locator('html').getAttribute('data-theme');
  await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
  assert.ok((await page.evaluate(()=>JSON.parse(localStorage.getItem('web-foundations-v1')))).saved.includes('html-css/01'));
  await page.keyboard.press('Control+k');await page.locator('#search-query').fill('closure');
  await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(page).toHaveURL(/javascript\/05/);
  // Unlock only prerequisites for testing exam navigation, submission and scoring.
  await page.evaluate(async()=>{
    const {practicesFor}=await import('./practices.js');const s=JSON.parse(localStorage.getItem('web-foundations-v1'));
    for(const id of ['01','02','03'])for(const t of practicesFor('html-css',id))s.labs[`html-css/${id}/${t.id}`]={best:100};
    localStorage.setItem('web-foundations-v1',JSON.stringify(s));
  });
  await page.goto(base+'#/html-css/test/1');await page.reload();await page.locator('.exam-submit').click();
  await expect(page.locator('.exam-quiz-message')).toContainText('đủ 20');
  const exam=examFor('html-css','1');
  for(const [index,q] of exam.questions.entries()){
    await page.locator(`[data-question="${index}"]`).click();
    await page.locator(`input[name="answer"][value="${q.solution}"]`).check();
  }
  await page.locator('.exam-submit').click();await expect(page.locator('.exam-quiz-message')).toContainText('20/20');
  for(const [index,task] of exam.tasks.entries()){
    await page.locator(`[data-exam-task="${index}"]`).click();await page.locator('.lab textarea').fill(task.solution.html);
    await page.locator('.run-button').click();await expect(page.locator('.lab-score strong')).toHaveText('100%');
  }
  await expect(page.locator('.exam-outcome')).toHaveText('Đã vượt qua bài kiểm tra.');
  await page.goto(base+'#/html-css/04');await expect(page.locator('#guided-lab')).toBeVisible();
  await page.goto(base+'#/html-css/test/1');await page.locator('.exam-retry').click();
  assert.equal(await page.locator('input[name="answer"]:checked').count(),0);
  await expect(page.locator('.exam-metric-score').first()).toHaveText('20/20');
  await context.close();
  const corrupt=await browser.newContext();await corrupt.addInitScript(()=>{if(window===top)localStorage.setItem('web-foundations-v1','{broken');});
  const clean=await corrupt.newPage();clean.on('pageerror',e=>errors.push(e.message));await clean.goto(base);await clean.locator('#course-lessons').waitFor();await corrupt.close();
  assert.deepEqual(errors,[]);
  console.log('Lesson gates, drafts, best score, reset, bookmarks, theme, search, exam retry and corrupted storage passed.');
}finally{await browser?.close();server.kill();}
