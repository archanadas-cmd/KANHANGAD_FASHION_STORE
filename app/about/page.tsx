"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Store3DCard } from "../components/3D/3DCards";
import { useRouter } from "next/navigation";
import storesData from "@/data/stores.json";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/MotionComponents";

export default function AboutPage() {
    const router = useRouter();

    const howItWorks = [
        {
            number: "01",
            title: "Browse Online",
            description: "Explore collections from Kanhangad's local stores, all in one place.",
            icon: "\uD83D\uDD0D",
        },
        {
            number: "02",
            title: "Reserve on WhatsApp",
            description: "Found something you like? Reserve it instantly via WhatsApp.",
            icon: "\uD83D\uDCAC",
        },
        {
            number: "03",
            title: "Try in Store",
            description: "Visit the store, try on your picks, and complete your purchase.",
            icon: "\uD83D\uDECD\uFE0F",
        },
    ];

    const benefits = [
        {
            title: "Support Local",
            description: "Every purchase supports Kanhangad's local businesses and community.",
            icon: "\u2764\uFE0F",
        },
        {
            title: "Try Before You Buy",
            description: "No online shopping risks. See, feel, and try everything in person.",
            icon: "\u2728",
        },
        {
            title: "Personal Service",
            description: "Get expert styling advice and personalized attention at each store.",
            icon: "\uD83D\uDC54",
        },
        {
            title: "Instant Gratification",
            description: "No waiting for delivery. Take your favorites home the same day.",
            icon: "\u26A1",
        },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <div className="max-w-4xl mx-auto text-center">
                                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-heading">
                                    About Kasaragod Fashion
                                </h1>
                                <p className="text-xl md:text-2xl text-gray-600 italic mb-4">
                                    &apos;Connecting you with local fashion&apos;
                                </p>
                                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                    We&apos;re a platform that brings together Kanhangad&apos;s finest local clothing stores,
                                    making it easy to discover, reserve, and shop for fashion in your community.
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Our Story */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <FadeIn>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center font-heading">
                                    Our Story
                                </h2>
                            </FadeIn>
                            <FadeIn delay={0.1}>
                                <div className="prose prose-lg max-w-none text-gray-600">
                                    <p className="text-lg leading-relaxed mb-6">
                                        Kasaragod Fashion was born from a simple idea: what if discovering local fashion
                                        was as easy as browsing online, but with all the benefits of shopping in person?
                                    </p>
                                    <p className="text-lg leading-relaxed mb-6">
                                        We noticed that while our local stores offer incredible collections and personalized
                                        service, it wasn&apos;t always easy to know what each store had to offer. At the same time,
                                        online shopping lacked the tactile experience and immediate satisfaction of in-store purchases.
                                    </p>
                                    <p className="text-lg leading-relaxed">
                                        So we created a platform that bridges the gap—showcasing local stores online while
                                        encouraging in-person visits. It&apos;s the best of both worlds: digital convenience meets
                                        local community.
                                    </p>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-16 md:py-24 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center font-heading">
                                How It Works
                            </h2>
                        </FadeIn>
                        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {howItWorks.map((step) => (
                                <StaggerItem key={step.number}>
                                    <div
                                        className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                                    >
                                        <div className="text-5xl mb-4">{step.icon}</div>
                                        <div className="text-4xl font-bold text-gray-200 mb-2">{step.number}</div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                                        <p className="text-gray-600">{step.description}</p>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>

                {/* Why Shop Local */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center font-heading">
                                Why Shop Local?
                            </h2>
                        </FadeIn>
                        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            {benefits.map((benefit) => (
                                <StaggerItem key={benefit.title}>
                                    <div
                                        className="text-center p-6 rounded-lg hover:bg-gray-50 transition-all duration-300"
                                    >
                                        <div className="text-4xl mb-4">{benefit.icon}</div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                                        <p className="text-gray-600 text-sm">{benefit.description}</p>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>

                {/* Featured Stores */}
                <section className="py-16 md:py-24 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center font-heading">
                                Our Partner Stores
                            </h2>
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                                Meet the local businesses that make Kanhangad&apos;s fashion scene vibrant
                            </p>
                        </FadeIn>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                            {storesData.map((store) => (
                                <Store3DCard
                                    key={store.id}
                                    store={{
                                        id: store.id,
                                        name: store.name,
                                        description: store.description,
                                        image: store.image,
                                        location: store.location,
                                    }}
                                    onClick={() => router.push(`/stores/${store.id}`)}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gray-900 text-white py-16 md:py-20">
                    <div className="container mx-auto px-4 text-center">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                                Ready to Discover Local Fashion?
                            </h2>
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                                Start browsing collections from Kanhangad&apos;s best stores today
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => router.push('/stores')}
                                    className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                    Browse Stores
                                </button>
                                <button
                                    onClick={() => router.push('/collections')}
                                    className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-gray-900 transition-all duration-300"
                                >
                                    View Collections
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
