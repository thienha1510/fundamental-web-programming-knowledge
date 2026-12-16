export function normalizeTitle(raw) {
  if (typeof raw !== "string") return null;
  const title = raw.trim();
  return title.length >= 2 && title.length <= 80 ? title : null;
}
export function restoreTasks(raw) {
  try {
    const value = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    const ids = new Set();
    return value
      .filter((task) => {
        if (
          !task ||
          typeof task.id !== "string" ||
          !task.id ||
          ids.has(task.id) ||
          normalizeTitle(task.title) !== task.title ||
          typeof task.done !== "boolean"
        )
          return false;
        ids.add(task.id);
        return true;
      })
      .map(({ id, title, done }) => ({ id, title, done }));
  } catch {
    return [];
  }
}
export function toggleDone(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  );
}
export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}
export function filteredTasks(tasks, mode) {
  return mode === "all"
    ? tasks
    : tasks.filter((task) => (mode === "done" ? task.done : !task.done));
}
