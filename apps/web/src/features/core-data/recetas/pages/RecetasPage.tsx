import { Button } from "@/components/ui/Button";

const recetasDemo = [
  { nombre: "Goulash con pure", rendimiento: "120 porciones", insumos: 12 },
  { nombre: "Pollo al horno", rendimiento: "180 porciones", insumos: 8 },
];

export function RecetasPage() {
  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Core Data</p>
          <h2 className="text-3xl font-bold text-white">BOM y recetas</h2>
        </div>
        <Button>Nueva receta</Button>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {recetasDemo.map((receta) => (
          <article key={receta.nombre} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <h3 className="text-lg font-semibold text-white">{receta.nombre}</h3>
            <p className="mt-3 text-sm text-slate-300">{receta.rendimiento}</p>
            <p className="mt-1 text-sm text-slate-400">{receta.insumos} insumos asociados</p>
          </article>
        ))}
      </div>
    </section>
  );
}
