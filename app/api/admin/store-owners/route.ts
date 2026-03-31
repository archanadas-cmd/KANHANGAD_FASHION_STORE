import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import StoreOwner from '@/lib/models/StoreOwner';
import { getAdminSession } from '@/lib/auth';

// POST /api/admin/store-owners — create a store owner account
export async function POST(req: NextRequest) {
    const session = await getAdminSession();
    if (!session?.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { name, email, password, storeId } = await req.json();

        if (!name || !email || !password || !storeId) {
            return NextResponse.json({ error: 'name, email, password and storeId are required' }, { status: 400 });
        }

        await connectDB();

        const existing = await StoreOwner.findOne({ $or: [{ email: email.toLowerCase() }, { storeId }] });
        if (existing) {
            const field = existing.email === email.toLowerCase() ? 'email' : 'storeId';
            return NextResponse.json({ error: `A store owner with this ${field} already exists` }, { status: 409 });
        }

        const hashed = await bcrypt.hash(password, 10);
        const owner = await StoreOwner.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashed,
            storeId: storeId.trim(),
        });

        return NextResponse.json({
            owner: { id: owner._id, name: owner.name, email: owner.email, storeId: owner.storeId },
        }, { status: 201 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

// GET /api/admin/store-owners — list all store owners
export async function GET(req: NextRequest) {
    const session = await getAdminSession();
    if (!session?.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        await connectDB();
        const owners = await StoreOwner.find({}, { password: 0 }).lean();
        return NextResponse.json({ owners });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
