import { connection } from "next/server";
import { formatWeekLabel, getSelectableWeekStarts } from "@/features/weeks/week";
import { UploadForm } from "@/features/upload/components/upload-form";

/**
 * 上傳頁：選擇週次並上傳截圖進行 AI 辨識。
 * @returns 上傳頁面
 */
export default async function UploadPage() {
  // 等到有請求才執行，否則 new Date() 會在 build 時被凍結
  await connection();

  const weekOptions = getSelectableWeekStarts(new Date()).map((weekStart, index) => ({
    value: weekStart.toISOString().slice(0, 10),
    label: `${index === 0 ? "本週" : "上週"}（${formatWeekLabel(weekStart)}）`,
  }));

  return (
    <>
      <h1 className="text-2xl font-semibold">上傳</h1>
      <UploadForm weekOptions={weekOptions} />
    </>
  );
}