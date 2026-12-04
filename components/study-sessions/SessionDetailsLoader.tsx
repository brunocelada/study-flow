/**
 * SessionDetailsLoader
 *
 * Async Server Component that validates route parameters and user authentication
 * before rendering a single study session's details and management actions.
 *
 * Responsibilities:
 * - Opts into request-time rendering (`connection()`) and verifies the active user via `auth()`.
 * - Redirects unauthenticated visitors to `/login`.
 * - Validates the dynamic `id` parameter and triggers `notFound()` if invalid.
 * - Renders `StudySessionDetails` for the verified `studentId`.
 */

import { StudySessionDetails } from "@/components/study-sessions/SessionDetails";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";

export async function SessionDetailsLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const authSession = await auth();
  const studentId = authSession?.user?.id;

  if (!studentId) {
    redirect("/login");
  }

  const { id } = await params;
  const sessionId = Number(id);

  if (!Number.isSafeInteger(sessionId) || sessionId <= 0) {
    notFound();
  }

  return <StudySessionDetails session_id={sessionId} student_id={studentId} />;
}
