import Link from "next/link";
import { lessons } from "../../lib/lessons.js";
export const metadata = { title: "Danh sách bài học" };
export default function LessonsPage() {
  return (
    <main>
      <h1>Bài học</h1>
      <ul>
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link href={"/lessons/" + lesson.slug}>{lesson.title}</Link> ·{" "}
            {lesson.minutes} phút
          </li>
        ))}
      </ul>
    </main>
  );
}
