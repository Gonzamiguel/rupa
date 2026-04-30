import cors from "@fastify/cors";
import Fastify from "fastify";
import { ZodError } from "zod";
import { HttpError } from "../../common/errors/httpError.js";
import { logger } from "../../common/logger/logger.js";
import { registerCategoryRoutes } from "../../modules/core-data/categories/controllers/categories.controller.js";
import { registerIngredientRoutes } from "../../modules/core-data/ingredients/controllers/ingredients.controller.js";
import { registerLocationRoutes } from "../../modules/core-data/locations/controllers/locations.controller.js";
import { registerRecipeRoutes } from "../../modules/core-data/recipes/controllers/recipes.controller.js";

export async function buildServer() {
  const app = Fastify({
    logger: false,
  });

  await app.register(cors, {
    origin: true,
  });

  app.get("/health", async () => ({
    status: "ok",
    module: "core-data",
  }));

  await registerCategoryRoutes(app);
  await registerIngredientRoutes(app);
  await registerRecipeRoutes(app);
  await registerLocationRoutes(app);

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
      return reply.code(400).send({
        message: "Payload invalido",
        issues: error.issues,
      });
    }

    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({
        message: error.message,
      });
    }

    logger.error("Unhandled error", error);

    return reply.code(500).send({
      message: "Internal server error",
    });
  });

  return app;
}
