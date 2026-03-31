import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import Product from '@/lib/models/Product';
import { CartItemType } from '@/lib/models/User';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');

async function getUserId(req: NextRequest): Promise<string | null> {
    const token = req.cookies.get('user_token')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload.id as string;
    } catch {
        return null;
    }
}

// GET /api/cart — fetch user's cart
export async function GET(req: NextRequest) {
    const userId = await getUserId(req);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const user = await User.findById(userId).select('cart');
    return NextResponse.json({ cart: user?.cart || [] });
}

// POST /api/cart — add item to cart
export async function POST(req: NextRequest) {
    const userId = await getUserId(req);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const item: CartItemType = await req.json();

    await connectDB();
    const user = await User.findById(userId);
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const product = await Product.findOne({ id: item.id }).select('price').lean();
    const normalizedItem: CartItemType = {
        ...item,
        price: item.price ?? product?.price ?? 500,
    };

    // Avoid duplicate
    const alreadyIn = user.cart.some((c: CartItemType) => c.id === item.id);
    if (!alreadyIn) {
        user.cart.push(normalizedItem);
        await user.save();
    }

    return NextResponse.json({ cart: user.cart });
}

// DELETE /api/cart — remove item from cart
export async function DELETE(req: NextRequest) {
    const userId = await getUserId(req);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await req.json();

    await connectDB();
    const user = await User.findById(userId);
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    user.cart = user.cart.filter((c: CartItemType) => c.id !== id);
    await user.save();

    return NextResponse.json({ cart: user.cart });
}

// PUT /api/cart — clear entire cart
export async function PUT(req: NextRequest) {
    const userId = await getUserId(req);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    await User.findByIdAndUpdate(userId, { cart: [] });
    return NextResponse.json({ cart: [] });
}
