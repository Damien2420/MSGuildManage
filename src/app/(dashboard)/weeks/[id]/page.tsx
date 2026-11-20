import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
      <Table className="mt-6 max-w-md">
        <TableHeader>
          <TableRow>
            <TableHead>成員</TableHead>
            <TableHead>分數</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockMembers.map((member) => {
            // 找出這位成員在這一週的紀錄；與成員詳細頁相反，這裡是固定週次、逐一跑每位成員
            const record = mockRecords.find(
              (item) => item.memberId === member.id && item.weekId === foundWeek.id,
            );
            return (
              <TableRow key={member.id}>
                <TableCell className={member.isActive ? undefined : "text-muted-foreground"}>
                  <span className="flex items-center gap-2">
                    {member.name}
                    {!member.isActive && <Badge variant="secondary">已離開</Badge>}
                  </span>
                </TableCell>
                <TableCell>{record?.score ?? "沒有紀錄"}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
}
