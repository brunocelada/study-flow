// types/error/study-session.ts

export type StudySessionActionState = {
  errors?: {
    title?: string[];
    start_time?: string[];
    end_time?: string[];
    task_id?: string[];
    notes?: string[];
    status?: string[];
  };
  message?: string | null;
};
