"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import productsData from "@/data/products.json";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/MotionComponents";

export default function CollectionsPage() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Extract unique categories from products
    const categories = ["All", ...new Set(productsData.map(p => p.category))];

    // Group products by category and count stores
    const categoryData = categories.slice(1).map(category => {
        const categoryProducts = productsData.filter(p => p.category === category);
        const uniqueStores = new Set(categoryProducts.map(p => p.storeId));
        const sampleProduct = categoryProducts[0];

        return {
            name: category,
            storeCount: uniqueStores.size,
            image: sampleProduct.image,
            stores: Array.from(uniqueStores),
        };
    });

    const filteredCategories = selectedCategory === "All"
        ? categoryData
        : categoryData.filter(c => c.name === selectedCategory);

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="max-w-3xl mx-auto text-center">
                                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 font-heading">
                                    Browse Collections
                                </h1>
                                <p className="text-lg md:text-xl text-gray-600 mb-8">
                                    Explore fashion categories from Kanhangad&apos;s finest local stores
                                </p>
                            </div>
                        </FadeIn>

                        {/* Category Filter */}
                        <FadeIn delay={0.1}>
                            <div className="flex flex-wrap justify-center gap-3 mt-8">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category
                                                ? "bg-gray-900 text-white shadow-lg scale-105"
                                                : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Collections Grid */}
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCategories.map((category) => (
                                <StaggerItem key={category.name}>
                                    <CategoryCard
                                        category={category}
                                        onClick={() => {
                                            // Navigate to women's fashion selection page for women's fashion
                                            if (category.name === "Women's Fashion") {
                                                router.push('/collections/womens-fashion');
                                            } else {
                                                // Navigate to shop page for other categories
                                                router.push(`/shop/${encodeURIComponent(category.name.toLowerCase())}`);
                                            }
                                        }}
                                    />
                                </StaggerItem>
                            ))}
                        </StaggerContainer>

                        {filteredCategories.length === 0 && (
                            <div className="text-center py-16">
                                <p className="text-gray-500 text-lg">No collections found in this category.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gray-900 text-white py-16 md:py-20">
                    <div className="container mx-auto px-4 text-center">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                                Can&apos;t Find What You&apos;re Looking For?
                            </h2>
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                                Visit our local stores directly or reach out via WhatsApp for personalized recommendations
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => router.push('/stores')}
                                    className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                    View All Stores
                                </button>
                                <button
                                    onClick={() => router.push('/contact')}
                                    className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-gray-900 transition-all duration-300"
                                >
                                    Contact Us
                                </button>
                            </div>
                        </FadeIn>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

// Category Card Component with 3D Effect
function CategoryCard({ category, onClick }: {
    category: { name: string; storeCount: number; image: string; stores: string[] };
    onClick: () => void;
}) {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const tiltX = ((y - centerY) / centerY) * -8;
        const tiltY = ((x - centerX) / centerX) * 8;

        setTilt({ x: tiltX, y: tiltY });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
    };

    return (
        <div
            className="relative group perspective-1000 cursor-pointer"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            <div
                className="relative bg-white overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                style={{
                    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isHovered ? "translateZ(20px)" : "translateZ(0)"
                        }`,
                    transition: "transform 0.1s ease-out",
                }}
            >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className={`object-cover transition-all duration-700 ${isHovered ? "scale-110" : "scale-100"
                            }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Store Count Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <p className="text-sm font-medium text-gray-900">
                            {category.storeCount} {category.storeCount === 1 ? 'Store' : 'Stores'}
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">
                        Available at {category.storeCount} local {category.storeCount === 1 ? 'store' : 'stores'}
                    </p>
                    <button className="text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                        View Stores
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Shine effect */}
                <div
                    className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 ${isHovered ? "translate-x-full" : "-translate-x-full"
                        }`}
                    style={{ pointerEvents: "none" }}
                />
            </div>

            {/* 3D Shadow */}
            <div
                className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-12 bg-gray-900/20 blur-2xl transition-all duration-500 rounded-full ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
            />
        </div>
    );
}
