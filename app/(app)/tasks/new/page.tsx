import Link from "next/link";
import TaskForm from "@/components/tasks/TaskForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Task | StudyFlow",
  description:
    "Create a new academic task, organize your assignments, and manage your study workload.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewTaskPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <Link href="/tasks" className="text-sm font-medium text-blue-800 hover:text-blue-900">
          ← Back to Tasks
        </Link>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Create New Task</h1>

        <p className="mt-2 text-slate-700">
          Add a new assignment or academic activity to your workload.
        </p>
      </header>

      <TaskForm mode="create" />
    </main>
  );
}
