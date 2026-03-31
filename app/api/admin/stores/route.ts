import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Store from '@/lib/models/Store';

function slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function GET() {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        await connectDB();
        const stores = await Store.find().sort({ createdAt: -1 }).lean();
        return NextResponse.json(stores);
    } catch (error) {
        console.error('Error fetching stores:', error);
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

        if (!body.name) {
            return NextResponse.json({ error: 'Store name is required' }, { status: 400 });
        }

        const id = slugify(body.name);
        const store = await Store.create({
            id,
            name: body.name,
            category: body.category || '',
            subcategory: body.subcategory || '',
            description: body.description || '',
            tagline: body.tagline || '',
            location: body.location || '',
            image: body.image || '',
            whatsapp: body.whatsapp || '',
            featured: body.featured ?? false,
            available: body.available ?? true,
            active: body.active ?? true,
        });

        return NextResponse.json(store, { status: 201 });
    } catch (error) {
        console.error('Error creating store:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
