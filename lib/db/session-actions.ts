'use server';

import { auth } from '@/auth';
import { sql } from '@vercel/postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { validateStudySessionForm } from '@/types/validations/study-session';
import { StudySessionActionState } from '@/types/error/study-session'
import { verifyTaskOwnership } from './sessions-db';

export async function createStudySession(
    prevState: StudySessionActionState,
    formData: FormData
): Promise<StudySessionActionState>{
    const session = await auth();
    const studentId = session?.user?.id;
    if (!studentId) {
        return { message: 'You must be logged in to create a study session.'};
    }

    const validateFields = validateStudySessionForm(formData);
    if (!validateFields.success) {
        return {
            errors: validateFields.error.flatten().fieldErrors,
            message: 'Please fix the errors below',
        }
    }
    
    const { title, start_time, end_time, task_id, status, notes } = validateFields.data;
    try{
        if (task_id !== null) {
            const ownsTask = await verifyTaskOwnership(task_id, studentId);
            if (!ownsTask) {
                return {
                errors: {
                    task_id: ["Selected task does not belong to your account."],
                },
                message: "Please select a valid task.",
                };
            }
        }

        await sql`
            INSERT INTO study_sessions(
            student_id,
            task_id,
            title,
            start_time,
            end_time,
            status,
            notes
            )
            VALUES (
            ${studentId},
            ${task_id},
            ${title},
            ${start_time},
            ${end_time},
            ${status},
            ${notes}
            )
        `;
    }catch (error){
        console.error('Database Error:', error);
        return {
            message: 'Database Error: Failed to create study session.',
        };
    }    
    
    revalidatePath('/study-sessions', 'layout');
    redirect('/study-sessions');
    
}

export async function updateStudySession(
    id: number,
    prevState: StudySessionActionState,
    formData: FormData
    ): Promise<StudySessionActionState>{
        const session= await auth();
        const studentId = session?.user?.id;
        if(!studentId){
            return { message: 'You must be logged in to update a study session'};
        }

        const validateFields = validateStudySessionForm(formData);
        if(!validateFields.success){
            return {
                errors: validateFields.error.flatten().fieldErrors,
                message: 'Please fix the errors below.',
            };
        }

        const { task_id, title, start_time, end_time, status, notes} = validateFields.data;
        try{

            if (task_id !== null) {
                const ownsTask = await verifyTaskOwnership(task_id, studentId);
                if (!ownsTask) {
                    return {
                        errors: {
                            task_id: ["Selected task does not belong to your account."],
                        },
                        message: "Please select a valid task.",
                    };
                }
            }
            
            const result = await sql`
            UPDATE study_sessions
            SET
                task_id = ${task_id},
                title = ${title},
                start_time = ${start_time},
                end_time = ${end_time},
                status = ${status},
                notes = ${notes}
            WHERE
                id = ${id}
                AND student_id = ${studentId}
            RETURNING id    
            `;

            if (result.rowCount === 0) {
                return {
                    message: 'Study session not found or you are not authorized to update it.'
                }
            }
        }catch (error){
            console.error("Database error. Update study_sessions:", error);
            return {
                message: 'Failed to update study session.',
            };
        };

        revalidatePath('/study-sessions', 'layout');
        redirect('/study-sessions');
    }

export async function deleteStudySession(id:number){
    
    if (!Number.isSafeInteger(id) || id <= 0) {
        return { message: 'Invalid study session ID.' };
    }
   
    const session= await auth();
    const studentId = session?.user?.id;

    if(!studentId) {
        return {
            message: 'You must be logged in to delete this session.',
        }
    }

    try{
        const result = await sql`
            DELETE
            FROM study_sessions
            WHERE
                id = ${id}
                AND 
                student_id = ${studentId}
            RETURNING id
            `;
        if (result.rowCount === 0) {
            return {
                    message: 'Study session not found or you are not authorized to delete it.'
                }
        }
        }catch (error){
            console.error("Database error. Delete study session.", error);
            return {
                message: 'Failed to delete study session.',
            };

        };

    revalidatePath('/study-sessions');
    redirect('/study-sessions');    
}
