import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function createPrismaClient() {
  const envUrl = process.env.DATABASE_URL ?? "file:./dev.db";
  const url =
    envUrl.startsWith("file:./") || envUrl.startsWith("file:.")
      ? `file:${path.join(process.cwd(), envUrl.replace(/^file:\.?\/*/, ""))}`
      : envUrl;
  const adapter = new PrismaLibSql({ url });
  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
}

export const prisma =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
