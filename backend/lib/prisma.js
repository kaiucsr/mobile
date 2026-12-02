import { PrismaClient } from "@prisma/client";

// Evita múltiplas instâncias do PrismaClient durante hot-reload no desenvolvimento
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
