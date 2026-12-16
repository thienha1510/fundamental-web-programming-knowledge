import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { courses } from '../site/curriculum.js';
import { practicesFor } from '../site/practices.js';

const listener = createServer();
await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));
const port=listener.address().port;
await new Promise(resolve=>listener.close(resolve));
const root=fileURLToPath(new URL('../',import.meta.url));
const server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:'ignore',windowsHide:true});
const base=`http://127.0.0.1:${port}/fundamental-web-programming-knowledge/`;
let browser;
try {
  for(let i=0;i<30;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:1280,height:900},permissions:['clipboard-read','clipboard-write']});
  const labs={},exams={};
  for(const c of courses){
    for(const l of c.lessons)for(const task of practicesFor(c.id,l.id))labs[c.id+'/'+l.id+'/'+task.id]={best:100,revision:task.revision??1};
    for(const level of ['1','2','3'])exams[c.id+'/'+level]={quizBest:20,tasks:[{best:100},{best:100}]};
  }
  await context.addInitScript(profile=>{ if(window===top) localStorage.setItem('web-foundations-v1',JSON.stringify(profile)); },{labs,exams});
  const page=await context.newPage();
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);
  await page.locator('#course-lessons').waitFor();
  for(const course of courses){
    await page.goto(base+'#/'+course.id);await page.locator('#course-lessons').waitFor();await expectFooter(page);
  }
  for(const course of courses)for(const lesson of course.lessons){
    await page.goto(base+'#/'+course.id+'/'+lesson.id);
    await page.locator('#guided-lab').waitFor();
    await expectFooter(page);
    assert.equal(await page.locator('.book-exercises li').count(),5);
    assert.equal(await page.locator('a[download], a[href*="downloads/"]').count(),0);
    assert.equal(await page.locator('.project-source').count(),lesson.sections.flatMap(s=>s.blocks).filter(b=>b.type==='project-code').length);
    for (let i=0;i<3;i++) {
      await page.locator(`[data-task="${i}"]`).click();
      await expectPractice(page);
    }
  }
  console.log('50 bài / 150 bài thực hành: chuyển bài, khung mã, so sánh và tệp nguồn hiển thị đúng.');
  await page.setViewportSize({width:360,height:900});
  for(const course of courses)for(const level of ['1','2','3']) {
    await page.goto(base+'#/'+course.id+'/test/'+level);
    await page.locator('.exam-form').waitFor();
    await expectFooter(page);
    assert.equal(await page.locator('[data-question]').count(),20);
    for(let i=0;i<2;i++) {
      await page.locator(`[data-exam-task="${i}"]`).click();
      await expectPractice(page);
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Tràn đề thi '+course.id+'/'+level);
  }
  console.log('15 đề thi / 30 bài thực hành: UI điện thoại, chuyển câu và chuyển bài đạt.');
  const summary=await page.evaluate(async()=>{
    const {courses}=await import('./curriculum.js');
    const {practicesFor}=await import('./practices.js');
    const {examFor}=await import('./exams.js');
    const {inspectStructure,drawArt,visualMatch,runJavaScript,runPostgres,sqlMatch}=await import('./engines.js');
    let structures=0,visuals=0,jsCases=0;
    for(const c of courses)for(const t of [...c.lessons.flatMap(l=>practicesFor(c.id,l.id)),...['1','2','3'].flatMap(l=>examFor(c.id,l).tasks)]){
      if(t.kind==='structure'){
        const result=inspectStructure(Object.values(t.solution)[0],t);
        if(result.some(r=>!r.passed))throw Error(t.title+': '+JSON.stringify(result)); structures++;
      }
      if(t.kind==='visual'){
        const a=document.createElement('canvas'),b=document.createElement('canvas');
        await drawArt(a,t.solution.html,t.solution.css,t.width); await drawArt(b,t.solution.html,t.solution.css,t.width);
        if(visualMatch(a,b)!==100)throw Error(t.title);
        if(t.markupChecks && inspectStructure(t.solution.html,{format:'html',checks:t.markupChecks}).some(r=>!r.passed))throw Error('Semantics: '+t.title);
        visuals++;
      }
      if(t.kind==='js') {
        const results=await runJavaScript(t.solution.js,t.tests);
        if(results.some(r=>!r.passed))throw Error(t.title+': '+JSON.stringify(results.filter(r=>!r.passed)));
        jsCases+=results.length;
      }
    }
    const task=practicesFor('nextjs','06')[2];
    if((await runJavaScript(task.solution.js,task.tests)).some(r=>!r.passed))throw Error('Loader browser');
    const sql=practicesFor('postgresql','03')[0];
    if(sqlMatch(await runPostgres(sql.solution.sql),sql.expected)!==100)throw Error('PGlite browser');
    const form=practicesFor('html-css','03')[1];
    if(inspectStructure(form.solution.html.replace(' required',''),{format:'html',checks:form.markupChecks}).every(r=>r.passed))throw Error('Required không được chấm');
    return {structures,visuals,jsCases,loaderCases:task.tests.length};
  });
  console.log('Browser graders:',summary);
  await mkdir(new URL('../test-results/screenshots/',import.meta.url),{recursive:true});
  for(const width of [360,768,1280]){
    await page.setViewportSize({width,height:900});
    for(const theme of ['light','dark']){
      await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;},theme);
      await page.goto(base+'#/nextjs'); await page.locator('#course-lessons').waitFor();
      assert.equal(await page.locator('.project-kit, a[download]').count(), 0);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Tràn trang dự án '+width);
      await page.screenshot({path:new URL(`../test-results/screenshots/course-${width}-${theme}.png`,import.meta.url).pathname.slice(process.platform==='win32'?1:0)});
      await page.goto(base+'#/nextjs/07');await page.locator('#guided-lab').waitFor();
      await page.locator('#guided-lab details').first().locator('summary').click();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Tràn mã nguồn '+width);
      await page.screenshot({path:new URL(`../test-results/screenshots/lesson-${width}-${theme}.png`,import.meta.url).pathname.slice(process.platform==='win32'?1:0)});
    }
  }
  // Exercise the actual beginner gate using npm.cmd, rather than only calling its helper.
  await page.goto(base+'#/nextjs/01');await page.getByRole('button',{name:/Dễ/}).first().click();
  await page.locator('.lab textarea').fill('node --version\nnpm.cmd --version');
  await page.locator('.run-button').click();
  await page.locator('.lab-status').filter({hasText:/2\/2/}).waitFor();
  assert.deepEqual(errors,[]);
  console.log('360/768/1280px, light/dark, nguồn mở rộng và npm.cmd trên UI đạt.');
  await context.close();
  const lockedContext=await browser.newContext();
  const lockedPage=await lockedContext.newPage();
  for(const route of ['html-css/02','html-css/test/1']){
    await lockedPage.goto(base+'#/'+route);await lockedPage.locator('#locked-title').waitFor();await expectFooter(lockedPage);
  }
  await lockedContext.close();
  console.log('Footer: 5 giáo trình, 50 bài học, 15 đề thi và trang đang khóa đều hiển thị đúng một footer chung.');
} finally {await browser?.close();server.kill();}

async function expectPractice(page) {
  assert.equal(await page.locator('.lab textarea').count(),1);
  await page.locator('[data-view="compare"]').click();
  assert.equal(await page.locator('.comparison-handle:visible').count(),1);
}

async function expectFooter(page) {
  const adminLinks = await page.locator('a[href]').evaluateAll(links => links
    .map(link => new URL(link.href))
    .filter(url => url.origin === location.origin && /(?:^|\/)(?:admin|dashboard)(?:\/|\.|$)/i.test(url.pathname))
    .map(url => url.href));
  assert.deepEqual(adminLinks, [], 'Cổng học viên không được liên kết đến trang quản trị.');
  const footer=page.locator('footer.site-foot');
  assert.equal(await footer.count(),1);
  assert.equal(await page.locator('#main .site-foot').count(),0);
  assert.ok((await footer.innerText()).includes('Người thực hiện: Nguyễn Thiên Hà - VNGGames'));
  assert.ok(await footer.isVisible());
}
