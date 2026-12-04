"use client";

import { useState } from "react";
import TaskCard from "@/components/tasks/TaskCard";
import Card from "@/components/ui/Card";
import ButtonLink from "@/components/ui/ButtonLink";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import type { Task, TaskStatus } from "@/types/task";

interface TaskListProps {
  initialTasks: Task[];
}

async function getApiErrorMessage(response: Response, fallback: string): Promise<string> {
  if (response.status === 401) {
    return "Your session has expired. Please sign in again.";
  }

  const result: unknown = await response.json().catch(() => null);

  if (
    typeof result === "object" &&
    result !== null &&
    "error" in result &&
    typeof result.error === "string"
  ) {
    return result.error;
  }

  return fallback;
}

export default function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [actionError, setActionError] = useState("");

  const [busyTaskId, setBusyTaskId] = useState<Task["id"] | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // CHANGE TASK STATUS
  async function handleStatusChange(id: Task["id"], status: TaskStatus) {
    setActionError("");
    setBusyTaskId(id);

    try {
      const response = await fetch(`/api/tasks/${encodeURIComponent(String(id))}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error(await getApiErrorMessage(response, "Unable to update task."));
      }

      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === id ? { ...task, status } : task)),
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Unable to update task.");
    } finally {
      setBusyTaskId(null);
    }
  }

  // DELETE TASK
  function requestDelete(id: Task["id"]) {
    const selectedTask = tasks.find((task) => task.id === id);

    if (!selectedTask) return;

    setActionError("");
    setTaskToDelete(selectedTask);
  }

  async function confirmDelete() {
    if (!taskToDelete) return;

    const id = taskToDelete.id;

    setActionError("");
    setBusyTaskId(id);

    try {
      const response = await fetch(`/api/tasks/${encodeURIComponent(String(id))}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(await getApiErrorMessage(response, "Unable to delete task."));
      }

      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));

      setTaskToDelete(null);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Unable to delete task.");
    } finally {
      setBusyTaskId(null);
    }
  }

  return (
    <div className="space-y-4" aria-busy={busyTaskId !== null}>
      {/* ACTION ERROR */}
      {actionError && !taskToDelete && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
        >
          {actionError}
        </p>
      )}

      {/* EMPTY STATE */}
      {tasks.length === 0 ? (
        <Card className="border-dashed px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-slate-900">No tasks yet</h2>

          <p className="mt-2 text-sm text-slate-700">
            Create your first task to start organizing your academic work.
          </p>

          <ButtonLink href="/tasks/new" className="mt-5">
            Create your first task
          </ButtonLink>
        </Card>
      ) : (
        <>
          {/* TASK COUNT */}
          <p className="text-sm text-slate-700" aria-live="polite">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </p>

          {/* TASK CARDS */}
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={handleStatusChange}
              onDelete={requestDelete}
              disabled={busyTaskId !== null}
            />
          ))}
        </>
      )}

      <ConfirmDialog
        open={taskToDelete !== null}
        title="Delete task?"
        description={
          taskToDelete
            ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete task"
        cancelLabel="Keep task"
        loading={busyTaskId === taskToDelete?.id}
        error={taskToDelete ? actionError : ""}
        onConfirm={confirmDelete}
        onCancel={() => {
          setTaskToDelete(null);
          setActionError("");
        }}
      />
    </div>
  );
}
