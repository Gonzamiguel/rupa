import type { z } from "zod";
import { createIngredientSchema, updateIngredientSchema } from "../schemas/ingredients.schema.js";

export type CreateIngredientDto = z.infer<typeof createIngredientSchema>;
export type UpdateIngredientDto = z.infer<typeof updateIngredientSchema>;
