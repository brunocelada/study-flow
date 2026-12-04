"use client";
import { useActionState, useState } from "react";
import { createStudySession, updateStudySession } from "@/lib/db/session-actions";
import { StudySessionActionState } from "@/types/error/study-session";
import { StudySession } from "@/types/study-session";
import { formatDateTimeLocal } from "@/lib/utils/date";
import { formStyles } from "@/lib/styles/form-styles";
import Link from "next/link";

interface TaskOption {
  id: number;
  title: string;
}

interface SessionFormProps {
  session?: StudySession;
  tasks?: TaskOption[];
}

const initialState: StudySessionActionState = { message: null, errors: {} };

export default function SessionForm({ session, tasks = [] }: SessionFormProps) {
  const [tzOffset] = useState(() =>
    typeof window !== "undefined" ? new Date().getTimezoneOffset() : 0
  );

  const actionToUse = session
    ? updateStudySession.bind(null, session.id)
    : createStudySession;

  const [state, formAction, isPending] = useActionState(actionToUse, initialState);

  return (
    <form action={formAction} className={`${formStyles.card} space-y-4`}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Title - Full Width */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="title" className={formStyles.label}>
            Title
          </label>
          <input
            type="text"
            name="title"
            id="title"
            defaultValue={session?.title ?? ""}
            aria-describedby="title-error"
            className={formStyles.input}
            required
          />
          <div id="title-error" aria-live="polite">
            {state.errors?.title && (
              <p className={formStyles.error}>{state.errors.title.join(", ")}</p>
            )}
          </div>
        </div>

        {/* Status - Left Column */}
        <div className="space-y-1.5">
          <label htmlFor="status" className={formStyles.label}>
            Status
          </label>
          <select
            name="status"
            id="status"
            className={formStyles.input}
            defaultValue={session?.status ?? "scheduled"}
            aria-describedby="status-error"
          >
            <option value="scheduled">Scheduled</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <div id="status-error" aria-live="polite">
            {state.errors?.status && (
              <p className={formStyles.error}>{state.errors.status.join(", ")}</p>
            )}
          </div>
        </div>

        {/* Task - Right Column */}
        <div className="space-y-1.5">
          <label htmlFor="task_id" className={formStyles.label}>
            Task
          </label>
          <select
            name="task_id"
            id="task_id"
            className={formStyles.input}
            defaultValue={session?.task_id ?? ""}
            aria-describedby="task_id-error"
          >
            <option value="">None (No linked task)</option>
            {tasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>
          <div id="task_id-error" aria-live="polite">
            {state.errors?.task_id && (
              <p className={formStyles.error}>{state.errors.task_id.join(", ")}</p>
            )}
          </div>
        </div>

        {/* Start Time - Left Column */}
        <div className="space-y-1.5">
          <label htmlFor="start_time" className={formStyles.label}>
            Start
          </label>
          <input
            type="datetime-local"
            name="start_time"
            id="start_time"
            className={formStyles.input}
            defaultValue={formatDateTimeLocal(session?.start_time)}
            aria-describedby="start_time-error"
            required
          />
          <div id="start_time-error" aria-live="polite">
            {state.errors?.start_time && (
              <p className={formStyles.error}>{state.errors.start_time.join(", ")}</p>
            )}
          </div>
        </div>

        {/* End Time - Right Column */}
        <div className="space-y-1.5">
          <label htmlFor="end_time" className={formStyles.label}>
            End
          </label>
          <input
            type="datetime-local"
            name="end_time"
            id="end_time"
            className={formStyles.input}
            defaultValue={formatDateTimeLocal(session?.end_time)}
            aria-describedby="end_time-error"
            required
          />
          <div id="end_time-error" aria-live="polite">
            {state.errors?.end_time && (
              <p className={formStyles.error}>{state.errors.end_time.join(", ")}</p>
            )}
          </div>
        </div>

        {/* Notes - Full Width */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="notes" className={formStyles.label}>
            Notes
          </label>
          <textarea
            name="notes"
            id="notes"
            rows={4}
            className={`${formStyles.input} min-h-[100px] resize-y`}
            defaultValue={session?.notes ?? ""}
            aria-describedby="notes-error"
          />
          <div id="notes-error" aria-live="polite">
            {state.errors?.notes && (
              <p className={formStyles.error}>{state.errors.notes.join(", ")}</p>
            )}
          </div>
        </div>
      </div>

      {/* Form-level Error Banner */}
      <div aria-live="polite">
        {state.message && (
          <p className={formStyles.bannerError}>{state.message}</p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-end">
        <Link
          href={session ? `/study-sessions/${session.id}` : "/study-sessions"}
          prefetch={false}
          className={`${formStyles.secondaryButton} text-center`}
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className={formStyles.primaryButton}
        >
          {isPending
            ? "Saving..."
            : session
              ? "Update Session"
              : "Create Session"}
        </button>
      </div>

      <input type="hidden" name="tzOffset" value={tzOffset} />
    </form>
  );
}
