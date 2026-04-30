import { StatusBadge } from "@/components/feedback/StatusBadge";
import { Button } from "@/components/ui/Button";

const ingredientesDemo = [
  { nombre: "Nalga vacuna", unidad: "kg", rendimiento: "72%", estado: "Controlado" },
  { nombre: "Papa lavada", unidad: "kg", rendimiento: "95%", estado: "Controlado" },
  { nombre: "Aceite", unidad: "lt", rendimiento: "100%", estado: "Controlado" },
];

export function IngredientesPage() {
  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Core Data</p>
          <h2 className="text-3xl font-bold text-white">Gestor de insumos</h2>
        </div>
        <Button variant="success">Nuevo insumo</Button>
      </header>

      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/70">
        <table className="min-w-full divide-y divide-slate-800">
          <thead className="bg-slate-900/80 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
            <tr>
              <th className="px-5 py-4">Insumo</th>
              <th className="px-5 py-4">Unidad</th>
              <th className="px-5 py-4">Rendimiento</th>
              <th className="px-5 py-4">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm text-slate-200">
            {ingredientesDemo.map((item) => (
              <tr key={item.nombre}>
                <td className="px-5 py-4 font-medium text-white">{item.nombre}</td>
                <td className="px-5 py-4">{item.unidad}</td>
                <td className="px-5 py-4">{item.rendimiento}</td>
                <td className="px-5 py-4">
                  <StatusBadge tone="success" label={item.estado} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
