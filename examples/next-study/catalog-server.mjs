import { createServer } from "node:http";
let calls = 0;
const port = Number(process.env.CATALOG_PORT ?? 4100);
createServer((req, res) => {
  if (req.url !== "/lessons") {
    res.writeHead(404).end();
    return;
  }
  calls++;
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      calls,
      generatedAt: new Date().toISOString(),
      lessons: ["HTML", "CSS"],
    }),
  );
}).listen(port, "127.0.0.1", () =>
  console.log("Catalog: http://localhost:" + port + "/lessons"),
);
