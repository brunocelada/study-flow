/**
 * form-styles.ts
 *
 * Shared Tailwind CSS class tokens for StudyFlow forms.
 *
 * Responsibilities:
 * - Provides consistent styling across inputs, selects, textareas, labels,
 *   validation errors, and form action buttons for all form components.
 */

export const formStyles = {
  card: "bg-surface border border-border rounded-xl p-6 md:p-8 card-shadow space-y-6",
  label: "block text-sm font-medium text-foreground mb-1.5",
  input:
    "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors",
  error: "mt-1.5 text-xs font-medium text-red-600 dark:text-red-400",
  bannerError:
    "rounded-lg border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/30 p-3 text-sm text-red-600 dark:text-red-400",
  primaryButton:
    "bg-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors",
  secondaryButton:
    "bg-surface-secondary hover:bg-border text-foreground font-medium px-4 py-2 rounded-lg text-sm transition-colors",
   // Auth-specific helpers
  authPage: "min-h-screen flex items-center justify-center bg-background px-4 py-12",
  authContainer: "w-full max-w-md space-y-6",
  authLink: "font-medium text-primary hover:text-primary-hover transition-colors",  
} as const;
