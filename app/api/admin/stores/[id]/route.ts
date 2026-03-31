import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Store from '@/lib/models/Store';

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const { id } = await params;
        await connectDB();
        const store = await Store.findOne({ id }).lean();
        if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });
        return NextResponse.json(store);
    } catch (error) {
        console.error('Error fetching store:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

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
        await connectDB();
        const store = await Store.findOneAndUpdate(
            { id },
            { $set: { ...body, id } },
            { new: true }
        );
        if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });
        return NextResponse.json(store);
    } catch (error) {
        console.error('Error updating store:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const { id } = await params;
        await connectDB();
        const result = await Store.findOneAndDelete({ id });
        if (!result) return NextResponse.json({ error: 'Store not found' }, { status: 404 });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting store:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
