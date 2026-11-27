import { describe, expect, it } from "vitest";
import { memberFormSchema } from "@/features/members/schemas";

describe("memberFormSchema", () => {
    it("空字串驗證失敗", () => {
        expect(memberFormSchema.safeParse({ name: "" }).success).toBe(false);
    });

    it("只有空白驗證失敗", () => {
        expect(memberFormSchema.safeParse({ name: " "}).success).toBe(false);
    });

    it("剛好 50 字驗證通過", () => {
        expect(memberFormSchema.safeParse({ name: "a".repeat(50)}).success).toBe(true);
    });

    it("51 字驗證失敗", () => {
        expect(memberFormSchema.safeParse({ name: "a".repeat(51)}).success).toBe(false);
    });

    it("前後空白會被移除", () => {
        expect(memberFormSchema.parse({ name: " Sky "})).toEqual({ name: "Sky"});
    });
});