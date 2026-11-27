import "dotenv/config"
import { db } from "../src/lib/database"

/**
 * 假成員資料
 * - Aria：11 月才加入，用來測試「新成員不該被算成長期沒打」
 * - Ghost：建立紀錄後會被刪除，用來示範成員刪除後紀錄仍保留（memberId 變成 null，memberName 保留）
 */
const mockMembers = [
    { name: 'Sky', createdAt: new Date('2026-10-01') },
    { name: 'Moonlight', createdAt: new Date('2026-10-01') },
    { name: 'Kuro', createdAt: new Date('2026-10-01') },
    { name: 'Aria', createdAt: new Date('2026-11-03') },
    { name: 'Ghost', createdAt: new Date('2026-10-01') },
];

/** 假週次資料，startDate 皆為週四 */
const mockWeeks = [
    { startDate: new Date('2026-10-22') },
    { startDate: new Date('2026-10-29') },
    { startDate: new Date('2026-11-05') },
    { startDate: new Date('2026-11-12') },
];

/**
 * 假活動紀錄，刻意包含三種情況：
 * - 有分數
 * - 分數為 0（有出現在截圖但沒打）
 * - 整筆沒有紀錄（沒出現在截圖）
 */
const mockActivityRecords = [
    // Sky：每週都有打
    { memberName: 'Sky', weekStart: '2026-10-22', score: 1200 },
    { memberName: 'Sky', weekStart: '2026-10-29', score: 980 },
    { memberName: 'Sky', weekStart: '2026-11-05', score: 1500 },
    { memberName: 'Sky', weekStart: '2026-11-12', score: 1320 },
    // Moonlight：第 2 週 0 分，第 4 週沒有紀錄
    { memberName: 'Moonlight', weekStart: '2026-10-22', score: 800 },
    { memberName: 'Moonlight', weekStart: '2026-10-29', score: 0 },
    { memberName: 'Moonlight', weekStart: '2026-11-05', score: 650 },
    // Kuro：一直都沒打（0 分與沒有紀錄交錯）
    { memberName: 'Kuro', weekStart: '2026-10-22', score: 0 },
    { memberName: 'Kuro', weekStart: '2026-11-05', score: 0 },
    // Aria：加入後的兩週都有打
    { memberName: 'Aria', weekStart: '2026-11-05', score: 300 },
    { memberName: 'Aria', weekStart: '2026-11-12', score: 450 },
    // Ghost：離開前只有第 1 週的紀錄
    { memberName: 'Ghost', weekStart: '2026-10-22', score: 500 },
];

/**
 * 開發用初始資料：清空後重新建立成員、週次與活動紀錄。
 */
async function main() {
    await db.activityRecord.deleteMany();
    await db.member.deleteMany();
    await db.week.deleteMany();

    const members = await db.member.createManyAndReturn({
        data: mockMembers
    });

    const weeks = await db.week.createManyAndReturn({
        data: mockWeeks
    });

    const membersIdMap = new Map(members.map(member => [member.name, member.id]));
    const weeksIdMap = new Map(weeks.map(week => [week.startDate.toISOString().slice(0, 10), week.id]));

    const activityRecordsData = mockActivityRecords.map(record => {
        const memberId = membersIdMap.get(record.memberName)!;
        const weekId = weeksIdMap.get(record.weekStart)!;
        const score = record.score;
        return {
            memberId,
            memberName: record.memberName,
            weekId,
            score
        }
    });

    await db.activityRecord.createMany({
        data: activityRecordsData
    });

    await db.member.delete({
        where: {name: "Ghost"}
    });
};

main()
    .catch(error => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await db.$disconnect();
    });