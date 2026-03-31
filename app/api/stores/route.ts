import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Store from '@/lib/models/Store';

export async function GET() {
    try {
        await connectDB();
        const raw = await Store.find({ active: { $ne: false } })
            .sort({ featured: -1, createdAt: -1 })
            .lean();

        const stores = raw.map(s => ({
            id: s.id || (s as Record<string, unknown>)._id?.toString(),
            name: s.name,
            category: s.category,
            subcategory: s.subcategory,
            description: s.description,
            tagline: s.tagline,
            location: s.location,
            image: s.image,
            whatsapp: s.whatsapp,
            featured: s.featured,
            active: s.active,
        }));

        return NextResponse.json({ stores });
    } catch (error) {
        console.error('Error fetching stores:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
