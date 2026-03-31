"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../components/CartContext";
import { FadeIn } from "../components/MotionComponents";

// Map product names to store category slugs for link generation
const nameToSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export default function DashboardPage() {
    const router = useRouter();
    const { cartItems, isLoggedIn, loading, user, cartCount, removeFromCart, refreshUser } = useCart();
    const purchasedItems = user?.purchases || [];

    useEffect(() => {
        if (!loading && !isLoggedIn) {
            router.replace("/login?redirect=/dashboard");
        }
    }, [loading, isLoggedIn, router]);

    useEffect(() => {
        if (!loading && isLoggedIn) {
            refreshUser();
        }
    }, [loading, isLoggedIn, refreshUser]);

    // --- Analytics derived from cart items ---
    const categoryFrequency = useMemo(() => {
        const freq: Record<string, number> = {};
        cartItems.forEach(item => {
            const cat = item.name;
            freq[cat] = (freq[cat] || 0) + 1;
        });
        return Object.entries(freq).sort((a, b) => b[1] - a[1]);
    }, [cartItems]);

    const occasionFrequency = useMemo(() => {
        const freq: Record<string, number> = {};
        cartItems.forEach(item => {
            item.occasion.split("·").forEach(o => {
                const occ = o.trim();
                if (occ) freq[occ] = (freq[occ] || 0) + 1;
            });
        });
        return Object.entries(freq).sort((a, b) => b[1] - a[1]);
    }, [cartItems]);

    const storeFrequency = useMemo(() => {
        const freq: Record<string, { name: string; count: number }> = {};
        [...cartItems, ...purchasedItems].forEach(item => {
            if (!freq[item.storeId]) freq[item.storeId] = { name: item.storeName, count: 0 };
            freq[item.storeId].count += 1;
        });
        return Object.entries(freq).sort((a, b) => b[1].count - a[1].count);
    }, [cartItems, purchasedItems]);

    const topCategory = categoryFrequency[0]?.[0] || null;
    const topOccasion = occasionFrequency[0]?.[0] || null;

    // Recommendations: suggest categories the user hasn't saved yet based on their top occasion
    const allCategories = ["Saree", "Anarkali Suits", "Tops", "Jeans", "Shirts", "Lehenga"];
    const savedCategories = new Set(cartItems.map(i => i.name));
    const unsavedCategories = allCategories.filter(c => !savedCategories.has(c));

    const recentItems = [...cartItems].reverse().slice(0, 4);
    const recentPurchases = [...purchasedItems].slice(0, 6);

    if (loading) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-white flex items-center justify-center">
                    <div className="w-10 h-10 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 pt-16 md:pt-20">

                {/* Hero header */}
                <section className="bg-white border-b border-gray-100 py-10 md:py-14">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="flex items-center gap-5">
                                <div className="w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
                                    {user?.name?.[0]?.toUpperCase()}
                                </div>
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-bold font-heading text-gray-900">
                                        Hello, {user?.name?.split(" ")[0]}! 👋
                                    </h1>
                                    <p className="text-sm text-gray-400 mt-0.5">{user?.email} · {user?.phone}</p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                <div className="container mx-auto px-4 py-10 md:py-14">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* LEFT COL — Stats + Preferences */}
                        <div className="lg:col-span-1 space-y-5">

                            {/* Stats cards */}
                            <FadeIn>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm">
                                        <p className="text-3xl font-bold text-gray-900">{cartCount}</p>
                                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Saved Items</p>
                                    </div>
                                    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm">
                                        <p className="text-3xl font-bold text-gray-900">{storeFrequency.length}</p>
                                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Stores Visited</p>
                                    </div>
                                    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm col-span-2">
                                        <p className="text-3xl font-bold text-gray-900">{purchasedItems.length}</p>
                                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Items Bought</p>
                                    </div>
                                </div>
                            </FadeIn>

                            {/* Style Profile */}
                            {cartItems.length > 0 && (
                                <FadeIn>
                                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                                        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Your Style Profile</h2>
                                        <div className="space-y-3">
                                            {topCategory && (
                                                <div className="flex items-start gap-3">
                                                    <span className="text-lg">👑</span>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Favourite Category</p>
                                                        <p className="font-semibold text-gray-900">{topCategory}</p>
                                                    </div>
                                                </div>
                                            )}
                                            {topOccasion && (
                                                <div className="flex items-start gap-3">
                                                    <span className="text-lg">✨</span>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Top Occasion</p>
                                                        <p className="font-semibold text-gray-900">{topOccasion}</p>
                                                    </div>
                                                </div>
                                            )}
                                            {storeFrequency[0] && (
                                                <div className="flex items-start gap-3">
                                                    <span className="text-lg">🏪</span>
                                                    <div>
                                                        <p className="text-xs text-gray-400">Preferred Store</p>
                                                        <p className="font-semibold text-gray-900">{storeFrequency[0][1].name}</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </FadeIn>
                            )}

                            {/* Occasions breakdown */}
                            {occasionFrequency.length > 0 && (
                                <FadeIn>
                                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                                        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Shopping Occasions</h2>
                                        <div className="space-y-3">
                                            {occasionFrequency.slice(0, 5).map(([occ, count]) => (
                                                <div key={occ} className="flex items-center gap-3">
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-1">
                                                            <span className="text-sm text-gray-700">{occ}</span>
                                                            <span className="text-xs text-gray-400">{count}</span>
                                                        </div>
                                                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full bg-gray-900 rounded-full transition-all duration-700"
                                                                style={{ width: `${(count / (occasionFrequency[0]?.[1] || 1)) * 100}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            )}
                        </div>

                        {/* RIGHT COL — Saved items + Recommendations */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* Recently saved */}
                            <FadeIn>
                                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
                                        <h2 className="font-bold text-gray-900">Saved Items</h2>
                                        <Link href="/cart" className="text-sm text-primary hover:underline font-medium">
                                            View All ({cartCount})
                                        </Link>
                                    </div>

                                    {recentItems.length === 0 ? (
                                        <div className="text-center py-12">
                                            <div className="text-5xl mb-3">🛍️</div>
                                            <p className="text-gray-400 text-sm">No items saved yet.</p>
                                            <Link href="/stores" className="inline-block mt-3 text-sm text-primary hover:underline">
                                                Browse stores
                                            </Link>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y divide-gray-50">
                                            {recentItems.map(item => (
                                                <div key={item.id} className="group relative p-3">
                                                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-2">
                                                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                                        <button
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 bg-white/90 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500"
                                                        >
                                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                    <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                                                    <p className="text-xs text-gray-400 truncate">{item.storeName}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </FadeIn>

                            {/* Bought items from DB */}
                            <FadeIn>
                                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
                                        <h2 className="font-bold text-gray-900">Bought Items</h2>
                                        <span className="text-sm text-gray-400 font-medium">{purchasedItems.length}</span>
                                    </div>

                                    {recentPurchases.length === 0 ? (
                                        <div className="text-center py-12">
                                            <div className="text-5xl mb-3">✅</div>
                                            <p className="text-gray-400 text-sm">No purchases yet.</p>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 divide-x divide-y divide-gray-50">
                                            {recentPurchases.map((item, index) => (
                                                <Link
                                                    key={`${item.id}-${item.purchasedAt}-${index}`}
                                                    href={`/stores/${item.storeId}`}
                                                    className="group relative p-3 hover:bg-gray-50 transition-colors"
                                                >
                                                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-2">
                                                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                                    </div>
                                                    <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                                                    <p className="text-xs text-gray-400 truncate">{item.storeName}</p>
                                                    <p className="text-xs text-gray-500 mt-0.5">₹{Number(item.price ?? 500).toLocaleString()}</p>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </FadeIn>

                            {/* Recommendations */}
                            {unsavedCategories.length > 0 && (
                                <FadeIn>
                                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                        <div className="px-6 py-4 border-b border-gray-50">
                                            <h2 className="font-bold text-gray-900">Recommended for You</h2>
                                            <p className="text-xs text-gray-400 mt-0.5">
                                                Based on your {topOccasion || "browsing"} style, you might also like:
                                            </p>
                                        </div>
                                        <div className="p-6 flex flex-wrap gap-3">
                                            {unsavedCategories.map(cat => (
                                                <Link
                                                    key={cat}
                                                    href={`/stores/${storeFrequency[0]?.[0] || "mubarak-shop"}/products/${nameToSlug(cat)}`}
                                                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-gray-900 hover:text-gray-900 hover:bg-gray-50 transition-all"
                                                >
                                                    {cat}
                                                    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            )}

                            {/* Favourite stores */}
                            {storeFrequency.length > 0 && (
                                <FadeIn>
                                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                        <div className="px-6 py-4 border-b border-gray-50">
                                            <h2 className="font-bold text-gray-900">Your Stores</h2>
                                        </div>
                                        <div className="divide-y divide-gray-50">
                                            {storeFrequency.map(([storeId, { name, count }]) => (
                                                <Link
                                                    key={storeId}
                                                    href={`/stores/${storeId}`}
                                                    className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
                                                            {name[0]}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900 group-hover:text-primary transition-colors">{name}</p>
                                                            <p className="text-xs text-gray-400">{count} item{count !== 1 ? "s" : ""} saved</p>
                                                        </div>
                                                    </div>
                                                    <svg className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
