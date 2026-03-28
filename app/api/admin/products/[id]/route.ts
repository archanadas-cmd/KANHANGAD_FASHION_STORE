import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readProducts, writeProducts } from '@/lib/fileStorage';

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        const body = await request.json();
        const products = readProducts();

        const productIndex = products.findIndex((p) => p.id === id);
        if (productIndex === -1) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        products[productIndex] = {
            ...products[productIndex],
            ...body,
            id, // Ensure ID doesn't change
            updatedAt: new Date().toISOString(),
        };

        writeProducts(products);

        return NextResponse.json(products[productIndex]);
    } catch (error) {
        console.error('Error updating product:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        const products = readProducts();

        const filteredProducts = products.filter((p) => p.id !== id);

        if (filteredProducts.length === products.length) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        writeProducts(filteredProducts);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting product:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
