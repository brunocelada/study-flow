import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { createTask, getTasksByStudentId } from "@/lib/db/tasks";
import { taskInputSchema } from "@/lib/validations/task";
import { revalidatePath } from "next/cache";

export async function GET() {
  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const tasks = await getTasksByStudentId(studentId);

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return NextResponse.json({ error: "Unable to retrieve tasks." }, { status: 500 });
  }
}

export async function POST(request: Request) {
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

  const validation = taskInputSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        error: validation.error.issues[0]?.message ?? "Invalid task data.",
      },
      { status: 400 },
    );
  }

  try {
    const task = await createTask(validation.data, studentId);
    revalidatePath("/tasks");
    revalidatePath("/dashboard");
    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error("Failed to create task:", error);

    return NextResponse.json({ error: "Unable to create task." }, { status: 500 });
  }
}
