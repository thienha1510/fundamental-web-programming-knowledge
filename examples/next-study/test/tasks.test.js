import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { auth } from "../lib/auth.js";
import { pool } from "../lib/db.js";
import * as tasks from "../lib/tasks.js";
if (!new URL(process.env.DATABASE_URL).pathname.endsWith("_test"))
  throw new Error("Chỉ chạy trên database kết thúc _test");
test("Dữ liệu riêng, validation và CRUD PostgreSQL", async (t) => {
  const ids = [];
  t.after(async () => {
    if (ids.length)
      await pool.query('DELETE FROM "user" WHERE id = ANY($1::text[])', [ids]);
    await pool.end();
  });
  async function register() {
    const result = await auth.api.signUpEmail({
      body: {
        name: "Test",
        email: randomUUID() + "@example.test",
        password: "Example-learning-123!",
      },
    });
    ids.push(result.user.id);
    return result.user.id;
  }
  assert.equal(tasks.normalizeTitle(" "), null);
  assert.equal(tasks.normalizeTitle("a".repeat(81)), null);
  assert.equal(tasks.normalizeTitle("😀"), null);
  assert.equal(tasks.normalizeTitle("😀😀"), "😀😀");
  const alice = await register(),
    bob = await register();
  const task = await tasks.createTask(alice, "Ôn Next.js");
  assert.equal((await tasks.listTasks(alice)).length, 1);
  assert.equal((await tasks.listTasks(bob)).length, 0);
  assert.equal(await tasks.findTask(bob, task.id), null);
  assert.equal(await tasks.updateTask(bob, task.id, { done: true }), null);
  assert.equal(await tasks.deleteTask(bob, task.id), false);
  assert.equal(
    (await tasks.updateTask(alice, task.id, { done: true })).done,
    true,
  );
  assert.equal(
    (await tasks.updateTask(alice, task.id, { done: false })).done,
    false,
  );
  assert.equal(await tasks.deleteTask(alice, task.id), true);
  assert.equal(await tasks.findTask(alice, task.id), null);
});
