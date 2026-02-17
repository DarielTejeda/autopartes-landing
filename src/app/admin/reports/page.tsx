'use client';

import { useEffect, useState } from 'react';
import { Download, Calendar } from 'lucide-react';

interface ReportData {
    totalViews: number;
    totalClicks: number;
}

export default function ReportsPage() {
    const [data, setData] = useState<ReportData | null>(null);
    const [days, setDays] = useState(30);

    useEffect(() => {
        fetch(`/api/reports?days=${days}`)
            .then((r) => r.json())
            .then(setData)
            .catch(console.error);
    }, [days]);

    const exportCSV = () => {
        window.open(`/api/reports?days=${days}&format=csv`, '_blank');
    };

    return (
        <>
            {/* Filters */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Calendar size={18} style={{ color: 'var(--text-muted)' }} />
                    {[7, 14, 30, 60, 90].map((d) => (
                        <button
                            key={d}
                            onClick={() => setDays(d)}
                            className={`btn btn-sm ${days === d ? 'btn-accent' : 'btn-ghost'}`}
                        >
                            {d} días
                        </button>
                    ))}
                </div>
                <button className="btn btn-accent" onClick={exportCSV}>
                    <Download size={16} /> Exportar CSV
                </button>
            </div>

            {/* Summary cards */}
            {data && (
                <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    <div className="stat-card">
                        <div className="stat-card-header">
                            <span>Total Visitas</span>
                        </div>
                        <div className="stat-value">{data.totalViews.toLocaleString()}</div>
                        <div className="stat-change">En los últimos {days} días</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-card-header">
                            <span>Total Clicks WhatsApp</span>
                        </div>
                        <div className="stat-value">{data.totalClicks.toLocaleString()}</div>
                        <div className="stat-change">En los últimos {days} días</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-card-header">
                            <span>Tasa de Conversión</span>
                        </div>
                        <div className="stat-value">
                            {data.totalViews > 0 ? ((data.totalClicks / data.totalViews) * 100).toFixed(1) : '0'}%
                        </div>
                        <div className="stat-change">Clicks / Visitas</div>
                    </div>
                </div>
            )}

            {/* Info */}
            <div className="admin-table-wrap" style={{ padding: '32px', textAlign: 'center' }}>
                <h3 style={{ marginBottom: '12px' }}>📊 Exportar Reportes Detallados</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.95rem' }}>
                    Haz clic en &quot;Exportar CSV&quot; para descargar un reporte detallado con todas las visitas y clicks de WhatsApp del período seleccionado.
                    El archivo CSV puede abrirse en Excel, Google Sheets u cualquier programa de hojas de cálculo.
                </p>
                <button className="btn btn-accent" onClick={exportCSV} style={{ fontSize: '1rem', padding: '14px 28px' }}>
                    <Download size={18} /> Descargar Reporte Completo
                </button>
            </div>
        </>
    );
}
