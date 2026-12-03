"use client";

import Link from "next/link";
import { useActionState } from "react";
import { formStyles } from "@/lib/styles/form-styles";

import {
  loginAction,
  type LoginState,
} from "@/app/(auth)/actions";

const initialState: LoginState = {};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <main className={formStyles.authPage}>
      <div className={formStyles.authContainer}>
        <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Sign in
            </h1>

            <form action={formAction}>
              <div>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={formStyles.input}
                  required
                />
              </div>

              <div>
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  className={formStyles.input}
                  required
                />
              </div>
                <div className={formStyles.error}>
                  {state.error && <p role="alert">{state.error}</p>}
                </div>
              <button type="submit" disabled={isPending} className={formStyles.primaryButton}>
                {isPending ? "Signing in..." : "Sign in"}
              </button>
            </form>

          <p>
            Don&apos;t have an account? <Link href="/register" className={formStyles.secondaryButton}>
              Create account
            </Link>
          </p>
        </div>
      </div>
    </main>    
    );
}
