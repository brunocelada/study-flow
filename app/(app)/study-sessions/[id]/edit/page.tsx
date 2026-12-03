/**
 * EditStudySessionPage (/study-sessions/[id]/edit)
 *
 * Route page for editing an existing study session.
 *
 * Responsibilities:
 * - Renders the page heading and navigation link back to `/study-sessions`.
 * - Wraps `EditSessionFormLoader` in a React `<Suspense>` boundary to display a loading
 *   fallback while verifying user authentication, validating the session ID, and fetching
 *   the session and task data.
 */

import Link from "next/link";
import { Suspense } from "react";
import { EditSessionFormLoader } from "@/components/study-sessions/EditSessionFormLoader";

interface EditStudySessionPageProps {
  params: Promise<{ id: string }>;
}

export default function EditStudySessionPage({
  params,
}: EditStudySessionPageProps) {
  return (
    <main className="page-container py-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <Link
          href="/study-sessions"
          prefetch={false}
          className="text-sm font-medium text-muted hover:text-primary transition-colors"
        >
          ← Back to Study Sessions
        </Link>
        <h1 className="text-2xl font-semibold text-foreground mt-2">
          Update Study Session
        </h1>
      </div>

      <Suspense fallback={<p className="text-sm text-muted">Loading session...</p>}>
        <EditSessionFormLoader params={params} />
      </Suspense>
    </main>
  );
}
