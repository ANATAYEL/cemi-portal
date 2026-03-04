# Portal CEMI (Next.js + Supabase + i18n)

## Requisitos
- Node 18+
- Cuenta en Supabase (Postgres)

## 1) Crear proyecto en Supabase
1. Crea un proyecto
2. En SQL Editor pega `supabase/schema.sql`
3. (Opcional) pega `supabase/seed.sql` para datos de ejemplo

## 2) Variables de entorno
Copia `.env.example` a `.env.local` y completa:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- ADMIN_PASSWORD (para el panel /admin)

## 3) Instalar y correr
```bash
npm i
npm run dev
```

## 4) Deploy recomendado
- Vercel (Next.js) + Supabase

## Nota sobre conferencias privadas
Este portal solo indexa y enlaza. El control de acceso real lo hace Facebook (grupos privados Aprendiz/Compañeros/Maestros).
