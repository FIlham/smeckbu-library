"use server"
import { BookService } from "@/services/book.service"

export async function postBook(_: any, formData: FormData) {
    const title = formData.get("title") as string
    const author = formData.get("author") as string
    const description = formData.get("description") as string

    const post = await BookService.postBook({ title, author, description })
    return post
}