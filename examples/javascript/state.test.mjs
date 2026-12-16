import test from "node:test";
import assert from "node:assert/strict";
import { normalizeTitle, restoreTasks, toggleDone } from "./state.mjs";
test("Ranh giới title, dữ liệu hỏng và tham chiếu", () => {
  assert.equal(normalizeTitle(" CSS "), "CSS");
  assert.equal(normalizeTitle("A"), null);
  assert.equal(normalizeTitle("a".repeat(80)), "a".repeat(80));
  assert.equal(normalizeTitle("a".repeat(81)), null);
  assert.deepEqual(restoreTasks("{"), []);
  assert.deepEqual(restoreTasks("{}"), []);
  assert.deepEqual(
    restoreTasks('[null, {"id":"x","title":1,"done":false}]'),
    [],
  );
  const tasks = [{ id: "a", title: "CSS", done: false }];
  assert.equal(toggleDone(tasks, "a")[0].done, true);
  assert.equal(tasks[0].done, false);
});
