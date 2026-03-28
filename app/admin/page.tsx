'use client';

import { useEffect, useState } from 'react';
import StatsCard from './components/StatsCard';
import { DashboardStats } from '@/types/admin';
import { DashboardSkeleton } from '../components/SkeletonLoader';

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/admin/stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <DashboardSkeleton />;
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
                <p className="text-gray-600">Overview of your Kasaragod Fashion platform</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Total Stores"
                    value={stats?.totalStores || 0}
                    icon="🏪"
                    subtitle={`${stats?.activeStores || 0} active`}
                />
                <StatsCard
                    title="Total Products"
                    value={stats?.totalProducts || 0}
                    icon="👕"
                    subtitle={`${stats?.availableProducts || 0} available`}
                />
                <StatsCard
                    title="Active Stores"
                    value={stats?.activeStores || 0}
                    icon="✓"
                />
                <StatsCard
                    title="Available Products"
                    value={stats?.availableProducts || 0}
                    icon="📦"
                />
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Recently Added</h2>

                {stats?.recentItems && stats.recentItems.length > 0 ? (
                    <div className="space-y-3">
                        {stats.recentItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{item.type === 'store' ? '🏪' : '👕'}</span>
                                    <div>
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-500 capitalize">{item.type}</p>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-500">
                                    {new Date(item.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-center py-8">No items yet</p>
                )}
            </div>
        </div>
    );
}
