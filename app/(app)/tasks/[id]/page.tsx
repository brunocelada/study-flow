import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { getTaskById } from "@/lib/db/tasks";
import Link from "next/link";
import TaskForm from "@/components/tasks/TaskForm";
import type { Task } from "@/types/task";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Edit Task",
  description: "View and update your academic task details.",
  robots: {
    index: false,
    follow: false,
  },
};

interface TaskDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function TaskDetailsPage({ params }: TaskDetailsPageProps) {
  // AUTHENTICATION
  await connection();

  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    redirect("/login");
  }

  // VALIDATE TASK ID
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const taskId = Number(id);

  if (!Number.isSafeInteger(taskId) || taskId <= 0) {
    notFound();
  }

  // FETCH TASK
  let task: Task | null;

  try {
    task = await getTaskById(taskId, studentId);
  } catch (error) {
    console.error("Failed to load task details:", error);
    throw error;
  }

  if (!task) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <Link href="/tasks" className="text-sm font-medium text-blue-800 hover:text-blue-900">
          ← Back to Tasks
        </Link>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Task Details</h1>

        <p className="mt-2 text-slate-700">View and update your task information.</p>
      </div>

      <TaskForm mode="edit" task={task} />
    </main>
  );
}
