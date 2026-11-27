import z from "zod";

/** 字串格式的分數：只允許數字與千分位逗號，轉成數字 */
const scoreTextSchema = z
    .string().trim()
    .regex(/^\d[\d,]*$/, "分數只能包含數字與千分位逗號")
    .transform((text) => Number(text.replaceAll(",", "")));

/** 分數：接受數字或千分位字串，輸出必須是 0 以上的整數 */
const scoreSchema = z
    .union([z.number(), scoreTextSchema])
    .pipe(z.number().int("分數必須是整數").nonnegative("分數不可為負數"));


/**
 * AI 辨識出的單筆成員分數。
 * name：去除前後空白，至少 1 字；score：見 scoreSchema。
 */
export const recognizedEntrySchema = z.object({
    name: z.string().trim().min(1, "名字不可為空"),
    score: scoreSchema,
});

/** 辨識一張截圖的完整結果 */
export const recognitionResultSchema = z.object({
    entries: z.array(recognizedEntrySchema),
});

/**
 * 經 recognizedEntrySchema 解析後的單筆辨識結果。
 * 由 schema 的輸出型別推導，score 一律為 0 以上的整數（不會是字串）。
 */
export type RecognizedEntry = z.infer<typeof recognizedEntrySchema>;