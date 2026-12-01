/*
 * CREATE STUDY SESSION PAGE (/study-sessions/new)
 *
 * - Display a form for creating a new study session.
 * - Collect the required session information (title, subject, date, start time, duration, etc.).
 * - Validate all required fields and date/time constraints.
 * - Associate the new session with the currently authenticated user.
 * - Save the session using the appropriate server action or API endpoint.
 * - Display validation errors and submission feedback.
 * - Redirect the user to the session list or newly created session after successful submission.
 */

import Link from 'next/link';
import { NewSessionFormLoader } from '@/components/study-sessions/NewSessionFormLoader';
import { Suspense } from 'react';

export default function NewStudySessionPage() {
  return (
    <main className="page-container py-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-1">New Session</h1>
        <Link
          href="/study-sessions"
          className="text-sm font-medium text-muted hover:text-primary transition-colors"
        >
          &larr; Return to study sessions
        </Link>
      </div>
      <Suspense fallback={<p className="text-sm text-muted">Loading...</p>}>
        <NewSessionFormLoader />
      </Suspense>
    </main>
  );
}
