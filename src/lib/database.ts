import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

/**
 * 建立 PrismaClient 實例。
 * Prisma 7 使用 pg 的 driver adapter 連線至 PostgreSQL。
 * @returns 已設定好 PostgreSQL 連線的 PrismaClient
 */
function createPrismaClient() {
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
    return new PrismaClient({ adapter });
};

// 把 globalThis 標註成可能帶有 prisma 屬性的型別
const globalForPrisma = globalThis as unknown as {
    prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if(process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = db;
};