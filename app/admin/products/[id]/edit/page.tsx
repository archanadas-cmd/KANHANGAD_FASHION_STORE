'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import ImageUpload from '../../../components/ImageUpload';
import { useToast } from '../../../components/Toast';
import { Product, Store } from '@/types/admin';

const CATEGORIES = ["Men's Fashion", "Women's Fashion", "Kids Fashion"];
const OCCASIONS = ['College', 'Casual', 'Party', 'Formal', 'Sports', 'Wedding'];

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const { showToast, ToastComponent } = useToast();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [stores, setStores] = useState<Store[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        storeId: '',
        storeName: '',
        category: '',
        occasion: '',
        image: '',
        available: true,
        displayOnHomepage: false,
    });

    const fetchStores = async () => {
        try {
            const response = await fetch('/api/admin/stores');
            if (response.ok) {
                const data = await response.json();
                setStores(data);
            }
        } catch (error) {
            console.error('Error fetching stores:', error);
        }
    };

    const fetchProduct = useCallback(async () => {
        try {
            const response = await fetch('/api/admin/products');
            if (response.ok) {
                const products: Product[] = await response.json();
                const product = products.find((p) => p.id === params.id);
                if (product) {
                    setFormData({
                        name: product.name,
                        storeId: product.storeId,
                        storeName: product.storeName,
                        category: product.category,
                        occasion: product.occasion,
                        image: product.image,
                        available: product.available,
                        displayOnHomepage: product.displayOnHomepage,
                    });
                }
            }
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setFetching(false);
        }
    }, [params.id]);

    useEffect(() => {
        fetchStores();
        fetchProduct();
    }, [fetchProduct]);

    const handleStoreChange = (storeId: string) => {
        const store = stores.find((s) => s.id === storeId);
        setFormData({
            ...formData,
            storeId,
            storeName: store?.name || '',
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(`/api/admin/products/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                showToast('Product updated successfully', 'success');
                setTimeout(() => router.push('/admin/products'), 1000);
            } else {
                showToast('Failed to update product', 'error');
                setLoading(false);
            }
        } catch (error) {
            console.error('Error updating product:', error);
            showToast('Failed to update product', 'error');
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
                <Link href="/admin/products" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
                    ← Back to Products
                </Link>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Product</h1>
                <p className="text-gray-600">Update product information</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-8 max-w-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Product Name *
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
                            Store *
                        </label>
                        <select
                            value={formData.storeId}
                            onChange={(e) => handleStoreChange(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            required
                        >
                            <option value="">Select a store</option>
                            {stores.map((store) => (
                                <option key={store.id} value={store.id}>
                                    {store.name}
                                </option>
                            ))}
                        </select>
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
                            <option value="">Select a category</option>
                            {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Occasion *
                        </label>
                        <select
                            value={formData.occasion}
                            onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            required
                        >
                            <option value="">Select an occasion</option>
                            {OCCASIONS.map((occ) => (
                                <option key={occ} value={occ}>
                                    {occ}
                                </option>
                            ))}
                        </select>
                    </div>

                    <ImageUpload
                        onUpload={(url) => setFormData({ ...formData, image: url })}
                        currentImage={formData.image}
                        label="Product Image"
                    />

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="available"
                            checked={formData.available}
                            onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                            className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                        />
                        <label htmlFor="available" className="text-sm font-medium text-gray-700">
                            Available
                        </label>
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="displayOnHomepage"
                            checked={formData.displayOnHomepage}
                            onChange={(e) => setFormData({ ...formData, displayOnHomepage: e.target.checked })}
                            className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                        />
                        <label htmlFor="displayOnHomepage" className="text-sm font-medium text-gray-700">
                            Display on Homepage
                        </label>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Updating...' : 'Update Product'}
                        </button>
                        <Link
                            href="/admin/products"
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
