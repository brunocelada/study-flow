/**
 * EditSessionFormLoader
 *
 * Async Server Component that authenticates the user, validates the session ID,
 * fetches the existing study session and available tasks in parallel, and renders `SessionForm`.
 *
 * Responsibilities:
 * - Opts into request-time rendering (`connection()`) and verifies the active user via `auth()`.
 * - Redirects unauthenticated visitors to `/login`.
 * - Validates the dynamic `id` parameter and triggers `notFound()` if invalid or unauthorized.
 * - Fetches the target study session and the student's tasks concurrently via `Promise.all`
 *   and passes them to `SessionForm` pre-populated for editing.
 */

import { redirect, notFound } from 'next/navigation';
import { connection } from 'next/server';
import SessionForm from '@/components/study-sessions/SessionForm';
import { auth } from "@/auth";
import { getTasksByStudentId, getStudySessionById } from '@/lib/db/sessions-db';


export async function EditSessionFormLoader({
    params
}: {
    params: Promise<{ id: string }>
}) {
    await connection();
    const authSession = await auth();
    const studentId = authSession?.user?.id;


    if(!studentId) {
        redirect('/login');
    }

    const { id } = await params;
    const sessionId = Number(id);

    if(!Number.isInteger(sessionId) || sessionId <= 0) {
        notFound();
    }

    const [studySession, tasks] = await Promise.all([
        getStudySessionById(sessionId, studentId),
        getTasksByStudentId(studentId)
    ]);

    if(!studySession) {
        notFound();
        return null;
    }
    return <SessionForm
    key={`${studySession.id}-${studySession.title}-${studySession.start_time}-${studySession.end_time}-${studySession.status}`} 
    session={studySession} 
    tasks={tasks} />;
}