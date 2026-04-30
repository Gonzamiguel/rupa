import type { PropsWithChildren } from "react";
import { NavLink } from "react-router-dom";

const navigation = [
  { to: "/", label: "Resumen" },
  { to: "/core-data/categorias", label: "Categorias" },
  { to: "/core-data/ingredientes", label: "Insumos" },
  { to: "/core-data/recetas", label: "Recetas" },
  { to: "/core-data/ubicaciones", label: "Ubicaciones" },
];

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-kitchen-bg text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
        <aside className="w-full rounded-3xl bg-slate-900/80 p-4 shadow-touch lg:w-72">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Smart Kitchen OS</p>
            <h1 className="mt-2 text-2xl font-bold text-white">Modulo 1</h1>
            <p className="mt-2 text-sm text-slate-400">Maestros dinamicos para inventario, recetas e infraestructura.</p>
          </div>

          <nav className="flex flex-col gap-2">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    isActive ? "bg-slate-100 text-slate-950" : "bg-slate-800/80 text-slate-200 hover:bg-slate-800",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1 rounded-3xl bg-slate-900/60 p-4 shadow-touch md:p-6">{children}</main>
      </div>
    </div>
  );
}
