"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface Product {
    _id: string;
    id: string;
    name: string;
    category: string;
    occasion: string;
    image: string;
    stock: number;
    available: boolean;
    featured: boolean;
}

interface Owner { name: string; email: string; storeId: string; }
interface Store { id: string; name: string; location: string; image: string; }

const CATEGORIES = ["Men's Fashion", "Women's Fashion", "Kids Fashion"];

export default function StoreAdminDashboard() {
    const router = useRouter();
    const [owner, setOwner] = useState<Owner | null>(null);
    const [store, setStore] = useState<Store | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingStock, setEditingStock] = useState<Record<string, number>>({});
    const [savingStock, setSavingStock] = useState<string | null>(null);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [adding, setAdding] = useState(false);

    // New product form
    const [form, setForm] = useState({ name: "", category: "Women's Fashion", occasion: "", image: "", stock: 100, featured: false });
    const [formError, setFormError] = useState("");

    const fetchProducts = useCallback(async () => {
        const res = await fetch("/api/store-owner/products");
        if (res.ok) {
            const data = await res.json();
            setProducts(data.products);
        }
    }, []);

    useEffect(() => {
        (async () => {
            const res = await fetch("/api/store-owner/me");
            if (!res.ok) { router.replace("/store-admin/login"); return; }
            const data = await res.json();
            setOwner(data.owner);
            setStore(data.store);
            await fetchProducts();
            setLoading(false);
        })();
    }, [router, fetchProducts]);

    // Stock update
    async function updateStock(productId: string) {
        const newStock = editingStock[productId];
        if (newStock === undefined) return;
        setSavingStock(productId);
        const res = await fetch(`/api/store-owner/products/${productId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ stock: newStock }),
        });
        if (res.ok) {
            setProducts(prev => prev.map(p =>
                p.id === productId ? { ...p, stock: newStock, available: newStock > 0 } : p
            ));
            setEditingStock(prev => { const n = { ...prev }; delete n[productId]; return n; });
        }
        setSavingStock(null);
    }

    // Delete product
    async function deleteProduct(productId: string) {
        if (!confirm("Delete this product?")) return;
        setDeleting(productId);
        const res = await fetch(`/api/store-owner/products/${productId}`, { method: "DELETE" });
        if (res.ok) setProducts(prev => prev.filter(p => p.id !== productId));
        setDeleting(null);
    }

    // Add product
    async function addProduct(e: React.FormEvent) {
        e.preventDefault();
        setFormError("");
        if (!form.name || !form.image) { setFormError("Name and Image URL are required."); return; }
        setAdding(true);
        const res = await fetch("/api/store-owner/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) { setFormError(data.error || "Failed to add"); setAdding(false); return; }
        setProducts(prev => [...prev, data.product]);
        setForm({ name: "", category: "Women's Fashion", occasion: "", image: "", stock: 100, featured: false });
        setShowAddModal(false);
        setAdding(false);
    }

    async function logout() {
        await fetch("/api/store-owner/logout", { method: "POST" });
        router.push("/store-admin/login");
    }

    if (loading) {
        return (
            <main className="min-h-screen bg-gray-950 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gray-600 border-t-white rounded-full animate-spin" />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-950 text-white">
            {/* Header */}
            <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {store?.image && (
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-700">
                                <Image src={store.image} alt={store.name} width={40} height={40} className="object-cover" />
                            </div>
                        )}
                        <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wider">Store Portal</p>
                            <h1 className="text-lg font-bold">{store?.name}</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href={`/stores/${store?.id}`} target="_blank"
                            className="text-xs text-gray-400 hover:text-white border border-gray-700 px-3 py-1.5 rounded-lg transition-colors">
                            View Store →
                        </Link>
                        <span className="text-sm text-gray-400">{owner?.name}</span>
                        <button onClick={logout}
                            className="text-xs text-red-400 hover:text-red-300 border border-red-900 px-3 py-1.5 rounded-lg transition-colors">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total Products", value: products.length },
                        { label: "In Stock", value: products.filter(p => p.stock > 0).length },
                        { label: "Out of Stock", value: products.filter(p => p.stock === 0).length },
                        { label: "Featured", value: products.filter(p => p.featured).length },
                    ].map(stat => (
                        <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Products Table */}
                <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
                        <h2 className="font-semibold text-lg">Products</h2>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Product
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase tracking-wider">
                                    <th className="text-left px-6 py-3">Product</th>
                                    <th className="text-left px-6 py-3">Category</th>
                                    <th className="text-left px-6 py-3">Occasion</th>
                                    <th className="text-left px-6 py-3">Stock</th>
                                    <th className="text-left px-6 py-3">Status</th>
                                    <th className="text-left px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {products.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="text-center py-12 text-gray-500">
                                            No products yet. Add your first product!
                                        </td>
                                    </tr>
                                )}
                                {products.map(product => (
                                    <tr key={product.id} className="hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-14 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                                                    <Image src={product.image} alt={product.name} width={48} height={56}
                                                        className="object-cover w-full h-full" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-white">{product.name}</p>
                                                    {product.featured && (
                                                        <span className="text-xs text-yellow-400 bg-yellow-900/30 px-2 py-0.5 rounded-full">Featured</span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300">{product.category}</td>
                                        <td className="px-6 py-4 text-gray-400 text-xs">{product.occasion || "—"}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={editingStock[product.id] ?? product.stock}
                                                    onChange={e => setEditingStock(prev => ({ ...prev, [product.id]: parseInt(e.target.value) || 0 }))}
                                                    className="w-16 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-center text-sm focus:outline-none focus:border-white/50"
                                                />
                                                {editingStock[product.id] !== undefined && (
                                                    <button
                                                        onClick={() => updateStock(product.id)}
                                                        disabled={savingStock === product.id}
                                                        className="text-xs bg-green-700 hover:bg-green-600 text-white px-2 py-1 rounded-lg transition-colors disabled:opacity-50"
                                                    >
                                                        {savingStock === product.id ? "…" : "Save"}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {product.stock === 0 ? (
                                                <span className="text-xs bg-red-900/40 text-red-400 border border-red-800 px-2 py-1 rounded-full">Out of Stock</span>
                                            ) : (
                                                <span className="text-xs bg-green-900/40 text-green-400 border border-green-800 px-2 py-1 rounded-full">In Stock</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => deleteProduct(product.id)}
                                                disabled={deleting === product.id}
                                                className="text-xs text-red-400 hover:text-red-300 border border-red-900/50 hover:border-red-700 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-40"
                                            >
                                                {deleting === product.id ? "…" : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-lg shadow-2xl">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
                            <h3 className="font-semibold text-lg">Add New Product</h3>
                            <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={addProduct} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Product Name *</label>
                                    <input
                                        value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                        placeholder="e.g. Silk Saree"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Category *</label>
                                    <select
                                        value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                    >
                                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Occasion</label>
                                <input
                                    value={form.occasion} onChange={e => setForm(f => ({ ...f, occasion: e.target.value }))}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                    placeholder="e.g. Wedding · Traditional"
                                />
                            </div>

                            <div>
                                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Image URL *</label>
                                <input
                                    value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                    placeholder="/images/clothes_sarees_s1.jpeg or https://…"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Stock</label>
                                    <input
                                        type="number" min={0}
                                        value={form.stock} onChange={e => setForm(f => ({ ...f, stock: parseInt(e.target.value) || 0 }))}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                    />
                                </div>
                                <div className="flex items-end pb-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox" checked={form.featured}
                                            onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))}
                                            className="w-4 h-4 rounded"
                                        />
                                        <span className="text-sm text-gray-300">Featured product</span>
                                    </label>
                                </div>
                            </div>

                            {/* Preview */}
                            {form.image && (
                                <div className="relative w-full h-32 rounded-xl overflow-hidden bg-gray-800">
                                    <Image src={form.image} alt="preview" fill className="object-cover" />
                                </div>
                            )}

                            {formError && <p className="text-red-400 text-sm">{formError}</p>}

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button" onClick={() => setShowAddModal(false)}
                                    className="flex-1 border border-gray-700 text-gray-300 py-2.5 rounded-xl text-sm hover:bg-gray-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit" disabled={adding}
                                    className="flex-1 bg-white text-gray-900 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-100 transition-colors disabled:opacity-50"
                                >
                                    {adding ? "Adding…" : "Add Product"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
