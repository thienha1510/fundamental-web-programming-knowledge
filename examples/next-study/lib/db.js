import pg from "pg";

if (!process.env.DATABASE_URL)
  throw new Error("Thiếu DATABASE_URL. Tạo .env theo README.");
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  connectionTimeoutMillis: 3000,
  idleTimeoutMillis: 10000,
  statement_timeout: 5000,
});
pool.on("error", (error) =>
  console.error({ event: "pool_error", code: error.code }),
);

export async function transaction(work) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
