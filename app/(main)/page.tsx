import Link from "next/link";

export const metadata = {
  title: "StudyFlow",
  description:
    "Organize academic tasks, plan study sessions, and keep track of your study progress.",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-800 font-bold text-white">
              S
            </div>
            <span className="text-xl font-semibold text-slate-900">
              StudyFlow
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="rounded-lg bg-blue-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-900"
            >
              Create account
            </Link>
          </div>
        </div>
      </header>

      <section className="flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-800">
              Study smarter
            </p>

            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Keep your academic work organized in one place.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              StudyFlow helps students manage tasks, deadlines, and study
              sessions while keeping their academic progress easy to follow.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-lg bg-blue-800 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-900"
              >
                Get started
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Manage tasks
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Create academic tasks, track deadlines, priorities, and
                completion status.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Plan study sessions
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Schedule focused study blocks and keep your study time
                organized.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2">
              <h2 className="text-lg font-semibold text-slate-900">
                Track your progress
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Use the dashboard to see your open tasks, completed work, and
                study activity at a glance.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
