# AutoPartes Pro - Landing Page + Panel Admin

> Landing page profesional para empresa de autopartes con panel de administración completo.

## 🚀 Tech Stack

| Tecnología | Uso |
|---|---|
| **Next.js 14** | Framework fullstack (React + API) |
| **TypeScript** | Tipado estático |
| **Prisma + SQLite** | ORM + base de datos portable |
| **NextAuth.js** | Autenticación con roles |
| **Chart.js** | Gráficos y estadísticas |
| **Lucide React** | Iconos |

## 📦 Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/DarielTejeda/autopartes-landing.git
cd autopartes-landing

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# 4. Inicializar la base de datos
npm run db:setup

# 5. Iniciar en modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver la landing page.

## 🔐 Acceso Admin

- **URL**: `/login`
- **Email**: `admin@autopartes.com`
- **Password**: `admin123`

> ⚠️ **IMPORTANTE**: Cambia estas credenciales inmediatamente después del primer acceso.

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx              # Landing page (server)
│   ├── login/page.tsx        # Login
│   ├── admin/
│   │   ├── page.tsx          # Dashboard
│   │   ├── users/page.tsx    # Gestión de usuarios
│   │   ├── content/page.tsx  # Editor de contenido
│   │   ├── reports/page.tsx  # Reportes y exportación
│   │   └── activity/page.tsx # Log de actividad
│   └── api/
│       ├── auth/             # Autenticación
│       ├── users/            # CRUD usuarios
│       ├── content/          # Gestión de contenido
│       ├── categories/       # CRUD categorías
│       ├── brands/           # CRUD marcas
│       ├── analytics/        # Estadísticas
│       ├── reports/          # Exportar reportes
│       └── activity/         # Log de actividad
├── components/
│   ├── LandingClient.tsx     # Landing page completa
│   └── Providers.tsx         # Contextos (NextAuth)
├── lib/
│   ├── prisma.ts             # Cliente Prisma
│   ├── auth.ts               # Config NextAuth
│   └── activity.ts           # Logger de actividad
└── types/
    └── next-auth.d.ts        # Tipos extendidos
```

## 🛠️ Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Iniciar producción |
| `npm run db:setup` | Migrar + seed la BD |
| `npm run db:seed` | Ejecutar seed solamente |
| `npm run db:reset` | Resetear BD completamente |

## 👥 Roles de Usuario

| Rol | Permisos |
|---|---|
| **ADMIN** | Todo: usuarios, contenido, reportes, actividad |
| **EDITOR** | Editar contenido, categorías, marcas. Ver reportes |
| **VIEWER** | Solo lectura del dashboard |

## 📱 WhatsApp

El número de WhatsApp se configura en: **Panel Admin → Contenido → WhatsApp**.

Los botones de WhatsApp aparecen en:
- Hero principal
- Navbar
- Sección CTA final
- Botón flotante (esquina inferior derecha)

Cada click se registra para las estadísticas.

## 🌐 Despliegue

### Vercel (recomendado)
```bash
npm install -g vercel
vercel
```

### Docker / VPS
```bash
npm run build
npm start
```

### Variables de Entorno en Producción
```env
DATABASE_URL="file:./prod.db"
NEXTAUTH_SECRET="genera-un-secret-seguro-aqui"
NEXTAUTH_URL="https://tu-dominio.com"
```

## 📄 Licencia

Proyecto propietario. El cliente tiene control total del código fuente.
