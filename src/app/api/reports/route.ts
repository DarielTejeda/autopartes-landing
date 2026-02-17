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
    const days = parseInt(searchParams.get('days') || '30');
    const since = new Date();
    since.setDate(since.getDate() - days);

    const [pageViews, contactClicks] = await Promise.all([
        prisma.pageView.findMany({
            where: { createdAt: { gte: since } },
            select: { page: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
        }),
        prisma.contactClick.findMany({
            where: { createdAt: { gte: since } },
            select: { type: true, page: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
        }),
    ]);

    // Build CSV
    let csv = 'Tipo,Pagina,Detalle,Fecha\n';
    pageViews.forEach((v) => {
        csv += `Visita,${v.page},,${v.createdAt.toISOString()}\n`;
    });
    contactClicks.forEach((c) => {
        csv += `Click,${c.page},${c.type},${c.createdAt.toISOString()}\n`;
    });

    const format = searchParams.get('format');
    if (format === 'csv') {
        return new Response(csv, {
            headers: {
                'Content-Type': 'text/csv',
                'Content-Disposition': `attachment; filename=reporte_${days}d.csv`,
            },
        });
    }

    return NextResponse.json({
        totalViews: pageViews.length,
        totalClicks: contactClicks.length,
        pageViews: pageViews.slice(0, 100),
        contactClicks: contactClicks.slice(0, 100),
    });
}
