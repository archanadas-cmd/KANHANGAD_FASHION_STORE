'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Store } from '@/types/admin';
import { useToast } from '../components/Toast';

export default function StoresPage() {
    const [stores, setStores] = useState<Store[]>([]);
    const [loading, setLoading] = useState(true);
    const { showToast, ToastComponent } = useToast();

    useEffect(() => {
        fetchStores();
    }, []);

    const fetchStores = async () => {
        try {
            const response = await fetch('/api/admin/stores');
            if (response.ok) {
                const data = await response.json();
                setStores(data);
            }
        } catch (error) {
            console.error('Error fetching stores:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"?`)) {
            return;
        }

        try {
            const response = await fetch(`/api/admin/stores/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                showToast('Store deleted successfully', 'success');
                fetchStores();
            } else {
                showToast('Failed to delete store', 'error');
            }
        } catch (error) {
            console.error('Error deleting store:', error);
            showToast('Failed to delete store', 'error');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading...</div>
            </div>
        );
    }

    return (
        <div>
            {ToastComponent}

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Stores</h1>
                    <p className="text-gray-600">Manage your local fashion stores</p>
                </div>
                <Link
                    href="/admin/stores/new"
                    className="px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                >
                    + Add Store
                </Link>
            </div>

            {stores.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                    <p className="text-gray-500 mb-4">No stores yet</p>
                    <Link
                        href="/admin/stores/new"
                        className="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                    >
                        Add Your First Store
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Store</th>
                                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Category</th>
                                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Location</th>
                                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">WhatsApp</th>
                                <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Status</th>
                                <th className="px-6 py-4 text-right text-sm font-medium text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {stores.map((store) => (
                                <tr key={store.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {store.image && (
                                                <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                                                    <Image
                                                        src={store.image}
                                                        alt={store.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-medium text-gray-900">{store.name}</p>
                                                <p className="text-sm text-gray-500 line-clamp-1">{store.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{store.category}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{store.location}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{store.whatsapp}</td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${store.active
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-100 text-gray-700'
                                                }`}
                                        >
                                            {store.active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={`/admin/stores/${store.id}/edit`}
                                                className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(store.id, store.name)}
                                                className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
