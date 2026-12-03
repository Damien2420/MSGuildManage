import z from "zod";
import { MAX_IMAGE_BYTES, MAX_IMAGE_COUNT } from "./limits";

/** 單張截圖：必須是 File、不超過 MAX_IMAGE_BYTES、MIME 類型以 image/ 開頭 */
const singleImageSchema = z
    .file()
    .max(MAX_IMAGE_BYTES, "每張截圖不可超過 2 MB")
    .refine((file) => file.type.startsWith("image/"), "只能上傳圖片檔");

/**
 * 一次上傳的截圖清單：1 到 MAX_IMAGE_COUNT 張，每張需符合 singleImageSchema。
 * 伺服器端的 recognizeAction 與 client 端的上傳表單共用，確保兩邊的規則與錯誤訊息一致。
 */
export const imagesSchema = z
    .array(singleImageSchema)
    .min(1, "請至少選擇 1 張截圖")
    .max(MAX_IMAGE_COUNT, `一次最多上傳 ${MAX_IMAGE_COUNT} 張`);

/**
 * 從表單資料取出使用者選擇的截圖，去除字串與未選檔案時瀏覽器送出的空檔案。
 * 伺服器端的 recognizeAction 與 client 端的上傳表單共用。
 * @param formData 上傳表單的資料
 * @returns images 欄位中大小大於 0 的檔案
 */
export function extractImages(formData: FormData): File[] {
    const imageFormData = formData.getAll("images");
    return imageFormData.filter((entry): entry is File => entry instanceof File && entry.size > 0);
}