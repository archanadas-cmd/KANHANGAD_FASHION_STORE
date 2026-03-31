"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import { FadeIn } from "../../../../components/MotionComponents";
import { useCart } from "../../../../components/CartContext";

type RealProduct = {
    id: string;
    name: string;
    subcategory: string;
    image: string;
    occasion: string;
    color: string;
    sizes: string[];
    available: boolean;
    stock: number;
    price: number;
    storeId: string;
};

export default function CategoryPageClient({
    id,
    storeName,
    storeWhatsapp,
    category,
    categoryName,
    products,
}: {
    id: string;
    storeName: string;
    storeWhatsapp: string;
    category: string;
    categoryName: string;
    products: RealProduct[];
}) {
    const router = useRouter();
    const { isLoggedIn, addToCart, removeFromCart, cartItems } = useCart();

    // Login modal state
    const [showLoginModal, setShowLoginModal] = useState(false);
    // Cart feedback
    const [addedId, setAddedId] = useState<string | null>(null);

    // Derive unique occasions from the product list
    const allOccasions = useMemo(() => {
        const occ = new Set<string>();
        products.forEach(p => {
            p.occasion.split("·").forEach(o => occ.add(o.trim()));
        });
        return Array.from(occ).sort();
    }, [products]);

    const allColors = useMemo(() => {
        const colors = new Set<string>();
        products.forEach((p) => {
            const value = p.color?.trim();
            if (value) colors.add(value);
        });
        return Array.from(colors).sort();
    }, [products]);

    const allSizes = useMemo(() => {
        const sizes = new Set<string>();
        products.forEach((p) => {
            (p.sizes || []).forEach((s) => {
                const size = s.trim();
                if (size) sizes.add(size);
            });
        });
        return Array.from(sizes);
    }, [products]);

    const maxPrice = useMemo(() => {
        const prices = products.map((p) => Number(p.price || 0));
        return Math.max(...prices, 500);
    }, [products]);

    const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedMaxPrice, setSelectedMaxPrice] = useState<number>(maxPrice);

    useEffect(() => {
        if (selectedMaxPrice > maxPrice) {
            setSelectedMaxPrice(maxPrice);
        }
    }, [maxPrice, selectedMaxPrice]);

    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const matchesOccasion = selectedOccasions.length === 0 || selectedOccasions.some((o) => p.occasion.includes(o));
            const matchesColor = selectedColors.length === 0 || selectedColors.includes(p.color);
            const matchesSize = selectedSizes.length === 0 || selectedSizes.some((s) => (p.sizes || []).includes(s));
            const matchesPrice = Number(p.price || 0) <= selectedMaxPrice;
            return matchesOccasion && matchesColor && matchesSize && matchesPrice;
        });
    }, [products, selectedOccasions, selectedColors, selectedSizes, selectedMaxPrice]);

    const toggleOccasion = (occ: string) => {
        setSelectedOccasions(prev =>
            prev.includes(occ) ? prev.filter(o => o !== occ) : [...prev, occ]
        );
    };

    const toggleColor = (color: string) => {
        setSelectedColors(prev =>
            prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
        );
    };

    const toggleSize = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );
    };

    const handleAddToCart = (product: RealProduct) => {
        if (product.stock === 0) return; // out of stock
        if (!isLoggedIn) {
            setShowLoginModal(true);
            return;
        }
        addToCart({
            id: product.id,
            storeId: product.storeId,
            storeName,
            name: product.name,
            image: product.image,
            occasion: product.occasion,
            price: product.price,
        });
        setAddedId(product.id);
        setTimeout(() => setAddedId(null), 2000);
    };

    const handleRemoveFromCart = async (productId: string) => {
        await removeFromCart(productId);
        if (addedId === productId) setAddedId(null);
    };

    const isInCart = (pid: string) => cartItems.some(c => c.id === pid);

    const whatsappLink = `https://wa.me/${storeWhatsapp.replace("+", "")}?text=Hi! I'm browsing the ${categoryName} collection at ${storeName}.`;

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white">
                {/* Breadcrumb */}
                <section className="bg-gray-50 py-6 border-b border-gray-200">
                    <div className="container mx-auto px-4">
                        <nav className="flex items-center gap-2 text-sm text-gray-600">
                            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
                            <span>/</span>
                            <Link href="/stores" className="hover:text-gray-900 transition-colors">Stores</Link>
                            <span>/</span>
                            <Link href={`/stores/${id}`} className="hover:text-gray-900 transition-colors">{storeName}</Link>
                            <span>/</span>
                            <span className="text-gray-900 font-medium">{categoryName}</span>
                        </nav>
                    </div>
                </section>

                {/* Page Header */}
                <section className="py-12 md:py-16 bg-white border-b border-gray-100">
                    <div className="container mx-auto px-4">
                        <FadeIn direction="up">
                            <div className="max-w-2xl mx-auto text-center">
                                <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">{storeName}</p>
                                <h1 className="text-3xl md:text-5xl font-bold font-heading text-gray-900 mb-4">
                                    {categoryName}
                                </h1>
                                <p className="text-lg text-gray-500">
                                    {products.length} {products.length === 1 ? "style" : "styles"} available · Add to cart and reserve via WhatsApp
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Main Content — Filters + Products */}
                <section className="py-12 md:py-16">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row gap-10">

                            {/* Filter Sidebar */}
                            <aside className="lg:w-56 flex-shrink-0">
                                <div className="sticky top-24 bg-gray-50 border border-gray-200 rounded-2xl p-6">
                                    <div className="flex items-center justify-between mb-5">
                                        <h2 className="text-base font-bold font-heading">Filters</h2>
                                        {(selectedOccasions.length > 0 || selectedColors.length > 0 || selectedSizes.length > 0 || selectedMaxPrice < maxPrice) && (
                                            <button
                                                onClick={() => {
                                                    setSelectedOccasions([]);
                                                    setSelectedColors([]);
                                                    setSelectedSizes([]);
                                                    setSelectedMaxPrice(maxPrice);
                                                }}
                                                className="text-xs text-primary hover:underline"
                                            >
                                                Clear
                                            </button>
                                        )}
                                    </div>

                                    {/* Occasion Filter */}
                                    <div>
                                        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Occasion</h3>
                                        <div className="space-y-2">
                                            {allOccasions.map(occ => (
                                                <label key={occ} className="flex items-center gap-2.5 cursor-pointer group">
                                                    <div
                                                        onClick={() => toggleOccasion(occ)}
                                                        className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center cursor-pointer transition-all ${selectedOccasions.includes(occ)
                                                            ? "bg-gray-900 border-gray-900"
                                                            : "border-gray-300 group-hover:border-gray-600"
                                                            }`}
                                                    >
                                                        {selectedOccasions.includes(occ) && (
                                                            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span
                                                        onClick={() => toggleOccasion(occ)}
                                                        className="text-sm text-gray-700 group-hover:text-gray-900 cursor-pointer"
                                                    >
                                                        {occ}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Color Filter */}
                                    <div className="mt-6">
                                        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Color</h3>
                                        <div className="space-y-2 max-h-40 overflow-auto pr-1">
                                            {allColors.length === 0 && <p className="text-xs text-gray-400">No colors available</p>}
                                            {allColors.map(color => (
                                                <label key={color} className="flex items-center gap-2.5 cursor-pointer group">
                                                    <div
                                                        onClick={() => toggleColor(color)}
                                                        className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center cursor-pointer transition-all ${selectedColors.includes(color)
                                                            ? "bg-gray-900 border-gray-900"
                                                            : "border-gray-300 group-hover:border-gray-600"
                                                            }`}
                                                    >
                                                        {selectedColors.includes(color) && (
                                                            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span onClick={() => toggleColor(color)} className="text-sm text-gray-700 group-hover:text-gray-900 cursor-pointer">
                                                        {color}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Size Filter */}
                                    <div className="mt-6">
                                        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Size</h3>
                                        <div className="space-y-2 max-h-40 overflow-auto pr-1">
                                            {allSizes.length === 0 && <p className="text-xs text-gray-400">No sizes available</p>}
                                            {allSizes.map(size => (
                                                <label key={size} className="flex items-center gap-2.5 cursor-pointer group">
                                                    <div
                                                        onClick={() => toggleSize(size)}
                                                        className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center cursor-pointer transition-all ${selectedSizes.includes(size)
                                                            ? "bg-gray-900 border-gray-900"
                                                            : "border-gray-300 group-hover:border-gray-600"
                                                            }`}
                                                    >
                                                        {selectedSizes.includes(size) && (
                                                            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span onClick={() => toggleSize(size)} className="text-sm text-gray-700 group-hover:text-gray-900 cursor-pointer">
                                                        {size}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Price Filter */}
                                    <div className="mt-6">
                                        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Price</h3>
                                        <input
                                            type="range"
                                            min={0}
                                            max={maxPrice}
                                            value={selectedMaxPrice}
                                            onChange={(e) => setSelectedMaxPrice(parseInt(e.target.value) || maxPrice)}
                                            className="w-full"
                                        />
                                        <p className="text-xs text-gray-600 mt-2">Up to ₹{selectedMaxPrice.toLocaleString()}</p>
                                    </div>
                                </div>
                            </aside>

                            {/* Product Grid */}
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-6">
                                    <p className="text-sm text-gray-500">
                                        Showing <span className="font-medium text-gray-900">{filteredProducts.length}</span> of {products.length} styles
                                    </p>
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-green-700 font-medium flex items-center gap-1.5 hover:underline"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        Chat on WhatsApp
                                    </a>
                                </div>

                                {filteredProducts.length === 0 ? (
                                    <div className="text-center py-20">
                                        <div className="text-5xl mb-4">🔍</div>
                                        <p className="text-gray-500 text-lg mb-3">No styles match your filters.</p>
                                        <button
                                            onClick={() => setSelectedOccasions([])}
                                            className="text-primary hover:underline text-sm font-medium"
                                        >
                                            Clear all filters
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                                        {filteredProducts.map((product, index) => (
                                            <FadeIn key={product.id} direction="up" delay={index * 0.04}>
                                                <div className="group">
                                                    {/* Product Image */}
                                                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-2xl mb-3">
                                                        <Image
                                                            src={product.image}
                                                            alt={product.name}
                                                            fill
                                                            className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                                        />
                                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                                                        {/* Price badge */}
                                                        <div className="absolute top-3 left-3 z-10 bg-black/80 text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                                                            ₹{Number(product.price ?? 500).toLocaleString()}
                                                        </div>

                                                        {/* Added to cart badge */}
                                                        {addedId === product.id && (
                                                            <div className="absolute inset-0 flex items-center justify-center">
                                                                <div className="bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                    Added!
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* Out of Stock overlay */}
                                                        {product.stock === 0 && (
                                                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 rounded-2xl">
                                                                <span className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">Out of Stock</span>
                                                            </div>
                                                        )}

                                                        {/* Add to Cart button on hover — hidden when out of stock */}
                                                        {product.stock > 0 && (
                                                        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                                                            {isInCart(product.id) ? (
                                                                <button
                                                                    onClick={() => handleRemoveFromCart(product.id)}
                                                                    className="w-full py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 shadow-md bg-red-600 text-white hover:bg-red-700"
                                                                >
                                                                    Remove from Cart
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    onClick={() => handleAddToCart(product)}
                                                                    disabled={product.stock === 0}
                                                                    className="w-full py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 shadow-md bg-white text-gray-900 hover:bg-gray-900 hover:text-white"
                                                                >
                                                                    Add to Cart
                                                                </button>
                                                            )}
                                                        </div>
                                                        )}
                                                    </div>

                                                    {/* Info */}
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="flex-1 min-w-0">
                                                            <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
                                                            <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{product.occasion}</p>
                                                            {product.color && <p className="text-xs text-gray-500 mt-0.5">{product.color}</p>}
                                                            {!!product.sizes?.length && <p className="text-xs text-gray-500 mt-0.5">Sizes: {product.sizes.join(", ")}</p>}
                                                            <p className="text-sm font-bold text-gray-900 mt-1">₹{Number(product.price ?? 500).toLocaleString()}</p>
                                                        </div>
                                                        {isInCart(product.id) ? (
                                                            <button
                                                                onClick={() => handleRemoveFromCart(product.id)}
                                                                title="Remove from Cart"
                                                                className="flex-shrink-0 px-3 h-8 rounded-full flex items-center justify-center border border-red-200 text-red-600 hover:bg-red-600 hover:text-white transition-all text-xs font-semibold"
                                                            >
                                                                Remove
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={() => handleAddToCart(product)}
                                                                disabled={product.stock === 0}
                                                                title={product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                                                                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-gray-200 text-gray-500 hover:border-gray-900 hover:text-gray-900 transition-all"
                                                            >
                                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                                </svg>
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </FadeIn>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />

            {/* Login Required Modal */}
            {showLoginModal && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setShowLoginModal(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-5">
                            <svg className="w-8 h-8 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in to Add to Cart</h2>
                        <p className="text-gray-500 text-sm mb-6">
                            Please sign in with your name and phone number to save items and reserve them via WhatsApp.
                        </p>
                        <div className="space-y-3">
                            <Link
                                href={`/login?redirect=/stores/${id}/products/${category}`}
                                className="block w-full bg-gray-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-primary transition-colors duration-300"
                            >
                                Sign In
                            </Link>
                            <button
                                onClick={() => setShowLoginModal(false)}
                                className="block w-full border border-gray-200 text-gray-600 py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                            >
                                Continue Browsing
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
