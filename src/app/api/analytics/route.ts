import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const days = parseInt(searchParams.get('days') || '30');
    const since = new Date();
    since.setDate(since.getDate() - days);

    const [totalViews, totalClicks, viewsByDay, clicksByType, recentActivity] = await Promise.all([
        prisma.pageView.count({ where: { createdAt: { gte: since } } }),
        prisma.contactClick.count({ where: { createdAt: { gte: since } } }),
        prisma.$queryRawUnsafe<Array<{ day: string; count: number }>>(
            `SELECT date(createdAt) as day, COUNT(*) as count FROM PageView WHERE createdAt >= ? GROUP BY date(createdAt) ORDER BY day`,
            since.toISOString()
        ),
        prisma.$queryRawUnsafe<Array<{ type: string; count: number }>>(
            `SELECT type, COUNT(*) as count FROM ContactClick WHERE createdAt >= ? GROUP BY type`,
            since.toISOString()
        ),
        prisma.activityLog.findMany({
            take: 10,
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { name: true, email: true } } },
        }),
    ]);

    const totalUsers = await prisma.user.count();

    return NextResponse.json({
        totalViews,
        totalClicks,
        totalUsers,
        viewsByDay,
        clicksByType,
        recentActivity,
    });
}
