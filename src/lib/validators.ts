export const SOURCE_TYPES = ["url", "text", "image"] as const;

export type SourceType = (typeof SOURCE_TYPES)[number];
