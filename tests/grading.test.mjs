import test from 'node:test';
import assert from 'node:assert/strict';
import { practicesFor } from '../site/practices.js';
import { examFor } from '../site/exams.js';
import { inspectStructure } from '../site/engines.js';
import { courses } from '../site/curriculum.js';
import { semanticChecks } from '../site/semantic-checks.js';
const passed = (task, source) => inspectStructure(source, task).every(check => check.passed);
test('Windows launchers, CRLF and version flags do not block lesson 01', () => {
  for (const course of ['nextjs', 'nodejs']) assert.ok(passed(practicesFor(course, '01')[0], 'node --version\r\nnpm.cmd --version\r\n'));
  const task = practicesFor('nextjs', '01')[1];
  assert.ok(passed(task, 'npx.cmd create-next-app@16 learn-web --use-npm\r\ncd learn-web\r\nnpm.cmd run dev'));
  assert.ok(!passed(task, 'npx create-next-app@latest learn-web\ncd learn-web\nnpm run dev'));
  assert.ok(passed(task, 'npx.cmd create-next-app@16 --use-npm learn-web\ncd learn-web\nnpm.cmd run dev'));
  const sql = practicesFor('postgresql', '01')[1];
  assert.ok(passed(sql, '& "C:\\Program Files\\PostgreSQL\\18\\bin\\psql.exe" -d postgres -U postgres -p 5432 -h localhost'));
});
test('Equivalent JSX props, object destructuring and comments before directive', () => {
  const task = practicesFor('nextjs', '05')[2];
  assert.ok(passed(task, task.solution.js.replace('{id, title}', '{title, id}').replace('<Bookmark id={id} title={title} />', '<Bookmark title={title} id={id} />')));
  const client = practicesFor('nextjs', '05')[0];
  assert.ok(passed(client, '// module comment\n' + client.solution.js));
  const image = practicesFor('nextjs', '08')[1];
  assert.ok(passed(image, image.solution.js.replace('<Image src="/grid.webp" alt="Lưới CSS" width={480} height={280} />', '<Image height={280} width={480} alt={"Lưới CSS"} src="/grid.webp" />')));
});
test('Invalid syntax, fake strings, wrong data and unused JSX do not pass', () => {
  const task = practicesFor('nextjs', '05')[2];
  assert.ok(!passed(task, task.solution.js + '\n@@@'));
  assert.ok(!passed(task, 'const example = ' + JSON.stringify(task.solution.js) + ';'));
  assert.ok(!passed(task, task.solution.js.replace('title={title}', 'title={id}')));
  assert.ok(!passed(task, task.solution.js.replace('return <Bookmark', 'const unused = <Bookmark')));
  assert.ok(!passed(practicesFor('nextjs', '05')[0], 'function demo(){"use client";}\nimport {useState} from "react";'));
});
test('Node imports and returned object keys may be reordered', () => {
  const stream = practicesFor('nodejs', '03')[2];
  assert.ok(passed(stream, stream.solution.js.replace('createReadStream, createWriteStream', 'createWriteStream, createReadStream')));
  const config = practicesFor('nodejs', '02')[2];
  assert.ok(passed(config, config.solution.js.replace('{text, port:getPort(rawPort)}', '{port:getPort(rawPort), text}')));
  const order = practicesFor('nodejs', '05')[1];
  assert.ok(!passed(order, 'app.use("/api", router);\napp.use(express.json());'));
});
test('Every JS structure solution has semantic criteria and rejects broken syntax', () => {
  let checked = 0;
  for (const course of courses) for (const task of [...course.lessons.flatMap(l => practicesFor(course.id, l.id)), ...['1','2','3'].flatMap(level => examFor(course.id, level).tasks)]) {
    if (task.kind !== 'structure' || !/\.(?:[cm]?js|jsx)$/.test(task.filename ?? '')) continue;
    checked++;
    assert.ok(semanticChecks[task.title], task.title);
    assert.equal(semanticChecks[task.title].length, task.checks.length, task.title);
    assert.ok(passed(task, task.solution.js), task.title);
    assert.ok(!passed(task, task.solution.js + '\n@@@'), task.title);
  }
  assert.ok(checked >= 20);
});
