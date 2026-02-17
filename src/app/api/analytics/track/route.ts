import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { type, page, clickType } = body;

        if (type === 'pageview') {
            await prisma.pageView.create({
                data: {
                    page: page || '/',
                    userAgent: req.headers.get('user-agent') || undefined,
                },
            });
        } else if (type === 'click') {
            await prisma.contactClick.create({
                data: {
                    type: clickType || 'whatsapp_float',
                    page: page || '/',
                },
            });
        }

        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json({ error: 'Failed to track' }, { status: 500 });
    }
}
