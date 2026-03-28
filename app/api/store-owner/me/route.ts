import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { connectDB } from '@/lib/db';
import StoreOwner from '@/lib/models/StoreOwner';
import storesData from '@/data/stores.json';

const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || 'khd-fashion-store-secret-2024'
);

export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get('store_token')?.value;
        if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const { payload } = await jwtVerify(token, secret);
        await connectDB();

        const owner = await StoreOwner.findById(payload.sub).lean();
        if (!owner) return NextResponse.json({ error: 'Owner not found' }, { status: 404 });

        const store = storesData.find(s => s.id === (owner as { storeId: string }).storeId);

        return NextResponse.json({ owner, store });
    } catch {
        return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
}
