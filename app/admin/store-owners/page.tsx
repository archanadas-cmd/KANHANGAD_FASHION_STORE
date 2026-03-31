'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Store {
    id: string;
    name: string;
    storeId?: string;
}

interface Owner {
    _id: string;
    name: string;
    email: string;
    storeId: string;
}

export default function StoreOwnersAdminPage() {
    const router = useRouter();
    const [owners, setOwners] = useState<Owner[]>([]);
    const [stores, setStores] = useState<Store[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [form, setForm] = useState({ name: '', email: '', password: '', storeId: '' });

    useEffect(() => {
        Promise.all([
            fetch('/api/admin/store-owners').then((r) => r.json()),
            fetch('/api/admin/stores').then((r) => r.json()),
        ]).then(([ownersData, storesData]) => {
            setOwners(ownersData.owners || []);
            setStores(Array.isArray(storesData) ? storesData : []);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            const res = await fetch('/api/admin/store-owners', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Failed to create account');
                return;
            }

            setOwners((prev) => [...prev, data.owner]);
            setSuccess(`Account created for ${data.owner.name}`);
            setForm({ name: '', email: '', password: '', storeId: '' });
            setShowForm(false);
        } catch {
            setError('An error occurred');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center h-64 text-gray-400 text-sm">Loading...</div>;
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">Store Owner Accounts</h1>
                    <p className="text-gray-500 text-sm">Manage login access for store owners</p>
                </div>
                <button
                    onClick={() => { setShowForm(!showForm); setError(''); setSuccess(''); }}
                    className="px-5 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors text-sm"
                >
                    {showForm ? 'Cancel' : '+ Create Account'}
                </button>
            </div>

            {success && (
                <div className="mb-4 bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm">{success}</div>
            )}

            {/* Create Form */}
            {showForm && (
                <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 max-w-xl">
                    <h2 className="font-semibold text-gray-900 mb-4">New Store Owner Account</h2>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 outline-none"
                                placeholder="Store Owner Name"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 outline-none"
                                placeholder="owner@example.com"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                            <input
                                type="password"
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 outline-none"
                                placeholder="Min 6 characters"
                                minLength={6}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Link to Store *</label>
                            <select
                                value={form.storeId}
                                onChange={(e) => setForm({ ...form, storeId: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 outline-none"
                                required
                            >
                                <option value="">— Select a store —</option>
                                {stores.map((s) => (
                                    <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                                ))}
                            </select>
                        </div>

                        {error && <div className="bg-red-50 text-red-600 px-4 py-2.5 rounded-lg text-sm">{error}</div>}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-gray-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50"
                        >
                            {submitting ? 'Creating...' : 'Create Account'}
                        </button>
                    </form>
                </div>
            )}

            {/* Owners Table */}
            {owners.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                    <p className="text-gray-400 text-sm mb-2">No store owner accounts yet</p>
                    <p className="text-gray-400 text-xs">Create an account above to give a store owner login access</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Name</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Email</th>
                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Store ID</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {owners.map((owner) => {
                                const store = stores.find((s) => s.id === owner.storeId);
                                return (
                                    <tr key={owner._id} className="hover:bg-gray-50">
                                        <td className="px-5 py-3 text-sm font-medium text-gray-900">{owner.name}</td>
                                        <td className="px-5 py-3 text-sm text-gray-600">{owner.email}</td>
                                        <td className="px-5 py-3 text-sm text-gray-600">
                                            {store ? (
                                                <span className="font-medium text-gray-800">{store.name}</span>
                                            ) : (
                                                <span className="text-gray-400">{owner.storeId}</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
