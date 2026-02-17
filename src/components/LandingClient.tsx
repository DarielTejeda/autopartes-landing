'use client';

import { useEffect, useState } from 'react';
import {
    Disc3, MoveVertical, Cog, Zap, Filter, Fuel,
    Shield, CheckCircle, Truck, MessageCircle,
    MapPin, Phone, Mail, Clock, Facebook, Instagram,
    ChevronDown, Menu, X
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
    disc: <Disc3 size={28} />,
    'move-vertical': <MoveVertical size={28} />,
    cog: <Cog size={28} />,
    zap: <Zap size={28} />,
    filter: <Filter size={28} />,
    fuel: <Fuel size={28} />,
    wrench: <Cog size={28} />,
};

interface Category {
    id: string;
    name: string;
    description: string | null;
    icon: string;
}

interface Brand {
    id: string;
    name: string;
}

interface LandingClientProps {
    content: Record<string, string>;
    categories: Category[];
    brands: Brand[];
}

export default function LandingClient({ content, categories, brands }: LandingClientProps) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);

        // Track page view
        fetch('/api/analytics/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'pageview', page: '/' }),
        }).catch(() => { });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const whatsappUrl = `https://wa.me/${(content.whatsapp_number || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(content.whatsapp_message || '')}`;

    const trackClick = (clickType: string) => {
        fetch('/api/analytics/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'click', clickType, page: '/' }),
        }).catch(() => { });
    };

    return (
        <>
            {/* Navbar */}
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <a href="#" className="navbar-brand">
                        <div className="brand-icon">⚡</div>
                        {content.company_name || 'AutoPartes Pro'}
                    </a>
                    <ul className="navbar-links">
                        <li><a href="#categorias">Categorías</a></li>
                        <li><a href="#marcas">Marcas</a></li>
                        <li><a href="#nosotros">Nosotros</a></li>
                        <li><a href="#garantia">Garantía</a></li>
                        <li><a href="#contacto">Contacto</a></li>
                    </ul>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="navbar-cta"
                        onClick={() => trackClick('whatsapp_nav')}
                    >
                        <MessageCircle size={16} />
                        Cotizar
                    </a>
                    <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
                        {mobileMenu ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
                {/* Mobile menu */}
                {mobileMenu && (
                    <div style={{
                        position: 'absolute', top: '100%', left: 0, right: 0,
                        background: 'rgba(11,15,26,0.98)', borderBottom: '1px solid var(--border)',
                        padding: '24px', backdropFilter: 'blur(20px)'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <a href="#categorias" onClick={() => setMobileMenu(false)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '1rem' }}>Categorías</a>
                            <a href="#marcas" onClick={() => setMobileMenu(false)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '1rem' }}>Marcas</a>
                            <a href="#nosotros" onClick={() => setMobileMenu(false)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '1rem' }}>Nosotros</a>
                            <a href="#garantia" onClick={() => setMobileMenu(false)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '1rem' }}>Garantía</a>
                            <a href="#contacto" onClick={() => setMobileMenu(false)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '1rem' }}>Contacto</a>
                            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ justifyContent: 'center' }}>
                                <MessageCircle size={18} /> Cotizar por WhatsApp
                            </a>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero */}
            <section className="hero">
                <div className="hero-grid" />
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <span className="dot" />
                            Distribuidores autorizados
                        </div>
                        <h1>
                            {(content.hero_title || 'Tu Proveedor de Autopartes de Confianza').split(' ').map((word, i, arr) =>
                                i >= arr.length - 2
                                    ? <span key={i} className="highlight">{word} </span>
                                    : word + ' '
                            )}
                        </h1>
                        <p>{content.hero_subtitle || 'Piezas originales y de alta calidad para todas las marcas.'}</p>
                        <div className="hero-buttons">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                                onClick={() => trackClick('whatsapp_hero')}
                            >
                                <MessageCircle size={20} />
                                {content.hero_cta || 'Cotizar por WhatsApp'}
                            </a>
                            <a href="#categorias" className="btn-secondary">
                                Ver Catálogo
                                <ChevronDown size={18} />
                            </a>
                        </div>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <div className="stat-number">10K+</div>
                                <div className="stat-label">Piezas en stock</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Clientes satisfechos</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">50+</div>
                                <div className="stat-label">Marcas disponibles</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="section" id="categorias">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Catálogo</span>
                        <h2>{content.categories_title || 'Nuestras Categorías'}</h2>
                        <p>{content.categories_subtitle || 'Amplio catálogo de autopartes para todas las necesidades de tu vehículo'}</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map((cat, i) => (
                            <div key={cat.id} className="category-card fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="category-icon">
                                    {iconMap[cat.icon] || <Cog size={28} />}
                                </div>
                                <h3>{cat.name}</h3>
                                <p>{cat.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brands */}
            <section className="section brands-section" id="marcas">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Partners</span>
                        <h2>{content.brands_title || 'Marcas con las que Trabajamos'}</h2>
                        <p>{content.brands_subtitle || 'Distribuimos las mejores marcas del mercado automotriz'}</p>
                    </div>
                    <div className="brands-grid">
                        {brands.map((brand, i) => (
                            <div key={brand.id} className="brand-card fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                                <span className="brand-logo">{brand.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section" id="nosotros">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Ventajas</span>
                        <h2>{content.why_title || '¿Por Qué Elegirnos?'}</h2>
                    </div>
                    <div className="why-grid">
                        <div className="why-card fade-in-up">
                            <div className="why-icon"><CheckCircle size={32} /></div>
                            <h3>{content.why_1_title || 'Compatibilidad Real'}</h3>
                            <p>{content.why_1_desc || 'Verificamos la compatibilidad exacta de cada pieza con tu vehículo.'}</p>
                        </div>
                        <div className="why-card fade-in-up">
                            <div className="why-icon"><Shield size={32} /></div>
                            <h3>{content.why_2_title || 'Asesoría Especializada'}</h3>
                            <p>{content.why_2_desc || 'Nuestro equipo técnico te guía para encontrar la pieza correcta.'}</p>
                        </div>
                        <div className="why-card fade-in-up">
                            <div className="why-icon"><Truck size={32} /></div>
                            <h3>{content.why_3_title || 'Envío Rápido'}</h3>
                            <p>{content.why_3_desc || 'Envíos a todo el país con empaque seguro y tiempos garantizados.'}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Guarantee */}
            <section className="section guarantee-section" id="garantia">
                <div className="container">
                    <div className="guarantee-content">
                        <div className="guarantee-icon">🛡️</div>
                        <h2>{content.guarantee_title || 'Nuestra Garantía'}</h2>
                        <p>{content.guarantee_desc || 'Todas nuestras autopartes cuentan con garantía de fábrica.'}</p>
                        <div className="guarantee-features">
                            <div className="guarantee-feature">
                                <h4>Garantía de Fábrica</h4>
                                <p>Todas las piezas están respaldadas por la garantía del fabricante original.</p>
                            </div>
                            <div className="guarantee-feature">
                                <h4>Cambio sin Costo</h4>
                                <p>Si la pieza presenta defectos de fabricación, realizamos el cambio sin costo adicional.</p>
                            </div>
                            <div className="guarantee-feature">
                                <h4>Proceso Simple</h4>
                                <p>Contáctanos por WhatsApp con tu número de pedido y fotos del producto.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>{content.cta_title || '¿Listo para encontrar tu pieza?'}</h2>
                        <p>{content.cta_subtitle || 'Envíanos tu consulta y te respondemos en minutos'}</p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            onClick={() => trackClick('whatsapp_cta')}
                        >
                            <MessageCircle size={22} />
                            {content.cta_button || 'Cotizar ahora por WhatsApp'}
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer" id="contacto">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <h3>⚡ {content.company_name || 'AutoPartes Pro'}</h3>
                            <p>Tu proveedor de autopartes de confianza. Piezas originales y de alta calidad para todas las marcas.</p>
                            <div className="footer-social">
                                {content.facebook_url && (
                                    <a href={content.facebook_url} target="_blank" rel="noopener noreferrer"><Facebook size={18} /></a>
                                )}
                                {content.instagram_url && (
                                    <a href={content.instagram_url} target="_blank" rel="noopener noreferrer"><Instagram size={18} /></a>
                                )}
                                {content.tiktok_url && (
                                    <a href={content.tiktok_url} target="_blank" rel="noopener noreferrer">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.49a6.37 6.37 0 00-.79-.05A6.35 6.35 0 003.14 15.2a6.35 6.35 0 006.35 6.35 6.35 6.35 0 006.35-6.35V8.73a8.19 8.19 0 004.75 1.52V6.8a4.84 4.84 0 01-1-.11z" /></svg>
                                    </a>
                                )}
                            </div>
                        </div>
                        <div>
                            <h4>Navegación</h4>
                            <ul className="footer-links">
                                <li><a href="#categorias">Categorías</a></li>
                                <li><a href="#marcas">Marcas</a></li>
                                <li><a href="#nosotros">Nosotros</a></li>
                                <li><a href="#garantia">Garantía</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Categorías</h4>
                            <ul className="footer-links">
                                {categories.slice(0, 6).map((cat) => (
                                    <li key={cat.id}><a href="#categorias">{cat.name}</a></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4>Contacto</h4>
                            <div className="footer-contact-item">
                                <MapPin size={16} />
                                <span>{content.footer_address || 'Dirección no configurada'}</span>
                            </div>
                            <div className="footer-contact-item">
                                <Phone size={16} />
                                <span>{content.footer_phone || 'Teléfono no configurado'}</span>
                            </div>
                            <div className="footer-contact-item">
                                <Mail size={16} />
                                <span>{content.footer_email || 'Email no configurado'}</span>
                            </div>
                            <div className="footer-contact-item">
                                <Clock size={16} />
                                <span>{content.footer_schedule || 'Horario no configurado'}</span>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <span>© {new Date().getFullYear()} {content.company_name || 'AutoPartes Pro'}. Todos los derechos reservados.</span>
                        <a href="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.8rem' }}>Admin</a>
                    </div>
                </div>
            </footer>

            {/* WhatsApp Floating Button */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-float"
                onClick={() => trackClick('whatsapp_float')}
            >
                <MessageCircle size={30} />
                <span className="tooltip">¡Chatea con nosotros!</span>
            </a>
        </>
    );
}
