import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { auth } from "@/auth";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import OverviewCards, {
  type OverviewStat,
} from "@/components/dashboard/OverviewCards";
import { getTasksByStudentId } from "@/lib/db/tasks";
import { getStudySessionsByStudent } from "@/lib/db/sessions-db";

export const metadata = {
  title: "Dashboard | StudyFlow",
  description: "Overview of your StudyFlow activity.",
};

async function DashboardOverview() {
  await connection();

  const session = await auth();
  const studentId = session?.user?.id;

  if (!studentId) {
    redirect("/login");
  }

  const [tasks, studySessions] = await Promise.all([
    getTasksByStudentId(studentId),
    getStudySessionsByStudent(studentId),
  ]);

  const openTasks = tasks.filter(
    (task) => task.status !== "completed",
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  const overviewStats: OverviewStat[] = [
    {
      label: "Open tasks",
      value: String(openTasks),
      helper: `${tasks.length} total tasks`,
    },
    {
      label: "Completed tasks",
      value: String(completedTasks),
      helper: "Tasks marked as completed",
    },
    {
      label: "Study sessions",
      value: String(studySessions.length),
      helper: "Total study sessions",
    },
  ];

  return <OverviewCards stats={overviewStats} />;
}

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        <DashboardHeader />

        <Suspense
          fallback={
            <p className="text-sm text-slate-500">
              Loading overview...
            </p>
          }
        >
          <DashboardOverview />
        </Suspense>
      </div>
    </main>
  );
}
