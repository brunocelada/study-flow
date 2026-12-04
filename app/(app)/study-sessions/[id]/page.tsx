/**
 * StudySessionDetailsPage (/study-sessions/[id])
 *
 * Route page for viewing an individual study session and accessing its management actions.
 *
 * Responsibilities:
 * - Awaits and validates the dynamic `id` route parameter, triggering a 404 if invalid.
 * - Renders navigation links back to the sessions list as well as to the edit and delete routes.
 * - Wraps `StudySessionDetails` in a `<Suspense>` boundary to display a loading fallback
 *   while the session record is fetched and verified against the current `studentId`.
 */

import Link from "next/link";
import { Suspense } from "react";
import { SessionDetailsLoader } from '@/components/study-sessions/SessionDetailsLoader';


interface StudySessionDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function StudySessionDetailsPage({
  params,
}: StudySessionDetailsPageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/study-sessions"
          className="text-sm font-medium text-muted hover:text-primary transition-colors"
        >
          ← Back to Study Sessions
        </Link>
      </div>

      <Suspense fallback={<p className="text-muted">Loading session details...</p>}>
        <SessionDetailsLoader params={params} />
      </Suspense>
    </main>
  );
}
