"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { FadeIn } from "../../components/MotionComponents";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Dress types available for women's fashion
const dressTypes = [
    {
        id: "saree",
        name: "Sarees",
        description: "Traditional and modern sarees for all occasions",
        image: "/images/main.jpeg",
        stores: ["mubarak-shop", "shobika-weddings"]
    },
    {
        id: "churidar",
        name: "Churidars",
        description: "Comfortable and stylish churidar sets",
        image: "/images/image_1.jpg",
        stores: ["mubarak-shop"]
    },
    {
        id: "tshirt",
        name: "T-Shirts",
        description: "Casual and trendy t-shirts for everyday wear",
        image: "/images/tshirt3.jpeg",
        stores: ["trends"]
    },
    {
        id: "kurti",
        name: "Kurtis",
        description: "Elegant kurtis and tunics",
        image: "/images/image_3.jpg",
        stores: ["mubarak-shop"]
    },
    {
        id: "dress",
        name: "Dresses",
        description: "Western and fusion dresses",
        image: "/images/dresses.jpeg",
        stores: ["trends"]
    },
    {
        id: "lehenga",
        name: "Lehengas",
        description: "Traditional bridal and festive lehengas",
        image: "/images/image_5.jpg",
        stores: ["shobika-weddings"]
    }
];

export default function WomensFashionPage() {
    const router = useRouter();
    const [selectedType, setSelectedType] = useState<string | null>(null);

    const handleDressTypeClick = (dressType: typeof dressTypes[0]) => {
        setSelectedType(dressType.id);
        // Navigate to shop page with women's fashion category and subcategory filter
        router.push(`/shop/women's%20fashion?type=${dressType.id}`);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="relative bg-cover bg-center py-24 md:py-32" style={{ backgroundImage: "url('/images/topp.jpeg')" }}>
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="container mx-auto px-4 relative">
                        <FadeIn>
                            <div className="max-w-3xl mx-auto text-center">
                                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-heading">
                                    Women&apos;s Fashion
                                </h1>
                                <p className="text-lg md:text-xl text-gray-200 mb-8">
                                    Choose your preferred dress type and discover stores that offer them
                                </p>
                                <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    Kanhangad&apos;s finest women&apos;s fashion collection
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Dress Types Grid */}
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
                                    Choose Your Style
                                </h2>
                                <p className="text-gray-600 max-w-2xl mx-auto">
                                    Select the type of clothing you&apos;re looking for, and we&apos;ll show you stores that carry them
                                </p>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {dressTypes.map((dressType, index) => (
                                <DressTypeCard
                                    key={dressType.id}
                                    dressType={dressType}
                                    index={index}
                                    onClick={() => handleDressTypeClick(dressType)}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Back to Collections */}
                <section className="bg-gray-50 py-16">
                    <div className="container mx-auto px-4 text-center">
                        <button
                            onClick={() => router.push('/collections')}
                            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-all duration-300"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Back to Collections
                        </button>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

// Dress Type Card Component
function DressTypeCard({ dressType, index, onClick }: {
    dressType: typeof dressTypes[0];
    index: number;
    onClick: () => void;
}) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <FadeIn delay={index * 0.1}>
            <div
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:scale-105"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={onClick}
            >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={dressType.image}
                        alt={dressType.name}
                        fill
                        className={`object-cover transition-all duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Store Count Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                        {dressType.stores.length} store{dressType.stores.length !== 1 ? 's' : ''}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{dressType.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{dressType.description}</p>

                    {/* Available Stores Preview */}
                    <div className="flex flex-wrap gap-1">
                        {dressType.stores.slice(0, 2).map((storeId) => (
                            <span
                                key={storeId}
                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                            >
                                {storeId === 'mubarak-shop' ? 'Mubarak Shop' :
                                 storeId === 'shobika-weddings' ? 'Shobika Weddings' :
                                 storeId === 'trends' ? 'Trends' : storeId}
                            </span>
                        ))}
                        {dressType.stores.length > 2 && (
                            <span className="text-gray-500 text-xs px-2 py-1">
                                +{dressType.stores.length - 2} more
                            </span>
                        )}
                    </div>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`} />
            </div>
        </FadeIn>
    );
}
