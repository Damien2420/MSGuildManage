import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // 限定上傳截圖最多15張，每張最大2MB左右，大約最多30MB，低於 Cloud Run 的上限 32MiB
  experimental: {
    serverActions: {
      bodySizeLimit: "31mb",
    },
  },
};

export default nextConfig;
