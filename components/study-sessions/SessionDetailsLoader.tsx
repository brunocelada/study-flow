import { StudySessionDetails } from "@/components/study-sessions/SessionDetails";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";

export async function SessionDetailsLoader({ params }: { params: Promise<{ id: string }> }) {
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
