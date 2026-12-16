"use client";
import { createAuthClient } from "better-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
const authClient = createAuthClient();
export default function AuthForm() {
  const [pending, setPending] = useState(false),
    [error, setError] = useState("");
  const router = useRouter();
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const mode = event.nativeEvent.submitter?.value ?? "login";
    setPending(true);
    setError("");
    try {
      const result =
        mode === "register"
          ? await authClient.signUp.email(values)
          : await authClient.signIn.email(values);
      if (result.error) {
        setError(result.error.message ?? "Không đăng nhập được");
        return;
      }
      router.push("/tasks");
      router.refresh();
    } catch {
      setError("Không kết nối được máy chủ.");
    } finally {
      setPending(false);
    }
  }
  return (
    <form onSubmit={submit}>
      <label>
        Tên <input name="name" autoComplete="name" defaultValue="Người học" />
      </label>
      <label>
        Email{" "}
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Mật khẩu (ít nhất 12 ký tự){" "}
        <input
          name="password"
          type="password"
          minLength={12}
          autoComplete="current-password"
          required
        />
      </label>
      <button name="mode" value="login" disabled={pending}>
        Đăng nhập
      </button>{" "}
      <button name="mode" value="register" disabled={pending}>
        Đăng ký
      </button>
      <p role="status">{pending ? "Đang xử lý…" : error}</p>
    </form>
  );
}
