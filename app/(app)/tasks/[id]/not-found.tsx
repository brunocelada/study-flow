import Link from "next/link";

export default function TaskNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6">
      <div className="w-full rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Error 404</p>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">Task not found</h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          The requested task could not be found or is unavailable. It may have been deleted or you
          may not have permission to access it.
        </p>

        <Link
          href="/tasks"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Back to Tasks
        </Link>
      </div>
    </main>
  );
}
