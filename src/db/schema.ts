import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const urlsTable = pgTable("urls", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  shortUrl: varchar({ length: 255 }).notNull(),
  longUrl: varchar({ length: 2048 }).notNull(),
  password: varchar({ length: 255 }),
});
