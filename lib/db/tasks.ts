import { sql } from "@/lib/db/client";
import type { Task, TaskInput, TaskPriority, TaskStatus, TaskUpdate } from "@/types/task";

type TaskRow = {
  id: number;
  student_id: string;
  title: string;
  course_name: string | null;
  description: string | null;
  due_date: Date | string | null;
  estimated_duration: number | null;
  priority: string | null;
  status: string;
};

function mapTask(row: TaskRow): Task {
  const normalizedPriority = row.priority?.toLowerCase();

  const priority: TaskPriority =
    normalizedPriority === "low" || normalizedPriority === "high" ? normalizedPriority : "medium";

  const normalizedStatus = row.status?.toLowerCase().replaceAll("_", " ");

  const status: TaskStatus =
    normalizedStatus === "in progress" || normalizedStatus === "completed"
      ? normalizedStatus
      : "pending";

  return {
    id: row.id,
    studentId: row.student_id,
    title: row.title,
    course: row.course_name,
    description: row.description,
    dueDate:
      row.due_date instanceof Date
        ? row.due_date.toISOString().slice(0, 10)
        : (row.due_date?.slice(0, 10) ?? null),
    estimatedDuration: row.estimated_duration,
    priority,
    status,
  };
}

export async function getTasksByStudentId(studentId: string): Promise<Task[]> {
  const rows = (await sql`
    SELECT
      id,
      student_id,
      title,
      course_name,
      description,
      due_date,
      estimated_duration,
      priority,
      status
    FROM academic_tasks
    WHERE student_id = ${studentId}
    ORDER BY due_date ASC NULLS LAST
  `) as TaskRow[];

  return rows.map(mapTask);
}

export async function getTaskById(id: number, studentId: string): Promise<Task | null> {
  const rows = (await sql`
    SELECT
      id,
      student_id,
      title,
      course_name,
      description,
      due_date,
      estimated_duration,
      priority,
      status
    FROM academic_tasks
    WHERE id = ${id}
    AND student_id = ${studentId}
    LIMIT 1
  `) as TaskRow[];

  return rows[0] ? mapTask(rows[0]) : null;
}

export async function createTask(task: TaskInput, studentId: string): Promise<Task> {
  const rows = (await sql`
    INSERT INTO academic_tasks (
      student_id,
      title,
      course_name,
      description,
      due_date,
      estimated_duration,
      priority,
      status
    )
    VALUES (
      ${studentId},
      ${task.title},
      ${task.course},
      ${task.description},
      ${task.dueDate},
      ${task.estimatedDuration},
      ${task.priority},
      ${task.status}
    )
    RETURNING
      id,
      student_id,
      title,
      course_name,
      description,
      due_date,
      estimated_duration,
      priority,
      status
  `) as TaskRow[];

  return mapTask(rows[0]);
}

export async function updateTask(
  id: number,
  studentId: string,
  updates: TaskUpdate,
): Promise<Task | null> {
  const rows = (await sql`
    UPDATE academic_tasks
    SET
      title = CASE
        WHEN ${updates.title !== undefined} THEN ${updates.title ?? null}
        ELSE title
      END,
      course_name = CASE
        WHEN ${updates.course !== undefined} THEN ${updates.course}
        ELSE course_name
      END,
      description = CASE
        WHEN ${updates.description !== undefined} THEN ${updates.description}
        ELSE description
      END,
      due_date = CASE
        WHEN ${updates.dueDate !== undefined} THEN ${updates.dueDate}
        ELSE due_date
      END,
      estimated_duration = CASE
        WHEN ${updates.estimatedDuration !== undefined} THEN ${updates.estimatedDuration}
        ELSE estimated_duration
      END,
      priority = CASE
        WHEN ${updates.priority !== undefined} THEN ${updates.priority}
        ELSE priority
      END,
      status = CASE
        WHEN ${updates.status !== undefined} THEN ${updates.status}
        ELSE status
      END,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
      AND student_id = ${studentId}
    RETURNING
      id,
      student_id,
      title,
      course_name,
      description,
      due_date,
      estimated_duration,
      priority,
      status
  `) as TaskRow[];

  return rows[0] ? mapTask(rows[0]) : null;
}

export async function deleteTask(id: number, studentId: string): Promise<boolean> {
  const rows = (await sql`
    DELETE FROM academic_tasks
    WHERE id = ${id}
      AND student_id = ${studentId}
    RETURNING id
  `) as { id: number }[];

  return rows.length > 0;
}
