import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/smart_kitchen_os";
const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });
