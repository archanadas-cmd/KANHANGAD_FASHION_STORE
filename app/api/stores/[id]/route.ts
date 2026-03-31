import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Store from '@/lib/models/Store';

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await connectDB();
        const store = await Store.findOne({ id }).lean();
        if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });
        return NextResponse.json({ store });
    } catch (error) {
        console.error('Error fetching store:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
