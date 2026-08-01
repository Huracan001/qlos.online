# QLOS

Catálogo de lujo — discreción, elegancia y placer en su forma más sofisticada.

Stack: Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Framer Motion · React Hook Form · Zod.

## Setup

### 1. Instalar dependencias

```bash
npm install
```

### 2. Variables de entorno

Copia `.env.example` a `.env.local` y completa:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Base de datos Supabase

1. Crea un proyecto en [Supabase](https://supabase.com).
2. Abre SQL Editor y ejecuta el contenido de [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql).
3. Eso crea tablas, RLS, bucket `product-images` y las 9 ciudades.

### 4. Crear administrador

1. Authentication → Users → Add user (email + password).
2. Copia el UUID del usuario.
3. Ejecuta:

```sql
insert into public.admin_users (id, email)
values ('USER_UUID', 'tu@email.com');
```

### 5. Arrancar

```bash
npm run dev
```

- Sitio: http://localhost:3000  
- Admin: http://localhost:3000/admin/login  

## Funcionalidades

- Home con hero de lujo, destacadas, filtro por ciudad y grilla
- Perfil de producto con galería y modal “Cotizar viaje”
- Admin: dashboard, CRUD de productos, drag & drop a Storage, cotizaciones, ajustes
- SEO: metadata, Open Graph, Twitter Cards, sitemap, robots

## Notas

- El precio se gestiona en admin y no se muestra en el sitio público.
- Las imágenes se suben a Supabase Storage; las URLs se guardan solas.
- Sin variables de Supabase el sitio carga vacío (sin crash) hasta configurarlas.
