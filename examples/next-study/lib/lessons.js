export const lessons = [
  {
    slug: "html",
    title: "HTML ngữ nghĩa",
    summary: "Đặt đúng thẻ cho nội dung.",
    minutes: 25,
  },
  {
    slug: "css",
    title: "CSS Grid",
    summary: "Chia giao diện thành hàng và cột.",
    minutes: 35,
  },
];
export function findLesson(slug) {
  return lessons.find((lesson) => lesson.slug === slug);
}
