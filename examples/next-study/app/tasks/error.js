"use client";
export default function ErrorPage({ reset }) {
  return (
    <main>
      <h1>Không tải được việc học</h1>
      <p>Kiểm tra database và thử lại.</p>
      <button onClick={() => reset()}>Thử lại</button>
    </main>
  );
}
