import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    await prisma.user.upsert({
        where: { email: 'admin@autopartes.com' },
        update: {},
        create: {
            name: 'Administrador',
            email: 'admin@autopartes.com',
            password: hashedPassword,
            role: 'ADMIN',
            isActive: true,
        },
    });

    // Seed categories
    const categories = [
        { name: 'Frenos', description: 'Pastillas, discos, tambores y componentes de freno', icon: 'disc', order: 1 },
        { name: 'Suspensión', description: 'Amortiguadores, resortes, bujes y terminales', icon: 'move-vertical', order: 2 },
        { name: 'Motor', description: 'Componentes internos y externos del motor', icon: 'cog', order: 3 },
        { name: 'Eléctrico', description: 'Alternadores, motores de arranque, sensores', icon: 'zap', order: 4 },
        { name: 'Filtros', description: 'Filtros de aceite, aire, combustible y cabina', icon: 'filter', order: 5 },
        { name: 'Carburación', description: 'Carburadores, inyectores y componentes de combustible', icon: 'fuel', order: 6 },
    ];

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { id: cat.name.toLowerCase().replace(/\s/g, '-') },
            update: cat,
            create: { id: cat.name.toLowerCase().replace(/\s/g, '-'), ...cat },
        });
    }

    // Seed brands
    const brands = [
        { name: 'Bosch', order: 1 },
        { name: 'Monroe', order: 2 },
        { name: 'NGK', order: 3 },
        { name: 'Gates', order: 4 },
        { name: 'Denso', order: 5 },
        { name: 'SKF', order: 6 },
        { name: 'Valeo', order: 7 },
        { name: 'KYB', order: 8 },
        { name: 'TRW', order: 9 },
        { name: 'Mann Filter', order: 10 },
    ];

    for (const brand of brands) {
        await prisma.brand.upsert({
            where: { id: brand.name.toLowerCase().replace(/\s/g, '-') },
            update: brand,
            create: { id: brand.name.toLowerCase().replace(/\s/g, '-'), ...brand },
        });
    }

    // Seed default site content
    const contents = [
        { key: 'hero_title', value: 'Tu Proveedor de Autopartes de Confianza' },
        { key: 'hero_subtitle', value: 'Piezas originales y de alta calidad para todas las marcas. Asesoría especializada y envío a todo el país.' },
        { key: 'hero_cta', value: 'Cotizar por WhatsApp' },
        { key: 'whatsapp_number', value: '+1234567890' },
        { key: 'whatsapp_message', value: 'Hola, me interesa cotizar una pieza.' },
        { key: 'categories_title', value: 'Nuestras Categorías' },
        { key: 'categories_subtitle', value: 'Amplio catálogo de autopartes para todas las necesidades de tu vehículo' },
        { key: 'brands_title', value: 'Marcas con las que Trabajamos' },
        { key: 'brands_subtitle', value: 'Distribuimos las mejores marcas del mercado automotriz' },
        { key: 'why_title', value: '¿Por Qué Elegirnos?' },
        { key: 'why_1_title', value: 'Compatibilidad Real' },
        { key: 'why_1_desc', value: 'Verificamos la compatibilidad exacta de cada pieza con tu vehículo antes de la venta.' },
        { key: 'why_2_title', value: 'Asesoría Especializada' },
        { key: 'why_2_desc', value: 'Nuestro equipo técnico te guía para encontrar la pieza correcta al mejor precio.' },
        { key: 'why_3_title', value: 'Envío Rápido' },
        { key: 'why_3_desc', value: 'Realizamos envíos a todo el país con empaque seguro y tiempos de entrega garantizados.' },
        { key: 'guarantee_title', value: 'Nuestra Garantía' },
        { key: 'guarantee_desc', value: 'Todas nuestras autopartes cuentan con garantía de fábrica. Si la pieza presenta defectos de fabricación, realizamos el cambio sin costo adicional. La garantía cubre defectos de fabricación y no aplica para desgaste por uso normal o instalación incorrecta. El proceso es simple: contáctanos por WhatsApp con tu número de pedido y fotos del producto.' },
        { key: 'cta_title', value: '¿Listo para encontrar tu pieza?' },
        { key: 'cta_subtitle', value: 'Envíanos tu consulta y te respondemos en minutos' },
        { key: 'cta_button', value: 'Cotizar ahora por WhatsApp' },
        { key: 'footer_address', value: 'Av. Principal #123, Ciudad, País' },
        { key: 'footer_phone', value: '+1 234 567 8900' },
        { key: 'footer_email', value: 'info@autopartes.com' },
        { key: 'footer_schedule', value: 'Lunes a Viernes: 8:00 AM - 6:00 PM | Sábados: 8:00 AM - 1:00 PM' },
        { key: 'facebook_url', value: 'https://facebook.com' },
        { key: 'instagram_url', value: 'https://instagram.com' },
        { key: 'tiktok_url', value: 'https://tiktok.com' },
        { key: 'company_name', value: 'AutoPartes Pro' },
    ];

    for (const content of contents) {
        await prisma.siteContent.upsert({
            where: { key: content.key },
            update: { value: content.value },
            create: content,
        });
    }

    // Seed some sample page views for demo
    const now = new Date();
    for (let i = 0; i < 30; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const views = Math.floor(Math.random() * 50) + 10;
        for (let j = 0; j < views; j++) {
            await prisma.pageView.create({
                data: {
                    page: '/',
                    createdAt: new Date(date.getTime() + Math.random() * 86400000),
                },
            });
        }
        const clicks = Math.floor(Math.random() * 10) + 1;
        for (let j = 0; j < clicks; j++) {
            await prisma.contactClick.create({
                data: {
                    type: ['whatsapp_hero', 'whatsapp_float', 'whatsapp_cta'][Math.floor(Math.random() * 3)],
                    page: '/',
                    createdAt: new Date(date.getTime() + Math.random() * 86400000),
                },
            });
        }
    }

    console.log('✅ Database seeded successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
