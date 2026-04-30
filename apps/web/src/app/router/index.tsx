import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppProviders } from "@/app/providers/AppProviders";
import { AppShell } from "@/app/layouts/AppShell";
import { CategoriasPage } from "@/features/core-data/categorias/pages/CategoriasPage";
import { IngredientesPage } from "@/features/core-data/ingredientes/pages/IngredientesPage";
import { RecetasPage } from "@/features/core-data/recetas/pages/RecetasPage";
import { UbicacionesPage } from "@/features/core-data/ubicaciones/pages/UbicacionesPage";
import { StatusBadge } from "@/components/feedback/StatusBadge";

function HomePage() {
  return (
    <section className="space-y-6">
      <header className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge tone="success" label="Operativo" />
          <StatusBadge tone="warning" label="PWA base" />
        </div>
        <h2 className="mt-4 text-3xl font-bold text-white">Arquitectura inicial lista</h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-300">
          Esta base separa el Módulo 1 por dominios y deja preparados los espacios para recepción,
          producción, WMS, despacho e inteligencia.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Vista operativa</p>
          <h3 className="mt-3 text-xl font-semibold text-white">UI fat-finger</h3>
          <p className="mt-3 text-sm text-slate-300">
            Base con alto contraste, acciones grandes y semántica visual preparada.
          </p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Vista gerencial</p>
          <h3 className="mt-3 text-xl font-semibold text-white">Datos y trazabilidad</h3>
          <p className="mt-3 text-sm text-slate-300">
            Estructura pensada para tablas, filtros, KPIs y auditoría por lote.
          </p>
        </article>
      </div>
    </section>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppShell>
        <HomePage />
      </AppShell>
    ),
  },
  {
    path: "/core-data/categorias",
    element: (
      <AppShell>
        <CategoriasPage />
      </AppShell>
    ),
  },
  {
    path: "/core-data/ingredientes",
    element: (
      <AppShell>
        <IngredientesPage />
      </AppShell>
    ),
  },
  {
    path: "/core-data/recetas",
    element: (
      <AppShell>
        <RecetasPage />
      </AppShell>
    ),
  },
  {
    path: "/core-data/ubicaciones",
    element: (
      <AppShell>
        <UbicacionesPage />
      </AppShell>
    ),
  },
]);

export function AppRouter() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}
