import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { logActivity } from '@/lib/activity';

export async function GET() {
    const categories = await prisma.category.findMany({ orderBy: { order: 'asc' } });
    return NextResponse.json(categories);
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const cat = await prisma.category.create({ data: body });
    await logActivity('CREATE_CATEGORY', `Created category ${body.name}`, session.user.id);
    return NextResponse.json(cat, { status: 201 });
}

export async function PUT(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { id, ...data } = body;
    const cat = await prisma.category.update({ where: { id }, data });
    await logActivity('UPDATE_CATEGORY', `Updated category ${cat.name}`, session.user.id);
    return NextResponse.json(cat);
}

export async function DELETE(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || session.user.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    await prisma.category.delete({ where: { id } });
    await logActivity('DELETE_CATEGORY', `Deleted category ${id}`, session.user.id);
    return NextResponse.json({ ok: true });
}
