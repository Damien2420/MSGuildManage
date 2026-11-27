import "server-only";
import { db } from "@/lib/database";

/**
 * 查詢成員列表，可依關鍵字篩選。
 * @param filter.keyword 名稱關鍵字，不分大小寫、部分符合即可；省略或空字串代表不篩選
 * @returns 依名稱排序的成員陣列
 */
export async function getMembers(filter: { keyword?: string } = {}) {
  return db.member.findMany({
    where: {
        name: filter.keyword ? { contains: filter.keyword, mode: "insensitive" } : undefined,
    },
    orderBy: { name: "asc" },
  });
}

/**
 * 查詢單一成員與他的所有活動紀錄。
 * @param id 成員 id
 * @returns 含 activityRecords 的成員；找不到時回傳 null
 */
export async function getMemberWithRecords(id: number) {
  return db.member.findUnique({
    where: { id },
    include: { activityRecords: true }
  });
}