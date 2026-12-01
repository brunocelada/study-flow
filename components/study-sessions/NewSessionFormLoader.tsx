/**
 * NewSessionFormLoader
 *
 * Async Server Component that prepares data for creating a new study session.
 *
 * Responsibilities:
 * - Opts into request-time rendering (`connection()`) and verifies the active user via `auth()`.
 * - Redirects unauthenticated visitors to `/login`.
 * - Fetches the authenticated student's tasks from `academic_tasks` and passes them to `SessionForm`.
 */


import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import SessionForm from '@/components/study-sessions/SessionForm';
import { auth } from "@/auth";
import { getTasksByStudentId } from '@/lib/db/sessions-db';

export async function NewSessionFormLoader(){
    await connection();
    const session = await auth();
    const studentId = session?.user?.id;

    if (!studentId){
        redirect('/login');
    }

    //Fetch the tasks for this student
    const tasks = await getTasksByStudentId(studentId);

    //Pass tasks into SessionForm
    return <SessionForm tasks={tasks} />
}