export const SUMMARY_ERROR_CODES = [
  "INVALID_INPUT",
  "FETCH_BLOCKED",
  "FETCH_FAILED",
  "UNSUPPORTED_CONTENT",
  "EXTRACTION_FAILED",
  "AI_FAILED",
  "DB_FAILED",
  "RATE_LIMITED"
] as const;

export type SummaryErrorCode = (typeof SUMMARY_ERROR_CODES)[number];
