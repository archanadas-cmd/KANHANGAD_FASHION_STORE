import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readProducts, writeProducts } from '@/lib/fileStorage';
import { Product } from '@/types/admin';

export async function GET() {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const products = readProducts();
        return NextResponse.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const products = readProducts();

        const newProduct: Product = {
            id: `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            name: body.name,
            storeId: body.storeId,
            storeName: body.storeName,
            category: body.category,
            occasion: body.occasion,
            image: body.image,
            available: body.available ?? true,
            displayOnHomepage: body.displayOnHomepage ?? false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        products.push(newProduct);
        writeProducts(products);

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        console.error('Error creating product:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
