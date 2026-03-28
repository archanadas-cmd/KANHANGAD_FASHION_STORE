"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
    {
        name: "Men's Fashion",
        label: "Men",
        image: "/images/oom.jpeg",
        href: "/shop/men's fashion",
        objectPosition: "",
    },
    {
        name: "Women's Fashion",
        label: "Women",
        image: "/images/we.jpeg",
        href: "/shop/women's fashion",
        objectPosition: "object-[50%_35%]",
    },
    {
        name: "Kids Fashion",
        label: "Kids",
        image: "/images/kids.jpeg",
        href: "/shop/kids fashion",
        objectPosition: "",
    },
];

export default function ShopByCategory() {
    return (
        <section className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-8 md:px-16">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-12"
                >
                    <span className="block uppercase tracking-[0.2em] text-xs text-gray-400 mb-3">
                        Explore
                    </span>
                    <h2 className="text-3xl md:text-4xl font-heading font-light text-gray-900">
                        Shop by Category
                    </h2>
                </motion.div>

                {/* Category grid — tall editorial cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Link
                                href={cat.href}
                                className="group relative block h-[55vh] md:h-[65vh] overflow-hidden"
                            >
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className={`object-cover ${cat.objectPosition} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                                />

                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent group-hover:from-black/75 transition-all duration-500" />

                                {/* Label */}
                                <div className="absolute bottom-0 left-0 w-full px-7 pb-8">
                                    <span className="block uppercase tracking-[0.2em] text-xs text-white/60 mb-1.5">
                                        Collection
                                    </span>
                                    <span className="block text-2xl md:text-3xl font-heading font-light text-white leading-tight">
                                        {cat.label}
                                    </span>
                                    <span className="inline-block mt-4 text-xs uppercase tracking-[0.15em] text-white/70 border-b border-white/30 group-hover:border-white group-hover:text-white pb-0.5 transition-all duration-300">
                                        Discover &rarr;
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
