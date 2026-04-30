import type { z } from "zod";
import {
  createLocationSchema,
  createWarehouseSchema,
  updateLocationSchema,
  updateWarehouseSchema,
} from "../schemas/locations.schema.js";

export type CreateWarehouseDto = z.infer<typeof createWarehouseSchema>;
export type UpdateWarehouseDto = z.infer<typeof updateWarehouseSchema>;
export type CreateLocationDto = z.infer<typeof createLocationSchema>;
export type UpdateLocationDto = z.infer<typeof updateLocationSchema>;
