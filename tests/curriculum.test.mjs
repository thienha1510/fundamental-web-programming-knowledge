import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { unzipSync, strFromU8 } from 'fflate';
import { courses } from '../site/curriculum.js';
import { projectFiles } from '../site/vendor/project-files.js';
import { projects } from '../site/study-resources.js';
import { practicesFor } from '../site/practices.js';
import { inspectStructure } from '../site/engines.js';
import { examFor } from '../site/exams.js';
const AsyncFunction = Object.getPrototypeOf(async function() {}).constructor;
const canonical = value => JSON.stringify(value, (_, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b))) : item);
test('All 90 lessons have machine practice, an observable outcome, five self-checks and valid source paths', () => {
  assert.equal(courses.flatMap(c => c.lessons).length, 90);
  for (const c of courses) for (const l of c.lessons) {
    assert.equal(l.exercises.length, 5, c.id + '/' + l.id);
    assert.equal(practicesFor(c.id, l.id).length, 3);
    assert.ok(l.sections.some(s => s.id === 'guided-lab'));
    const ids = l.sections.map((s,i) => s.id ?? 'part-' + i);
    assert.equal(new Set(ids).size, ids.length);
    for (const block of l.sections.flatMap(s => s.blocks)) {
      if (block.type === 'project-code') assert.equal(typeof projectFiles[block.project]?.[block.path], 'string', block.path);
      if (block.type === 'study-links') for(const item of block.items) assert.ok(fs.existsSync(new URL('../site/' + item.href, import.meta.url)), item.href);
    }
  }
});
test('Archives are self-contained and exclude secrets/build output/dependencies', () => {
  for (const project of Object.values(projects)) {
    const archive = unzipSync(fs.readFileSync(new URL('../site/downloads/' + project.id + '.zip', import.meta.url)));
    const paths = Object.keys(archive);
    assert.ok(paths.includes(project.id + '/README.md'));
    assert.ok(!paths.some(p => /(?:node_modules|\.next|\/\.env(?:\.|$))/.test(p) && !p.endsWith('/.env.example')));
    for (const path of paths) assert.equal(strFromU8(archive[path]), fs.readFileSync(new URL('../examples/' + path, import.meta.url), 'utf8'), path);
    if (['next-study','node-postgres'].includes(project.id)) {
      assert.ok(paths.includes(project.id + '/package-lock.json'));
      assert.ok(strFromU8(archive[project.id + '/.env.example']).includes('postgresql://postgres:CHANGE_ME'));
    }
  }
});
test('All JS practice and exam model solutions satisfy their behavioral cases', async () => {
  let count = 0;
  for (const c of courses) for (const task of [...c.lessons.flatMap(l => practicesFor(c.id, l.id)), ...['1','2','3'].flatMap(level => examFor(c.id,level).tasks)]) {
    if (task.kind !== 'js') continue;
    for (const tc of task.tests) {
      const actual = await new AsyncFunction('"use strict";\n' + task.solution.js + '\nreturn (' + tc.expression + ');')();
      assert.equal(canonical(actual), canonical(tc.expected), task.title + ': ' + tc.expression);
      count++;
    }
  }
  console.log('Behavioral JS cases:', count);
});

test('The new tracks have 20 distinct questions and two scored tasks at each level', () => {
  for (const course of ['csharp', 'cpp', 'java', 'sql']) {
    const questions = new Set();
    for (const level of ['1', '2', '3']) {
      const exam = examFor(course, level);
      assert.equal(exam.questions.length, 20);
      assert.deepEqual(exam.tasks.map(task => task.minimum), [95, 90]);
      for (const question of exam.questions) {
        assert.equal(new Set(question.choices).size, 3);
        assert.ok(question.choices.every(Boolean));
        questions.add(question.prompt);
      }
    }
    assert.equal(questions.size, 60, course);
  }
});
test('Native templates cannot pass and reference code meets the visible checklist', () => {
  for (const course of courses.filter(c => ['csharp', 'cpp', 'java'].includes(c.id))) {
    const tasks = [...course.lessons.flatMap(l => practicesFor(course.id, l.id)),
      ...['1', '2', '3'].flatMap(level => examFor(course.id, level).tasks)];
    for (const task of tasks) {
      assert.ok(task.native.cli && task.native.expected, task.title);
      assert.ok(inspectStructure(task.solution.js, task).every(result => result.passed), task.title);
      assert.ok(inspectStructure(task.starter.js, task).some(result => !result.passed), task.title);
    }
  }
});
