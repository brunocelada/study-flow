import { NextResponse } from "next/server";
import { getStudySessionById } from "@/lib/db/sessions-db";
import { auth } from "@/auth";


export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }>}
) {
    const authSession = await auth();
    const studentId = authSession?.user?.id;

    if(!studentId){
        return NextResponse.json(
            {error: "Unauthorized"},
            {status: 401}
        );
    }
    try{
        const { id } = await params;
        const sessionId = Number(id);
        //Guard against non-numeric IDs like /api/study-session/abc
        if (isNaN(sessionId) || sessionId <= 0){
            return NextResponse.json(
                { error: 'Invalid session ID'},
                { status: 400}
            );
        }
        
        const studySession = await getStudySessionById(sessionId, studentId);
        
        if (!studySession){
            return NextResponse.json(
                { error: 'StudySession not found'},
                { status: 404 }
            )
        }
        
        return NextResponse.json(studySession, { status: 200});
    }catch(error){
        console.error('GET /api/study-sessions/[id] error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch session' },
            { status: 500}
        );
    }
    
}