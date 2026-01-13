import { booksTable } from "@/database/schema";

export type BookInsert = typeof booksTable.$inferInsert
export type BookSelect = typeof booksTable.$inferSelect