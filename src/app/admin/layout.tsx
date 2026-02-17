'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import Providers from '@/components/Providers';
import {
    LayoutDashboard, Users, FileText, BarChart3,
    Activity, LogOut, ChevronLeft, Settings
} from 'lucide-react';

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        }
    }, [status, router]);

    if (status === 'loading') {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
                <div style={{ color: 'var(--text-muted)' }}>Cargando...</div>
            </div>
        );
    }

    if (!session) return null;

    const navItems = [
        { href: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { href: '/admin/users', label: 'Usuarios', icon: <Users size={18} />, adminOnly: true },
        { href: '/admin/content', label: 'Contenido', icon: <FileText size={18} /> },
        { href: '/admin/reports', label: 'Reportes', icon: <BarChart3 size={18} /> },
        { href: '/admin/activity', label: 'Actividad', icon: <Activity size={18} />, adminOnly: true },
    ];

    const role = (session?.user as { role?: string })?.role || 'VIEWER';

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-sidebar-brand">
                    <h2>⚡ AutoPartes <span>Admin</span></h2>
                </div>
                <ul className="admin-nav">
                    {navItems
                        .filter((item) => !item.adminOnly || role === 'ADMIN')
                        .map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={pathname === item.href ? 'active' : ''}
                                >
                                    {item.icon}
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    <li style={{ marginTop: '24px', borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem' }}>
                            <ChevronLeft size={18} />
                            Ver Sitio
                        </Link>
                    </li>
                    <li>
                        <button
                            onClick={() => signOut({ callbackUrl: '/login' })}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                                color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer',
                                fontSize: '0.9rem', fontWeight: 500, width: '100%', fontFamily: 'inherit'
                            }}
                        >
                            <LogOut size={18} />
                            Cerrar Sesión
                        </button>
                    </li>
                </ul>
            </aside>
            <main className="admin-main">
                <div className="admin-header">
                    <div>
                        <h1>{navItems.find((i) => i.href === pathname)?.label || 'Admin'}</h1>
                    </div>
                    <div className="admin-header-right">
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            {session.user?.name} ({role})
                        </span>
                    </div>
                </div>
                {children}
            </main>
        </div>
    );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <Providers>
            <AdminLayoutInner>{children}</AdminLayoutInner>
        </Providers>
    );
}
