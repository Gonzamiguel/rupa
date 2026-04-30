import type { FastifyInstance } from "fastify";
import { LocationsService } from "../services/locations.service.js";
import {
  createLocationSchema,
  createWarehouseSchema,
  locationIdParamSchema,
  updateLocationSchema,
  updateWarehouseSchema,
  warehouseIdParamSchema,
} from "../schemas/locations.schema.js";

export async function registerLocationRoutes(app: FastifyInstance) {
  const service = new LocationsService();

  app.get("/api/v1/core-data/warehouses", async () => service.listWarehouses());

  app.get("/api/v1/core-data/warehouses/:id", async (request) => {
    const params = warehouseIdParamSchema.parse(request.params);
    return service.getWarehouse(params.id);
  });

  app.post("/api/v1/core-data/warehouses", async (request, reply) => {
    const payload = createWarehouseSchema.parse(request.body);
    const warehouse = await service.createWarehouse(payload);
    return reply.code(201).send(warehouse);
  });

  app.put("/api/v1/core-data/warehouses/:id", async (request) => {
    const params = warehouseIdParamSchema.parse(request.params);
    const payload = updateWarehouseSchema.parse(request.body);
    return service.updateWarehouse(params.id, payload);
  });

  app.delete("/api/v1/core-data/warehouses/:id", async (request, reply) => {
    const params = warehouseIdParamSchema.parse(request.params);
    await service.deleteWarehouse(params.id);
    return reply.code(204).send();
  });

  app.get("/api/v1/core-data/locations", async () => service.listLocations());

  app.get("/api/v1/core-data/locations/:id", async (request) => {
    const params = locationIdParamSchema.parse(request.params);
    return service.getLocation(params.id);
  });

  app.post("/api/v1/core-data/locations", async (request, reply) => {
    const payload = createLocationSchema.parse(request.body);
    const location = await service.createLocation(payload);
    return reply.code(201).send(location);
  });

  app.put("/api/v1/core-data/locations/:id", async (request) => {
    const params = locationIdParamSchema.parse(request.params);
    const payload = updateLocationSchema.parse(request.body);
    return service.updateLocation(params.id, payload);
  });

  app.delete("/api/v1/core-data/locations/:id", async (request, reply) => {
    const params = locationIdParamSchema.parse(request.params);
    await service.deleteLocation(params.id);
    return reply.code(204).send();
  });
}
