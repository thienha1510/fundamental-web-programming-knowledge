import EmbeddedPostgres from 'embedded-postgres';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const root = fileURLToPath(new URL('../', import.meta.url));
const npm = process.env.npm_execpath;
if (!npm) throw new Error('Chạy bằng npm run test:projects');
async function freePort() {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  await new Promise(resolve => server.close(resolve));
  return port;
}
function launch(args, cwd, env = {}) {
  const child = spawn(process.execPath, args, { cwd, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
  let output = '';
  child.stdout.on('data', chunk => { output += chunk; });
  child.stderr.on('data', chunk => { output += chunk; });
  const done = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('exit', code => code === 0 ? resolve(output) : reject(new Error(`Lệnh ${args.slice(-2).join(' ')} thoát ${code}\n${output.slice(-6000)}`)));
  });
  // Prevent an early server exit becoming an unhandled rejection before readiness.
  done.catch(() => {});
  return { child, done, output: () => output };
}
function executable(file, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(file, args, { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', chunk => { output += chunk; }); child.stderr.on('data', chunk => { output += chunk; });
    child.once('error', reject); child.once('exit', code => code === 0 ? resolve(output) : reject(new Error(output)));
  });
}
async function run(args, cwd, env) { return launch(args, cwd, env).done; }
async function ready(url, process) {
  for (let i = 0; i < 180; i++) {
    if (process.child.exitCode !== null) throw new Error(process.output());
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  throw new Error('Không sẵn sàng: ' + url + '\n' + process.output());
}
const testRoot = resolve(root, 'test-results');
const directory = resolve(testRoot, 'postgres-' + Date.now());
if (!directory.startsWith(testRoot + (process.platform === 'win32' ? '\\' : '/'))) throw new Error('DB phải nằm trong test-results');
await mkdir(directory, { recursive: true });
const port = await freePort();
const password = randomBytes(24).toString('hex');
const secret = randomBytes(32).toString('hex');
const pg = new EmbeddedPostgres({ databaseDir: directory, user: 'postgres', password, port, persistent: true, createPostgresUser: false,
  initdbFlags: ['--encoding=UTF8', '--locale=C'], onLog() {}, onError(message) { process.stderr.write(String(message)); } });
let browser;
const servers = [];
const platform = process.platform === 'win32' ? 'windows' : process.platform;
const { pg_ctl: pgCtl } = await import('@embedded-postgres/' + platform + '-' + process.arch);
let databaseStarted = false;
async function createDatabase(name) {
  if (!/^[a-z_]+$/.test(name)) throw new Error('Tên database kiểm thử không hợp lệ');
  const client = pg.getPgClient(); await client.connect();
  try { await client.query('CREATE DATABASE ' + name); } finally { await client.end(); }
}
try {
  await pg.initialise();
  // pg_ctl redirects server output to a file and shuts down every PG 18 worker cleanly.
  // This avoids an inherited stdio handle from the Windows io_worker keeping Node alive.
  await executable(pgCtl, ['-D', directory, '-l', resolve(directory, 'postgres.log'), '-o', `-p ${port} -h 127.0.0.1`, '-w', 'start']);
  databaseStarted = true;
  console.log('PostgreSQL thật đã chạy trong thư mục test riêng.');
  await createDatabase('web_study_test');
  const a = pg.getPgClient('web_study_test'), b = pg.getPgClient('web_study_test');
  await a.connect(); await b.connect();
  try {
    for (const file of ['001_schema.sql', '002_seed.sql', '003_performance.sql']) {
      await a.query(await readFile(resolve(root, 'examples/postgresql', file), 'utf8'));
    }
    assert.equal((await a.query('SELECT count(*)::int AS n FROM performance_lab.events')).rows[0].n, 100000);
    assert.notEqual((await a.query('SELECT pg_backend_pid() AS pid')).rows[0].pid, (await b.query('SELECT pg_backend_pid() AS pid')).rows[0].pid);
    await a.query('BEGIN'); await a.query('UPDATE enrollments SET score=90 WHERE student_id=1 AND course_id=1');
    assert.equal((await b.query('SELECT score FROM enrollments WHERE student_id=1 AND course_id=1')).rows[0].score, '82.00');
    await b.query('BEGIN'); await b.query("SET LOCAL lock_timeout='100ms'");
    await assert.rejects(b.query('UPDATE enrollments SET score=95 WHERE student_id=1 AND course_id=1'), error=>error.code==='55P03');
    await b.query('ROLLBACK'); await a.query('ROLLBACK');
    await a.query('CREATE ROLE review_reader NOLOGIN');
    await a.query('GRANT USAGE ON SCHEMA public TO review_reader');
    await a.query('GRANT SELECT ON students,courses,enrollments TO review_reader');
    await a.query('SET ROLE review_reader');
    assert.equal((await a.query('SELECT count(*)::int AS n FROM students')).rows[0].n, 3);
    await assert.rejects(a.query("INSERT INTO students(name,email) VALUES('Test','test@example.test')"), error=>error.code==='42501');
    await a.query('RESET ROLE');
    console.log('SQL server: seed, 100.000 hàng, hai kết nối/khóa và role chỉ đọc đạt.');
  } finally { await a.end(); await b.end(); }
  for (const project of ['node-postgres', 'next-study']) {
    const database = project === 'node-postgres' ? 'study_api_test' : 'study_next_test';
    await createDatabase(database);
    const origin = `http://localhost:${await freePort()}`;
    const env = { DATABASE_URL: `postgresql://postgres:${password}@localhost:${port}/${database}`, BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: origin, NEXT_TELEMETRY_DISABLED: '1' };
    const cwd = resolve(root, 'examples', project);
    await run(['migrate.js'], cwd, env);
    await run(['migrate.js'], cwd, env); // Repeatability of migrations.
    await run(['--test', project === 'node-postgres' ? 'test/api.test.js' : 'test/tasks.test.js'], cwd, env);
    console.log(project + ': migration chạy hai lần và test PostgreSQL đạt.');
    let server;
    if (project === 'next-study') {
      const catalogPort = await freePort();
      const catalog = launch(['catalog-server.mjs'], cwd, { CATALOG_PORT: String(catalogPort) });
      servers.push(catalog);
      env.CATALOG_URL = `http://localhost:${catalogPort}/lessons`;
      await ready(env.CATALOG_URL, catalog);
      const output = await run([npm, 'run', 'build'], cwd, env);
      console.log('Next.js production build đạt.');
      server = launch(['node_modules/next/dist/bin/next', 'start', '--port', new URL(origin).port], cwd, env);
    } else server = launch(['server.js'], cwd, { ...env, PORT: new URL(origin).port });
    servers.push(server);
    await ready(origin + (project === 'node-postgres' ? '/health' : '/'), server);
    browser ??= await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const email = randomBytes(8).toString('hex') + '@example.test';
    await page.goto(origin + (project === 'next-study' ? '/tasks' : '/'));
    if (project === 'next-study') await page.waitForURL('**/login');
    await page.getByLabel('Email', { exact: true }).fill(email);
    await page.getByLabel('Mật khẩu (ít nhất 12 ký tự)').fill('Example-learning-123!');
    await page.getByRole('button', { name: 'Đăng ký', exact: true }).click();
    if (project === 'next-study') await page.waitForURL('**/tasks');
    const title = page.getByLabel(project === 'next-study' ? 'Việc cần học' : 'Việc cần học', { exact: true });
    await title.fill('Ôn kiểm thử');
    await page.getByRole('button', { name: 'Thêm việc', exact: true }).click();
    if (project === 'next-study') await page.getByText('Đã thêm việc học.').waitFor();
    else await page.getByText('Ôn kiểm thử', { exact: false }).waitFor().catch(async error => {
      console.error('UI status:', await page.locator('#status').textContent());
      console.error('UI errors:', errors); console.error('Server:', server.output()); throw error;
    });
    await page.reload();
    if (project === 'next-study') await page.getByLabel('Tiêu đề', { exact: true }).waitFor();
    else await page.getByText('Ôn kiểm thử', { exact: false }).waitFor();
    // Persistence is checked after restarting the actual server too.
    server.child.kill(); await server.done.catch(() => {});
    server = project === 'next-study' ? launch(['node_modules/next/dist/bin/next', 'start', '--port', new URL(origin).port], cwd, env)
      : launch(['server.js'], cwd, { ...env, PORT: new URL(origin).port });
    servers.push(server); await ready(origin + '/', server);
    await page.reload();
    if (project === 'next-study') await page.getByLabel('Tiêu đề', { exact: true }).waitFor();
    else await page.getByText('Ôn kiểm thử', { exact: false }).waitFor();
    await page.getByRole('button', { name: 'Đăng xuất', exact: true }).click();
    if (project === 'next-study') { await page.waitForURL('**/login'); await page.goto(origin + '/tasks'); await page.waitForURL('**/login'); }
    else await page.getByText('Đã đăng xuất.', { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Không tràn ngang 390px');
    if (project === 'next-study') {
      await page.goto(origin + '/lessons/html'); await page.getByRole('heading', { name: 'HTML ngữ nghĩa' }).waitFor();
      await page.goto(origin + '/lessons/missing'); await page.getByRole('heading', { name: 'Không tìm thấy bài' }).waitFor();
    }
    await context.close(); console.log(project + ': UI, session, reload/restart, đăng xuất và 390px đạt.');
    server.child.kill(); await server.done.catch(() => {});
  }
  for (const project of ['html-css', 'javascript']) {
    const origin = `http://localhost:${await freePort()}`;
    const server = launch(['server.mjs'], resolve(root,'examples',project), {PORT:new URL(origin).port});
    servers.push(server); await ready(origin,server);
    const context = await browser.newContext({viewport:{width:360,height:840}});
    const page = await context.newPage(); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
    await page.goto(origin);
    if(project==='html-css') {
      await page.getByLabel('Email',{exact:true}).fill('learner@example.test');
      await page.getByLabel('Nội dung',{exact:true}).fill('Nội dung thử');
      await page.getByRole('button',{name:'Thử gửi'}).click();
      await page.waitForURL('**/?email=*');
      await page.getByRole('link',{name:'Giới thiệu',exact:true}).click();
      await page.getByRole('heading',{name:'Quá trình học'}).waitFor();
    } else {
      await page.getByLabel('Việc cần làm (2–80 ký tự)').fill('Ôn DOM');
      await page.getByRole('button',{name:'Thêm',exact:true}).click();
      await page.getByRole('button',{name:'Đổi trạng thái'}).click();
      await page.getByLabel('Hiển thị').selectOption('done');
      await page.getByText('✓ Ôn DOM').waitFor();
      await page.reload(); await page.getByText('✓ Ôn DOM').waitFor();
      await page.getByLabel('Tên bài học').fill('CSS'); await page.getByText('CSS Grid',{exact:true}).waitFor();
      await page.evaluate(()=>localStorage.setItem('study.tasks.v2','{broken'));
      await page.reload(); await page.getByText('Không có việc ở bộ lọc này.').waitFor();
    }
    assert.deepEqual(errors,[]);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await context.close(); server.child.kill(); await server.done.catch(()=>{});
    console.log(project+': UI thật, form/DOM và 360px đạt.');
  }
} finally {
  for (const server of servers) if (server.child.exitCode === null) server.child.kill();
  await browser?.close();
  if (databaseStarted) await executable(pgCtl, ['-D', directory, '-m', 'fast', '-w', 'stop']);
}
