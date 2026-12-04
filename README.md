# StudyFlow

StudyFlow is a full-stack web application developed for the **WDD430 course at BYU-Idaho**. The application helps students organize academic tasks and study sessions in one place, providing authenticated users with a dashboard to monitor their academic workload and study activity.

## Team Members

- Ronaldo Venancio
- Obakeng Kennedy Diphala
- Horacio Velarde Riquelme
- Bruno Celada

## Project Description

StudyFlow provides students with a centralized workspace for managing assignments, deadlines, and study sessions.

Users can create an account, sign in securely, create and manage academic tasks, schedule study sessions, and view an overview of their activity through the authenticated dashboard.

The application uses user-specific data throughout the protected areas of the system. Tasks and study sessions are associated with the authenticated student's account.

## Live Application

StudyFlow is deployed on Vercel:

**Production URL:** https://study-flow-lilac-one.vercel.app

## Implemented Features

### Authentication

- User registration with email and password
- Password confirmation validation
- Password length validation
- Password hashing with bcrypt
- Credential-based authentication
- Protected application routes
- Authenticated user sessions
- Sign out functionality

### Dashboard

Authenticated users can access a dashboard that displays:

- Open task count
- Completed task count
- Total study sessions
- Navigation to Tasks and Study Sessions
- Quick access to create a new task

Dashboard data is loaded for the authenticated user.

### Academic Tasks

Users can:

- View their tasks
- Create a task
- View task details
- Update task information
- Change task status
- Mark tasks as completed
- Reopen completed tasks
- Delete tasks

Task operations are restricted to the authenticated owner.

### Study Sessions

Users can:

- View their study sessions
- Create a study session
- View session details
- Edit a study session
- Delete a study session
- Associate a session with one of their academic tasks

Study Session operations use the authenticated student's ID, and linked tasks are verified to belong to the same user.

## Technology Stack

### Frontend

- Next.js 16.4.5
- React 19.3
- TypeScript
- Tailwind CSS 4

### Backend

- Next.js App Router
- Next.js Route Handlers
- Server Actions
- NextAuth / Auth.js v5
- Zod
- bcryptjs

### Database

- PostgreSQL
- Neon Postgres
- `@neondatabase/serverless`
- `@vercel/postgres`

### Development Tools

- ESLint
- Prettier
- Turbopack

## Authentication

StudyFlow uses credential-based authentication with Auth.js / NextAuth.

Passwords are not stored in plain text. During registration, passwords are hashed with `bcryptjs` before being stored in the database.

The authenticated user's ID is included in the session and is used to scope protected application data to the correct student.

Protected application areas include:

- `/dashboard`
- `/tasks`
- `/study-sessions`
- `/user`

Unauthenticated users attempting to access protected application areas are redirected to the login flow.

## Database Structure

The core database contains three primary entities.

### `users`

Stores student accounts.

Important fields include:

- `id`
- `email`
- `password_hash`

### `academic_tasks`

Stores academic work associated with a student.

Each task references its owner through `student_id`.

### `study_sessions`

Stores study sessions associated with a student.

A study session may optionally reference an academic task.

### Relationships

- One user can have many academic tasks.
- One user can have many study sessions.
- One academic task can be associated with many study sessions.
- A study session can exist without an associated academic task.
- Deleting a user deletes that user's tasks and study sessions.
- Deleting an academic task preserves associated study sessions and sets their `task_id` to `NULL`.

## Environment Variables

Create a `.env.local` file in the root of the project.

The application uses the following environment variables:

```env
DATABASE_URL=
AUTH_SECRET=
```

### `DATABASE_URL`

PostgreSQL connection string for the Neon database.

Example format:

```text
postgresql://user:password@host/database?sslmode=require
```

Do not commit a real database connection string.

### `AUTH_SECRET`

Secret used by Auth.js for authentication-related security.

A secure value can be generated locally with:

```bash
openssl rand -base64 33
```

Never commit the real secret.

The repository contains `.env.example` as a safe configuration reference.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/brunocelada/study-flow.git
cd study-flow
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file:

