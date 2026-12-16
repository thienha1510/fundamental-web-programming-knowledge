"use client";
import { useActionState } from "react";
import { mutateTask } from "./actions.js";
export default function TaskControls({ task }) {
  const [state, action, pending] = useActionState(mutateTask, {});
  return (
    <form action={action} className="task-controls">
      <input type="hidden" name="id" value={task.id} />
      <label>
        Tiêu đề{" "}
        <input
          name="title"
          defaultValue={task.title}
          minLength={2}
          maxLength={80}
        />
      </label>
      <label>
        <input name="done" type="checkbox" defaultChecked={task.done} /> Đã xong
      </label>
      <button name="mode" value="update" disabled={pending}>
        Lưu sửa
      </button>
      <button name="mode" value="delete" formNoValidate disabled={pending}>
        Xóa
      </button>
      <p role="status">{state.error ?? state.message}</p>
    </form>
  );
}
