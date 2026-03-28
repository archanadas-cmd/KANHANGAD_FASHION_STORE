"use client";

import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Browse Styles",
        description:
            "Explore curated collections from multiple local stores. Filter by style, size, or store to find exactly what you're looking for.",
    },
    {
        number: "02",
        title: "Reserve via WhatsApp",
        description:
            "Found something you love? Reserve it instantly through WhatsApp. Get real-time availability and personalized assistance.",
    },
    {
        number: "03",
        title: "Try In Store",
        description:
            "Visit the store to try on your reserved items. Experience the quality firsthand and get expert styling advice.",
    },
];

export default function Services() {
    return (
        <section className="py-24 md:py-32 bg-white">
            <div className="container mx-auto px-8 md:px-16">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="block uppercase tracking-[0.2em] text-xs text-gray-400 mb-4">
                        How It Works
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-light text-gray-900">
                        From browse to in-store.
                    </h2>
                </motion.div>

                {/* Steps grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 max-w-5xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="text-center md:text-left"
                        >
                            <span className="block text-6xl font-heading font-light text-gray-100 mb-4">
                                {step.number}
                            </span>
                            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-gray-900 mb-3">
                                {step.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
