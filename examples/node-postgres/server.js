import { app } from "./app.js";
import { pool } from "./lib/db.js";

const port = Number(process.env.PORT ?? 4000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw new Error("PORT ngoài phạm vi");
const server = app.listen(port, "127.0.0.1", () =>
  console.log(`Mở ${process.env.BETTER_AUTH_URL}`),
);
server.requestTimeout = 15000;
let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  const deadline = setTimeout(() => process.exit(1), 10000);
  deadline.unref();
  server.close(async () => {
    await pool.end();
    clearTimeout(deadline);
  });
}
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
