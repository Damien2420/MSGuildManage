"use client";

import { startTransition, useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { recognizeAction, type RecognizeState } from "@/features/upload/actions";
import { extractImages, imagesSchema } from "@/features/upload/schemas";
import { MAX_IMAGE_COUNT } from "@/features/upload/limits";

/** 表單第一次顯示時的狀態：尚未送出，沒有任何訊息 */
const initialState: RecognizeState = { ok: false };

/**
 * 截圖上傳表單：選擇週次與截圖，送出前在 client 端驗證，再呼叫 recognizeAction 辨識。
 * @param props.weekOptions 可選的週次，value 為 YYYY-MM-DD，label 為顯示文字
 * @returns 含週次選單、檔案選擇、錯誤訊息與送出按鈕的表單
 */
export function UploadForm({ weekOptions }: { weekOptions: { value: string; label: string }[] }) {
    const [state, formAction, isPending] = useActionState(recognizeAction, initialState);
    const [clientError, setClientError] = useState<string>();

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        
        const imagesFormData = extractImages(formData);
        const parseResult = imagesSchema.safeParse(imagesFormData);
        if(!parseResult.success) {
            setClientError(parseResult.error.issues[0].message);
            return
        }

        setClientError(undefined);

        startTransition(() => formAction(formData));
    }

    const errorMessage = clientError ?? (!state.ok ? state.message : undefined);

    return (
        <form onSubmit={handleSubmit} className="mt-6 grid max-w-md gap-4">
            <div className="grid gap-2">
                <Label htmlFor="week-start">週次</Label>
                <select
                    id="week-start"
                    name="weekStart"
                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                >
                    {weekOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="images">截圖（最多 {MAX_IMAGE_COUNT} 張，每張 2 MB 以內）</Label>
                <input
                    id="images"
                    name="images"
                    type="file"
                    multiple
                    accept="image/*"
                    className="text-sm file:mr-3 file:rounded-md file:border file:border-input file:bg-transparent file:px-3 file:py-1"
                />
            </div>

            {errorMessage && (
                <p aria-live="polite" className="text-sm text-destructive">{errorMessage}</p>
            )}

            {/* 暫時顯示：Task 9、10 會換成確認修正畫面 */}
            {state.ok && state.entries && (
                <p aria-live="polite" className="text-sm">辨識到 {state.entries.length} 位成員</p>
            )}

            <Button type="submit" disabled={isPending} className="w-fit">
                {isPending ? "辨識中…" : "開始辨識"}
            </Button>
        </form>
    );
}