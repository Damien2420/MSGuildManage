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
import Link from "next/link";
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
            return (
              <TableRow key={record.id}>
                <TableCell>
                  {/* 成員被刪除後 memberId 為 null，只顯示名字快照，不連結 */}
                  {record.memberId !== null ? (
                    <Link href={`/members/${record.memberId}`} className="hover:underline">
                      {record.memberName}
                    </Link>
                  ) : (
                    record.memberName
                  )}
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
