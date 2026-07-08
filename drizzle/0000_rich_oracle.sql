CREATE TABLE `summaries` (
	`id` text PRIMARY KEY NOT NULL,
	`user_key` text NOT NULL,
	`source_type` text NOT NULL,
	`url` text,
	`canonical_url` text,
	`content_hash` text,
	`title` text,
	`site_name` text,
	`author` text,
	`published_at` integer,
	`excerpt` text,
	`extracted_text` text,
	`image_analysis` text,
	`one_sentence_summary` text,
	`short_summary` text,
	`detailed_summary` text,
	`model` text,
	`prompt_version` text,
	`input_tokens` integer,
	`output_tokens` integer,
	`status` text DEFAULT 'pending' NOT NULL,
	`error_message` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `summaries_user_created_idx` ON `summaries` (`user_key`,`created_at`);--> statement-breakpoint
CREATE INDEX `summaries_url_idx` ON `summaries` (`url`);--> statement-breakpoint
CREATE INDEX `summaries_content_hash_idx` ON `summaries` (`content_hash`);