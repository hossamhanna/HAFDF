import { pgTable, serial, text, varchar, timestamp, uniqueIndex, index } from "drizzle-orm/pg-core";

/** Machine translations are cached per language and string key, not per visitor. */
export const translationCache = pgTable(
  "translation_cache",
  {
    id: serial("id").primaryKey(),
    language: varchar("language", { length: 12 }).notNull(),
    stringKey: varchar("string_key", { length: 100 }).notNull(),
    translatedText: text("translated_text").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("translation_cache_language_key_unique").on(table.language, table.stringKey)],
);

/** Genuine project enquiries sent from the contact form. */
export const contactMessages = pgTable(
  "contact_messages",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 180 }).notNull(),
    projectType: varchar("project_type", { length: 80 }).notNull(),
    message: text("message").notNull(),
    language: varchar("language", { length: 12 }).notNull().default("ar"),
    ipHash: varchar("ip_hash", { length: 64 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("contact_messages_created_at_idx").on(table.createdAt)],
);
