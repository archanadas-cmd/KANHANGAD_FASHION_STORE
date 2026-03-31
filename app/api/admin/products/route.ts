import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';

function slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function GET(request: NextRequest) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const url = new URL(request.url);
        const storeId = url.searchParams.get('storeId');
        const category = url.searchParams.get('category');
        const query: Record<string, unknown> = {};
        if (storeId) query.storeId = storeId;
        if (category) query.category = { $regex: new RegExp(category, 'i') };

        const products = await Product.find(query).sort({ createdAt: -1 }).lean();
        return NextResponse.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const body = await request.json();

        if (!body.name || !body.storeId || !body.category) {
            return NextResponse.json({ error: 'name, storeId and category are required' }, { status: 400 });
        }

        const id = `${slugify(body.name)}-${Date.now()}`;
        const product = await Product.create({
            id,
            name: body.name,
            storeId: body.storeId,
            category: body.category,
            subcategory: body.subcategory || '',
            occasion: body.occasion || '',
            image: body.image || '',
            available: body.available ?? true,
            featured: body.featured ?? false,
            stock: body.stock ?? 100,
            price: body.price ?? 500,
        });

        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        console.error('Error creating product:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
