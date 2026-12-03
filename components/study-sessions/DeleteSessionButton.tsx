/**
 * DeleteSessionButton
 *
 * Client Component that triggers the deletion of a study session after user confirmation.
 *
 * Responsibilities:
 * - Prompts the user with a confirmation dialog before performing a destructive action.
 * - Invokes the `deleteStudySession` Server Action inside a React transition (`useTransition`).
 * - Disables the button and displays a pending state while the deletion is in progress.
 * - Renders inline error feedback if the deletion fails or is unauthorized.
 */

"use client";

import { useState, useTransition } from "react";
import { deleteStudySession } from "@/lib/db/session-actions";

export function DeleteSessionButton({ session_id }: { session_id: number }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this study session?")) {
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await deleteStudySession(session_id);
      if (result?.message) {
        setError(result.message);
      }
    });
  };

  return (
    <div className="inline-flex flex-col">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="bg-error-light hover:bg-error hover:text-white text-error font-medium px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-50 cursor-pointer"
      >
        {isPending ? "Deleting..." : "Delete Session"}
      </button>

      {error && (
        <p className="mt-2 text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
