import { notFound } from "next/navigation";
import { findLesson } from "../../../lib/lessons.js";
import Bookmark from "../Bookmark.js";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lesson = findLesson(slug);
  return {
    title: lesson?.title ?? "Không tìm thấy bài",
    description: lesson?.summary ?? "",
  };
}
export default async function LessonPage({ params }) {
  const { slug } = await params;
  const lesson = findLesson(slug);
  if (!lesson) notFound();
  return (
    <main>
      <h1>{lesson.title}</h1>
      <p>{lesson.summary}</p>
      <p>{lesson.minutes} phút</p>
      <Bookmark slug={slug} />
    </main>
  );
}
