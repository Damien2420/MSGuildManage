import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getWeekWithRecords } from "@/features/weeks/queries";
import { formatWeekLabel } from "@/features/weeks/week";
import { notFound } from "next/navigation";

/**
 * 週次詳細頁
 * @returns 週次詳細頁面
 */
export default async function WeekRecordDetailsPage({ params }: PageProps<'/weeks/[id]'>) {
  const { id } = await params;
  const weekId = Number(id);
  if(!Number.isInteger(weekId)) {
    return notFound();
  }

  const foundWeek = await getWeekWithRecords(weekId);

  if(!foundWeek) {
    return notFound();
  }
  return (
    <>
      <h1 className="text-2xl font-semibold">
        週次詳細紀錄 - {formatWeekLabel(foundWeek.startDate)}
      </h1>
      <Table className="mt-6 max-w-md">
        <TableHeader>
          <TableRow>
            <TableHead>成員</TableHead>
            <TableHead>分數</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {foundWeek.activityRecords.map((record) => {
            const member = record.member;
            return (
              <TableRow key={record.id}>
                <TableCell className={member.isActive ? undefined : "text-muted-foreground"}>
                  <span className="flex items-center gap-2">
                    {member.name}
                    {!member.isActive && <Badge variant="secondary">已離開</Badge>}
                  </span>
                </TableCell>
                <TableCell>{record.score}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
}
