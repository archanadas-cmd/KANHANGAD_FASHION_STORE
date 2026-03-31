"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface EditorialSplitProps {
    image: string;
    imageAlt: string;
    label: string;
    heading: string;
    body: string;
    cta: string;
    href: string;
    reverse?: boolean;
    thickTopBorder?: boolean;
}

function EditorialSplit({
    image,
    imageAlt,
    label,
    heading,
    body,
    cta,
    href,
    reverse = false,
    thickTopBorder = false,
}: EditorialSplitProps) {
    return (
        <section className={`grid grid-cols-1 md:grid-cols-2 min-h-[70vh] border border-gray-200 ${thickTopBorder ? "border-t-8 border-t-white" : ""}`}>
            {/* Image */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className={`relative h-[50vh] md:h-auto overflow-hidden ${
                    reverse ? "md:order-2 md:border-l border-gray-200" : "md:border-r border-gray-200"
                }`}
            >
                <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    className="object-cover hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
            </motion.div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`flex items-center bg-white ${
                    reverse ? "md:order-1" : ""
                }`}
            >
                <div className="px-8 py-16 md:px-16 lg:px-24 max-w-2xl">
                    <span className="block uppercase tracking-[0.2em] text-sm md:text-base text-gray-400 mb-4">
                        {label}
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-light text-gray-900 leading-tight mb-6">
                        {heading}
                    </h2>
                    <p className="text-base md:text-lg text-gray-500 leading-relaxed max-w-lg mb-8">
                        {body}
                    </p>
                    <Link
                        href={href}
                        className="inline-block text-sm uppercase tracking-[0.15em] text-gray-900 border-b border-gray-300 hover:border-gray-900 pb-1 transition-colors duration-300"
                    >
                        {cta} &rarr;
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}

export default function EditorialSections() {
    return (
        <>
            <EditorialSplit
                image="/images/oom.jpg"
                imageAlt="Men's fashion collection"
                label="Men's Collection"
                heading="Refined Essentials"
                body="Discover curated menswear from Kanhangad's finest boutiques. Premium fabrics, contemporary cuts, local craftsmanship."
                cta="Discover"
                href="/shop/men's fashion"
                thickTopBorder
            />
            <EditorialSplit
                image="/images/pinksaree.jpg"
                imageAlt="Women's fashion collection"
                label="Women's Collection"
                heading="Timeless Elegance"
                body="From traditional silhouettes to modern designs. Explore handpicked styles from local artisans and designers."
                cta="Discover"
                href="/shop/women's fashion"
                reverse
            />
            <EditorialSplit
                image="/images/trends.jpeg"
                imageAlt="New arrivals and trends"
                label="New Arrivals"
                heading="What&rsquo;s New"
                body="The latest additions from stores across the district. Be the first to discover fresh styles as they arrive."
                cta="View All"
                href="/stores"
            />
        </>
    );
}
