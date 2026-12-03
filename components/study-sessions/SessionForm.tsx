/**
 * SessionForm
 *
 * Reusable Client Component form for creating and editing study sessions.
 *
 * Responsibilities:
 * - Binds to `createStudySession` or `updateStudySession` via `useActionState` depending on
 *   whether an existing `session` prop is provided.
 * - Captures the browser's local timezone offset (`tzOffset`) so timestamps save accurately in UTC.
 * - Displays field-level validation messages, ARIA live announcements, and pending submit states.
 */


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

    return(
        <form action={formAction} className={formStyles.card}>
            <label 
            htmlFor="title"
            className={formStyles.label}
            >
                Title
            </label>
            <input
             type="text"
             name="title"
             id="title"
             defaultValue={session?.title ?? ''}
             aria-describedby="title-error"
             className={formStyles.input}
             required
             />
            <div id="title-error" aria-live="polite">
                {state.errors?.title && <p className={formStyles.error}>{state.errors.title.join(', ')}</p>}
            </div>
            
            <label 
            htmlFor="status"
            className={formStyles.label}
            >
                Status
            </label>
            <select
             name="status"
             id="status"
             className={formStyles.input}
             defaultValue={session?.status ?? 'scheduled'}
             aria-describedby="status-error">
                <option value="scheduled">Scheduled</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
            </select>   
            
            <div id="status-error" aria-live="polite">
                {state.errors?.status && <p className={formStyles.error}>{state.errors.status.join(', ')}</p>}
            </div>

            <label 
            htmlFor="task_id"
            className={formStyles.label}
            >
                Task
            </label>

            <select 
             name="task_id"
             id="task_id"
             className={formStyles.input}
             defaultValue={session?.task_id ?? ''}
             aria-describedby="task_id-error">
            <option value="">None (No linked task)</option>
            {tasks.map((task) => (
                <option key={task.id} value={task.id}>
                    {task.title}
                </option>
            ))}
            </select>

            <div id="task_id-error" aria-live="polite"> 
                {state.errors?.task_id && <p className={formStyles.error}>{state.errors.task_id.join(', ')}</p>}
            </div>

            <label 
            htmlFor="start_time"
            className={formStyles.label}
            >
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
                {state.errors?.start_time && <p className={formStyles.error}>{state.errors.start_time.join(', ')}</p>}
            </div>

            <label 
            htmlFor="end_time"
            className={formStyles.label}
            >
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
                {state.errors?.end_time && <p className={formStyles.error}>{state.errors.end_time.join(', ')}</p>}
            </div>

            <label 
            htmlFor="notes"
            className={formStyles.label}
            >
                Notes
            </label>
            <textarea
             name="notes"
             id="notes"
             className={formStyles.input}
             defaultValue={session?.notes ?? ''}
             aria-describedby="notes-error"
             />

            <div id="notes-error" aria-live="polite">
                {state.errors?.notes && <p className={formStyles.error}>{state.errors.notes.join(', ')}</p>}
            </div>

            <div aria-live="polite">
                {state.message && <p className={formStyles.bannerError}>{state.message}</p>}
            </div>

            <div className="pt-6 border-t border-border flex items-center justify-end gap-3">
                <Link
                    href={session ? `/study-sessions/${session.id}` : "/study-sessions"}
                    prefetch={false}
                    className={formStyles.secondaryButton}
                >
                    Cancel
                </Link>

                <button type="submit" disabled={isPending} className={formStyles.primaryButton}>
                    {isPending ? 'Saving...' : session ? 'Update Session' : 'Create Session'}
                </button>
            </div>    

            
            <input
                type="hidden"
                name="tzOffset"
                value={tzOffset}
            />
  
        </form>
    );
}