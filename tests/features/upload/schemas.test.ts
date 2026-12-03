import { MAX_IMAGE_BYTES, MAX_IMAGE_COUNT } from "@/features/upload/limits";
import { imagesSchema } from "@/features/upload/schemas";
import { describe, expect, it } from "vitest";

describe("imagesSchema", () => {
    function createImage(sizeInBytes: number, mimeType = "image/png"): File {
        return new File([new Uint8Array(sizeInBytes)], "test.png", { type: mimeType });
    }
    
    it("1 張 PNG 通過", () => {
        const result = imagesSchema.safeParse([createImage(1)]);
        expect(result.success).toBe(true);
    });

    it("空陣列錯誤", () => {
        const result = imagesSchema.safeParse([]);
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].message).toBe("請至少選擇 1 張截圖");
    });

    it("16 張 PNG，超過檔案上傳數量上限", () => {
        const images = Array.from({ length: MAX_IMAGE_COUNT + 1 }, () => createImage(10));
        const result = imagesSchema.safeParse(images);
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].message).toBe("一次最多上傳 15 張");
    });

    it("1 張 PDF，mimeType 錯誤", () => {
        const result = imagesSchema.safeParse([createImage(1024, "application/pdf")]);
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].message).toBe("只能上傳圖片檔");
    });

    it("圖片大小剛好是 2 MB", () => {
        const result = imagesSchema.safeParse([createImage(MAX_IMAGE_BYTES)]);
        expect(result.success).toBe(true);
    });

    it("圖片大小超過 2 MB", () => {
        const result = imagesSchema.safeParse([createImage(MAX_IMAGE_BYTES + 1)]);
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].message).toBe("每張截圖不可超過 2 MB");
    });
});