CREATE TABLE IF NOT EXISTS academic_tasks (
    id SERIAL PRIMARY KEY,
    student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    course_name TEXT,
    description TEXT,
    due_date TIMESTAMPTZ,
    estimated_duration INTEGER,
    priority TEXT NOT NULL CHECK (LOWER(priority) IN ('low', 'medium', 'high')),
    status TEXT NOT NULL CHECK (
        LOWER(status) IN ('pending', 'in progress', 'completed')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);