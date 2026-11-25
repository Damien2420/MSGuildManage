import { describe, it, expect } from "vitest";
import { getWeekStart, formatWeekLabel } from "@/features/weeks/week";

describe("getWeekStart", () => {
    it("週一回傳同週週四", () => {
        expect(getWeekStart(new Date("2026-11-16T04:00:00Z"))).toEqual(new Date("2026-11-12T00:00:00Z"));
    });

    it("台北時間週三 23:30 仍屬於該週", () => {
        expect(getWeekStart(new Date("2026-11-18T15:30:00Z"))).toEqual(new Date("2026-11-12T00:00:00Z"));
    });

    it("台北時間週四 00:30 屬於新的一週", () => {
        expect(getWeekStart(new Date("2026-11-18T16:30:00Z"))).toEqual(new Date("2026-11-19T00:00:00Z"));
    });

    it("跨年時年份依台北時間計算", () => {
        expect(getWeekStart(new Date("2026-12-31T10:00:00Z"))).toEqual(new Date("2026-12-31T00:00:00Z"));
    });
});

describe("formatWeekLabel", () => {
    it("顯示週四到下週三", () => {
        expect(formatWeekLabel(new Date("2026-11-12T00:00:00Z"))).toBe("2026-11-12 ~ 2026-11-18");
    });
});