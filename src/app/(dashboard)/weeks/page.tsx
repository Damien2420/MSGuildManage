import { getWeeks } from "@/features/weeks/queries";
import { formatWeekLabel } from "@/features/weeks/week";
import Link from "next/link";

/**
 * 週次紀錄頁
 * @returns 週次紀錄頁面
 */
export default async function WeekRecordsPage() {
  const weeks = await getWeeks();


  return (
    <>
      <h1 className="text-2xl font-semibold">週次紀錄</h1>
      <ul className="mt-6 max-w-md divide-y rounded-lg border">
        {weeks.map((week) => {
          return (
            <li key={week.id}>
              <Link
                href={`/weeks/${week.id}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-muted"
              >
                <span className="font-medium">{formatWeekLabel(week.startDate)}</span>
                <span className="text-sm text-muted-foreground">{week._count.activityRecords} 筆紀錄</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
