/** 一次最多上傳的截圖張數（公會最多 200 人，每張約 17 列，含捲動重疊） */
export const MAX_IMAGE_COUNT = 15;

/** 單張截圖的大小上限（2MB），總和需低於 next.config.ts 的 bodySizeLimit */
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;