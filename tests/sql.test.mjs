import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { practicesFor } from '../site/practices.js';
import { examFor } from '../site/exams.js';
import { sqlMatch } from '../site/engines.js';
const seed = fs.readFileSync(new URL('../site/sql-worker.js', import.meta.url), 'utf8').match(/const seed = `([\s\S]*?)`;/)[1];
test('All PostgreSQL model solutions return the expected data from fresh seed', async () => {
  const tasks = ['postgresql', 'sql'].flatMap(course => [...Array.from({length:10},(_,i)=>String(i+1).padStart(2,'0')).flatMap(id=>practicesFor(course,id)), ...['1','2','3'].flatMap(id=>examFor(course,id).tasks)]);
  let count = 0;
  for (const task of tasks.filter(t=>t.kind==='sql')) {
    const db = new PGlite();
    try {
      await db.exec(seed);
      const results = await db.exec(task.solution.sql, { rowMode:'array' });
      const result = results.filter(r=>r.fields.length).at(-1);
      const actual = { columns:result?.fields.map(f=>f.name)??[], rows:result?.rows.map(row=>row.map(v=>typeof v==='bigint'?v.toString():v))??[], truncated:false };
      assert.equal(sqlMatch(actual,task.expected),100,task.title);
      count++;
    } finally { await db.close(); }
  }
  console.log('SQL model solutions:', count);
});
