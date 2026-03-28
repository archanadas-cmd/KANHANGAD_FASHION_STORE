import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readStores, readProducts } from '@/lib/fileStorage';
import { DashboardStats } from '@/types/admin';

export async function GET() {
    try {
        const session = await getAdminSession();
        if (!session.authenticated) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const stores = readStores();
        const products = readProducts();

        const activeStores = stores.filter((s) => s.active).length;
        const availableProducts = products.filter((p) => p.available).length;

        // Get recent items (last 5)
        const recentStores = stores
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 3)
            .map((s) => ({
                id: s.id,
                name: s.name,
                type: 'store' as const,
                createdAt: s.createdAt,
            }));

        const recentProducts = products
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 3)
            .map((p) => ({
                id: p.id,
                name: p.name,
                type: 'product' as const,
                createdAt: p.createdAt,
            }));

        const recentItems = [...recentStores, ...recentProducts]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5);

        const stats: DashboardStats = {
            totalStores: stores.length,
            totalProducts: products.length,
            activeStores,
            availableProducts,
            recentItems,
        };

        return NextResponse.json(stats);
    } catch (error) {
        console.error('Error fetching stats:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
