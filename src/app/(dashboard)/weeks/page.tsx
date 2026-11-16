import { mockRecords, mockWeeks } from "@/lib/mock-data";
import Link from "next/link";

/**
 * 週次紀錄頁
 * @returns 週次紀錄頁面
 */
export default function WeekRecordsPage() {
  // 新的週次排在最上面；先複製一份再排序，避免直接修改原本的陣列
  const sortedWeeks = [...mockWeeks].sort(
    (firstWeek, secondWeek) => secondWeek.startDate.getTime() - firstWeek.startDate.getTime(),
  );

  return (
    <>
      <h1 className="text-2xl font-semibold">週次紀錄</h1>
      <ul className="mt-6 max-w-md divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {sortedWeeks.map((week) => {
          // 計算這一週有幾筆紀錄，讓使用者一眼看出該週是否已上傳
          const recordCount = mockRecords.filter((record) => record.weekId === week.id).length;
          return (
            <li key={week.id}>
              <Link
                href={`/weeks/${week.id}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-900"
              >
                <span className="font-medium">{week.startDate.toLocaleDateString("zh-TW")} 當週</span>
                <span className="text-sm text-zinc-500">{recordCount} 筆紀錄</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
