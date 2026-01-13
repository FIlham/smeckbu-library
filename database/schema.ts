import { defineRelations } from "drizzle-orm";
import { integer, pgTable, primaryKey, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const booksTable = pgTable.withRLS("books", {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }),
    author: varchar("author", { length: 255 }),
    description: text("description"),
    cover_image: varchar({ length: 255 }),
    stocks: integer("stocks")
})

export const borrowersTable = pgTable.withRLS("borrowers", {
    id: integer("id").primaryKey(),
    name: varchar("name", { length: 255 }),
    email: varchar("email", { length: 255 }),
})

export const bookLoansTable = pgTable.withRLS("book_loans", {
    borrowerId: integer("borrower_id").notNull().references(() => borrowersTable.id),
    bookId: serial("book_id").notNull().references(() => booksTable.id),
    borrowed_date: timestamp("borrowed_date").defaultNow(),
    expired_date: timestamp("expired_date")
}, (t) => [primaryKey({ columns: [t.bookId, t.borrowerId] })])

export const relations = defineRelations({ booksTable, borrowersTable, bookLoansTable },
    (r) => ({
        borrowersTable: {
            booksTable: r.many.booksTable({
                from: r.borrowersTable.id.through(r.bookLoansTable.borrowerId),
                to: r.booksTable.id.through(r.bookLoansTable.bookId)
            })
        },
        booksTable: {
            borrowers: r.many.borrowersTable()
        }
    })
)