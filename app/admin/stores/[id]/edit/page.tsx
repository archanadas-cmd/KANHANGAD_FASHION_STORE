'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import ImageUpload from '../../../components/ImageUpload';
import { useToast } from '../../../components/Toast';
import { Store } from '@/types/admin';

export default function EditStorePage() {
    const router = useRouter();
    const params = useParams();
    const { showToast, ToastComponent } = useToast();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        category: "Men's Fashion",
        subcategory: '',
        tagline: '',
        location: '',
        image: '',
        whatsapp: '',
        description: '',
        active: true,
    });

    const fetchStore = useCallback(async () => {
        try {
            const response = await fetch(`/api/admin/stores/${params.id}`);
            if (response.ok) {
                const store: Store = await response.json();
                setFormData({
                    name: store.name,
                    category: store.category,
                    subcategory: store.subcategory || '',
                    tagline: store.tagline || '',
                    location: store.location,
                    image: store.image,
                    whatsapp: store.whatsapp,
                    description: store.description,
                    active: store.active,
                });
            }
        } catch (error) {
            console.error('Error fetching store:', error);
        } finally {
            setFetching(false);
        }
    }, [params.id]);

    useEffect(() => {
        fetchStore();
    }, [fetchStore]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(`/api/admin/stores/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                showToast('Store updated successfully', 'success');
                setTimeout(() => router.push('/admin/stores'), 1000);
            } else {
                showToast('Failed to update store', 'error');
                setLoading(false);
            }
        } catch (error) {
            console.error('Error updating store:', error);
            showToast('Failed to update store', 'error');
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading...</div>
            </div>
        );
    }

    return (
        <div>
            {ToastComponent}

            <div className="mb-8">
                <Link href="/admin/stores" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
                    ← Back to Stores
                </Link>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Store</h1>
                <p className="text-gray-600">Update store information</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-8 max-w-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Store Name *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Category *
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            required
                        >
                            <option value="Men's Fashion">Men&apos;s Fashion</option>
                            <option value="Women's Fashion">Women&apos;s Fashion</option>
                            <option value="Kids Fashion">Kids Fashion</option>
                            <option value="Unisex">Unisex</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Sub-category / Speciality
                        </label>
                        <input
                            type="text"
                            value={formData.subcategory}
                            onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            placeholder="e.g. Premium · Casual · Streetwear"
                        />                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Location *
                        </label>
                        <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            required
                        />
                    </div>

                    <ImageUpload
                        onUpload={(url) => setFormData({ ...formData, image: url })}
                        currentImage={formData.image}
                        label="Store Image"
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            WhatsApp Number *
                        </label>
                        <input
                            type="tel"
                            value={formData.whatsapp}
                            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tagline
                        </label>
                        <input
                            type="text"
                            value={formData.tagline}
                            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            placeholder="e.g. Where Style Meets Tradition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Short Description *
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            rows={3}
                            required
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="active"
                            checked={formData.active}
                            onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                            className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                        />
                        <label htmlFor="active" className="text-sm font-medium text-gray-700">
                            Active (visible on website)
                        </label>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Updating...' : 'Update Store'}
                        </button>
                        <Link
                            href="/admin/stores"
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
