import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // 使用 Vite 內建功能解析 tsconfig.json 的 paths（@/* -> src/*）
    tsconfigPaths: true,
  },
  test: {
    // 純函式測試不需要瀏覽器環境，使用 Node 即可
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});