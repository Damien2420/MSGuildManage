import "server-only";
import { db } from "@/lib/database";

/**
 * 查詢所有週次與各週的紀錄筆數。
 * @returns 依 startDate 由新到舊排序的週次陣列，每筆含 `_count.activityRecords`（該週紀錄筆數）
 */
export async function getWeeks() {
    return db.week.findMany({
        orderBy: { startDate: "desc" },
        include: { _count: { select: { activityRecords: true } } },
    });
}

/**
 * 查詢單一週次與該週的所有活動紀錄，依分數由高到低排序。
 * 紀錄以自身的 `memberName` 快照顯示名字，不載入關聯的成員；成員被刪除後 `memberId` 為 null。
 * @param id 週次 id
 * @returns 含 `activityRecords`（每筆含 `memberId`、`memberName`）的週次；找不到時回傳 null
 */
export async function getWeekWithRecords(id: number) {
    return db.week.findUnique({
        where: { id },
        include: { activityRecords: { orderBy: { score: "desc" }}},
    });
}