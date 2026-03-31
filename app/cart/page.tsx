"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../components/CartContext";
import { FadeIn } from "../components/MotionComponents";

export default function CartPage() {
    const router = useRouter();
    const { cartItems, isLoggedIn, loading, user, removeFromCart, clearCart, checkoutCart } = useCart();
    const [qrOpen, setQrOpen] = useState(false);
    const [checkingOut, setCheckingOut] = useState(false);
    const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);
    const [checkoutStatus, setCheckoutStatus] = useState<"success" | "error" | null>(null);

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

    const cartTotal = cartItems.reduce((sum, item) => sum + Number(item.price ?? 500), 0);
    const payableAmount = Math.max(cartTotal, 1);
    const storeCount = Object.keys(groupedByStore).length;
    const upiLink = `upi://pay?pa=test@upi&pn=Kanhangad%20Fashion%20Test&am=${payableAmount.toFixed(2)}&cu=INR&tn=KHD%20Fashion%20Test%20Purchase`;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(upiLink)}`;

    const finalizeCheckout = async () => {
        setCheckingOut(true);
        setCheckoutMessage(null);
        setCheckoutStatus(null);

        const result = await checkoutCart();

        if (result.ok) {
            const paid = Number(result.totalAmount ?? cartTotal);
            setCheckoutStatus("success");
            setCheckoutMessage(`Payment successful. ${result.purchasedCount || 0} ${result.purchasedCount === 1 ? "item" : "items"} bought. Total paid: ₹${paid.toLocaleString()}.`);
            setQrOpen(false);
        } else {
            setCheckoutStatus("error");
            setCheckoutMessage(result.message || "Checkout failed. Please try again.");
        }

        setCheckingOut(false);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gradient-to-b from-[#f6f5f1] via-[#fbfaf8] to-[#f1efea] pt-16 md:pt-20">
                {/* Header */}
                <section className="bg-white/90 backdrop-blur border-b border-[#e9e3d8] py-9 md:py-12">
                    <div className="w-full px-4 md:px-8 xl:px-12 2xl:px-16">
                        <FadeIn>
                            <div className="flex items-start sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-[11px] uppercase tracking-[0.3em] text-[#857561] mb-2">Saved Selections</p>
                                    <h1 className="text-3xl md:text-5xl font-bold font-heading text-[#1f1a14]">My Cart</h1>
                                    <p className="text-sm text-[#8a7c6c] mt-1.5">
                                        {user?.name} · {cartItems.length} {cartItems.length === 1 ? "item" : "items"} saved
                                    </p>
                                </div>
                                {cartItems.length > 0 && (
                                    <div className="flex flex-wrap items-center justify-end gap-2">
                                        <button
                                            onClick={() => setQrOpen(true)}
                                            className="flex-shrink-0 text-sm text-white bg-gray-900 hover:bg-gray-800 font-semibold border border-gray-900 px-4 py-2 rounded-full transition-colors"
                                        >
                                            Buy Now
                                        </button>
                                        <button
                                            onClick={() => clearCart()}
                                            className="flex-shrink-0 text-sm text-red-500 hover:text-red-700 font-medium border border-red-200 hover:border-red-400 px-4 py-2 rounded-full transition-colors"
                                        >
                                            Clear All
                                        </button>
                                    </div>
                                )}
                            </div>
                            {checkoutMessage && checkoutStatus && (
                                <div
                                    className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${
                                        checkoutStatus === "success"
                                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                            : "border-red-200 bg-red-50 text-red-800"
                                    }`}
                                >
                                    {checkoutMessage}
                                </div>
                            )}

                            {cartItems.length > 0 && (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                                    <div className="rounded-xl border border-[#e7dfd2] bg-[#faf7f2] px-4 py-3">
                                        <p className="text-xs uppercase tracking-wider text-[#8d7e6d]">Items</p>
                                        <p className="text-2xl font-bold text-[#1d1812] mt-1">{cartItems.length}</p>
                                    </div>
                                    <div className="rounded-xl border border-[#e7dfd2] bg-[#faf7f2] px-4 py-3">
                                        <p className="text-xs uppercase tracking-wider text-[#8d7e6d]">Stores</p>
                                        <p className="text-2xl font-bold text-[#1d1812] mt-1">{storeCount}</p>
                                    </div>
                                    <div className="rounded-xl border border-[#e7dfd2] bg-[#faf7f2] px-4 py-3">
                                        <p className="text-xs uppercase tracking-wider text-[#8d7e6d]">Avg Item</p>
                                        <p className="text-2xl font-bold text-[#1d1812] mt-1">₹{Math.round(payableAmount / Math.max(cartItems.length, 1)).toLocaleString()}</p>
                                    </div>
                                    <div className="rounded-xl border border-[#dccfbf] bg-[#f2e9dc] px-4 py-3">
                                        <p className="text-xs uppercase tracking-wider text-[#7f6f5c]">Total</p>
                                        <p className="text-2xl font-bold text-[#1d1812] mt-1">₹{payableAmount.toLocaleString()}</p>
                                    </div>
                                </div>
                            )}
                        </FadeIn>
                    </div>
                </section>

                <div className="w-full px-4 md:px-8 xl:px-12 2xl:px-16 py-10 md:py-12">
                    {cartItems.length === 0 ? (
                        <FadeIn>
                            <div className="text-center py-24 border border-[#e5ddd0] rounded-3xl bg-white/85">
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
                        <div className="grid xl:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_390px] gap-8 items-start">
                            <div className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-5 xl:gap-6">
                                    {Object.entries(groupedByStore).map(([storeId, { storeName, items }]) => (
                                <FadeIn key={storeId}>
                                    <div className="bg-white rounded-2xl border border-[#e6dfd4] shadow-sm overflow-hidden h-full">
                                        {/* Store Header */}
                                        <div className="flex items-center justify-between px-6 py-4 border-b border-[#efe8dc] bg-[#f9f6f0]">
                                            <div>
                                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9f907f]">Store</p>
                                                <Link href={`/stores/${storeId}`} className="font-semibold text-[#1e1711] hover:text-primary transition-colors">
                                                    {storeName}
                                                </Link>
                                            </div>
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
                                                    <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-semibold text-[#231c15] text-sm">{item.name}</p>
                                                        <p className="text-xs text-[#938373] mt-0.5 line-clamp-1">{item.occasion}</p>
                                                        <p className="text-sm text-[#1d1812] mt-1 font-bold">₹{Number(item.price ?? 500).toLocaleString()}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-gray-300 hover:text-red-500 transition-colors p-2"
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
                                </div>

                                <FadeIn>
                                    <div className="text-center pt-2">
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

                            <FadeIn>
                                <div className="xl:sticky xl:top-24 bg-white rounded-2xl border border-[#e6dfd4] shadow-sm p-5 md:p-6 space-y-5">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.22em] text-[#8f806e]">Checkout</p>
                                        <h3 className="text-2xl font-bold text-[#1f1812] mt-2">Order Summary</h3>
                                    </div>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex items-center justify-between text-[#6d6154]">
                                            <span>Items</span>
                                            <span className="font-semibold text-[#1d1812]">{cartItems.length}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[#6d6154]">
                                            <span>Stores</span>
                                            <span className="font-semibold text-[#1d1812]">{storeCount}</span>
                                        </div>
                                        <div className="h-px bg-[#ece3d6]" />
                                        <div className="flex items-center justify-between">
                                            <span className="text-[#564c41] font-medium">Estimated Total</span>
                                            <span className="text-xl font-bold text-[#1d1812]">₹{payableAmount.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <p className="text-xs text-[#8f806e]">Test mode: pay via UPI QR, then confirm purchase.</p>

                                    <button
                                        onClick={() => setQrOpen(true)}
                                        className="w-full inline-flex items-center justify-center bg-gray-900 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                                    >
                                        Buy with UPI QR
                                    </button>
                                    <button
                                        onClick={() => clearCart()}
                                        className="w-full inline-flex items-center justify-center text-red-600 border border-red-200 hover:bg-red-600 hover:text-white hover:border-red-600 px-6 py-3 rounded-xl font-semibold transition-colors"
                                    >
                                        Clear Entire Cart
                                    </button>
                                </div>
                            </FadeIn>
                        </div>
                    )}
                </div>

                {/* UPI QR Modal */}
                {qrOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4">
                        <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-2xl p-5 md:p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-500">Test Checkout</p>
                                    <h3 className="text-xl font-bold text-gray-900 mt-1">Scan QR to Pay</h3>
                                </div>
                                <button
                                    onClick={() => setQrOpen(false)}
                                    className="text-gray-400 hover:text-gray-700"
                                    aria-label="Close"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="mt-4 rounded-xl border border-gray-200 p-4 bg-gray-50">
                                <div className="relative w-full max-w-[280px] aspect-square mx-auto overflow-hidden rounded-lg bg-white">
                                    <Image src={qrImageUrl} alt="UPI test QR" fill className="object-contain" unoptimized />
                                </div>
                                <p className="text-xs text-gray-500 text-center mt-3">
                                    Amount for test: ₹{payableAmount.toLocaleString()}. This opens your UPI app in test flow.
                                </p>
                            </div>

                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <a
                                    href={upiLink}
                                    className="inline-flex items-center justify-center text-sm font-semibold border border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg hover:border-gray-500 hover:text-gray-900 transition-colors"
                                >
                                    Open UPI App
                                </a>
                                <button
                                    onClick={finalizeCheckout}
                                    disabled={checkingOut}
                                    className="inline-flex items-center justify-center text-sm font-semibold bg-emerald-600 text-white px-4 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-60"
                                >
                                    {checkingOut ? "Processing..." : "I Paid, Complete Order"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
