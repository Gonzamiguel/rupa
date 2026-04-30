import type { FastifyInstance } from "fastify";
import { IngredientsService } from "../services/ingredients.service.js";
import {
  createIngredientSchema,
  ingredientIdParamSchema,
  updateIngredientSchema,
} from "../schemas/ingredients.schema.js";

export async function registerIngredientRoutes(app: FastifyInstance) {
  const service = new IngredientsService();

  app.get("/api/v1/core-data/ingredients", async () => service.list());

  app.get("/api/v1/core-data/ingredients/:id", async (request) => {
    const params = ingredientIdParamSchema.parse(request.params);
    return service.get(params.id);
  });

  app.post("/api/v1/core-data/ingredients", async (request, reply) => {
    const payload = createIngredientSchema.parse(request.body);
    const ingredient = await service.create(payload);
    return reply.code(201).send(ingredient);
  });

  app.put("/api/v1/core-data/ingredients/:id", async (request) => {
    const params = ingredientIdParamSchema.parse(request.params);
    const payload = updateIngredientSchema.parse(request.body);
    return service.update(params.id, payload);
  });

  app.delete("/api/v1/core-data/ingredients/:id", async (request, reply) => {
    const params = ingredientIdParamSchema.parse(request.params);
    await service.delete(params.id);
    return reply.code(204).send();
  });
}
