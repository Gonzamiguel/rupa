import { buildServer } from "./app/server/buildServer.js";
import { env } from "./app/config/env.js";
import { logger } from "./common/logger/logger.js";
import { prisma } from "./common/db/prisma.js";

async function start() {
  const app = await buildServer();

  try {
    await app.listen({
      host: "0.0.0.0",
      port: env.port,
    });

    logger.info(`API listening on port ${env.port}`);
  } catch (error) {
    logger.error("Failed to start API", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

void start();
