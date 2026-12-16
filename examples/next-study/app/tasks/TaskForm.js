"use client";
import { useActionState } from "react";
import { saveTask } from "./actions.js";
export default function TaskForm() {
  const [state, action, pending] = useActionState(saveTask, {});
  return (
    <form action={action}>
      <label htmlFor="task-title">Việc cần học</label>
      <input
        id="task-title"
        name="title"
        required
        minLength={2}
        maxLength={80}
        aria-describedby="task-result"
      />
      <button disabled={pending}>{pending ? "Đang lưu…" : "Thêm việc"}</button>
      <p id="task-result" role="status">
        {state.error ?? state.message}
      </p>
    </form>
  );
}
