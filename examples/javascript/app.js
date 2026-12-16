import {
  normalizeTitle,
  restoreTasks,
  toggleDone,
  removeTask,
  filteredTasks,
} from "./state.mjs";
const key = "study.tasks.v2";
const form = document.querySelector("#task-form"),
  input = document.querySelector("#title");
const list = document.querySelector("#tasks"),
  status = document.querySelector("#status"),
  filter = document.querySelector("#filter");
let tasks = [];
try {
  tasks = restoreTasks(localStorage.getItem(key));
} catch {
  status.textContent = "Không đọc được lưu trữ. Có thể tiếp tục trong bộ nhớ.";
}
function render() {
  list.replaceChildren();
  const shown = filteredTasks(tasks, filter.value);
  for (const task of shown) {
    const row = document.createElement("li"),
      title = document.createElement("span");
    row.dataset.id = task.id;
    title.textContent = `${task.done ? "✓ " : ""}${task.title} `;
    row.append(title);
    for (const [action, text] of [
      ["toggle", "Đổi trạng thái"],
      ["edit", "Sửa"],
      ["remove", "Xóa"],
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.action = action;
      button.textContent = text;
      row.append(button);
    }
    list.append(row);
  }
  if (!shown.length) {
    const empty = document.createElement("li");
    empty.textContent = "Không có việc ở bộ lọc này.";
    list.append(empty);
  }
}
function commit(next) {
  tasks = next;
  try {
    localStorage.setItem(key, JSON.stringify(tasks));
    status.textContent = "Đã lưu " + tasks.length + " việc.";
  } catch {
    status.textContent =
      "Chưa ghi được lưu trữ. Giữ dữ liệu trong bộ nhớ; xuất bản sao trước khi đóng trang.";
  }
  render();
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = normalizeTitle(input.value);
  if (!title) {
    status.textContent = "Tiêu đề cần 2–80 ký tự sau khi bỏ khoảng trắng.";
    input.focus();
    return;
  }
  commit([...tasks, { id: crypto.randomUUID(), title, done: false }]);
  form.reset();
  input.focus();
});
list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !list.contains(button)) return;
  const id = button.closest("li").dataset.id;
  if (button.dataset.action === "toggle") commit(toggleDone(tasks, id));
  if (button.dataset.action === "remove") commit(removeTask(tasks, id));
  if (button.dataset.action === "edit") {
    const raw = prompt(
      "Tiêu đề mới",
      tasks.find((task) => task.id === id).title,
    );
    if (raw === null) return;
    const title = normalizeTitle(raw);
    if (!title) {
      status.textContent = "Tiêu đề không hợp lệ.";
      return;
    }
    commit(tasks.map((task) => (task.id === id ? { ...task, title } : task)));
  }
  input.focus();
});
filter.addEventListener("change", render);
render();

// Abort saves work; sequence also prevents a late old response overwriting new UI.
const query = document.querySelector("#query"),
  results = document.querySelector("#results"),
  searchStatus = document.querySelector("#search-status");
let controller,
  sequence = 0;
async function search() {
  const current = ++sequence;
  controller?.abort();
  controller = new AbortController();
  const term = query.value.trim().toLowerCase();
  results.replaceChildren();
  if (!term) {
    searchStatus.textContent = "Nhập tên bài để tìm.";
    return;
  }
  searchStatus.textContent = "Đang tìm…";
  try {
    const response = await fetch("./catalog.json", {
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    if (
      !Array.isArray(data) ||
      data.some((item) => !item || typeof item.title !== "string")
    )
      throw new Error("Catalog sai dạng");
    if (current !== sequence) return;
    const matches = data.filter((item) =>
      item.title.toLowerCase().includes(term),
    );
    for (const item of matches) {
      const li = document.createElement("li");
      li.textContent = item.title;
      results.append(li);
    }
    searchStatus.textContent = matches.length
      ? `${matches.length} kết quả.`
      : "Không có kết quả.";
  } catch (error) {
    if (current === sequence && error.name !== "AbortError")
      searchStatus.textContent = "Không tải được catalog. Kiểm tra Network.";
  }
}
query.addEventListener("input", search);
search();
