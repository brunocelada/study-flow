"use client";

import Link from "next/link";
import { useActionState } from "react";
import { formStyles } from "@/lib/styles/form-styles";

import {
  registerAction,
  type RegisterState,
} from "@/app/(auth)/actions";

const initialState: RegisterState = {};

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState,
  );

  return (
    <main className={formStyles.authPage}>
      <div className={formStyles.authContainer}>
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Create account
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
                autoComplete="new-password"
                className={formStyles.input}
                minLength={8}
                maxLength={72}
                required
              />
            </div>
            <div>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                className={formStyles.input}
                minLength={8}
                maxLength={72}
                required
              />
            </div>
          

          <div className={formStyles.error}>
            {state.error && <p role="alert">{state.error}</p>}
          </div>
          <button type="submit" disabled={isPending} className={formStyles.primaryButton}>
            {isPending ? "Creating account..." : "Create account"}
          </button>
        </form>

          <p>
            Already have an account? <Link href="/login" className={formStyles.secondaryButton}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
