'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface ActivityLogEntry {
    id: string;
    action: string;
    details: string | null;
    createdAt: string;
    user: { name: string; email: string } | null;
}

export default function ActivityPage() {
    const [logs, setLogs] = useState<ActivityLogEntry[]>([]);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [loading, setLoading] = useState(false);

    const loadLogs = (p: number) => {
        setLoading(true);
        fetch(`/api/activity?page=${p}&limit=20`)
            .then((r) => r.json())
            .then((data) => {
                setLogs(data.logs);
                setPages(data.pages);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => { loadLogs(page); }, [page]);

    const getActionBadge = (action: string) => {
        if (action.includes('LOGIN')) return 'badge-active';
        if (action.includes('CREATE')) return 'badge-admin';
        if (action.includes('UPDATE')) return 'badge-editor';
        if (action.includes('DELETE')) return 'badge-inactive';
        return 'badge-viewer';
    };

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
                <button className="btn btn-ghost" onClick={() => loadLogs(page)}>
                    <RefreshCw size={16} /> Actualizar
                </button>
            </div>

            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Usuario</th>
                            <th>Acción</th>
                            <th>Detalles</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={4} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>Cargando...</td></tr>
                        ) : logs.length === 0 ? (
                            <tr><td colSpan={4} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>No hay registros de actividad</td></tr>
                        ) : (
                            logs.map((log) => (
                                <tr key={log.id}>
                                    <td style={{ whiteSpace: 'nowrap' }}>{new Date(log.createdAt).toLocaleString('es')}</td>
                                    <td style={{ fontWeight: 500 }}>{log.user?.name || 'Sistema'}</td>
                                    <td><span className={`badge ${getActionBadge(log.action)}`}>{log.action}</span></td>
                                    <td style={{ maxWidth: '400px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{log.details || '—'}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>
                        ← Anterior
                    </button>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', fontSize: '0.85rem' }}>
                        Página {page} de {pages}
                    </span>
                    <button className="btn btn-sm btn-ghost" onClick={() => setPage(Math.min(pages, page + 1))} disabled={page === pages}>
                        Siguiente →
                    </button>
                </div>
            )}
        </>
    );
}
