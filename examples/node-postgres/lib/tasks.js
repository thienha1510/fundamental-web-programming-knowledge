import { randomUUID } from "node:crypto";
import { pool } from "./db.js";

export const validId = (value) =>
  typeof value === "string" &&
  /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(value);
export function normalizeTitle(raw) {
  if (typeof raw !== "string") return null;
  const title = raw.trim();
  const length = Array.from(title).length;
  return length >= 2 && length <= 80 ? title : null;
}
export async function listTasks(owner, limit = 20, offset = 0) {
  const { rows } = await pool.query(
    "SELECT id, title, done FROM tasks WHERE owner_id = $1 ORDER BY created_at DESC, id DESC LIMIT $2 OFFSET $3",
    [owner, limit, offset],
  );
  return rows;
}
export async function findTask(owner, id) {
  const { rows } = await pool.query(
    "SELECT id, title, done FROM tasks WHERE id = $1 AND owner_id = $2",
    [id, owner],
  );
  return rows[0] ?? null;
}
export async function createTask(owner, title) {
  const { rows } = await pool.query(
    "INSERT INTO tasks(id, owner_id, title) VALUES($1,$2,$3) RETURNING id,title,done",
    [randomUUID(), owner, title],
  );
  return rows[0];
}
export async function updateTask(owner, id, patch) {
  const { rows } = await pool.query(
    "UPDATE tasks SET title = COALESCE($3, title), done = COALESCE($4, done) WHERE id = $1 AND owner_id = $2 RETURNING id,title,done",
    [id, owner, patch.title ?? null, patch.done ?? null],
  );
  return rows[0] ?? null;
}
export async function deleteTask(owner, id) {
  const result = await pool.query(
    "DELETE FROM tasks WHERE id = $1 AND owner_id = $2",
    [id, owner],
  );
  return result.rowCount > 0;
}
