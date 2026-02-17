'use client';

import { useEffect, useState } from 'react';
import { Save, RefreshCw } from 'lucide-react';

export default function ContentPage() {
    const [content, setContent] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetch('/api/content').then((r) => r.json()).then(setContent).catch(console.error);
    }, []);

    const updateField = (key: string, value: string) => {
        setContent((prev) => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const handleSave = async () => {
        setSaving(true);
        await fetch('/api/content', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(content),
        });
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const sections = [
        {
            title: '🏠 Hero Principal',
            fields: [
                { key: 'hero_title', label: 'Título Principal', type: 'text' },
                { key: 'hero_subtitle', label: 'Subtítulo', type: 'textarea' },
                { key: 'hero_cta', label: 'Texto del Botón CTA', type: 'text' },
            ],
        },
        {
            title: '📱 WhatsApp',
            fields: [
                { key: 'whatsapp_number', label: 'Número de WhatsApp (con código de país)', type: 'text' },
                { key: 'whatsapp_message', label: 'Mensaje predeterminado', type: 'text' },
            ],
        },
        {
            title: '📦 Secciones',
            fields: [
                { key: 'categories_title', label: 'Título Categorías', type: 'text' },
                { key: 'categories_subtitle', label: 'Subtítulo Categorías', type: 'text' },
                { key: 'brands_title', label: 'Título Marcas', type: 'text' },
                { key: 'brands_subtitle', label: 'Subtítulo Marcas', type: 'text' },
                { key: 'why_title', label: 'Título ¿Por Qué Elegirnos?', type: 'text' },
            ],
        },
        {
            title: '✅ Ventajas',
            fields: [
                { key: 'why_1_title', label: 'Ventaja 1 - Título', type: 'text' },
                { key: 'why_1_desc', label: 'Ventaja 1 - Descripción', type: 'textarea' },
                { key: 'why_2_title', label: 'Ventaja 2 - Título', type: 'text' },
                { key: 'why_2_desc', label: 'Ventaja 2 - Descripción', type: 'textarea' },
                { key: 'why_3_title', label: 'Ventaja 3 - Título', type: 'text' },
                { key: 'why_3_desc', label: 'Ventaja 3 - Descripción', type: 'textarea' },
            ],
        },
        {
            title: '🛡️ Garantía',
            fields: [
                { key: 'guarantee_title', label: 'Título Garantía', type: 'text' },
                { key: 'guarantee_desc', label: 'Descripción Garantía', type: 'textarea' },
            ],
        },
        {
            title: '📢 CTA Final',
            fields: [
                { key: 'cta_title', label: 'Título CTA', type: 'text' },
                { key: 'cta_subtitle', label: 'Subtítulo CTA', type: 'text' },
                { key: 'cta_button', label: 'Texto Botón CTA', type: 'text' },
            ],
        },
        {
            title: '📍 Footer / Contacto',
            fields: [
                { key: 'company_name', label: 'Nombre de la Empresa', type: 'text' },
                { key: 'footer_address', label: 'Dirección', type: 'text' },
                { key: 'footer_phone', label: 'Teléfono', type: 'text' },
                { key: 'footer_email', label: 'Email', type: 'text' },
                { key: 'footer_schedule', label: 'Horario', type: 'text' },
            ],
        },
        {
            title: '🌐 Redes Sociales',
            fields: [
                { key: 'facebook_url', label: 'URL Facebook', type: 'text' },
                { key: 'instagram_url', label: 'URL Instagram', type: 'text' },
                { key: 'tiktok_url', label: 'URL TikTok', type: 'text' },
            ],
        },
    ];

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginBottom: '24px' }}>
                {saved && <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>✅ Guardado exitosamente</span>}
                <button className="btn btn-accent" onClick={handleSave} disabled={saving}>
                    {saving ? <><RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} /> Guardando...</> : <><Save size={16} /> Guardar Cambios</>}
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {sections.map((section) => (
                    <div key={section.title} className="admin-table-wrap" style={{ padding: '24px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>{section.title}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {section.fields.map((field) => (
                                <div className="form-group" key={field.key} style={{ marginBottom: 0 }}>
                                    <label>{field.label}</label>
                                    {field.type === 'textarea' ? (
                                        <textarea
                                            className="form-control"
                                            value={content[field.key] || ''}
                                            onChange={(e) => updateField(field.key, e.target.value)}
                                            rows={3}
                                        />
                                    ) : (
                                        <input
                                            className="form-control"
                                            value={content[field.key] || ''}
                                            onChange={(e) => updateField(field.key, e.target.value)}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
