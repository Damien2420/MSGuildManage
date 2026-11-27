import z from "zod";

export const memberFormSchema = z.object({
    name: z.string().trim().min(1, "請輸入成員名稱").max(50, "成員名稱不可超過50字"),
});

