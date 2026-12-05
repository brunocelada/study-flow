import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { deleteTask, getTaskById, updateTask } from "@/lib/db/tasks";
import { taskUpdateSchema } from "@/lib/validations/task";
import { revalidatePath } from "next/cache";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function getAuthenticatedStudentId() {
  const session = await auth();
  return session?.user?.id ?? null;
}

function parseTaskId(id: string): number | null {
  if (!/^\d+$/.test(id)) {
    return null;
  }

  const taskId = Number(id);

  if (!Number.isSafeInteger(taskId) || taskId <= 0) {
    return null;
  }

  return taskId;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const studentId = await getAuthenticatedStudentId();

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const taskId = parseTaskId(id);

  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  try {
    const task = await getTaskById(taskId, studentId);

    if (!task) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    return NextResponse.json(task);
  } catch (error) {
    console.error("Failed to fetch task:", error);

    return NextResponse.json({ error: "Unable to retrieve task." }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const studentId = await getAuthenticatedStudentId();

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const taskId = parseTaskId(id);

  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const validation = taskUpdateSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        error: validation.error.issues[0]?.message ?? "Invalid task data.",
      },
      { status: 400 },
    );
  }

  try {
    const task = await updateTask(taskId, studentId, validation.data);

    if (!task) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }
    revalidatePath("/tasks");
    revalidatePath("/dashboard");
    revalidatePath(`/tasks/${taskId}`);
    return NextResponse.json(task);
  } catch (error) {
    console.error("Failed to update task:", error);

    return NextResponse.json({ error: "Unable to update task." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const studentId = await getAuthenticatedStudentId();

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const taskId = parseTaskId(id);

  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  try {
    const deleted = await deleteTask(taskId, studentId);

    if (!deleted) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }
    revalidatePath("/tasks");
    revalidatePath("/dashboard");
    revalidatePath(`/tasks/${taskId}`);
    return NextResponse.json({ message: "Task deleted successfully." });
  } catch (error) {
    console.error("Failed to delete task:", error);

    return NextResponse.json({ error: "Unable to delete task." }, { status: 500 });
  }
}
