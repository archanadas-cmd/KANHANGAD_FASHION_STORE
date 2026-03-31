import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Store from '@/lib/models/Store';
import Product from '@/lib/models/Product';
import { DashboardStats } from '@/types/admin';

export async function GET() {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const [totalStores, totalProducts, activeStores, availableProducts, recentStoresRaw, recentProductsRaw] =
            await Promise.all([
                Store.countDocuments(),
                Product.countDocuments(),
                Store.countDocuments({ active: true }),
                Product.countDocuments({ available: true }),
                Store.find().sort({ createdAt: -1 }).limit(3).lean(),
                Product.find().sort({ createdAt: -1 }).limit(3).lean(),
            ]);

        const recentStores = recentStoresRaw.map((s) => ({
            id: s.id,
            name: s.name,
            type: 'store' as const,
            createdAt: (s as unknown as { createdAt?: Date }).createdAt?.toISOString() ?? new Date().toISOString(),
        }));

        const recentProducts = recentProductsRaw.map((p) => ({
            id: p.id,
            name: p.name,
            type: 'product' as const,
            createdAt: (p as unknown as { createdAt?: Date }).createdAt?.toISOString() ?? new Date().toISOString(),
        }));

        const recentItems = [...recentStores, ...recentProducts]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5);

        const stats: DashboardStats = {
            totalStores,
            totalProducts,
            activeStores,
            availableProducts,
            recentItems,
        };

        return NextResponse.json(stats);
    } catch (error) {
        console.error('Error fetching stats:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
