import { NextResponse } from "next/server";
import { deleteTask, getTaskById, updateTask } from "@/lib/db/tasks";
import { taskUpdateSchema } from "@/lib/validations/task";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  const taskId = Number(id);

  if (!Number.isSafeInteger(taskId) || taskId <= 0) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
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
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  const taskId = Number(id);

  if (!Number.isSafeInteger(taskId) || taskId <= 0) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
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
    return NextResponse.json(task);
  } catch (error) {
    console.error("Failed to update task:", error);

    return NextResponse.json({ error: "Unable to update task." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  const taskId = Number(id);

  if (!Number.isSafeInteger(taskId) || taskId <= 0) {
    return NextResponse.json({ error: "Invalid task ID." }, { status: 400 });
  }

  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const deleted = await deleteTask(taskId, studentId);

    if (!deleted) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }
    revalidatePath("/tasks");
    return NextResponse.json({ message: "Task deleted successfully." });
  } catch (error) {
    console.error("Failed to delete task:", error);

    return NextResponse.json({ error: "Unable to delete task." }, { status: 500 });
  }
}
