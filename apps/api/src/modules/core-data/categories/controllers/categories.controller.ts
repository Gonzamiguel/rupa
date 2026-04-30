import type { FastifyInstance } from "fastify";
import { CategoriesService } from "../services/categories.service.js";
import {
  categoryIdParamSchema,
  createCategorySchema,
  updateCategorySchema,
} from "../schemas/categories.schema.js";

export async function registerCategoryRoutes(app: FastifyInstance) {
  const service = new CategoriesService();

  app.get("/api/v1/core-data/categories", async () => service.list());

  app.get("/api/v1/core-data/categories/:id", async (request) => {
    const params = categoryIdParamSchema.parse(request.params);
    return service.get(params.id);
  });

  app.post("/api/v1/core-data/categories", async (request, reply) => {
    const payload = createCategorySchema.parse(request.body);
    const category = await service.create(payload);
    return reply.code(201).send(category);
  });

  app.put("/api/v1/core-data/categories/:id", async (request) => {
    const params = categoryIdParamSchema.parse(request.params);
    const payload = updateCategorySchema.parse(request.body);
    return service.update(params.id, payload);
  });

  app.delete("/api/v1/core-data/categories/:id", async (request, reply) => {
    const params = categoryIdParamSchema.parse(request.params);
    await service.delete(params.id);
    return reply.code(204).send();
  });
}
