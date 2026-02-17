import prisma from './prisma';

export async function logActivity(
    action: string,
    details?: string,
    userId?: string,
    ipAddress?: string
) {
    try {
        await prisma.activityLog.create({
            data: { action, details, userId, ipAddress },
        });
    } catch (error) {
        console.error('Failed to log activity:', error);
    }
}
