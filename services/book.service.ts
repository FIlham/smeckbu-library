import { db } from "@/database";
import { booksTable } from "@/database/schema";
import { BookInsert, BookSelect } from "@/utils/types";
import { eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";

export class BookService {
    static async getBookById(id: BookSelect["id"]) {
        return unstable_cache(
            async () => await db.select().from(booksTable).where(eq(booksTable.id, id)),
            ["book", String(id)]
        )
    }

    static async getAllBooks() {
        const result = await db.select().from(booksTable)
        return result
    }

    static async postBook(data: BookInsert) {
        return await (await db.insert(booksTable).values(data).returning()).at(0)
    }
}