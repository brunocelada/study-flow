import { NextResponse, connection } from "next/server";
import { getStudySessionsByStudent } from "@/lib/db/sessions-db";
import { auth } from "@/auth";


export async function GET() {
    await connection();
    const session = await auth();
    const studentId = session?.user?.id;

    if (!studentId) {
        return NextResponse.json(
            {error: "Unauthorized" },
            {status: 401}
        );
    }

    try{        
        const sessions = await getStudySessionsByStudent(studentId);
        return NextResponse.json(sessions, { status: 200});
    }catch(error){
        console.error('GET /api/study-sessions error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch study sessions' },
            { status: 500}
        );
    }
}