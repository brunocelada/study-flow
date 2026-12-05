export default function TasksLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8" aria-busy="true">
      {/* ACCESSIBLE LOADING ANNOUNCEMENT */}
      <div role="status" aria-live="polite" className="sr-only">
        Loading your tasks. Please wait.
      </div>

      {/* VISUAL SKELETON */}
      <div aria-hidden="true">
        {/* PAGE HEADER */}
        <div className="mb-8 flex flex-col gap-3">
          <div className="h-4 w-32 rounded bg-slate-200 motion-safe:animate-pulse" />

          <div className="h-9 w-48 rounded bg-slate-200 motion-safe:animate-pulse" />

          <div className="h-5 w-80 max-w-full rounded bg-slate-200 motion-safe:animate-pulse" />
        </div>

        {/* TASK CARDS */}
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="space-y-3 motion-safe:animate-pulse">
                <div className="h-5 w-32 rounded bg-slate-200" />

                <div className="h-6 w-64 max-w-full rounded bg-slate-200" />

                <div className="h-4 w-48 rounded bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
