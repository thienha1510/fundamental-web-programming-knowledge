"use client";
import { useEffect, useState } from "react";
export default function Bookmark({ slug }) {
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");
  const key = "study.saved." + slug;
  useEffect(() => {
    try {
      setSaved(localStorage.getItem(key) === "true");
    } catch {
      setMessage("Trình duyệt không cho đọc lưu trữ.");
    }
  }, [key]);
  function toggle() {
    const next = !saved;
    setSaved(next);
    try {
      localStorage.setItem(key, String(next));
      setMessage("");
    } catch {
      setMessage("Chưa lưu được sau khi tải lại.");
    }
  }
  return (
    <>
      <button type="button" aria-pressed={saved} onClick={toggle}>
        {saved ? "Đã lưu" : "Lưu bài"}
      </button>
      <p role="status">{message}</p>
    </>
  );
}