```env
DATABASE_URL=your_database_connection_string
AUTH_SECRET=your_auth_secret
```

### 4. Configure the database

StudyFlow uses PostgreSQL with Neon.

Database migration files are located in:

```text
db/migrations/
```

The documented migration sequence is:

1. `001_create_users.sql`
2. `002_create_academic_tasks.sql`
3. `003_create_study_sessions.sql`
4. `004_create_indexes.sql`
5. `005_add_password_hash_to_users.sql`

The repository also contains:

```text
002_create_academic_tasks_v2.sql
```

This file is not part of the migration sequence currently documented in `db/MIGRATIONS.md`.

### 5. Verify the database connection

```bash
npm run db:check
```

A successful connection returns:

```text
Database connection successful.
```

### 6. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Next.js development server.

### Production Build

```bash
npm run build
```

Creates an optimized production build and performs TypeScript/build validation.

### Production Server

```bash
npm run start
```

Starts the production server after a successful build.

### Lint

```bash
npm run lint
```

Runs ESLint.

### Format

```bash
npm run format
```

Formats project files using Prettier.

### Format Check

```bash
npm run format:check
```

Checks formatting without modifying files.

### Database Check

```bash
npm run db:check
```

Tests the configured PostgreSQL database connection.

## Main Routes

### Public Routes

| Route       | Description               |
| ----------- | ------------------------- |
| `/`         | StudyFlow landing page    |
| `/login`    | User login                |
| `/register` | User account registration |

### Protected Routes

| Route                         | Description                     |
| ----------------------------- | ------------------------------- |
| `/dashboard`                  | Authenticated activity overview |
| `/tasks`                      | Academic task list              |
| `/tasks/new`                  | Create a new academic task      |
| `/tasks/[id]`                 | View and manage a task          |
| `/study-sessions`             | Study Session list              |
| `/study-sessions/new`         | Create a Study Session          |
| `/study-sessions/[id]`        | View Study Session details      |
| `/study-sessions/[id]/edit`   | Edit a Study Session            |
| `/study-sessions/[id]/delete` | Delete a Study Session          |
| `/user`                       | Authenticated user area         |

## API Routes

StudyFlow includes Route Handlers for:

```text
/api/tasks
/api/tasks/[id]
/api/study-sessions
/api/study-sessions/[id]
/api/auth/[...nextauth]
```

Task and Study Session operations use the authenticated user's identity rather than a hardcoded student ID.

## Rendering Configuration

The application uses:

- Next.js Cache Components
- Partial Prefetching
- Partial Prerendering for authenticated application routes
- React Suspense boundaries for request-time authenticated content

Request-dependent authentication is handled at request time where required.

## Validation

The final project has been validated with:

```bash
npm run build
```

The production build successfully:

- Compiles the application
- Performs TypeScript validation
- Collects page data
- Generates the application routes
- Completes production optimization

The main application flows were also smoke-tested locally after the final branch merges:

- Landing page
- Login
- Dashboard
- Tasks
- Study Sessions

## Deployment

The application is deployed using Vercel.

**Production URL:**
https://study-flow-lilac-one.vercel.app

Production deployments require the application's environment variables to be configured in the hosting environment.

Do not expose production credentials or secrets in the repository.

## Known Issues and Opportunities

The current version focuses on the core StudyFlow MVP. The following areas are opportunities for future improvement:

- Add task filtering and sorting options to help students organize larger workloads.
- Expand the dashboard with richer upcoming task and study-session information.
- Add automated test coverage for core authentication, task, study-session, and ownership workflows.
- Continue accessibility and responsive-design validation across additional devices and viewport sizes.
- Continue refining the Study Sessions interface and visual consistency as the product evolves.

## Project Status

The current version represents the StudyFlow MVP developed for the WDD430 Team Project.

The implemented MVP focuses on:

- Authentication
- Student-specific data access
- Academic task management
- Study Session management
- Dashboard overview
- PostgreSQL persistence
- Production deployment
