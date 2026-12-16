import { lessons } from "../../../lib/lessons.js";
export function GET() {
  return Response.json(lessons);
}
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "JSON không hợp lệ" }, { status: 400 });
  }
  const title = typeof data?.title === "string" ? data.title.trim() : "";
  if (title.length < 2 || title.length > 80)
    return Response.json({ error: "Tiêu đề cần 2–80 ký tự" }, { status: 400 });
  return Response.json({ title, preview: true });
}
