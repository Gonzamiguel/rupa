# Smart Kitchen OS Architecture

## Principios base

- Arquitectura por dominios conectados por `UUID` y eventos.
- Supabase/PostgreSQL como fuente de verdad.
- Prisma como capa ORM y de migraciones.
- Frontend PWA con dos experiencias: operativa y gerencial.
- Backend orientado a APIs, webhooks y procesamiento event-driven.

## Módulo 1

Dominios iniciales:

- `categories`
- `ingredients`
- `recipes`
- `locations`

Entidades relacionadas del esquema:

- `Category`
- `Ingredient`
- `Recipe`
- `RecipeItem`
- `Warehouse`
- `Location`
