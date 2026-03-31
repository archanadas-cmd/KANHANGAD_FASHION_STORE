"use client";

import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { FadeIn } from "../../components/MotionComponents";
import WhatsAppIcon from "../../components/icons/WhatsAppIcon";
import { motion } from "framer-motion";

interface StoreData {
    id: string;
    name: string;
    category: string;
    subcategory: string;
    description: string;
    tagline: string;
    location: string;
    image: string;
    whatsapp: string;
}

export default function StoreDetailPage() {
    const params = useParams();
    const storeId = params.id as string;

    const [storeData, setStoreData] = useState<StoreData | null>(null);
    const [storeNotFound, setStoreNotFound] = useState(false);
    // Products from MongoDB
    const [allProducts, setAllProducts] = useState<{ id: string; name: string; image: string; available: boolean; featured?: boolean; subcategory?: string; price?: number; occasion?: string }[]>([]);

    useEffect(() => {
        if (!storeId) return;
        fetch(`/api/stores/${storeId}`)
            .then(r => {
                if (r.status === 404) { setStoreNotFound(true); return null; }
                return r.json();
            })
            .then(data => { if (data?.store) setStoreData(data.store); })
            .catch(() => setStoreNotFound(true));
        fetch(`/api/products?storeId=${storeId}`)
            .then(r => r.json())
            .then(data => setAllProducts(data.products || []));
    }, [storeId]);

    // If store not found, show error
    if (storeNotFound) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Store Not Found</h1>
                        <p className="text-gray-600 mb-8">The store you&apos;re looking for doesn&apos;t exist.</p>
                        <Link href="/stores" className="bg-primary text-white px-6 py-3 rounded-full">
                            Back to Stores
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    // Loading state
    if (!storeData && !storeNotFound) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
                </main>
                <Footer />
            </>
        );
    }

    // Group by subcategory (or name if subcategory is empty) → one card per category
    const categoryMap = new Map<string, { id: string; name: string; image: string; available: boolean; count: number }>();
    allProducts.forEach(product => {
        const key = (product as any).subcategory || product.name;
        if (!categoryMap.has(key)) {
            categoryMap.set(key, {
                id: product.id,
                name: key,
                image: product.image,
                available: product.available,
                count: 1,
            });
        } else {
            categoryMap.get(key)!.count += 1;
        }
    });
    const products = Array.from(categoryMap.values());
    const featuredProducts = allProducts.filter((p) => p.featured && p.available).slice(0, 6);
    const fallbackProducts = allProducts.filter((p) => p.available).slice(0, 6);
    const hasFeatured = featuredProducts.length > 0;
    const spotlightProducts = hasFeatured ? featuredProducts : fallbackProducts;

    // How to shop steps
    const shopSteps = [
        {
            number: "01",
            title: "Browse Styles Online",
            description: "Explore our collection and find pieces that match your style.",
        },
        {
            number: "02",
            title: "Reserve on WhatsApp",
            description: "Send us a message to reserve your favorites before visiting.",
        },
        {
            number: "03",
            title: "Visit & Try",
            description: "Come to the store, try on your picks, and complete your purchase.",
        },
    ];
    const whatsappLink = `https://wa.me/${storeData.whatsapp.replace('+', '')}?text=Hi! I'm interested in browsing your collection at ${storeData.name}.`;

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white">
                {/* Store Hero Section */}
                <section className="relative h-[70vh] md:h-[80vh] flex items-end overflow-hidden">
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${storeData.image}')` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10 container mx-auto px-4 pb-16 md:pb-24">
                        <FadeIn>
                            <div className="max-w-2xl">
                                <p className="text-gray-300 text-sm md:text-base tracking-widest uppercase mb-3">
                                    {storeData.subcategory}
                                </p>
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-heading mb-4">
                                    {storeData.name}
                                </h1>
                                <p className="text-lg md:text-xl text-gray-200 italic mb-8 font-light">
                                    &quot;{storeData.tagline}&quot;
                                </p>
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-100 transition-colors duration-300"
                                >
                                    <WhatsAppIcon className="w-6 h-6 text-green-600" />
                                    Reserve via WhatsApp
                                </a>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Breadcrumb */}
                    <div className="absolute top-24 left-0 right-0 z-10">
                        <div className="container mx-auto px-4">
                            <FadeIn direction="down">
                                <nav className="flex items-center gap-2 text-sm text-gray-300">
                                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                                    <span>/</span>
                                    <Link href="/stores" className="hover:text-white transition-colors">Stores</Link>
                                    <span>/</span>
                                    <span className="text-white">{storeData.name}</span>
                                </nav>
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* Featured Products Section */}
                <section className="py-20 md:py-28 bg-gray-50 border-y border-gray-100">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
                                <div>
                                    <p className="text-[11px] uppercase tracking-[0.25em] text-gray-400 mb-3">Store Highlights</p>
                                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
                                        {hasFeatured ? "Featured Products" : "Popular Picks"}
                                    </h2>
                                    <p className="text-gray-600 mt-3 max-w-2xl">
                                        {hasFeatured
                                            ? `Handpicked styles from ${storeData.name}. Explore the standout pieces customers love most.`
                                            : `Top available styles from ${storeData.name}. Mark products as featured in store admin to control this section.`}
                                    </p>
                                </div>
                                <Link
                                    href={`/shop/${encodeURIComponent(storeData.category)}`}
                                    className="inline-flex items-center text-sm font-medium text-gray-800 hover:text-black border-b border-gray-300 hover:border-gray-900 pb-1"
                                >
                                    Browse More from This Category →
                                </Link>
                            </div>
                        </FadeIn>

                        {spotlightProducts.length === 0 ? (
                            <FadeIn>
                                <div className="text-center py-12 border border-gray-200 rounded-2xl bg-white">
                                    <p className="text-gray-500">No products available for this store yet.</p>
                                </div>
                            </FadeIn>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
                                {spotlightProducts.map((product, idx) => {
                                    const targetSlug = (product.subcategory || product.name).toLowerCase().replace(/\s+/g, "-");
                                    return (
                                        <motion.div
                                            key={product.id}
                                            initial={{ opacity: 0, y: 24 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.25 }}
                                            transition={{ duration: 0.5, delay: idx * 0.06 }}
                                        >
                                            <Link
                                                href={`/stores/${storeData.id}/products/${targetSlug}`}
                                                className="group block"
                                            >
                                                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100 mb-3">
                                                    <Image
                                                        src={product.image}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                                                    <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider font-semibold text-white bg-black/55 border border-white/30 rounded-full px-2.5 py-1">
                                                        {hasFeatured ? "Featured" : "Popular"}
                                                    </span>
                                                    {product.price && product.price > 0 && (
                                                        <span className="absolute bottom-3 left-3 text-white text-sm font-semibold">
                                                            ₹{product.price.toLocaleString()}
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-sm md:text-base font-semibold text-gray-900 truncate">{product.name}</h3>
                                                {product.occasion && (
                                                    <p className="text-xs text-gray-500 mt-0.5 truncate">{product.occasion}</p>
                                                )}
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>

                {/* About the Store Section */}
                <section className="py-20 md:py-28 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="max-w-3xl mx-auto text-center">
                                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-8">
                                    About the Store
                                </h2>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                    {storeData.description}
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Available Styles / Products Section */}
                <section className="py-20 md:py-28 bg-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
                                    Shop by Category
                                </h2>
                                <p className="text-gray-600 max-w-xl mx-auto">
                                    Browse our curated collection. Click a category to see all available styles, filter by occasion, and add to cart.
                                </p>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                            {products.map((product, index) => (
                                <FadeIn key={product.id} delay={index * 0.05}>
                                    <Link
                                        href={`/stores/${storeData.id}/products/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
                                        className="group block"
                                    >
                                        {/* Product Image */}
                                        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 mb-4">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                            />
                                            {/* Item count badge */}
                                            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                                                {product.count} {product.count === 1 ? "style" : "styles"}
                                            </div>
                                            {/* Overlay on hover */}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                                            {/* Browse button on hover */}
                                            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                                <div className="block w-full text-center bg-white text-gray-900 py-3 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors">
                                                    Browse {product.name}
                                                </div>
                                            </div>
                                        </div>
                                        {/* Product Info */}
                                        <h3 className="text-lg font-medium text-gray-900 mb-1">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            {product.count} {product.count === 1 ? "style" : "styles"} available
                                        </p>
                                    </Link>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How to Shop Section */}
                <section className="py-20 md:py-28 bg-gray-900 text-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                                    How to Shop from {storeData.name}
                                </h2>
                                <p className="text-gray-400 max-w-xl mx-auto">
                                    A simple, hassle-free way to shop local fashion.
                                </p>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
                            {shopSteps.map((step, index) => (
                                <FadeIn key={index} delay={index * 0.1}>
                                    <div className="text-center">
                                        <div className="text-5xl md:text-6xl font-heading font-bold text-gray-700 mb-4">
                                            {step.number}
                                        </div>
                                        <h3 className="text-xl font-semibold mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-400">
                                            {step.description}
                                        </p>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Store Info Section */}
                <section className="py-20 md:py-28 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <FadeIn>
                                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 text-center mb-12">
                                    Store Information
                                </h2>
                            </FadeIn>

                            <FadeIn delay={0.1}>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                                    {/* Location */}
                                    <div className="p-8 bg-white border border-gray-100 rounded-xl shadow-sm">
                                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">Location</h3>
                                        <p className="text-lg font-medium text-gray-900">{storeData.location}</p>
                                    </div>

                                    {/* Shopping Type */}
                                    <div className="p-8 bg-white border border-gray-100 rounded-xl shadow-sm">
                                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">Shopping</h3>
                                        <p className="text-lg font-medium text-gray-900">Try before you buy</p>
                                    </div>

                                    {/* Payment */}
                                    <div className="p-8 bg-white border border-gray-100 rounded-xl shadow-sm">
                                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                                            <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">Payment</h3>
                                        <p className="text-lg font-medium text-gray-900">In-store only</p>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="py-24 md:py-32 bg-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="max-w-2xl mx-auto text-center">
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
                                    Like what you see?
                                </h2>
                                <p className="text-xl text-gray-600 mb-10">
                                    Reserve your style before visiting.
                                </p>
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-5 rounded-xl text-lg font-medium hover:bg-gray-800 transition-colors duration-300"
                                >
                                    <WhatsAppIcon className="w-6 h-6" />
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </FadeIn>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
