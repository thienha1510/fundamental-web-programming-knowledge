import Link from "next/link";
export default function NotFound() {
  return (
    <main>
      <h1>Không tìm thấy bài</h1>
      <Link href="/lessons">Về danh sách</Link>
    </main>
  );
}
