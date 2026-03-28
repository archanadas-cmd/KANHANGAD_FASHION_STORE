"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FadeIn } from "../components/MotionComponents";
import WhatsAppIcon from "../components/icons/WhatsAppIcon";
import storesData from "@/data/stores.json";
import Image from "next/image";

export default function ContactPage() {
    const faqs = [
        {
            question: "How do I reserve an item?",
            answer: "Simply click the 'Reserve via WhatsApp' button on any store page, and send a message with the items you're interested in. The store will confirm availability and hold them for you.",
        },
        {
            question: "Is there a reservation fee?",
            answer: "No! Reservations are completely free. You only pay when you visit the store and decide to purchase.",
        },
        {
            question: "How long will items be held?",
            answer: "This varies by store, but typically items are held for 24-48 hours. Check with the specific store when you reserve.",
        },
        {
            question: "Can I return items?",
            answer: "Return policies vary by store. Please ask about the return policy when you visit the store to make your purchase.",
        },
        {
            question: "Do stores offer home delivery?",
            answer: "Some stores may offer local delivery. Contact the store directly via WhatsApp to inquire about delivery options.",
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
                            <div className="max-w-3xl mx-auto text-center">
                                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-heading">
                                    Get in Touch
                                </h1>
                                <p className="text-xl text-gray-600">
                                    Have questions? We&apos;d love to hear from you. Reach out to us or contact any of our partner stores directly.
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Contact Stores Section */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center font-heading">
                                Contact Our Stores
                            </h2>
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                                Reach out to any of our partner stores directly for inquiries, reservations, or styling advice
                            </p>
                        </FadeIn>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {storesData.map((store, index) => (
                                <FadeIn key={store.id} delay={index * 0.1}>
                                    <div
                                        className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={store.image}
                                                    alt={store.name}
                                                    width={64}
                                                    height={64}
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">{store.name}</h3>
                                                <p className="text-sm text-gray-600 mb-3">{store.subcategory}</p>
                                                <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                    </svg>
                                                    {store.location}
                                                </div>
                                                <a
                                                    href={`https://wa.me/${store.whatsapp.replace('+', '')}?text=Hi! I have a question about ${store.name}.`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
                                                >
                                                    <WhatsAppIcon className="w-4 h-4" />
                                                    WhatsApp
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Platform Contact */}
                <section className="py-16 md:py-24 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto text-center">
                            <FadeIn>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading">
                                    About the Platform
                                </h2>
                            </FadeIn>
                            <FadeIn delay={0.1}>
                                <p className="text-lg text-gray-600 mb-8">
                                    Kasaragod Fashion is a community platform connecting local fashion stores with customers.
                                    We don&apos;t handle sales directly—all purchases are made at the individual stores.
                                </p>
                            </FadeIn>
                            <FadeIn delay={0.2}>
                                <div className="bg-white rounded-lg shadow-lg p-8">
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">General Inquiries</h3>
                                    <p className="text-gray-600 mb-6">
                                        For questions about the platform, partnership opportunities, or general feedback:
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <a
                                            href="mailto:info@kanhangadfashion.com"
                                            className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-all duration-300"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            Email Us
                                        </a>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center font-heading">
                                Frequently Asked Questions
                            </h2>
                        </FadeIn>
                        <div className="max-w-3xl mx-auto space-y-6">
                            {faqs.map((faq, index) => (
                                <FadeIn key={index} delay={index * 0.05}>
                                    <div
                                        className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-all duration-300"
                                    >
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                                        <p className="text-gray-600">{faq.answer}</p>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gray-900 text-white py-16 md:py-20">
                    <div className="container mx-auto px-4 text-center">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                                Ready to Start Shopping?
                            </h2>
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                                Browse our stores and discover your next favorite outfit
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <button
                                onClick={() => window.location.href = '/stores'}
                                className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                            >
                                Explore Stores
                            </button>
                        </FadeIn>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
