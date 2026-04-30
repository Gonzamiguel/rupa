import type { z } from "zod";
import { createCategorySchema, updateCategorySchema } from "../schemas/categories.schema.js";

export type CreateCategoryDto = z.infer<typeof createCategorySchema>;
export type UpdateCategoryDto = z.infer<typeof updateCategorySchema>;
