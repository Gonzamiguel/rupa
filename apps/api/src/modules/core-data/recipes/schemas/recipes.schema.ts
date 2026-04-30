import { z } from "zod";

const recipeItemSchema = z.object({
  ingredientId: z.string().uuid(),
  cantidadNeta: z.number().positive(),
  cantidadCrudaCalculada: z.number().positive(),
});

export const recipeIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const createRecipeSchema = z.object({
  nombre: z.string().min(1).max(140),
  descripcion: z.string().max(500).optional(),
  porcionesObjetivo: z.number().int().positive(),
  items: z.array(recipeItemSchema).min(1),
});

export const updateRecipeSchema = createRecipeSchema.partial();
