import { BookService } from "@/services/book.service"
import Image from "next/image"
import defaultBookImg from "@/public/file.svg"

export default async function Page() {
    const books = await BookService.getAllBooks()
    return (
        <>
            <h1>This is your boook</h1>
            <ul>
                {books.map((book, index) => {
                    return <li key={index}>
                        <Image src={book.cover_image || defaultBookImg} alt="book cover" width={30} height={30} />
                        <b>{book.title}</b>
                        <p>{book.author}</p>
                        <p>{book.stocks}</p>
                        <a href={`/book/${book.id}`}>Details</a>
                    </li>
                })}
            </ul>
        </>

    )
}