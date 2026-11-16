import { mockMembers, mockRecords, mockWeeks } from "@/lib/mock-data";
import { notFound } from "next/navigation";

/**
 * 週次詳細頁
 * @returns 週次詳細頁面
 */
export default async function WeekRecordDetailsPage({ params }: PageProps<'/weeks/[id]'>) {
  const { id } = await params;
  const weekId = Number(id);
  const foundWeek = mockWeeks.find(week => week.id === weekId);

  if(!foundWeek) {
    return notFound();
  }
  return (
    <>
      <h1 className="text-2xl font-semibold">
        週次詳細紀錄 - {foundWeek.startDate.toLocaleDateString("zh-TW")} 當週
      </h1>
      <table className="mt-6 w-full max-w-md text-left text-sm">
        <thead className="border-b border-zinc-200 dark:border-zinc-800">
          <tr>
            <th className="py-2 font-medium">成員</th>
            <th className="py-2 font-medium">分數</th>
          </tr>
        </thead>
        <tbody>
          {mockMembers.map((member) => {
            // 找出這位成員在這一週的紀錄；與成員詳細頁相反，這裡是固定週次、逐一跑每位成員
            const record = mockRecords.find(
              (item) => item.memberId === member.id && item.weekId === foundWeek.id,
            );
            return (
              <tr key={member.id} className="border-b border-zinc-100 dark:border-zinc-900">
                <td className={member.isActive ? "py-2" : "py-2 text-zinc-400"}>
                  {member.name}
                  {!member.isActive && "（已離開）"}
                </td>
                {/* 用 ?? 而非 ||，0 分才會正確顯示為 0 */}
                <td className="py-2">{record?.score ?? "沒有紀錄"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}