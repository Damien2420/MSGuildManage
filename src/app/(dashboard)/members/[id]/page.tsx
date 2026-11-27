import { notFound } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getMemberWithRecords } from "@/features/members/queries";
import { getWeeks } from "@/features/weeks/queries";
import { formatWeekLabel } from "@/features/weeks/week";
import { MemberForm } from "@/features/members/components/member-form";
import { updateMember } from "@/features/members/actions";
import { DeleteMemberButton } from "@/features/members/components/delete-member-button";

/**
 * 成員詳細頁
 * @returns 成員詳細頁面
 */
export default async function MemberDetailsPage({ params }: PageProps<"/members/[id]">) {
  const { id } = await params;
  const memberId = Number(id);
  if(!Number.isInteger(memberId)) {
    return notFound();
  }

  const [foundMember, weeks] = await Promise.all([
    getMemberWithRecords(memberId),
    getWeeks()
  ]);
  if (!foundMember) {
    return notFound();
  }

  const updateMemberWithId = updateMember.bind(null, memberId);

  return (
    <>
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold">成員詳細 - {foundMember.name}</h1>
        <DeleteMemberButton memberId={foundMember.id} memberName={foundMember.name} />
      </div>
      <MemberForm action={updateMemberWithId} defaultName={foundMember.name} submitLabel="更新名稱" />
      <Table className="mt-6 max-w-md">
        <TableHeader>
          <TableRow>
            <TableHead>週次起始日</TableHead>
            <TableHead>分數</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {weeks.map((week) => {
            // 找出這位成員在這一週的紀錄；找不到代表他沒出現在該週截圖中
            const record = foundMember.activityRecords.find(
              (record) => record.weekId === week.id,
            );
            return (
              <TableRow key={week.id}>
                <TableCell>{formatWeekLabel(week.startDate)}</TableCell>
                <TableCell>{record ? record.score : "沒有紀錄"}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
}
