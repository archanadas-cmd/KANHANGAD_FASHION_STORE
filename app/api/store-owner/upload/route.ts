import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || 'khd-fashion-store-secret-2024'
);

async function verifyStoreOwner(req: NextRequest) {
    const token = req.cookies.get('store_token')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload as { sub: string; storeId: string; role: string };
    } catch {
        return null;
    }
}

export async function POST(req: NextRequest) {
    const owner = await verifyStoreOwner(req);
    if (!owner) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
        return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
        return NextResponse.json({ error: 'Only JPG, PNG, WEBP, GIF files are allowed' }, { status: 400 });
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: 'File size must be under 5MB' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const ext = file.name.split('.').pop() || 'jpg';
    const filename = `product-${owner.storeId}-${Date.now()}.${ext}`;

    // Ensure uploads directory exists
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadsDir, { recursive: true });

    const filePath = path.join(uploadsDir, filename);
    await writeFile(filePath, buffer);

    const publicUrl = `/uploads/${filename}`;
    return NextResponse.json({ url: publicUrl }, { status: 201 });
}
