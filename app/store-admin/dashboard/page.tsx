"use client";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface Product {
    _id: string;
    id: string;
    name: string;
    category: string;
    subcategory?: string;
    occasion: string;
    color?: string;
    sizes?: string[];
    image: string;
    stock: number;
    available: boolean;
    featured: boolean;
    price: number;
}

interface Owner { name: string; email: string; storeId: string; }
interface Store { id: string; name: string; location: string; image: string; }

const CATEGORIES = ["Men's Fashion", "Women's Fashion", "Kids Fashion"];
const SUBCATEGORY_OPTIONS: Record<string, string[]> = {
    "Men's Fashion": ["Shirts", "T-Shirts", "Jeans", "Trousers", "Hoodies", "Formal Shirts", "Casual Shirts"],
    "Women's Fashion": ["Sarees", "Anarkali", "Kurtis", "Tops", "Lehenga", "Salwar Sets"],
    "Kids Fashion": ["Frocks", "Shirts", "T-Shirts", "Sets", "Party Wear", "Ethnic Wear"],
};
const OCCASION_OPTIONS = ["Casual", "Formal", "Wedding", "Party", "Festive", "College", "Office", "Traditional"];
const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

export default function StoreAdminDashboard() {
    const router = useRouter();
    const [owner, setOwner] = useState<Owner | null>(null);
    const [store, setStore] = useState<Store | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingStock, setEditingStock] = useState<Record<string, number>>({});
    const [savingStock, setSavingStock] = useState<string | null>(null);
    const [editingPrice, setEditingPrice] = useState<Record<string, number>>({});
    const [savingPrice, setSavingPrice] = useState<string | null>(null);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [adding, setAdding] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>("");

    // New product form
    const [form, setForm] = useState({
        name: "",
        category: "Women's Fashion",
        subcategory: "",
        occasion: "",
        color: "",
        sizes: [] as string[],
        image: "",
        stock: 100,
        featured: false,
        price: 500,
    });
    const [customSubcategory, setCustomSubcategory] = useState("");
    const [customOccasion, setCustomOccasion] = useState("");
    const [sizeInput, setSizeInput] = useState("");
    const [formError, setFormError] = useState("");

    const availableSubcategories = useMemo(() => SUBCATEGORY_OPTIONS[form.category] || [], [form.category]);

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

    async function updatePrice(productId: string) {
        const newPrice = editingPrice[productId];
        if (newPrice === undefined) return;
        setSavingPrice(productId);
        const res = await fetch(`/api/store-owner/products/${productId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ price: newPrice }),
        });
        if (res.ok) {
            setProducts(prev => prev.map(p =>
                p.id === productId ? { ...p, price: newPrice } : p
            ));
            setEditingPrice(prev => { const n = { ...prev }; delete n[productId]; return n; });
        }
        setSavingPrice(null);
    }

    // Delete product
    async function deleteProduct(productId: string) {
        if (!confirm("Delete this product?")) return;
        setDeleting(productId);
        try {
            const res = await fetch(`/api/store-owner/products/${productId}`, { method: "DELETE" });
            if (res.ok) {
                setProducts(prev => prev.filter(p => p.id !== productId));
            } else {
                const data = await res.json();
                alert(data.error || "Failed to delete product");
            }
        } catch {
            alert("Network error. Please try again.");
        }
        setDeleting(null);
    }

    // Handle image file selection
    function handleImageChange(file: File | null) {
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
        setForm(f => ({ ...f, image: "" })); // clear old URL until uploaded
    }

    function addCustomSubcategory() {
        const value = customSubcategory.trim();
        if (!value) return;
        setForm(f => ({ ...f, subcategory: value }));
        setCustomSubcategory("");
    }

    function addCustomOccasion() {
        const value = customOccasion.trim();
        if (!value) return;
        setForm(f => ({ ...f, occasion: value }));
        setCustomOccasion("");
    }

    function addSize(value: string) {
        const normalized = value.trim();
        if (!normalized) return;
        setForm(f => {
            if (f.sizes.includes(normalized)) return f;
            return { ...f, sizes: [...f.sizes, normalized] };
        });
    }

    function addCustomSize() {
        addSize(sizeInput);
        setSizeInput("");
    }

    function removeSize(size: string) {
        setForm(f => ({ ...f, sizes: f.sizes.filter(s => s !== size) }));
    }

    // Add product
    async function addProduct(e: React.FormEvent) {
        e.preventDefault();
        setFormError("");
        if (!form.name) { setFormError("Product name is required."); return; }
        if (!imageFile && !form.image) { setFormError("Please upload a product image."); return; }

        let imageUrl = form.image;

        // Upload file if one was selected
        if (imageFile) {
            setUploading(true);
            const fd = new FormData();
            fd.append("file", imageFile);
            const upRes = await fetch("/api/store-owner/upload", { method: "POST", body: fd });
            const upData = await upRes.json();
            setUploading(false);
            if (!upRes.ok) { setFormError(upData.error || "Image upload failed."); return; }
            imageUrl = upData.url;
        }

        setAdding(true);
        const res = await fetch("/api/store-owner/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, image: imageUrl }),
        });
        const data = await res.json();
        if (!res.ok) { setFormError(data.error || "Failed to add"); setAdding(false); return; }
        setProducts(prev => [...prev, data.product]);
        setForm({ name: "", category: "Women's Fashion", subcategory: "", occasion: "", color: "", sizes: [], image: "", stock: 100, featured: false, price: 500 });
        setCustomSubcategory("");
        setCustomOccasion("");
        setSizeInput("");
        setImageFile(null);
        setImagePreview("");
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
        <main className="min-h-screen bg-[#0a0a0f] text-white">
            {/* Header */}
            <header className="bg-[#111118] border-b-2 border-gray-800 px-8 py-5">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {store?.image && (
                            <div className="w-11 h-11 rounded-lg overflow-hidden bg-gray-800 border border-gray-700 flex-shrink-0">
                                <Image src={store.image} alt={store.name} width={44} height={44} className="object-cover w-full h-full" />
                            </div>
                        )}
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-medium">Store Portal</p>
                            <h1 className="text-xl font-bold text-white leading-tight">{store?.name}</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href={`/stores/${store?.id}`} target="_blank"
                            className="text-xs text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 px-4 py-2 transition-colors font-medium">
                            View Store →
                        </Link>
                        <div className="h-8 w-px bg-gray-700" />
                        <span className="text-sm text-gray-300 font-medium">{owner?.name}</span>
                        <button onClick={logout}
                            className="text-xs text-red-400 hover:text-white hover:bg-red-600 border border-red-800 hover:border-red-600 px-4 py-2 transition-colors font-medium">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-8 py-8">
                {/* Stats — square boxes */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total Products", value: products.length, accent: "border-blue-600", bg: "bg-blue-600/10", text: "text-blue-400" },
                        { label: "In Stock", value: products.filter(p => p.stock > 0).length, accent: "border-green-600", bg: "bg-green-600/10", text: "text-green-400" },
                        { label: "Out of Stock", value: products.filter(p => p.stock === 0).length, accent: "border-red-600", bg: "bg-red-600/10", text: "text-red-400" },
                        { label: "Featured", value: products.filter(p => p.featured).length, accent: "border-yellow-500", bg: "bg-yellow-500/10", text: "text-yellow-400" },
                    ].map(stat => (
                        <div key={stat.label} className={`border-2 ${stat.accent} ${stat.bg} p-6 flex flex-col justify-between aspect-square`}>
                            <p className={`text-4xl font-black ${stat.text}`}>{stat.value}</p>
                            <p className="text-sm text-gray-300 font-semibold uppercase tracking-wide mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Products Grid */}
                <div className="border-2 border-gray-800 bg-[#111118]">
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b-2 border-gray-800">
                        <h2 className="font-bold text-base uppercase tracking-wider text-white">Products
                            <span className="ml-3 text-xs font-normal text-gray-500 normal-case tracking-normal">{products.length} items</span>
                        </h2>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-white text-gray-900 text-sm font-bold px-5 py-2.5 hover:bg-gray-200 transition-colors uppercase tracking-wide"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Product
                        </button>
                    </div>

                    <div className="p-6">
                        {products.length === 0 ? (
                            <div className="text-center py-16 text-gray-500">No products yet. Add your first product!</div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {products.map(product => (
                                    <div key={product.id} className="border border-gray-800 bg-[#0d0d14] flex flex-col hover:border-gray-600 transition-colors group">
                                        {/* Square image */}
                                        <div className="relative w-full aspect-square overflow-hidden bg-gray-900">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                            {/* Overlays */}
                                            <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-2">
                                                {product.featured ? (
                                                    <span className="text-[8px] font-black text-yellow-400 bg-black/80 border border-yellow-600/60 px-1.5 py-0.5 uppercase tracking-widest">★ Featured</span>
                                                ) : <span />}
                                                {product.stock === 0 ? (
                                                    <span className="text-[8px] font-black text-red-400 bg-black/80 border border-red-700 px-1.5 py-0.5 uppercase tracking-widest">Out</span>
                                                ) : (
                                                    <span className="text-[8px] font-black text-green-400 bg-black/80 border border-green-700 px-1.5 py-0.5 uppercase tracking-widest">In Stock</span>
                                                )}
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-2 py-1">
                                                <p className="text-xs font-bold text-white">₹{Number(product.price ?? 500).toLocaleString()}</p>
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="p-3 flex flex-col gap-2 flex-1">
                                            <div>
                                                <p className="text-sm font-bold text-white leading-tight truncate">{product.name}</p>
                                                <p className="text-[10px] text-gray-500 mt-0.5 truncate">{product.category}</p>
                                                {product.subcategory && (
                                                    <p className="text-[10px] text-gray-500 truncate">{product.subcategory}</p>
                                                )}
                                                {product.occasion && (
                                                    <p className="text-[10px] text-gray-600 truncate">{product.occasion}</p>
                                                )}
                                                {product.color && (
                                                    <p className="text-[10px] text-gray-500 truncate">Color: {product.color}</p>
                                                )}
                                                {!!product.sizes?.length && (
                                                    <p className="text-[10px] text-gray-500 truncate">Sizes: {product.sizes.join(", ")}</p>
                                                )}
                                            </div>

                                            {/* Stock control */}
                                            <div className="flex items-center gap-1.5 mt-auto">
                                                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Stock</span>
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={editingStock[product.id] ?? product.stock}
                                                    onChange={e => setEditingStock(prev => ({ ...prev, [product.id]: parseInt(e.target.value) || 0 }))}
                                                    className="flex-1 min-w-0 bg-gray-900 border border-gray-700 focus:border-white px-2 py-1 text-center text-xs font-bold focus:outline-none transition-colors"
                                                />
                                                {editingStock[product.id] !== undefined && (
                                                    <button
                                                        onClick={() => updateStock(product.id)}
                                                        disabled={savingStock === product.id}
                                                        className="text-[9px] font-black bg-green-700 hover:bg-green-600 text-white px-2 py-1 uppercase tracking-widest transition-colors disabled:opacity-50 flex-shrink-0"
                                                    >
                                                        {savingStock === product.id ? "…" : "Save"}
                                                    </button>
                                                )}
                                            </div>

                                            {/* Price control */}
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Price</span>
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={editingPrice[product.id] ?? Number(product.price ?? 500)}
                                                    onChange={e => setEditingPrice(prev => ({ ...prev, [product.id]: parseInt(e.target.value) || 0 }))}
                                                    className="flex-1 min-w-0 bg-gray-900 border border-gray-700 focus:border-white px-2 py-1 text-center text-xs font-bold focus:outline-none transition-colors"
                                                />
                                                {editingPrice[product.id] !== undefined && (
                                                    <button
                                                        onClick={() => updatePrice(product.id)}
                                                        disabled={savingPrice === product.id}
                                                        className="text-[9px] font-black bg-blue-700 hover:bg-blue-600 text-white px-2 py-1 uppercase tracking-widest transition-colors disabled:opacity-50 flex-shrink-0"
                                                    >
                                                        {savingPrice === product.id ? "…" : "Save"}
                                                    </button>
                                                )}
                                            </div>

                                            {/* Delete */}
                                            <button
                                                onClick={() => deleteProduct(product.id)}
                                                disabled={deleting === product.id}
                                                className="w-full text-[9px] font-black text-red-500 hover:text-white hover:bg-red-700 border border-red-900/60 hover:border-red-600 py-1.5 uppercase tracking-widest transition-colors disabled:opacity-40"
                                            >
                                                {deleting === product.id ? "Deleting…" : "Delete"}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
                            <h3 className="font-semibold text-lg">Add New Product</h3>
                            <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={addProduct} className="p-6 space-y-5">
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                                        value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value, subcategory: "" }))}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                    >
                                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Sub-category</label>
                                    <div className="space-y-2">
                                        <select
                                            value={form.subcategory}
                                            onChange={e => setForm(f => ({ ...f, subcategory: e.target.value }))}
                                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                        >
                                            <option value="">Select sub-category</option>
                                            {availableSubcategories.map((sub) => (
                                                <option key={sub} value={sub}>{sub}</option>
                                            ))}
                                        </select>
                                        <div className="flex gap-2">
                                            <input
                                                value={customSubcategory}
                                                onChange={e => setCustomSubcategory(e.target.value)}
                                                className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                                placeholder="Add custom sub-category"
                                            />
                                            <button
                                                type="button"
                                                onClick={addCustomSubcategory}
                                                className="px-3 py-2 text-xs font-semibold rounded-xl border border-gray-600 text-gray-200 hover:bg-gray-800"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Occasion</label>
                                    <div className="space-y-2">
                                        <select
                                            value={form.occasion}
                                            onChange={e => setForm(f => ({ ...f, occasion: e.target.value }))}
                                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                        >
                                            <option value="">Select occasion</option>
                                            {OCCASION_OPTIONS.map((occ) => (
                                                <option key={occ} value={occ}>{occ}</option>
                                            ))}
                                        </select>
                                        <div className="flex gap-2">
                                            <input
                                                value={customOccasion}
                                                onChange={e => setCustomOccasion(e.target.value)}
                                                className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                                placeholder="Add custom occasion"
                                            />
                                            <button
                                                type="button"
                                                onClick={addCustomOccasion}
                                                className="px-3 py-2 text-xs font-semibold rounded-xl border border-gray-600 text-gray-200 hover:bg-gray-800"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Color</label>
                                    <input
                                        value={form.color}
                                        onChange={e => setForm(f => ({ ...f, color: e.target.value }))}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                        placeholder="e.g. Black, Navy Blue"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Sizes</label>
                                <div className="flex flex-wrap gap-2 mb-2.5">
                                    {SIZE_OPTIONS.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => addSize(size)}
                                            className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${form.sizes.includes(size)
                                                ? "bg-white text-gray-900 border-white"
                                                : "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-500"
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        value={sizeInput}
                                        onChange={e => setSizeInput(e.target.value)}
                                        className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/50"
                                        placeholder="Add custom size (e.g. 28, 30, 32)"
                                    />
                                    <button
                                        type="button"
                                        onClick={addCustomSize}
                                        className="px-3 py-2 text-xs font-semibold rounded-xl border border-gray-600 text-gray-200 hover:bg-gray-800"
                                    >
                                        Add Size
                                    </button>
                                </div>
                                {!!form.sizes.length && (
                                    <div className="flex flex-wrap gap-2">
                                        {form.sizes.map((size) => (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => removeSize(size)}
                                                className="px-2.5 py-1 text-xs rounded-full bg-blue-900/30 border border-blue-700/60 text-blue-300 hover:bg-red-700/30 hover:border-red-700 hover:text-red-300"
                                            >
                                                {size} ×
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Product Image *</label>
                                <label
                                    htmlFor="product-image-upload"
                                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-gray-800 hover:border-gray-400 hover:bg-gray-700/50 transition-all group"
                                    onDragOver={e => e.preventDefault()}
                                    onDrop={e => { e.preventDefault(); handleImageChange(e.dataTransfer.files[0] || null); }}
                                >
                                    {imagePreview ? (
                                        <div className="relative w-full h-full rounded-xl overflow-hidden">
                                            <Image src={imagePreview} alt="preview" fill className="object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                                <span className="text-xs text-white font-medium">Click to change</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center px-4">
                                            <svg className="w-8 h-8 text-gray-500 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <p className="text-sm text-gray-400">Click or drag &amp; drop to upload</p>
                                            <p className="text-xs text-gray-600 mt-1">JPG, PNG, WEBP · Max 5MB</p>
                                        </div>
                                    )}
                                </label>
                                <input
                                    id="product-image-upload"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp,image/gif"
                                    className="hidden"
                                    onChange={e => handleImageChange(e.target.files?.[0] || null)}
                                />
                                {imageFile && (
                                    <p className="text-xs text-gray-500 mt-1 truncate">📎 {imageFile.name}</p>
                                )}
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Stock</label>
                                    <input
                                        type="number" min={0}
                                        value={form.stock} onChange={e => setForm(f => ({ ...f, stock: parseInt(e.target.value) || 0 }))}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Price (₹)</label>
                                    <input
                                        type="number" min={0}
                                        value={form.price} onChange={e => {
                                            const value = parseFloat(e.target.value);
                                            setForm(f => ({ ...f, price: Number.isNaN(value) ? 500 : value }));
                                        }}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                                        placeholder="500"
                                    />
                                </div>
                            </div>

                            {formError && <p className="text-red-400 text-sm">{formError}</p>}

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button" onClick={() => setShowAddModal(false)}
                                    className="flex-1 border border-gray-700 text-gray-300 py-2.5 rounded-xl text-sm hover:bg-gray-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit" disabled={adding || uploading}
                                    className="flex-1 bg-white text-gray-900 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-100 transition-colors disabled:opacity-50"
                                >
                                    {uploading ? "Uploading…" : adding ? "Adding…" : "Add Product"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
