import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const summaries = sqliteTable(
  "summaries",
  {
    id: text("id").primaryKey(),
    userKey: text("user_key").notNull(),
    sourceType: text("source_type", { enum: ["url", "text", "image"] }).notNull(),
    url: text("url"),
    canonicalUrl: text("canonical_url"),
    contentHash: text("content_hash"),
    title: text("title"),
    siteName: text("site_name"),
    author: text("author"),
    publishedAt: integer("published_at", { mode: "timestamp_ms" }),
    excerpt: text("excerpt"),
    extractedText: text("extracted_text"),
    imageAnalysis: text("image_analysis"),
    oneSentenceSummary: text("one_sentence_summary"),
    shortSummary: text("short_summary"),
    detailedSummary: text("detailed_summary"),
    model: text("model"),
    promptVersion: text("prompt_version"),
    inputTokens: integer("input_tokens"),
    outputTokens: integer("output_tokens"),
    status: text("status", { enum: ["pending", "completed", "failed"] }).notNull().default("pending"),
    errorMessage: text("error_message"),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull()
  },
  (table) => ({
    userCreatedIdx: index("summaries_user_created_idx").on(table.userKey, table.createdAt),
    urlIdx: index("summaries_url_idx").on(table.url),
    contentHashIdx: index("summaries_content_hash_idx").on(table.contentHash)
  })
);

export type Summary = typeof summaries.$inferSelect;
export type NewSummary = typeof summaries.$inferInsert;
