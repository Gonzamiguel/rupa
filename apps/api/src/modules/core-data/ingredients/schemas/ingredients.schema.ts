import { z } from "zod";

export const ingredientIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const createIngredientSchema = z.object({
  nombre: z.string().min(1).max(140),
  descripcion: z.string().max(500).optional(),
  unidadBase: z.string().min(1).max(20),
  rendimientoTermicoEsperado: z.number().min(0).max(100),
  costoReferencial: z.number().min(0).default(0),
  categoryId: z.string().uuid(),
});

export const updateIngredientSchema = createIngredientSchema.partial();
