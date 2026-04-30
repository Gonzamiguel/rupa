import { StatusBadge } from "@/components/feedback/StatusBadge";
import { Button } from "@/components/ui/Button";

const ubicacionesDemo = [
  { nombre: "Camara 1", tipo: "TRANSIT", estado: "Disponible" },
  { nombre: "Camara 1 / RACK A", tipo: "TRANSIT", estado: "Disponible" },
  { nombre: "Deposito seco / Estante 4", tipo: "STANDARD", estado: "Disponible" },
];

export function UbicacionesPage() {
  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Core Data</p>
          <h2 className="text-3xl font-bold text-white">Almacenes y sububicaciones</h2>
        </div>
        <Button variant="ghost">Nueva ubicacion</Button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {ubicacionesDemo.map((ubicacion) => (
          <article key={ubicacion.nombre} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">{ubicacion.nombre}</h3>
              <StatusBadge tone="success" label={ubicacion.estado} />
            </div>
            <p className="mt-3 text-sm text-slate-400">Tipo: {ubicacion.tipo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
