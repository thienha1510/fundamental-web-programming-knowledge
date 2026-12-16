import Link from "next/link";
export default function HomePage() {
  return (
    <main>
      <h1>Sổ học web</h1>
      <p>Chọn một bài học công khai hoặc đăng nhập để lưu việc học riêng.</p>
      <Link href="/lessons">Đọc bài học</Link>
    </main>
  );
}
