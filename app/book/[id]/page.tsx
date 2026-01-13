import { BookService } from "@/services/book.service";
import Image from "next/image";
import { Suspense } from "react";
import defaultBookImg from "@/public/file.svg"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const id = Number((await params).id)

    return (
        <Suspense fallback={<h1>Loading...</h1>}>
            <BookDetails bookId={id} />
        </Suspense>
    )
}

async function BookDetails({ bookId }: { bookId: number }) {
    const book = await BookService.getBookById(bookId)

    if (!book) return <h1>Not found</h1>

    return (
        <>
            <Image src={book?.cover_image || defaultBookImg} alt="cover book" width={120} height={120} />
            <h1>{book.title}</h1>
            <p>{book.author}</p>
            <p>{book.description}</p>
            <p>{book.stocks}</p>
        </>
    )
}