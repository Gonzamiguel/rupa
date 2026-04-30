import type { FastifyInstance } from "fastify";
import { RecipesService } from "../services/recipes.service.js";
import {
  createRecipeSchema,
  recipeIdParamSchema,
  updateRecipeSchema,
} from "../schemas/recipes.schema.js";

export async function registerRecipeRoutes(app: FastifyInstance) {
  const service = new RecipesService();

  app.get("/api/v1/core-data/recipes", async () => service.list());

  app.get("/api/v1/core-data/recipes/:id", async (request) => {
    const params = recipeIdParamSchema.parse(request.params);
    return service.get(params.id);
  });

  app.post("/api/v1/core-data/recipes", async (request, reply) => {
    const payload = createRecipeSchema.parse(request.body);
    const recipe = await service.create(payload);
    return reply.code(201).send(recipe);
  });

  app.put("/api/v1/core-data/recipes/:id", async (request) => {
    const params = recipeIdParamSchema.parse(request.params);
    const payload = updateRecipeSchema.parse(request.body);
    return service.update(params.id, payload);
  });

  app.delete("/api/v1/core-data/recipes/:id", async (request, reply) => {
    const params = recipeIdParamSchema.parse(request.params);
    await service.delete(params.id);
    return reply.code(204).send();
  });
}
