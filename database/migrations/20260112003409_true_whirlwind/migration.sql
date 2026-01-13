CREATE TABLE "book_loans" (
	"borrower_id" integer,
	"book_id" serial,
	"borrowed_date" timestamp DEFAULT now(),
	"expired_date" timestamp,
	CONSTRAINT "book_loans_pkey" PRIMARY KEY("book_id","borrower_id")
);
--> statement-breakpoint
ALTER TABLE "book_loans" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "books" (
	"id" serial PRIMARY KEY,
	"title" varchar(255),
	"author" varchar(255),
	"description" text,
	"cover_image" varchar(255),
	"stocks" integer
);
--> statement-breakpoint
ALTER TABLE "books" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "borrowers" (
	"id" integer PRIMARY KEY,
	"name" varchar(255),
	"email" varchar(255)
);
--> statement-breakpoint
ALTER TABLE "borrowers" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "book_loans" ADD CONSTRAINT "book_loans_borrower_id_borrowers_id_fkey" FOREIGN KEY ("borrower_id") REFERENCES "borrowers"("id");--> statement-breakpoint
ALTER TABLE "book_loans" ADD CONSTRAINT "book_loans_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id");