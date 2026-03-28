import { NextResponse } from 'next/server';

export async function POST() {
    const res = NextResponse.json({ message: 'Logged out' });
    res.cookies.set('store_token', '', { httpOnly: true, maxAge: 0, path: '/' });
    return res;
}
