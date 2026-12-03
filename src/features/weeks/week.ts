/** 台北時區相對 UTC 的位移（UTC+8，無夏令時間），單位毫秒 */
const TAIPEI_OFFSET_MS = 8 * 60 * 60 * 1000;

/** 每週起始日（遊戲重置日）：週四，對應 Date.getUTCDay() 的回傳值 */
const WEEK_START_DAY = 4;

/** 一天的毫秒數 */
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * 計算指定時間點依台北時區所屬週次的起始日（週四）。
 *
 * @param date 任意時間點
 * @returns 該週週四的 UTC 00:00，對應資料庫 `@db.Date` 欄位
 */
export function getWeekStart(date: Date): Date {
  const taipeiTime = new Date(date.getTime() + TAIPEI_OFFSET_MS);
  // 取得date是一週的哪一天 (0 => 週日 ~ 6 => 週六)
  const dayOfWeek = taipeiTime.getUTCDay();
  // 先讓dayofWeek變成距離週四過了幾天 ( - WEEK_START_DAY(4) 是為了讓週四變成 0 代表週四距離週四是 0 天 )
  // 然後 +7 讓數字不為負數 接著再 %7 往回算出距離上一個週四過了幾天
  const daysSinceWeekStart = (dayOfWeek - WEEK_START_DAY + 7) % 7;
  return new Date (Date.UTC(taipeiTime.getUTCFullYear(), taipeiTime.getUTCMonth(), taipeiTime.getUTCDate() - daysSinceWeekStart));
}

/**
 * 上傳時可以選擇的週次：本週與上週。
 *
 * @param now 目前時間
 * @returns 兩個週四 UTC 00:00，第一個是本週、第二個是上週
 */
export function getSelectableWeekStarts(now: Date): Date[] {
  const thisWeekStartDay = getWeekStart(now);
  const lastWeekStartDay = new Date(thisWeekStartDay.getTime() - 7 * DAY_MS);
  return [thisWeekStartDay, lastWeekStartDay];
}

/**
 * 產生週次的顯示文字，範圍為週四到下週三。
 *
 * @param weekStart 週次起始日（UTC 00:00 的週四）
 * @returns 例如 `2026-11-12 ~ 2026-11-18`
 */
export function formatWeekLabel(weekStart: Date): string {
  const weekEnd = new Date(weekStart.getTime() + 6 * DAY_MS);
  return `${weekStart.toISOString().slice(0, 10)} ~ ${weekEnd.toISOString().slice(0, 10)}`;
}