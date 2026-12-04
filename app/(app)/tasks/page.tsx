import TaskList from "@/components/tasks/TaskList";
import ButtonLink from "@/components/ui/ButtonLink";
import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getTasksByStudentId } from "@/lib/db/tasks";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "My Tasks | StudyFlow",
  description:
    "Manage your academic tasks, organize assignments, and keep track of upcoming deadlines.",
  robots: {
    index: false,
    follow: false,
  },
};

async function TasksListContent() {
  await connection();

  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    redirect("/login");
  }

  const tasks = await getTasksByStudentId(studentId);

  return <TaskList key={JSON.stringify(tasks)} initialTasks={tasks} />;
}

function TasksListFallback() {
  return (
    <div className="space-y-4" role="status" aria-label="Loading tasks" aria-busy="true">
      <span className="sr-only">Loading tasks...</span>

      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse motion-reduce:animate-none rounded-xl border border-slate-200 bg-white p-6"
        >
          <div className="h-5 w-32 rounded bg-slate-200" />
          <div className="mt-3 h-6 w-64 max-w-full rounded bg-slate-200" />
          <div className="mt-3 h-4 w-48 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export default function TasksPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-blue-800">
            Academic workload
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Tasks</h1>

          <p className="mt-2 text-slate-500">
            Organize your assignments and keep track of your deadlines.
          </p>
        </div>

        <ButtonLink href="/tasks/new">+ New Task</ButtonLink>
      </header>

      <Suspense fallback={<TasksListFallback />}>
        <TasksListContent />
      </Suspense>
    </main>
  );
}
