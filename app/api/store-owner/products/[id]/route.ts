import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';

const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || 'khd-fashion-store-secret-2024'
);

async function verifyStoreOwner(req: NextRequest) {
    const token = req.cookies.get('store_token')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload as { sub: string; storeId: string };
    } catch {
        return null;
    }
}

// PUT  /api/store-owner/products/[id]  → update product fields or stock
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const owner = await verifyStoreOwner(req);
    if (!owner) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const product = await Product.findOne({ id });
    if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    if (product.storeId !== owner.storeId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json();
    const allowedFields = ['name', 'category', 'subcategory', 'occasion', 'color', 'sizes', 'image', 'stock', 'featured', 'available', 'price'];
    for (const key of allowedFields) {
        if (key in body) {
            if (key === 'sizes') {
                (product as Record<string, unknown>)[key] = Array.isArray(body[key])
                    ? body[key].filter((s: unknown) => typeof s === 'string' && s.trim().length > 0).map((s: string) => s.trim())
                    : [];
            } else {
                (product as Record<string, unknown>)[key] = body[key];
            }
        }
    }
    if ('stock' in body) {
        product.available = body.stock > 0;
    }

    await product.save();
    return NextResponse.json({ product });
}

// DELETE /api/store-owner/products/[id]
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const owner = await verifyStoreOwner(req);
    if (!owner) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const product = await Product.findOne({ id });
    if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    if (product.storeId !== owner.storeId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    await product.deleteOne();
    return NextResponse.json({ message: 'Product deleted' });
}
