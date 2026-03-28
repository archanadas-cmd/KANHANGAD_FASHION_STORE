import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readStores, writeStores } from '@/lib/fileStorage';
import { Store } from '@/types/admin';

export async function GET() {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const stores = readStores();
        return NextResponse.json(stores);
    } catch (error) {
        console.error('Error fetching stores:', error);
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
        const stores = readStores();

        const newStore: Store = {
            id: `store_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            name: body.name,
            category: body.category,
            location: body.location,
            image: body.image,
            whatsapp: body.whatsapp,
            description: body.description,
            active: body.active ?? true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        stores.push(newStore);
        writeStores(stores);

        return NextResponse.json(newStore, { status: 201 });
    } catch (error) {
        console.error('Error creating store:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
