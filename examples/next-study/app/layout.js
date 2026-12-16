import Link from "next/link";
import "./globals.css";
export const metadata = {
  title: "Sổ học web",
  description: "Bài học và việc học riêng của bạn",
};
export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <header>
          <nav aria-label="Điều hướng chính">
            <Link href="/">Trang chủ</Link> <Link href="/lessons">Bài học</Link>{" "}
            <Link href="/tasks">Việc của tôi</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
