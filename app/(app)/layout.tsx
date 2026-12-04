/**
 * AppLayout
 *
 * Shared layout wrapper for all authenticated application routes inside `(app)`.
 *
 * Responsibilities:
 * - Verify the authenticated user session.
 * - Redirect unauthenticated users to `/login`.
 * - Render the persistent authenticated navigation.
 * - Render the user menu and authenticated page content.
 */

import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { auth } from "@/auth";
import DashboardNav from "@/components/dashboard/DashboardNav";
import UserMenu from "@/components/layout/UserMenu";

async function AuthenticatedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <DashboardNav />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-end border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <UserMenu />
        </div>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
