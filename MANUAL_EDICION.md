# Manual de Edición - AutoPartes Pro

## Índice
1. [Acceder al Panel Admin](#1-acceder-al-panel-admin)
2. [Editar Contenido de la Página](#2-editar-contenido-de-la-página)
3. [Gestionar Usuarios](#3-gestionar-usuarios)
4. [Ver Reportes y Estadísticas](#4-ver-reportes-y-estadísticas)
5. [Configurar WhatsApp](#5-configurar-whatsapp)

---

## 1. Acceder al Panel Admin

1. Ir a `https://tu-sitio.com/login`
2. Ingresar email y contraseña
3. Se redirigirá al Dashboard automáticamente

En el footer de la landing page hay un enlace "Admin" discreto que lleva al login.

---

## 2. Editar Contenido de la Página

1. En el panel admin, ir a **Contenido** (menú lateral)
2. Verás las secciones organizadas por grupos:
   - **Hero Principal**: Título principal, subtítulo y texto del botón
   - **WhatsApp**: Número y mensaje predeterminado
   - **Secciones**: Títulos de categorías, marcas, etc.
   - **Ventajas**: Los 3 puntos diferenciadores
   - **Garantía**: Título y descripción
   - **CTA Final**: Llamada a la acción
   - **Footer**: Dirección, teléfono, email, horario
   - **Redes Sociales**: Links a Facebook, Instagram, TikTok
3. Editar los campos deseados
4. Clic en **Guardar Cambios** (botón dorado arriba a la derecha)
5. Los cambios se ven reflejados al recargar la landing page

---

## 3. Gestionar Usuarios

*(Solo rol ADMIN)*

### Crear un nuevo usuario
1. Ir a **Usuarios**
2. Clic en **Nuevo Usuario**
3. Llenar: nombre, email, contraseña y rol
4. Clic en **Crear**

### Editar un usuario
1. Clic en el ícono de lápiz (✏️) en la fila del usuario
2. Modificar los datos
3. Clic en **Guardar**

### Desactivar/Activar un usuario
1. Clic en el ícono de power (⏻) en la fila del usuario
2. El usuario desactivado no podrá iniciar sesión

### Roles disponibles
| Rol | Puede hacer |
|---|---|
| Administrador | Todo |
| Editor | Editar contenido, ver reportes |
| Visualizador | Solo ver el dashboard |

---

## 4. Ver Reportes y Estadísticas

### Dashboard
- Muestra visitas totales, clicks de WhatsApp, tasa de conversión y usuarios
- Gráficos de visitas por día y clicks por ubicación
- Filtrar por período: 7, 14, 30 o 90 días

### Reportes
1. Ir a **Reportes**
2. Seleccionar el período deseado
3. Ver resumen de métricas
4. Para exportar: clic en **Exportar CSV**
5. El archivo se abre en Excel o Google Sheets

### Log de Actividad
*(Solo rol ADMIN)*
- Muestra todas las acciones realizadas en el panel
- Quién hizo qué y cuándo
- Paginación para ver historial completo

---

## 5. Configurar WhatsApp

1. Ir a **Contenido → WhatsApp**
2. En "Número de WhatsApp" ingresar el número con código de país
   - Ejemplo: `+50212345678` (Guatemala)
   - Ejemplo: `+5212345678901` (México)
3. En "Mensaje predeterminado" escribir el texto que aparecerá automáticamente
4. Clic en **Guardar Cambios**

Los botones de WhatsApp aparecen en 4 ubicaciones de la página y cada click queda registrado en las estadísticas.

---

## Soporte Técnico

Si necesitas hacer cambios técnicos al código fuente:
- El proyecto está en la carpeta que se te entregó
- Puedes editarlo con cualquier editor de código (VS Code recomendado)
- Los estilos están en `src/app/globals.css`
- La base de datos está en `prisma/dev.db` (archivo SQLite portable)
