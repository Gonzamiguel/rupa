import type { z } from "zod";
import { createRecipeSchema, updateRecipeSchema } from "../schemas/recipes.schema.js";

export type CreateRecipeDto = z.infer<typeof createRecipeSchema>;
export type UpdateRecipeDto = z.infer<typeof updateRecipeSchema>;
