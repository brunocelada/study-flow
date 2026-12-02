/**
 * NewStudySessionError (/study-sessions/new/error.tsx)
 *
 * Client-side error boundary for the New Study Session route.
 *
 * Responsibilities:
 * - Catches runtime or database errors (such as failing to load tasks) inside the route segment.
 * - Logs the error details and provides a `reset()` retry trigger alongside a safe link back
 *   to `/study-sessions`.
 */

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { formStyles } from "@/lib/styles/form-styles";

export default function NewStudySessionError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("New Study Session Error:", error);
  }, [error]);

  return (
    <main className="page-container py-8 max-w-3xl mx-auto">
      <div className={formStyles.card}>
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Something went wrong
          </h2>
          <p className="text-sm text-muted mt-1.5">
            We couldn&apos;t load the form to create a new study session. Please
            try again.
          </p>
        </div>

        <div className="pt-6 border-t border-border flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className={formStyles.primaryButton}
          >
            Try again
          </button>

          <Link href="/study-sessions" className={formStyles.secondaryButton}>
            &larr; Return to study sessions
          </Link>
        </div>
      </div>
    </main>
  );
}
