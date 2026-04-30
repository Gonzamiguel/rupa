import { z } from "zod";

export const categoryIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const createCategorySchema = z.object({
  nombre: z.string().min(1).max(120),
  descripcion: z.string().max(500).optional(),
  parentId: z.string().uuid().nullable().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();
