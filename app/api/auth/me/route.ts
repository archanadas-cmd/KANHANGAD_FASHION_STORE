import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');

export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get('user_token')?.value;
        if (!token) {
            return NextResponse.json({ user: null }, { status: 401 });
        }

        const { payload } = await jwtVerify(token, JWT_SECRET);
        const userId = payload.id as string;

        await connectDB();
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return NextResponse.json({ user: null }, { status: 401 });
        }

        return NextResponse.json({
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                phone: user.phone,
                cart: user.cart,
                purchases: user.purchases || [],
            }
        });
    } catch {
        return NextResponse.json({ user: null }, { status: 401 });
    }
}
