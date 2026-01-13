"use client"
import { postBook } from "./actions";
import { useActionState } from "react";

export default function Page() {
    const [state, formAction, pending] = useActionState(postBook, null)

    if (pending) return <h1>Loading...</h1>

    return (
        <>
            <h1>Hello, admin!</h1>
            <form action={formAction}>
                <div>
                    <label htmlFor="title">Title</label>
                    <input type="text" name="title" id="author" />
                </div>
                <div>
                    <label htmlFor="author">Author</label>
                    <input type="text" name="author" id="author" />
                </div>
                <div>
                    <label htmlFor="description">Description</label>
                    <input type="description" name="description" id="description" />
                </div>
                <button type="submit">Submit</button>
            </form>
            {state ? "Success added book" : ""}
        </>
    )
}