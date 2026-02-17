import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { logActivity } from '@/lib/activity';

// GET all content
export async function GET() {
    const contents = await prisma.siteContent.findMany();
    const result: Record<string, string> = {};
    contents.forEach((c) => { result[c.key] = c.value; });
    return NextResponse.json(result);
}

// PUT update content
export async function PUT(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const entries = Object.entries(body) as [string, string][];

    for (const [key, value] of entries) {
        await prisma.siteContent.upsert({
            where: { key },
            update: { value },
            create: { key, value },
        });
    }

    await logActivity('UPDATE_CONTENT', `Updated ${entries.length} content fields`, session.user.id);

    return NextResponse.json({ ok: true });
}
