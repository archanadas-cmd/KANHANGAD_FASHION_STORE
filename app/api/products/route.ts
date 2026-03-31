import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';

// Public API: GET /api/products?storeId=&category=
export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const storeId = searchParams.get('storeId');
        const category = searchParams.get('category');

        // Build query
        const query: Record<string, unknown> = {};
        if (storeId) query.storeId = storeId;
        if (category) query.category = new RegExp(`^${category}$`, 'i');

        await connectDB();
        const raw = await Product.find(query).lean();
        const products = raw.map(p => ({
            id: p.id || (p as Record<string, unknown>)._id?.toString(),
            name: p.name,
            storeId: p.storeId,
            category: p.category,
            subcategory: p.subcategory,
            occasion: p.occasion,
            color: p.color || '',
            sizes: Array.isArray(p.sizes) ? p.sizes : [],
            image: p.image,
            available: p.available,
            stock: p.stock ?? 100,
            price: p.price ?? 500,
            featured: p.featured,
        }));
        return NextResponse.json({ products });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
