'use client';

import { useEffect, useState, useRef } from 'react';
import { Eye, MousePointerClick, Users, TrendingUp } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

interface AnalyticsData {
    totalViews: number;
    totalClicks: number;
    totalUsers: number;
    viewsByDay: Array<{ day: string; count: number }>;
    clicksByType: Array<{ type: string; count: number }>;
    recentActivity: Array<{
        id: string;
        action: string;
        details: string | null;
        createdAt: string;
        user: { name: string; email: string } | null;
    }>;
}

export default function AdminDashboard() {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [days, setDays] = useState(30);

    useEffect(() => {
        fetch(`/api/analytics?days=${days}`)
            .then((r) => r.json())
            .then(setData)
            .catch(console.error);
    }, [days]);

    if (!data) {
        return <div style={{ color: 'var(--text-muted)', padding: '48px', textAlign: 'center' }}>Cargando estadísticas...</div>;
    }

    const viewsChartData = {
        labels: data.viewsByDay.map((d) => {
            const date = new Date(d.day);
            return `${date.getDate()}/${date.getMonth() + 1}`;
        }),
        datasets: [{
            label: 'Visitas',
            data: data.viewsByDay.map((d) => Number(d.count)),
            borderColor: '#f5a623',
            backgroundColor: 'rgba(245, 166, 35, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: '#f5a623',
        }],
    };

    const clicksChartData = {
        labels: data.clicksByType.map((c) => {
            const labels: Record<string, string> = {
                whatsapp_hero: 'Hero',
                whatsapp_float: 'Flotante',
                whatsapp_cta: 'CTA',
                whatsapp_nav: 'Navbar',
            };
            return labels[c.type] || c.type;
        }),
        datasets: [{
            label: 'Clicks',
            data: data.clicksByType.map((c) => Number(c.count)),
            backgroundColor: ['#f5a623', '#3b82f6', '#22c55e', '#ef4444'],
            borderRadius: 8,
        }],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } },
            },
            y: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } },
            },
        },
        plugins: {
            legend: { display: false },
        },
    };

    return (
        <>
            {/* Period filter */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                {[7, 14, 30, 90].map((d) => (
                    <button
                        key={d}
                        onClick={() => setDays(d)}
                        className={`btn btn-sm ${days === d ? 'btn-accent' : 'btn-ghost'}`}
                    >
                        {d} días
                    </button>
                ))}
            </div>

            {/* KPI Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-card-header">
                        <span>Visitas Totales</span>
                        <div className="stat-icon blue"><Eye size={18} /></div>
                    </div>
                    <div className="stat-value">{data.totalViews.toLocaleString()}</div>
                    <div className="stat-change">Últimos {days} días</div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-header">
                        <span>Clicks WhatsApp</span>
                        <div className="stat-icon green"><MousePointerClick size={18} /></div>
                    </div>
                    <div className="stat-value">{data.totalClicks.toLocaleString()}</div>
                    <div className="stat-change">Últimos {days} días</div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-header">
                        <span>Tasa de Conversión</span>
                        <div className="stat-icon yellow"><TrendingUp size={18} /></div>
                    </div>
                    <div className="stat-value">
                        {data.totalViews > 0 ? ((data.totalClicks / data.totalViews) * 100).toFixed(1) : '0'}%
                    </div>
                    <div className="stat-change">Clicks / Visitas</div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-header">
                        <span>Usuarios Admin</span>
                        <div className="stat-icon red"><Users size={18} /></div>
                    </div>
                    <div className="stat-value">{data.totalUsers}</div>
                    <div className="stat-change">Registrados</div>
                </div>
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
                <div className="chart-container">
                    <h3>📈 Visitas por Día</h3>
                    <div style={{ height: '300px' }}>
                        <Line data={viewsChartData} options={chartOptions} />
                    </div>
                </div>
                <div className="chart-container">
                    <h3>📊 Clicks por Ubicación</h3>
                    <div style={{ height: '300px' }}>
                        <Bar data={clicksChartData} options={chartOptions} />
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="admin-table-wrap">
                <div className="admin-table-header">
                    <h3>Actividad Reciente</h3>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Usuario</th>
                            <th>Acción</th>
                            <th>Detalles</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.recentActivity.map((log) => (
                            <tr key={log.id}>
                                <td>{log.user?.name || 'Sistema'}</td>
                                <td><span className="badge badge-editor">{log.action}</span></td>
                                <td>{log.details || '—'}</td>
                                <td>{new Date(log.createdAt).toLocaleString('es')}</td>
                            </tr>
                        ))}
                        {data.recentActivity.length === 0 && (
                            <tr><td colSpan={4} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>No hay actividad reciente</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
