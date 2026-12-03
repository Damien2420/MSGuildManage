"use server";

import { z } from "zod";
import { NoObjectGeneratedError, RetryError } from "ai";
import type { ActionState } from "@/lib/action-state";
import { recognizeScreenshot } from "@/features/recognition/recognize";
import type { RecognizedEntry } from "@/features/recognition/schemas";
import { extractImages, imagesSchema } from "./schemas";
import { getSelectableWeekStarts } from "../weeks/week";

/** 辨識 Action 的狀態：成功時帶回週次與辨識結果，給 Task 9、10 的確認畫面使用 */
export type RecognizeState = ActionState & { weekStart?: string; entries?: RecognizedEntry[] };

/**
 * 驗證上傳的週次與截圖，平行呼叫 AI 辨識每張截圖，並把結果合併成一個清單。
 * 辨識結果不會寫入資料庫，必須經使用者在確認畫面確認後才儲存。
 * @param previousState useActionState 傳入的上一次狀態（此函式不使用）
 * @param formData 表單資料，需包含 weekStart（YYYY-MM-DD）與一或多個 images 檔案
 * @returns 驗證失敗、AI 服務繁忙、格式異常或沒有辨識到成員時回傳 ok: false 與訊息；成功時回傳週次與合併後的辨識結果
 * @throws 預期之外的錯誤會直接拋出，交給 Next.js 的錯誤處理
 */
export async function recognizeAction(previousState: RecognizeState, formData: FormData): Promise<RecognizeState> {
    const weekStartParseResult = z.iso.date().safeParse(formData.get("weekStart"));
    if(!weekStartParseResult.success) {
        return { ok: false, message: "週次格式錯誤"};
    }

    const weekStart = weekStartParseResult.data;

    const weekStartDate = new Date(weekStart);
    const isSelectable = getSelectableWeekStarts(new Date()).some(selectableWeekStart => selectableWeekStart.getTime() === weekStartDate.getTime());
    if (!isSelectable) {
        return { ok: false, message: "只能上傳本週或上週的截圖" };
    }

    const imagesParseResult = imagesSchema.safeParse(extractImages(formData));
    if(!imagesParseResult.success) {
        return { ok: false, message: imagesParseResult.error.issues[0].message };
    }

    let entries: RecognizedEntry[];
    try {
        entries = (await Promise.all(imagesParseResult.data.map(image => recognizeScreenshot(image)))).flat();
    } catch (error) {
        if(RetryError.isInstance(error)) {
            return { ok: false, message: "AI服務暫時繁忙，請稍後再試" };
        } else if (NoObjectGeneratedError.isInstance(error)) {
            return { ok: false, message: "辨識結果格式異常，請重新上傳" };
        }
        throw error;
    }
    
    if(!entries.length) {
        return { ok: false, message: "沒有辨識到任何成員，請確認截圖是否為公會成員表" };
    }

    return { ok: true, weekStart, entries};
}