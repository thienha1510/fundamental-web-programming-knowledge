import express from "express";
import { randomUUID } from "node:crypto";
import { toNodeHandler, fromNodeHeaders } from "better-auth/node";
import { fileURLToPath } from "node:url";
import { auth } from "./lib/auth.js";
import { pool } from "./lib/db.js";
import * as tasks from "./lib/tasks.js";

export const app = express();
app.disable("x-powered-by");
app.use((req, res, next) => {
  req.id = randomUUID();
  res.set("X-Request-Id", req.id);
  const start = performance.now();
  res.on("finish", () =>
    console.log(
      JSON.stringify({
        requestId: req.id,
        method: req.method,
        status: res.statusCode,
        durationMs: Math.round(performance.now() - start),
      }),
    ),
  );
  next();
});
// Auth reads the raw request stream: mount it BEFORE express.json().
app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json({ limit: "32kb" }));
app.get("/health", (_req, res) => res.json({ ok: true }));
app.get("/ready", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ ready: true });
});
app.use("/api/tasks", async (req, res, next) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  if (!session) return res.status(401).json({ error: "Cần đăng nhập" });
  if (
    !["GET", "HEAD"].includes(req.method) &&
    req.headers.origin !== new URL(process.env.BETTER_AUTH_URL).origin
  ) {
    return res.status(403).json({ error: "Origin không được phép" });
  }
  req.user = session.user;
  next();
});
app.get("/api/tasks", async (req, res) => {
  const limit = Number(req.query.limit ?? 20),
    offset = Number(req.query.offset ?? 0);
  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 50 ||
    !Number.isInteger(offset) ||
    offset < 0 ||
    offset > 10000
  ) {
    return res.status(400).json({ error: "limit: 1–50; offset: 0–10000" });
  }
  res.json(await tasks.listTasks(req.user.id, limit, offset));
});
app.post("/api/tasks", async (req, res) => {
  const title = tasks.normalizeTitle(req.body?.title);
  if (!title) return res.status(400).json({ error: "Tiêu đề cần 2–80 ký tự" });
  const task = await tasks.createTask(req.user.id, title);
  res
    .status(201)
    .location("/api/tasks/" + task.id)
    .json(task);
});
app.use("/api/tasks/:id", (req, res, next) => {
  if (!tasks.validId(req.params.id))
    return res.status(400).json({ error: "ID không phải UUID" });
  next();
});
app.get("/api/tasks/:id", async (req, res) => {
  const task = await tasks.findTask(req.user.id, req.params.id);
  task ? res.json(task) : res.status(404).json({ error: "Không thấy việc" });
});
app.patch("/api/tasks/:id", async (req, res) => {
  const body = req.body;
  if (
    !body ||
    Array.isArray(body) ||
    typeof body !== "object" ||
    !Object.keys(body).length ||
    Object.keys(body).some((key) => !["title", "done"].includes(key)) ||
    ("done" in body && typeof body.done !== "boolean") ||
    ("title" in body && !tasks.normalizeTitle(body.title))
  ) {
    return res
      .status(400)
      .json({ error: "Chỉ nhận title hợp lệ và/hoặc done boolean" });
  }
  const patch = {
    ...body,
    ...("title" in body ? { title: tasks.normalizeTitle(body.title) } : {}),
  };
  const task = await tasks.updateTask(req.user.id, req.params.id, patch);
  task ? res.json(task) : res.status(404).json({ error: "Không thấy việc" });
});
app.delete("/api/tasks/:id", async (req, res) => {
  const deleted = await tasks.deleteTask(req.user.id, req.params.id);
  deleted
    ? res.status(204).end()
    : res.status(404).json({ error: "Không thấy việc" });
});
app.use(express.static(fileURLToPath(new URL("./public/", import.meta.url))));
app.use((_req, res) => res.status(404).json({ error: "Route không có" }));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed")
    return res.status(400).json({ error: "JSON không hợp lệ" });
  if (error.type === "entity.too.large")
    return res.status(413).json({ error: "Body quá lớn" });
  console.error(
    JSON.stringify({
      requestId: req.id,
      event: "request_error",
      code: error.code,
    }),
  );
  res.status(500).json({ error: "Lỗi máy chủ", requestId: req.id });
});
