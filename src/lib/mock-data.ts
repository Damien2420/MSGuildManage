export type MockMember = {
    id:number
    name:string
    isActive:boolean
    createdAt:Date
};

export type MockWeek = {
    id:number
    startDate:Date
};

export type MockRecord = {
    id:number
    memberId:number
    weekId:number
    score:number
};

/**
 * 假成員資料
 * - Aria：11 月才加入，用來測試「新成員不該被算成長期沒打」
 * - Ghost：已離開公會（isActive 為 false），分析時應排除
 */
export const mockMembers: MockMember[] = [
    { id: 1, name: "Sky", isActive: true, createdAt: new Date("2026-10-01") },
    { id: 2, name: "Moonlight", isActive: true, createdAt: new Date("2026-10-01") },
    { id: 3, name: "Kuro", isActive: true, createdAt: new Date("2026-10-01") },
    { id: 4, name: "Aria", isActive: true, createdAt: new Date("2026-11-03") },
    { id: 5, name: "Ghost", isActive: false, createdAt: new Date("2026-10-01") },
]

/** 假週次資料，startDate 皆為週一 */
export const mockWeeks: MockWeek[] = [
    { id: 1, startDate: new Date("2026-10-19") },
    { id: 2, startDate: new Date("2026-10-26") },
    { id: 3, startDate: new Date("2026-11-02") },
    { id: 4, startDate: new Date("2026-11-09") },
]

/**
 * 假活動紀錄，刻意包含三種情況：
 * - 有分數
 * - 分數為 0（有出現在截圖但沒打）
 * - 整筆沒有紀錄（沒出現在截圖）
 */
export const mockRecords: MockRecord[] = [
    // Sky：每週都有打
    { id: 1, memberId: 1, weekId: 1, score: 1200 },
    { id: 2, memberId: 1, weekId: 2, score: 980 },
    { id: 3, memberId: 1, weekId: 3, score: 1500 },
    { id: 4, memberId: 1, weekId: 4, score: 1320 },
    // Moonlight：第 2 週 0 分，第 4 週沒有紀錄
    { id: 5, memberId: 2, weekId: 1, score: 800 },
    { id: 6, memberId: 2, weekId: 2, score: 0 },
    { id: 7, memberId: 2, weekId: 3, score: 650 },
    // Kuro：一直都沒打（0 分與沒有紀錄交錯）
    { id: 8, memberId: 3, weekId: 1, score: 0 },
    { id: 9, memberId: 3, weekId: 3, score: 0 },
    // Aria：加入後的兩週都有打
    { id: 10, memberId: 4, weekId: 3, score: 300 },
    { id: 11, memberId: 4, weekId: 4, score: 450 },
    // Ghost：離開前只有第 1 週的紀錄
    { id: 12, memberId: 5, weekId: 1, score: 500 },
]