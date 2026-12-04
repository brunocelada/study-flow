import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { StudySession } from "@/types/study-session";
import { getStudySessionById } from "@/lib/db/sessions-db";
import { formatSessionDate, formatSessionTimeRange } from "@/lib/dates";
import { statusStyles } from "@/lib/styles/session-status";
import { formStyles } from "@/lib/styles/form-styles";
import { DeleteSessionButton } from "@/components/study-sessions/DeleteSessionButton";

interface StudySessionDetailsProps {
  session_id: number;
  student_id: string;
}

export async function StudySessionDetails({
  session_id,
  student_id,
}: StudySessionDetailsProps) {
  await connection();
  let session: StudySession | null = null;

  try {
    session = await getStudySessionById(session_id, student_id);
  } catch (error) {
    console.error("Failed to retrieve study session", error);
    throw new Error(
      "Study session not available at this time. Please try again later.",
    );
  }

  if (!session || session.student_id !== student_id) {
    notFound();
  }

  return (
    <article className="w-full rounded-xl border border-border bg-surface p-5 card-shadow md:p-6">
      {/* Header: Title & Status Badge */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            Study Session
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {session.title}
          </h1>
        </div>

        <span
          className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold capitalize ${statusStyles[session.status]}`}
        >
          {session.status.replace("-", " ")}
        </span>
      </header>

      {/* Schedule Metadata Grid */}
      <section
        aria-label="Session schedule"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div className="rounded-lg border border-border/70 bg-surface-secondary/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Date
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {formatSessionDate(session.start_time)}
          </p>
        </div>

        <div className="rounded-lg border border-border/70 bg-surface-secondary/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Time Window
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {formatSessionTimeRange(session.start_time, session.end_time)}
          </p>
        </div>
      </section>

      {/* Session Notes */}
      <section aria-labelledby="session-notes-heading" className="mt-6">
        <h2
          id="session-notes-heading"
          className="text-xs font-semibold uppercase tracking-wide text-muted"
        >
          Session Notes
        </h2>
        <div className="mt-2 rounded-lg border border-border/70 bg-surface-secondary/30 p-4">
          {session.notes ? (
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
              {session.notes}
            </p>
          ) : (
            <p className="text-sm italic text-muted">
              No notes added for this session.
            </p>
          )}
        </div>
      </section>

      {/* Footer Actions */}
      <footer className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-end">
        <DeleteSessionButton session_id={session.id} />
        <Link
          href={`/study-sessions/${session.id}/edit`}
          className={`${formStyles.primaryButton} text-center`}
        >
          Edit Session
        </Link>
      </footer>
    </article>
  );
}
