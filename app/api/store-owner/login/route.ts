import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import StoreOwner from '@/lib/models/StoreOwner';

const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || 'khd-fashion-store-secret-2024'
);

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
        }

        await connectDB();
        const owner = await StoreOwner.findOne({ email: email.toLowerCase().trim() });
        if (!owner) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const valid = await bcrypt.compare(password, owner.password);
        if (!valid) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const token = await new SignJWT({
            sub: owner._id.toString(),
            storeId: owner.storeId,
            role: 'storeOwner',
        })
            .setProtectedHeader({ alg: 'HS256' })
            .setExpirationTime('7d')
            .sign(secret);

        const res = NextResponse.json({
            owner: { id: owner._id, name: owner.name, email: owner.email, storeId: owner.storeId },
        });
        res.cookies.set('store_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
        });
        return res;
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
