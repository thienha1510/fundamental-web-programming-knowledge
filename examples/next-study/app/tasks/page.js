import { redirect } from "next/navigation";
import Link from "next/link";
import { currentUser } from "../../lib/session.js";
import { listTasks } from "../../lib/tasks.js";
import TaskForm from "./TaskForm.js";
import TaskControls from "./TaskControls.js";
import Logout from "./Logout.js";
export const metadata = { title: "Việc học của tôi" };
export default async function TasksPage({ searchParams }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  const query = await searchParams;
  const page = Number(query.page ?? 1);
  const current = Number.isInteger(page) && page >= 1 && page <= 500 ? page : 1;
  const tasks = await listTasks(user.id, 11, (current - 1) * 10);
  return (
    <main>
      <h1>Việc học của {user.name}</h1>
      <Logout />
      <TaskForm />
      <ul>
        {tasks.slice(0, 10).map((task) => (
          <li key={task.id}>
            <TaskControls task={task} />
          </li>
        ))}
      </ul>
      {!tasks.length && <p>Chưa có việc học ở trang này.</p>}
      <nav aria-label="Phân trang">
        {current > 1 && (
          <Link href={"/tasks?page=" + (current - 1)}>Trang trước</Link>
        )}
        {tasks.length > 10 && (
          <Link href={"/tasks?page=" + (current + 1)}>Trang sau</Link>
        )}
      </nav>
    </main>
  );
}
