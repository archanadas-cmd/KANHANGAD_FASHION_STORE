'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ImageUpload from '../../components/ImageUpload';
import { useToast } from '../../components/Toast';
import { Store } from '@/types/admin';

const CATEGORIES = ["Men's Fashion", "Women's Fashion", "Kids Fashion"];
const OCCASIONS = ['College', 'Casual', 'Party', 'Formal', 'Sports', 'Wedding'];

export default function NewProductPage() {
    const router = useRouter();
    const { showToast, ToastComponent } = useToast();
    const [loading, setLoading] = useState(false);
    const [stores, setStores] = useState<Store[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        storeId: '',
        category: '',
        occasion: '',
        subcategory: '',
        image: '',
        available: true,
        featured: false,
            price: 500,
        stock: 100,
    });

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const response = await fetch('/api/admin/stores');
                if (response.ok) {
                    const data = await response.json();
                    setStores(data.filter((s: Store) => s.active));
                }
            } catch (error) {
                console.error('Error fetching stores:', error);
            }
        };
        fetchStores();
    }, []);

    const handleStoreChange = (storeId: string) => {
        setFormData({ ...formData, storeId });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/admin/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                showToast('Product created successfully', 'success');
                setTimeout(() => router.push('/admin/products'), 1000);
            } else {
                showToast('Failed to create product', 'error');
                setLoading(false);
            }
        } catch (error) {
            console.error('Error creating product:', error);
            showToast('Failed to create product', 'error');
            setLoading(false);
        }
    };

    return (
        <div>
            {ToastComponent}

            <div className="mb-8">
                <Link href="/admin/products" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
                    ← Back to Products
                </Link>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Product</h1>
                <p className="text-gray-600">Create a new product listing</p>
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
                            placeholder="e.g., Blue Denim Jacket"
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
                            Occasion
                        </label>
                        <select
                            value={formData.occasion}
                            onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                        >
                            <option value="">Select an occasion</option>
                            {OCCASIONS.map((occ) => (
                                <option key={occ} value={occ}>
                                    {occ}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Price (₹)
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={formData.price}
                                    onChange={(e) => {
                                        const value = parseFloat(e.target.value);
                                        setFormData({ ...formData, price: Number.isNaN(value) ? 500 : value });
                                    }}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                                    placeholder="500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Stock
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={formData.stock}
                                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                                placeholder="100"
                            />
                        </div>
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
                            id="featured"
                            checked={formData.featured}
                            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                            className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                        />
                        <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                            Featured product
                        </label>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating...' : 'Create Product'}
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
