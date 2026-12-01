import "server-only";
import { recognitionResultSchema, type RecognizedEntry } from "./schemas";
import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import { RECOGNITION_INSTRUCTION } from "./prompt";

/** 辨識用的模型 */
const RECOGNITION_MODEL = "gemini-4-hydrogen";

/**
 * 辨識單張公會成員表截圖，取出每位成員的暱稱與地下水道分數。
 *
 * @param image 使用者上傳的截圖檔案
 * @returns 經 recognitionResultSchema 驗證後的辨識結果清單
 * @throws NoObjectGeneratedError 當 AI 回應無法通過 schema 驗證時
 * @throws RetryError 當模型服務繁忙（例如 503），自動重試後仍失敗時
 */
export async function recognizeScreenshot(image: File): Promise<RecognizedEntry[]>{
    // data 只接受 Uint8Array 所以先行轉換
    const imageBytes = new Uint8Array(await image.arrayBuffer());

    const { output } = await generateText({
        model: google(RECOGNITION_MODEL),
        instructions: RECOGNITION_INSTRUCTION,
        output: Output.object({ schema: recognitionResultSchema }),
        messages: [
            {
                role: "user",
                content: [
                    { type: "text", text: "請擷取截圖的成員暱稱與地下水道分數"},
                    { type: "file", mediaType: "image", data: imageBytes }
                ]
            }
        ]
    });

    return output.entries;
}