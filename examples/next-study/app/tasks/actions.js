"use server";
import { revalidatePath } from "next/cache";
import { currentUser } from "../../lib/session.js";
import * as tasks from "../../lib/tasks.js";

export async function saveTask(_previousState, formData) {
  const user = await currentUser();
  if (!user) return { error: "Phiên đã hết hạn. Hãy đăng nhập lại." };
  const title = tasks.normalizeTitle(formData.get("title"));
  if (!title) return { error: "Tiêu đề cần 2–80 ký tự." };
  try {
    await tasks.createTask(user.id, title);
  } catch {
    return { error: "Chưa lưu được. Hãy thử lại." };
  }
  revalidatePath("/tasks");
  return { message: "Đã thêm việc học." };
}
export async function mutateTask(_previousState, formData) {
  const user = await currentUser();
  if (!user) return { error: "Phiên đã hết hạn. Hãy đăng nhập lại." };
  const id = formData.get("id"),
    mode = formData.get("mode");
  if (!tasks.validId(id)) return { error: "ID không hợp lệ." };
  const title = tasks.normalizeTitle(formData.get("title"));
  if (mode !== "delete" && mode !== "update")
    return { error: "Thao tác không hợp lệ." };
  if (mode === "update" && !title) return { error: "Tiêu đề cần 2–80 ký tự." };
  try {
    const changed =
      mode === "delete"
        ? await tasks.deleteTask(user.id, id)
        : await tasks.updateTask(user.id, id, {
            title,
            done: formData.get("done") === "on",
          });
    if (!changed) return { error: "Không thấy việc hoặc bạn không có quyền." };
  } catch {
    return { error: "Chưa lưu được. Hãy thử lại." };
  }
  revalidatePath("/tasks");
  return { message: "Đã cập nhật." };
}
