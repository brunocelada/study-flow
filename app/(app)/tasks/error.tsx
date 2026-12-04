"use client";

import { useEffect } from "react";
import Link from "next/link";

interface TasksErrorProps {
  error: unknown;
  reset: () => void;
}

export default function TasksError({ error, reset }: TasksErrorProps) {
  useEffect(() => {
    console.error("Tasks route error:", error);
  }, [error]);

  const errorDigest =
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6">
      <section
        role="alert"
        aria-labelledby="tasks-error-title"
        className="w-full rounded-xl border border-red-200 bg-red-50 p-8"
      >
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600"
          aria-hidden="true"
        >
          !
        </div>

        <h1 id="tasks-error-title" className="mt-5 text-2xl font-bold tracking-tight text-red-800">
          Something went wrong
        </h1>

        <p className="mt-3 text-sm leading-6 text-red-700">
          We couldn&apos;t load your tasks due to an unexpected error. Please try again. If the
          problem persists, contact support.
        </p>

        {errorDigest && (
          <p className="mt-4 text-xs text-red-600">
            Reference: <code>{errorDigest}</code>
          </p>
        )}

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Try Again
          </button>

          <Link
            href="/tasks"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Back to Tasks
          </Link>
        </div>
      </section>
    </main>
  );
}
