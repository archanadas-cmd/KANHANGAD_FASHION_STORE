import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readStores, writeStores } from '@/lib/fileStorage';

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
        const stores = readStores();

        const storeIndex = stores.findIndex((s) => s.id === id);
        if (storeIndex === -1) {
            return NextResponse.json({ error: 'Store not found' }, { status: 404 });
        }

        stores[storeIndex] = {
            ...stores[storeIndex],
            ...body,
            id, // Ensure ID doesn't change
            updatedAt: new Date().toISOString(),
        };

        writeStores(stores);

        return NextResponse.json(stores[storeIndex]);
    } catch (error) {
        console.error('Error updating store:', error);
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
        const stores = readStores();

        const filteredStores = stores.filter((s) => s.id !== id);

        if (filteredStores.length === stores.length) {
            return NextResponse.json({ error: 'Store not found' }, { status: 404 });
        }

        writeStores(filteredStores);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting store:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
