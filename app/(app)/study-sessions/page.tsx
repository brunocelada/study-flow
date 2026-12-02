/**
 * StudySessionsPage (/study-sessions)
 *
 * Main route page for viewing and managing an authenticated student's study sessions.
 *
 * Responsibilities:
 * - Renders the page header, description, and primary action button to create a new session.
 * - Uses `AuthenticatedSessionList` inside a React `<Suspense>` boundary to verify the active
 *   user session at request time (`connection()` + `auth()`), redirecting unauthenticated
 *   users to `/login`.
 * - Passes the authenticated user's `student_id` to `StudySessionList` to fetch and display
 *   their personalized study sessions from the database.
 */

import Link from 'next/link';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';
import { StudySessionList } from '@/components/study-sessions/SessionList';

async function AuthenticatedSessionList() {
  await connection();
  const session = await auth();
  const student_id = session?.user?.id;

  if (!student_id) {
    redirect('/login');
  }

  return <StudySessionList student_id={student_id} />;
}

export default function StudySessionsPage() {
  return (
    <main className="page-container py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Study Sessions
          </h1>
          <p className="text-sm text-muted mt-1">
            Plan, track, and review your focused study blocks.
          </p>
        </div>

        <Link
          href="/study-sessions/new"
          className="bg-primary hover:bg-primary-hover text-white font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + New Session
        </Link>
      </div>

      <Suspense fallback={<p className="text-muted">Loading study sessions...</p>}>
        <AuthenticatedSessionList />
      </Suspense>
    </main>
  );
}
