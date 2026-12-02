/**
 * AppLayout
 *
 * Shared layout wrapper for all authenticated application routes inside `(app)`.
 *
 * Responsibilities:
 * - Wraps `AuthenticatedShell` in a `<Suspense>` boundary so request-time authentication
 *   (`connection()` + `auth()`) streams cleanly without blocking static prerendering.
 * - Redirects unauthenticated users to `/login` and renders the persistent `UserMenu`.
 */


import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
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
    <>
      <UserMenu />
      {children}
    </>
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
