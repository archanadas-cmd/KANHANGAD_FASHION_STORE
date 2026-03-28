"use client";

import WhatsAppIcon from "./icons/WhatsAppIcon";
import { FadeIn } from "./MotionComponents";

const services = [
    {
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
        title: "Browse Styles",
        description:
            "Explore curated collections from multiple local stores. Filter by style, size, or store to find exactly what you're looking for.",
    },
    {
        icon: <WhatsAppIcon className="w-12 h-12" />,
        title: "Reserve via WhatsApp",
        description:
            "Found something you love? Reserve it instantly through WhatsApp. Get real-time availability and personalized assistance.",
    },
    {
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        title: "Try In Store",
        description:
            "Visit the store to try on your reserved items. Experience the quality firsthand and get expert styling advice from local retailers.",
    },
];

export default function Services() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <FadeIn key={index} delay={index * 0.1}>
                            <div className="text-center group">
                                <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center text-primary bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:scale-110">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
