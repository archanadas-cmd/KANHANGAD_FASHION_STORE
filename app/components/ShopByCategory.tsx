"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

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
    const autoplayRef = useRef(
        Autoplay({
            delay: 3500,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
        })
    );

    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            align: "start",
            loop: true,
            containScroll: "trimSnaps",
        },
        [autoplayRef.current]
    );
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        if (!emblaApi) return;
        const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
        onSelect();
        emblaApi.on("select", onSelect);
        return () => {
            emblaApi.off("select", onSelect);
        };
    }, [emblaApi]);

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
    const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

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

                {/* Carousel controls */}
                <div className="flex items-center justify-end gap-3 mb-4">
                    <button
                        onClick={scrollPrev}
                        className="w-10 h-10 rounded-full border border-gray-300 text-gray-700 hover:border-gray-800 hover:text-gray-900 transition-colors"
                        aria-label="Previous category"
                    >
                        ←
                    </button>
                    <button
                        onClick={scrollNext}
                        className="w-10 h-10 rounded-full border border-gray-300 text-gray-700 hover:border-gray-800 hover:text-gray-900 transition-colors"
                        aria-label="Next category"
                    >
                        →
                    </button>
                </div>

                {/* Category carousel */}
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex -ml-3 md:-ml-4">
                        {categories.map((cat, index) => (
                            <motion.div
                                key={cat.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_45%] lg:flex-[0_0_34%] pl-3 md:pl-4"
                            >
                                <Link
                                    href={cat.href}
                                    className="group relative block h-[55vh] md:h-[65vh] overflow-hidden"
                                >
                                    <Image
                                        src={cat.image}
                                        alt={cat.name}
                                        fill
                                        sizes="(max-width: 640px) 85vw, (max-width: 768px) 60vw, (max-width: 1024px) 45vw, 34vw"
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

                {/* Dots */}
                <div className="flex items-center justify-center gap-2 mt-6">
                    {categories.map((cat, index) => (
                        <button
                            key={cat.name}
                            onClick={() => scrollTo(index)}
                            className={`h-1.5 rounded-full transition-all ${selectedIndex === index ? "w-8 bg-gray-900" : "w-2.5 bg-gray-300"}`}
                            aria-label={`Go to ${cat.label}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
