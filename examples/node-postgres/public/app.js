const status = document.querySelector("#status"),
  list = document.querySelector("#tasks");
async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok)
    throw new Error(
      data?.error?.message ??
        data?.message ??
        data?.error ??
        `HTTP ${response.status}`,
    );
  return data;
}
async function refresh() {
  list.replaceChildren();
  const tasks = await request("/api/tasks");
  status.textContent = tasks.length ? "" : "Chưa có việc học.";
  for (const task of tasks) {
    const li = document.createElement("li"),
      text = document.createElement("span");
    text.textContent = `${task.done ? "✓ " : ""}${task.title} `;
    li.append(text);
    for (const [label, action] of [
      ["Đổi trạng thái", "toggle"],
      ["Sửa", "edit"],
      ["Xóa", "delete"],
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () =>
        run(async () => {
          if (action === "delete")
            await request("/api/tasks/" + task.id, { method: "DELETE" });
          else {
            const title =
              action === "edit" ? prompt("Tiêu đề mới", task.title) : null;
            if (action === "edit" && title === null) return;
            await request("/api/tasks/" + task.id, {
              method: "PATCH",
              body: JSON.stringify(
                action === "edit" ? { title } : { done: !task.done },
              ),
            });
          }
          await refresh();
          document.querySelector('[name="title"]').focus();
        }),
      );
      li.append(button);
    }
    list.append(li);
  }
}
let busy = false;
async function run(work) {
  if (busy) return;
  busy = true;
  document.querySelectorAll("button").forEach((b) => (b.disabled = true));
  status.textContent = "Đang xử lý…";
  try {
    await work();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    busy = false;
    document.querySelectorAll("button").forEach((b) => (b.disabled = false));
  }
}
document.querySelector("#auth").addEventListener("submit", (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget));
  const mode = event.submitter.value;
  run(async () => {
    await request("/api/auth/" + mode + "/email", {
      method: "POST",
      body: JSON.stringify(values),
    });
    await refresh();
  });
});
document.querySelector("#task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const title = new FormData(form).get("title");
  run(async () => {
    await request("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title }),
    });
    form.reset();
    await refresh();
  });
});
document.querySelector("#logout").addEventListener("click", () =>
  run(async () => {
    await request("/api/auth/sign-out", { method: "POST", body: "{}" });
    list.replaceChildren();
    status.textContent = "Đã đăng xuất.";
  }),
);
run(refresh);
