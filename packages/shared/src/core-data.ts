export type UUID = string;

export interface CategorySummary {
  id: UUID;
  nombre: string;
  parentId: UUID | null;
}

export interface IngredientSummary {
  id: UUID;
  nombre: string;
  categoriaId: UUID;
  unidadBase: string;
  rendimientoTermicoEsperado: number;
  costoReferencial: number;
}

export interface RecipeSummary {
  id: UUID;
  nombre: string;
  porcionesObjetivo: number;
}

export interface RecipeItemSummary {
  ingredientId: UUID;
  cantidadNeta: number;
  cantidadCrudaCalculada: number;
}

export interface WarehouseSummary {
  id: UUID;
  nombre: string;
  codigo: string;
}

export interface LocationSummary {
  id: UUID;
  warehouseId: UUID;
  nombre: string;
  tipo: "STANDARD" | "TRANSIT";
}
