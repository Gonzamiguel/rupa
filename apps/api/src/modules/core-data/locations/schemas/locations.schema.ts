import { z } from "zod";

export const warehouseIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const locationIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const createWarehouseSchema = z.object({
  nombre: z.string().min(1).max(120),
  codigo: z.string().min(1).max(40),
  descripcion: z.string().max(500).optional(),
});

export const updateWarehouseSchema = createWarehouseSchema.partial();

export const createLocationSchema = z.object({
  warehouseId: z.string().uuid(),
  parentId: z.string().uuid().nullable().optional(),
  nombre: z.string().min(1).max(120),
  codigo: z.string().min(1).max(40),
  tipo: z.enum(["STANDARD", "TRANSIT"]),
  descripcion: z.string().max(500).optional(),
});

export const updateLocationSchema = createLocationSchema.partial();
