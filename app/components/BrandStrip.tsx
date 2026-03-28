"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function BrandStrip() {
    return (
        <section className="bg-gray-900 py-28 md:py-36">
            <div className="container mx-auto px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-light text-white leading-tight mb-10">
                        Kanhangad&rsquo;s finest boutiques,
                        <br className="hidden sm:block" />
                        curated in one place.
                    </h2>
                    <Link
                        href="/stores"
                        className="inline-block border border-white text-white hover:bg-white hover:text-gray-900 px-10 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300"
                    >
                        Explore All Stores
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
