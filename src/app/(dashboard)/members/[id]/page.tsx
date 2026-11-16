import { notFound } from "next/navigation";
import { mockMembers, mockRecords, mockWeeks } from "@/lib/mock-data";

/**
 * 成員詳細頁
 * @returns 成員詳細頁面
 */
export default async function MemberDetailsPage({ params }: PageProps<"/members/[id]">) {
  const { id } = await params;
  const memberId = Number(id);
  const foundMember = mockMembers.find(member => member.id === memberId);
  if(!foundMember) {
    return notFound();
  }

  return (
    <>
      <h1 className="text-2xl font-semibold">成員詳細 - {foundMember.name}</h1>
      <table className="mt-6 w-full max-w-md text-left text-sm">
        <thead className="border-b border-zinc-200 dark:border-zinc-800">
          <tr>
            <th className="py-2 font-medium">週次起始日</th>
            <th className="py-2 font-medium">分數</th>
          </tr>
        </thead>
        <tbody>
          {mockWeeks.map((week) => {
            // 找出這位成員在這一週的紀錄；找不到代表他沒出現在該週截圖中
            const record = mockRecords.find(
              (item) => item.memberId === foundMember.id && item.weekId === week.id,
            );
            return (
              <tr key={week.id} className="border-b border-zinc-100 dark:border-zinc-900">
                <td className="py-2">{week.startDate.toLocaleDateString("zh-TW")}</td>
                <td className="py-2">{record ? record.score : "沒有紀錄"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}