'use client'

import { useActionState } from 'react'
import { loginAction } from './actions'

const initialState = {
    error: ""
}

export default function Page() {
    const [state, formAction] = useActionState(loginAction, initialState)

    return (
        <div>
            <h1>Admin Login</h1>
            <form action={formAction}>
                <input
                    type="password"
                    name='password'
                    required
                />
                {state.error}
            </form>
        </div>
    )
}
