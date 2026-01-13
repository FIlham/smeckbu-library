export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const bookId = (await searchParams).bookId?.at(0)

    if (!bookId) return <h1>Book not found</h1>

    return <h1>Your book ID: {bookId}</h1>
}