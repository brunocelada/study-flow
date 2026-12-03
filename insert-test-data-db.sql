-- 1. Enable pgcrypto for bcrypt password hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Create the users table if it doesn't exist
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);

-- 3. Insert or update all 5 accounts (password for all: Study1234!)
INSERT INTO users (id, email, password_hash)
VALUES
  ('usr_horacio01', 'horacio@test.com', crypt('Study1234!', gen_salt('bf', 12))),
  ('usr_01a9b8c7', 'usr_01a9b8c7@email.com', crypt('Study1234!', gen_salt('bf', 12))),
  ('usr_02d6e5f4', 'usr_02d6e5f4@email.com', crypt('Study1234!', gen_salt('bf', 12))),
  ('usr_03g3h2i1', 'usr_03g3h2i1@email.com', crypt('Study1234!', gen_salt('bf', 12))),
  ('usr_04j0k9l8', 'usr_04j0k9l8@email.com', crypt('Study1234!', gen_salt('bf', 12)))
ON CONFLICT (email) DO UPDATE
SET
  password_hash = EXCLUDED.password_hash;


-- 4. Create a test task (id will be 1)
INSERT INTO "AcademicTask" ("studentId", title, "courseName", status) 
VALUES (1, 'Build StudySession UI', 'WDD430', 'in-progress');

-- 5. Create a linked study session AND an unlinked study session
INSERT INTO "StudySession" ("studentId", "taskId", title, "startTime", "endTime", status, notes)
VALUES 
  (1, 1, 'Database & CRUD Setup', '2026-11-20 18:00:00', '2026-11-20 19:30:00', 'scheduled', 'Focus on POST and GET routes'),
  (1, NULL, 'General React Review', '2026-11-21 10:00:00', '2026-11-21 11:00:00', 'completed', 'Standalone review session');
