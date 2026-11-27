"use client";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteMember } from "@/features/members/actions";

/**
 * 移除成員按鈕，點擊後以 AlertDialog 二次確認，確認後呼叫 deleteMember。
 * 成功時 deleteMember 會轉址回成員列表；失敗時以 toast 顯示錯誤訊息。
 * @param props.memberId 要移除的成員 id
 * @param props.memberName 成員名稱，顯示在確認對話框中
 * @returns 移除按鈕與確認對話框
 */
export function DeleteMemberButton({ memberId, memberName }: { memberId: number; memberName: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
        const deleteResult = await deleteMember(memberId);
        if(!deleteResult.ok){
            toast.error(deleteResult.message ?? "移除失敗，請稍後再試");
        }
    });
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={isPending}>
          {isPending ? "移除中..." : "移除成員"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>確定要移除「{memberName}」嗎？</AlertDialogTitle>
          <AlertDialogDescription>移除後無法復原，過去的紀錄會保留名字。</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleDelete}>移除</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}