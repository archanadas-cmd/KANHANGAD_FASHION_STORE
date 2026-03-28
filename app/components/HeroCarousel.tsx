"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Link from "next/link";
import Image from "next/image";

const SLIDES = [
    {
        image: "/images/hero-bg.jpg",
        title: "New Season Arrivals",
        subtitle: "Discover the latest trends from Kanhangad's top stores.",
        cta: "Explore Collection",
        link: "#stores",
    },
    {
        image: "/images/bg_1.jpg",
        title: "Exclusive Local Fashion",
        subtitle: "Curated styles you won't find anywhere else.",
        cta: "Shop Now",
        link: "#stores",
    },
    {
        image: "/images/bg_2.jpg",
        title: "Premium Men's Wear",
        subtitle: "Elevate your wardrobe with our premium selection.",
        cta: "View Stores",
        link: "#stores",
    },
];

export default function HeroCarousel() {
    const [emblaRef] = useEmblaCarousel({ loop: true }, [
        AutoScroll({ speed: 4, stopOnInteraction: false }),
    ]);

    return (
        <section className="relative w-full overflow-hidden bg-gray-900">
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex touch-pan-y">
                    {SLIDES.map((slide, index) => (
                        <div className="relative flex-[0_0_100%] min-w-0" key={index}>
                            {/* Slide Image */}
                            <div className="relative h-[40vh] md:h-[55vh] w-full">
                                <Image
                                    src={slide.image}
                                    alt={slide.title}
                                    fill
                                    className="object-cover opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            </div>

                            {/* Slide Content */}
                            <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                                <div className="max-w-4xl space-y-6">
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white tracking-tight uppercase">
                                        {slide.title}
                                    </h2>
                                    <p className="text-lg md:text-2xl text-gray-200 font-light max-w-2xl mx-auto">
                                        {slide.subtitle}
                                    </p>
                                    <div className="pt-4">
                                        <Link
                                            href={slide.link}
                                            className="inline-block bg-primary text-white px-8 py-3 md:px-10 md:py-4 font-semibold text-sm md:text-base uppercase tracking-wider rounded-xl hover:bg-primary-dark transition-colors"
                                        >
                                            {slide.cta}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
