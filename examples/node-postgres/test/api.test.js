import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { app } from "../app.js";
import { pool } from "../lib/db.js";

if (!new URL(process.env.DATABASE_URL).pathname.endsWith("_test"))
  throw new Error("Chỉ chạy trên database có tên kết thúc _test");
test("HTTP thật: session, CRUD, validation và quyền sở hữu", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  const users = [];
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    if (users.length)
      await pool.query('DELETE FROM "user" WHERE id = ANY($1::text[])', [
        users,
      ]);
    await pool.end();
  });
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  async function request(path, method = "GET", body, cookie) {
    return fetch(base + path, {
      method,
      headers: {
        Origin: process.env.BETTER_AUTH_URL,
        "Content-Type": "application/json",
        ...(cookie ? { Cookie: cookie } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  }
  async function register() {
    const response = await request("/api/auth/sign-up/email", "POST", {
      name: "Test",
      email: randomUUID() + "@example.test",
      password: "Example-learning-123!",
    });
    assert.equal(response.status, 200);
    users.push((await response.json()).user.id);
    return response.headers
      .getSetCookie()
      .map((c) => c.split(";")[0])
      .join("; ");
  }
  assert.equal((await request("/health")).status, 200);
  assert.equal((await request("/ready")).status, 200);
  assert.equal((await request("/api/tasks")).status, 401);
  const alice = await register(),
    bob = await register();
  assert.equal(
    (await request("/api/tasks", "POST", { title: " " }, alice)).status,
    400,
  );
  const created = await request(
    "/api/tasks",
    "POST",
    { title: " CSS " },
    alice,
  );
  assert.equal(created.status, 201);
  const task = await created.json();
  assert.equal(task.title, "CSS");
  assert.equal(task.done, false);
  assert.equal((await request('/api/tasks', 'POST', {title:'😀'}, alice)).status, 400);
  const path = "/api/tasks/" + task.id;
  for (const method of ["GET", "PATCH", "DELETE"])
    assert.equal(
      (
        await request(
          path,
          method,
          method === "PATCH" ? { done: true } : undefined,
          bob,
        )
      ).status,
      404,
    );
  assert.equal(
    (await request(path, "PATCH", { done: "false" }, alice)).status,
    400,
  );
  assert.equal(
    (await request(path, "PATCH", { done: true }, alice)).status,
    200,
  );
  assert.equal(
    (await (await request(path, "PATCH", { done: false }, alice)).json()).done,
    false,
  );
  assert.equal(
    (await request("/api/tasks?limit=0", "GET", undefined, alice)).status,
    400,
  );
  assert.equal(
    (await (await request("/api/tasks", "GET", undefined, bob)).json()).length,
    0,
  );
  const badJson = await fetch(base + "/api/tasks", {
    method: "POST",
    headers: {
      Origin: process.env.BETTER_AUTH_URL,
      Cookie: alice,
      "Content-Type": "application/json",
    },
    body: "{",
  });
  assert.equal(badJson.status, 400);
  const badOrigin = await fetch(base + path, {
    method: "DELETE",
    headers: { Cookie: alice, Origin: "https://untrusted.example" },
  });
  assert.equal(badOrigin.status, 403);
  assert.equal((await request(path, "DELETE", undefined, alice)).status, 204);
  assert.equal((await request(path, "GET", undefined, alice)).status, 404);
  assert.equal(
    (await request("/api/auth/sign-out", "POST", {}, alice)).status,
    200,
  );
  assert.equal(
    (await request("/api/tasks", "GET", undefined, alice)).status,
    401,
  );
});
