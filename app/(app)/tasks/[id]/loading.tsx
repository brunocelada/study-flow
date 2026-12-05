export default function TaskDetailsLoading() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6" aria-busy="true">
      {/* ACCESSIBLE LOADING ANNOUNCEMENT */}
      <div role="status" aria-live="polite" className="sr-only">
        Loading task details. Please wait.
      </div>

      {/* VISUAL SKELETON */}
      <div aria-hidden="true">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <div className="h-5 w-28 rounded bg-slate-200 motion-safe:animate-pulse" />

          <div className="mt-5 h-9 w-48 rounded bg-slate-200 motion-safe:animate-pulse" />

          <div className="mt-2 h-5 w-72 max-w-full rounded bg-slate-200 motion-safe:animate-pulse" />
        </div>

        {/* TASK FORM */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          {/* TITLE */}
          <div>
            <div className="mb-2 h-4 w-16 rounded bg-slate-200 motion-safe:animate-pulse" />
            <div className="h-10 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
          </div>

          {/* COURSE */}
          <div>
            <div className="mb-2 h-4 w-20 rounded bg-slate-200 motion-safe:animate-pulse" />
            <div className="h-10 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
          </div>

          {/* DESCRIPTION */}
          <div>
            <div className="mb-2 h-4 w-28 rounded bg-slate-200 motion-safe:animate-pulse" />
            <div className="h-28 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
          </div>

          {/* DUE DATE AND DURATION */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <div className="mb-2 h-4 w-20 rounded bg-slate-200 motion-safe:animate-pulse" />
              <div className="h-10 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
            </div>

            <div>
              <div className="mb-2 h-4 w-36 rounded bg-slate-200 motion-safe:animate-pulse" />
              <div className="h-10 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
            </div>
          </div>

          {/* PRIORITY AND STATUS */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <div className="mb-2 h-4 w-16 rounded bg-slate-200 motion-safe:animate-pulse" />
              <div className="h-10 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
            </div>

            <div>
              <div className="mb-2 h-4 w-16 rounded bg-slate-200 motion-safe:animate-pulse" />
              <div className="h-10 w-full rounded-lg bg-slate-100 motion-safe:animate-pulse" />
            </div>
          </div>

          {/* FORM ACTIONS */}
          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
            <div className="h-10 w-full rounded-lg bg-slate-200 motion-safe:animate-pulse sm:w-24" />
            <div className="h-10 w-full rounded-lg bg-slate-300 motion-safe:animate-pulse sm:w-32" />
          </div>
        </div>
      </div>
    </main>
  );
}
