"use server"

import type { ActionState } from "@/lib/action-state";
import { z } from "zod";
import { memberFormSchema } from "@/features/members/schemas";
import { db } from "@/lib/database";
import { Prisma } from "@/generated/prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/**
 * 新增成員。
 * @param previousState useActionState 傳入的上一次狀態（此函式不使用）
 * @param formData 表單資料，需包含 name 欄位
 * @returns 驗證錯誤、名稱重複訊息，或成功訊息
 */
export async function createMember(previousState: ActionState, formData: FormData): Promise<ActionState> {
    const parseResult = memberFormSchema.safeParse({ name: formData.get("name") });
    if (!parseResult.success) {
        return { ok: false, fieldErrors: z.flattenError(parseResult.error).fieldErrors };
    }
    const memberName = parseResult.data.name;

    try {
        await db.member.create({
            data: { name: memberName }
        });
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return { ok: false, message: "成員名稱已存在" };
        }
        throw error;
    }

    revalidatePath("/members");
    return { ok: true, message: `成功新增成員 - ${memberName}` };
}

/**
 * 更新成員名稱。成功後重新整理成員列表、該成員詳細頁與所有週次詳細頁，同時同步該成員所有紀錄的 memberName。
 * @param memberId 成員 id
 * @param previousState useActionState 傳入的上一次狀態（此函式不使用）
 * @param formData 表單資料，需包含 name 欄位
 * @returns 驗證錯誤、名稱已被使用、找不到成員的訊息，或成功訊息
 */
export async function updateMember(memberId: number, previousState: ActionState, formData: FormData): Promise<ActionState> {
    const parseResult = memberFormSchema.safeParse({ name: formData.get("name") });
    if (!parseResult.success) {
        return { ok: false, fieldErrors: z.flattenError(parseResult.error).fieldErrors };
    }
    const newMemberName = parseResult.data.name;

    try {
        await db.$transaction([
            db.member.update({ where: { id: memberId }, data: { name: newMemberName }}),
            db.activityRecord.updateMany({ where: { memberId: memberId }, data: { memberName: newMemberName }})
        ]);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return { ok: false, message: "此名稱已被其他成員使用，請重新輸入其他名稱" }
        } else if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return { ok: false, message: "找不到此成員，請回到列表確認" };
        }
        throw error;
    }

    revalidatePath("/members");
    revalidatePath(`/members/${memberId}`);
    revalidatePath("/weeks/[id]", "page");
    return { ok: true, message: `更新成功` };
}

/**
 * 刪除成員。活動紀錄不會被刪除：資料庫以 onDelete: SetNull 將紀錄的 memberId 設為 null，memberName 快照保留。
 * 成功後重新整理成員列表與所有週次詳細頁，並轉址回成員列表。
 * @param memberId 成員 id
 * @returns 找不到成員時回傳失敗訊息；成功時不回傳，直接以 redirect 轉址到 /members
 */
export async function deleteMember(memberId: number): Promise<ActionState> {
    try{
        await db.member.delete({ where: { id: memberId }});
    } catch(error) {
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return { ok: false, message:"找不到此成員，請回到列表確認" };
        }
        throw error;
    }

    revalidatePath("/members");
    revalidatePath("/weeks/[id]", "page");
    redirect("/members");
}