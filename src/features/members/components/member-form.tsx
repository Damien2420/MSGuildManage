"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import type { ActionState } from "@/lib/action-state";

/** 表單第一次顯示時的狀態：尚未送出，沒有任何訊息 */
const initialState: ActionState = { ok: false };

/**
 * 成員名稱表單，新增與編輯共用。
 * @param props.action 要執行的 Server Action，簽名需符合 useActionState 的要求；編輯時傳入以 `.bind` 綁定成員 id 的版本
 * @param props.defaultName 輸入框的預設值，新增時為空字串，編輯時帶入目前名稱
 * @param props.submitLabel 送出按鈕的文字
 * @returns 含名稱輸入框、欄位錯誤訊息、整體訊息與送出按鈕的表單
 */
export function MemberForm({
    action,
    defaultName = "",
    submitLabel,
}: {
    action: (previousState: ActionState, formData: FormData) => Promise<ActionState>;
    defaultName?: string;
    submitLabel: string;
}) {
    const [ state, formAction, isPending ] = useActionState(action, initialState);
    const nameErrors = state.fieldErrors?.name;

    // state 每次送出都是新物件，用整個 state 當相依才能偵測「又收到一次結果」；
    // 拆成 state.ok、state.message 會讓連續兩次相同的成功訊息漏掉 toast
    useEffect(() => {
        if (state.ok && state.message) {
            toast.success(state.message);
        }
    }, [state]);

    return (
        <form action={formAction} className="grid max-w-sm gap-4 mt-6">
            <div className="grid gap-2">
                <Label htmlFor="member-name">成員名稱</Label>
                <Input
                id="member-name"
                name="name"
                defaultValue={defaultName}
                required
                maxLength={50}
                aria-invalid={nameErrors ? true : undefined}
                aria-describedby={nameErrors ? "member-name-error" : undefined}
                />
                {nameErrors && (
                <p id="member-name-error" className="text-sm text-destructive">
                    {nameErrors[0]}
                </p>
                )}
            </div>
            {!state.ok && state.message && (
                <p aria-live="polite" className={"text-sm text-destructive"}>
                {state.message}
                </p>
            )}
            <Button type="submit" disabled={isPending}>
                {isPending ? "處理中..." : submitLabel}
            </Button>
        </form>
    )
}