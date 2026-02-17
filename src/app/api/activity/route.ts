import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || !['ADMIN'].includes(session.user.role)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
        prisma.activityLog.findMany({
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { name: true, email: true } } },
        }),
        prisma.activityLog.count(),
    ]);

    return NextResponse.json({ logs, total, pages: Math.ceil(total / limit) });
}
