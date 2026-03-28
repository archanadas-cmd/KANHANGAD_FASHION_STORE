import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';
import { nanoid } from 'nanoid';

const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || 'khd-fashion-store-secret-2024'
);

async function verifyStoreOwner(req: NextRequest) {
    const token = req.cookies.get('store_token')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload as { sub: string; storeId: string; role: string };
    } catch {
        return null;
    }
}

// GET  /api/store-owner/products  → list own store's products
export async function GET(req: NextRequest) {
    const owner = await verifyStoreOwner(req);
    if (!owner) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const products = await Product.find({ storeId: owner.storeId }).lean();
    return NextResponse.json({ products });
}

// POST /api/store-owner/products  → add new product
export async function POST(req: NextRequest) {
    const owner = await verifyStoreOwner(req);
    if (!owner) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const body = await req.json();
    const { name, category, occasion, image, stock, featured } = body;

    if (!name || !category || !image) {
        return NextResponse.json({ error: 'name, category and image are required' }, { status: 400 });
    }

    const id = `${owner.storeId}-${nanoid(6)}`;
    const product = await Product.create({
        id,
        name,
        storeId: owner.storeId,
        category,
        occasion: occasion || '',
        image,
        stock: stock ?? 100,
        available: (stock ?? 100) > 0,
        featured: featured ?? false,
    });

    return NextResponse.json({ product }, { status: 201 });
}
