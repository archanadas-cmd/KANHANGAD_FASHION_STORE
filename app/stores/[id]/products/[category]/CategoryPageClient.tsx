"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import { FadeIn } from "../../../../components/MotionComponents";
import Link from "next/link";

// Type for product database
type ProductDatabase = {
    "t-shirts": Array<{ id: number; name: string; price: number; size: string[]; color: string; image: string }>;
    "casual-shirts": Array<{ id: number; name: string; price: number; size: string[]; color: string; image: string }>;
    "jeans": Array<{ id: number; name: string; price: number; size: string[]; color: string; image: string }>;
    "hoodies": Array<{ id: number; name: string; price: number; size: string[]; color: string; image: string }>;
    "formal-shirts": Array<{ id: number; name: string; price: number; size: string[]; color: string; image: string }>;
    "trousers": Array<{ id: number; name: string; price: number; size: string[]; color: string; image: string }>;
};

// Client component for interactivity
export default function CategoryPageClient({
    id,
    categoryName,
    products,
}: {
    id: string;
    category: string;
    categoryName: string;
    products: ProductDatabase[keyof ProductDatabase];
}) {
    const whatsappLink = (productName: string) =>
        `https://wa.me/918848515103?text=Hi! I'm interested in the ${productName} from ESQ Mens Store.`;
    // Filter states
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<"all" | "under-1000" | "1000-1500" | "1500-2000" | "over-2000">("all");

    // Get unique sizes and colors from products
    const availableSizes = useMemo(() => {
        const sizes = new Set<string>();
        products.forEach(p => p.size.forEach(s => sizes.add(s)));
        return Array.from(sizes).sort();
    }, [products]);

    const availableColors = useMemo(() => {
        const colors = new Set<string>();
        products.forEach(p => colors.add(p.color));
        return Array.from(colors).sort();
    }, [products]);

    // Filter products
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            // Size filter
            if (selectedSizes.length > 0 && !product.size.some(s => selectedSizes.includes(s))) {
                return false;
            }

            // Color filter
            if (selectedColors.length > 0 && !selectedColors.includes(product.color)) {
                return false;
            }

            // Price filter
            if (priceRange === "under-1000" && product.price >= 1000) return false;
            if (priceRange === "1000-1500" && (product.price < 1000 || product.price >= 1500)) return false;
            if (priceRange === "1500-2000" && (product.price < 1500 || product.price >= 2000)) return false;
            if (priceRange === "over-2000" && product.price < 2000) return false;

            return true;
        });
    }, [products, selectedSizes, selectedColors, priceRange]);

    // Toggle filter functions
    const toggleSize = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );
    };

    const toggleColor = (color: string) => {
        setSelectedColors(prev =>
            prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
        );
    };

    const clearFilters = () => {
        setSelectedSizes([]);
        setSelectedColors([]);
        setPriceRange("all");
    };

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
                            <Link href={`/stores/${id}`} className="hover:text-gray-900 transition-colors">ESQ Mens Store</Link>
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
                            <h1 className="text-3xl md:text-5xl font-bold font-heading text-gray-900 mb-4">
                                {categoryName}
                            </h1>
                            <p className="text-lg text-gray-600">
                                Browse our collection and reserve your favorites before visiting the store.
                            </p>
                        </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Main Content - Filters + Products */}
                <section className="py-12 md:py-16">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Filter Sidebar */}
                            <aside className="lg:w-64 flex-shrink-0">
                                <div className="sticky top-24 bg-gray-50 border border-gray-200 rounded-xl p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-lg font-bold font-heading">Filters</h2>
                                        {(selectedSizes.length > 0 || selectedColors.length > 0 || priceRange !== "all") && (
                                            <button
                                                onClick={clearFilters}
                                                className="text-sm text-primary hover:underline"
                                            >
                                                Clear
                                            </button>
                                        )}
                                    </div>

                                    {/* Size Filter */}
                                    <div className="mb-6">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Size</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {availableSizes.map(size => (
                                                <button
                                                    key={size}
                                                    onClick={() => toggleSize(size)}
                                                    className={`px-3 py-1.5 text-sm border rounded-lg transition-colors ${selectedSizes.includes(size)
                                                        ? "bg-gray-900 text-white border-gray-900"
                                                        : "bg-white text-gray-700 border-gray-300 hover:border-gray-900"
                                                        }`}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Color Filter */}
                                    <div className="mb-6">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Color</h3>
                                        <div className="space-y-2">
                                            {availableColors.map(color => (
                                                <label key={color} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedColors.includes(color)}
                                                        onChange={() => toggleColor(color)}
                                                        className="w-4 h-4 text-gray-900 focus:ring-gray-900"
                                                    />
                                                    <span className="text-sm text-gray-700">{color}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Price Filter */}
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h3>
                                        <div className="space-y-2">
                                            {[
                                                { value: "all", label: "All Prices" },
                                                { value: "under-1000", label: "Under ₹1,000" },
                                                { value: "1000-1500", label: "₹1,000 - ₹1,500" },
                                                { value: "1500-2000", label: "₹1,500 - ₹2,000" },
                                                { value: "over-2000", label: "Over ₹2,000" },
                                            ].map(option => (
                                                <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="price"
                                                        checked={priceRange === option.value}
                                                        onChange={() => setPriceRange(option.value as typeof priceRange)}
                                                        className="w-4 h-4 text-gray-900 focus:ring-gray-900"
                                                    />
                                                    <span className="text-sm text-gray-700">{option.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </aside>

                            {/* Product Grid */}
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-6">
                                    <p className="text-sm text-gray-600">
                                        Showing {filteredProducts.length} of {products.length} products
                                    </p>
                                </div>

                                {filteredProducts.length === 0 ? (
                                    <div className="text-center py-16">
                                        <p className="text-gray-500 text-lg">No products match your filters.</p>
                                        <button
                                            onClick={clearFilters}
                                            className="mt-4 text-primary hover:underline"
                                        >
                                            Clear all filters
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                        {filteredProducts.map((product, index) => (
                                            <FadeIn key={product.id} direction="up" delay={index * 0.05}>
                                            <div
                                                className="group"
                                            >
                                                {/* Product Image */}
                                                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-xl mb-3">
                                                    <Image
                                                        src={product.image}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                                    />
                                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                                                    {/* Reserve button on hover */}
                                                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                                        <a
                                                            href={whatsappLink(product.name)}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="block w-full text-center bg-white text-gray-900 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
                                                        >
                                                            Reserve
                                                        </a>
                                                    </div>
                                                </div>
                                                {/* Product Info */}
                                                <h3 className="text-base font-medium text-gray-900 mb-1 line-clamp-2">
                                                    {product.name}
                                                </h3>
                                                <p className="text-sm text-gray-500 mb-1">
                                                    Available in: {product.size.join(", ")}
                                                </p>
                                                <p className="text-lg font-semibold text-gray-900">
                                                    ₹{product.price}
                                                </p>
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
        </>
    );
}
