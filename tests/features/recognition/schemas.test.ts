import { describe, expect, it } from "vitest";
import { recognizedEntrySchema } from "@/features/recognition/schemas";

describe("recognizedEntrySchema", () => {
    const validObject = { name: "Sky", score: 1234 };
    it("名字去除前後空白，千分位字串分數轉成整數", () => {
        expect(recognizedEntrySchema.parse({ name: " Sky ", score: "1,234"})).toEqual({ name: "Sky", score: 1234 });
    });

    it("數字分數直接通過", () => {
        expect(recognizedEntrySchema.parse(validObject)).toEqual({ name:"Sky", score: 1234 });
    });

    it("負數分數驗證失敗", () => {
        expect(recognizedEntrySchema.safeParse({ ...validObject, score: -1 }).success).toBe(false);
    });

    it("小數分數驗證失敗", () => {
        expect(recognizedEntrySchema.safeParse({ ...validObject, score: 1.5 }).success).toBe(false);
    });

    it("空名字驗證失敗", () => {
        expect(recognizedEntrySchema.safeParse({ ...validObject, name: "" }).success).toBe(false);
    });

    it("非數字字串分數驗證失敗", () => {
        expect(recognizedEntrySchema.safeParse({ ...validObject, score: "abc" }).success).toBe(false);
    });

    it("空字串分數驗證失敗", () => {
        expect(recognizedEntrySchema.safeParse({ ...validObject, score: "" }).success).toBe(false);
    });

    it("0 分驗證通過", () => {
        expect(recognizedEntrySchema.parse({ ...validObject, score: 0 })).toEqual({ name: "Sky", score: 0 });
    });
});