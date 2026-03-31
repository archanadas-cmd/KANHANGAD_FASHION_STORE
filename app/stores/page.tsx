"use client";

import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import Image from "next/image";
import { Store3DCard } from "../components/3D/3DCards";
import { useRouter, useSearchParams } from "next/navigation";
import HeroCarousel from "../components/HeroCarousel";
import { useState, useEffect } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/MotionComponents";

interface StoreItem {
    id: string;
    name: string;
    category: string;
    subcategory?: string;
    description: string;
    image: string;
    location: string;
}

// Filter categories
const categories = ["All", "Men's Fashion", "Women's Fashion", "Kids Fashion", "Streetwear", "Unisex"];

// Dress type to store mapping
const dressTypeStores = {
    saree: ["mubarak-shop", "shobika-weddings"],
    churidar: ["mubarak-shop"],
    tshirt: ["trends"],
    kurti: ["mubarak-shop"],
    dress: ["trends"],
    lehenga: ["shobika-weddings"]
};

export default function StoresPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen">
                <HeroCarousel />
                <Suspense>
                    <StoresContent />
                </Suspense>
            </main>
            <Footer />
        </>
    );
}

function StoresContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedDressType, setSelectedDressType] = useState<string | null>(null);
    const [allStores, setAllStores] = useState<StoreItem[]>([]);

    useEffect(() => {
        fetch('/api/stores')
            .then(r => r.json())
            .then(data => setAllStores(data.stores || []))
            .catch(() => {});
    }, []);

    // Handle URL parameters on component mount
    useEffect(() => {
        const category = searchParams.get('category');
        const dressType = searchParams.get('dressType');

        if (category === 'women' && dressType) {
            setSelectedCategory("Women's Fashion");
            setSelectedDressType(dressType);
        }
    }, [searchParams]);

    // Filter stores based on selected category and dress type
    const getFilteredStores = () => {
        let filtered = allStores;

        // First filter by category
        if (selectedCategory === "All") {
            filtered = allStores;
        } else {
            filtered = allStores.filter(store => {
                if (selectedCategory === "Men's Fashion") {
                    return store.category === "Men's Fashion";
                }
                if (selectedCategory === "Women's Fashion") {
                    return store.category === "Unisex" || store.subcategory?.includes("Women's Fashion");
                }
                if (selectedCategory === "Kids Fashion") {
                    return store.category === "Unisex" || store.subcategory?.includes("Kids Fashion");
                }
                if (selectedCategory === "Streetwear") {
                    return store.subcategory?.includes("Streetwear");
                }
                if (selectedCategory === "Unisex") {
                    return store.category === "Unisex";
                }
                return false;
            });
        }

        // Then filter by dress type if selected
        if (selectedDressType && dressTypeStores[selectedDressType as keyof typeof dressTypeStores]) {
            const allowedStoreIds = dressTypeStores[selectedDressType as keyof typeof dressTypeStores];
            filtered = filtered.filter(store => allowedStoreIds.includes(store.id));
        }

        return filtered;
    };

    const stores = getFilteredStores();

    return (
        <>
                {/* Stores Grid Section */}
                <section className="section-padding bg-gray-50">
                    <div className="container mx-auto px-4">
                        {/* Section Header */}
                        <FadeIn>
                            <div className="text-center mb-12">
                                <p className="text-primary font-script text-2xl mb-2">Featured</p>
                                <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
                                    {selectedDressType
                                        ? `${selectedDressType.charAt(0).toUpperCase() + selectedDressType.slice(1).replace('-', ' ')} Stores`
                                        : selectedCategory === "All"
                                            ? "Stores in Kanhangad"
                                            : `${selectedCategory} Stores`
                                    }
                                </h2>
                                <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                                    {selectedDressType
                                        ? `Stores in Kanhangad that offer ${selectedDressType.replace('-', ' ')}. Browse their collections and contact them directly via WhatsApp.`
                                        : selectedCategory === "All"
                                            ? "Explore our curated selection of local fashion stores. Browse their collections online, and reserve your favorites via WhatsApp."
                                            : `Discover amazing ${selectedCategory.toLowerCase()} stores in Kanhangad. Find the perfect styles for your needs.`
                                    }
                                </p>
                                {selectedDressType && (
                                    <div className="mt-4 inline-flex items-center gap-2 bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-medium">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        Filtered by {selectedDressType.replace('-', ' ')}
                                    </div>
                                )}
                            </div>
                        </FadeIn>

                        {/* Shop by Category Section */}
                        <FadeIn>
                            <div className="mb-16">
                                <h3 className="text-2xl font-bold font-heading text-gray-900 mb-8 text-center">Shop by Category</h3>
                                <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                                    {[
                                        { name: "Men's Fashion", image: "/images/oom.jpeg" },
                                        { name: "Women's Fashion", image: "/images/we.jpeg" },
                                        { name: "Kids Fashion", image: "/images/kids.jpeg" },
                                    ].map((category) => (
                                        <StaggerItem key={category.name}>
                                            <Link
                                                href={`/shop/${category.name.toLowerCase()}`}
                                                className="group relative h-40 md:h-60 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 block"
                                            >
                                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                                                <Image
                                                    src={category.image}
                                                    alt={category.name}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className={`object-cover group-hover:scale-110 transition-transform duration-700 ${
                                                        category.name === "Women's Fashion" ? "object-center" : ""
                                                    }`}
                                                />
                                                <div className="absolute inset-0 z-20 flex items-center justify-center">
                                                    <span className="text-white font-bold text-xl md:text-2xl tracking-wider border-b-2 border-transparent group-hover:border-white transition-all duration-300">
                                                        {category.name}
                                                    </span>
                                                </div>
                                            </Link>
                                        </StaggerItem>
                                    ))}
                                </StaggerContainer>
                            </div>
                        </FadeIn>

                        {/* Category Filter */}
                        <FadeIn delay={0.1}>
                            <div className="flex flex-wrap justify-center gap-3 mb-12">
                                {categories.map((category, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            setSelectedCategory(category);
                                            setSelectedDressType(null);
                                            // Clear URL parameters
                                            router.replace('/stores');
                                        }}
                                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                                            selectedCategory === category && !selectedDressType
                                            ? "bg-primary text-white shadow-lg shadow-primary/30"
                                            : "bg-white text-gray-600 hover:bg-primary hover:text-white border border-gray-200 hover:border-primary"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </FadeIn>

                        {/* Clear Dress Type Filter */}
                        {selectedDressType && (
                            <FadeIn>
                                <div className="text-center mb-8">
                                    <button
                                        onClick={() => {
                                            setSelectedDressType(null);
                                            router.replace('/stores?category=women');
                                        }}
                                        className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-all duration-300"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        Clear {selectedDressType.replace('-', ' ')} filter
                                    </button>
                                </div>
                            </FadeIn>
                        )}

                        {/* Stores Grid */}
                        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {stores.map((store) => (
                                <StaggerItem key={store.id}>
                                    <Store3DCard
                                        store={{
                                            id: store.id,
                                            name: store.name,
                                            description: store.description,
                                            image: store.image,
                                            location: store.location,
                                        }}
                                        onClick={() => router.push(`/stores/${store.id}`)}
                                    />
                                </StaggerItem>
                            ))}
                        </StaggerContainer>

                        {/* Load More / CTA Section */}
                        <FadeIn>
                            <div className="text-center mt-16">
                                <p className="text-gray-600 mb-4">
                                    Want to list your store on Kasaragod Fashion?
                                </p>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-full font-medium hover:bg-primary transition-colors duration-300"
                                >
                                    <span>Partner With Us</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="section-padding bg-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="text-center mb-12">
                                <p className="text-primary font-script text-2xl mb-2">Simple Process</p>
                                <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
                                    How It Works
                                </h2>
                            </div>
                        </FadeIn>

                        <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            {[
                                {
                                    step: "01",
                                    title: "Browse Stores",
                                    description: "Explore our curated collection of local fashion stores and their unique offerings.",
                                    icon: (
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    ),
                                },
                                {
                                    step: "02",
                                    title: "Reserve via WhatsApp",
                                    description: "Found something you like? Reserve it instantly through WhatsApp.",
                                    icon: (
                                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    ),
                                },
                                {
                                    step: "03",
                                    title: "Visit & Try",
                                    description: "Visit the store, try on your reserved items, and complete your purchase.",
                                    icon: (
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    ),
                                },
                            ].map((item, index) => (
                                <StaggerItem key={index}>
                                    <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                                        <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-6">
                                            {item.icon}
                                            <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white text-sm font-bold rounded-full flex items-center justify-center">
                                                {item.step}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold font-heading text-gray-900 mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {item.description}
                                        </p>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>
        </>
    );
}
