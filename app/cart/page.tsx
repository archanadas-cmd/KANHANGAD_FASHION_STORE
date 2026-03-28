"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../components/CartContext";
import { FadeIn } from "../components/MotionComponents";

export default function CartPage() {
    const router = useRouter();
    const { cartItems, isLoggedIn, loading, user, removeFromCart, clearCart, logout } = useCart();

    useEffect(() => {
        if (!loading && !isLoggedIn) {
            router.replace("/login?redirect=/cart");
        }
    }, [loading, isLoggedIn, router]);

    if (loading) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-white flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-10 h-10 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-gray-500 text-sm">Loading cart…</p>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const groupedByStore = cartItems.reduce((acc, item) => {
        if (!acc[item.storeId]) acc[item.storeId] = { storeName: item.storeName, items: [] };
        acc[item.storeId].items.push(item);
        return acc;
    }, {} as Record<string, { storeName: string; items: typeof cartItems }>);

    const whatsappForStore = (storeId: string, storeName: string, items: typeof cartItems) => {
        const list = items.map(i => `• ${i.name}`).join("\n");
        const msg = encodeURIComponent(`Hi! I'm interested in the following items from ${storeName}:\n${list}\n\nCould you please check availability?`);
        return `https://wa.me/?text=${msg}`;
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 pt-16 md:pt-20">
                {/* Header */}
                <section className="bg-white border-b border-gray-100 py-8 md:py-12">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="flex items-start sm:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-bold font-heading text-gray-900">My Cart</h1>
                                    <p className="text-sm text-gray-400 mt-1">
                                        {user?.name} · {cartItems.length} {cartItems.length === 1 ? "item" : "items"} saved
                                    </p>
                                </div>
                                {cartItems.length > 0 && (
                                    <button
                                        onClick={() => clearCart()}
                                        className="flex-shrink-0 text-sm text-red-500 hover:text-red-700 font-medium border border-red-200 hover:border-red-400 px-4 py-2 rounded-full transition-colors"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>
                        </FadeIn>
                    </div>
                </section>

                <div className="container mx-auto px-4 py-10 md:py-14">
                    {cartItems.length === 0 ? (
                        <FadeIn>
                            <div className="text-center py-20">
                                <div className="text-7xl mb-6">🛍️</div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
                                <p className="text-gray-500 mb-8">Browse stores and add items you love.</p>
                                <Link
                                    href="/stores"
                                    className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-primary transition-colors"
                                >
                                    Browse Stores
                                </Link>
                            </div>
                        </FadeIn>
                    ) : (
                        <div className="max-w-3xl mx-auto space-y-8">
                            {Object.entries(groupedByStore).map(([storeId, { storeName, items }]) => (
                                <FadeIn key={storeId}>
                                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                        {/* Store Header */}
                                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50 bg-gray-50/50">
                                            <Link href={`/stores/${storeId}`} className="font-semibold text-gray-900 hover:text-primary transition-colors">
                                                {storeName}
                                            </Link>
                                            <a
                                                href={whatsappForStore(storeId, storeName, items)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-green-700 transition-colors"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                                </svg>
                                                Reserve via WhatsApp
                                            </a>
                                        </div>

                                        {/* Items */}
                                        <div className="divide-y divide-gray-50">
                                            {items.map(item => (
                                                <div key={item.id} className="flex items-center gap-4 px-6 py-4">
                                                    <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                                                        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{item.occasion}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-gray-300 hover:text-red-500 transition-colors p-1"
                                                        title="Remove"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}

                            {/* Continue Shopping */}
                            <FadeIn>
                                <div className="text-center pt-4">
                                    <Link
                                        href="/stores"
                                        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors border border-gray-200 px-6 py-3 rounded-full hover:border-gray-400"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                                        </svg>
                                        Continue Shopping
                                    </Link>
                                </div>
                            </FadeIn>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
