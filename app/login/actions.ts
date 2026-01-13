'use server'

import crypto from 'crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function loginAction(_: any, formData: FormData) {
    const password = formData.get('password')

    if (password !== process.env.ADMIN_PASSWORD) {
        return { error: 'Password salah' }
    }

    const token = crypto
        .createHmac('sha256', process.env.AUTH_SECRET!)
        .update('admin-session')
        .digest('hex')

    const kukis = await cookies()

    kukis.set({
        name: 'admin_auth',
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: 60 * 60 * 24,
    })

    redirect("/admin/dashboard")
}
