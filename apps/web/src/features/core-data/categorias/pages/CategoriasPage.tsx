import { StatusBadge } from "@/components/feedback/StatusBadge";
import { Button } from "@/components/ui/Button";

const categoriasDemo = [
  { nombre: "Alimentos", nivel: "Raiz", estado: "Activa" },
  { nombre: "Carnes", nivel: "Nivel 2", estado: "Activa" },
  { nombre: "Vacuno", nivel: "Nivel 3", estado: "Activa" },
];

export function CategoriasPage() {
  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Core Data</p>
          <h2 className="text-3xl font-bold text-white">Categorias jerarquicas</h2>
        </div>
        <Button>Crear categoria</Button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {categoriasDemo.map((categoria) => (
          <article key={categoria.nombre} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{categoria.nombre}</h3>
              <StatusBadge tone="success" label={categoria.estado} />
            </div>
            <p className="mt-3 text-sm text-slate-400">{categoria.nivel}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
