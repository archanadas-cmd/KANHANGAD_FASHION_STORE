"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Full-viewport editorial photograph */}
            <Image
                src="/images/we.jpeg"
                alt="Fashion editorial"
                fill
                priority
                className="object-cover object-[50%_35%]"
            />

            {/* Subtle dark overlay */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Content — bottom-left editorial positioning */}
            <div className="absolute inset-0 flex items-end">
                <div className="w-full px-8 md:px-16 lg:px-24 pb-24 md:pb-32">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="block uppercase tracking-[0.2em] text-xs text-white/70 mb-4"
                    >
                        Kanhangad &middot; Est. 2024
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white leading-[0.95] tracking-tight mb-8"
                    >
                        Local Fashion.
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                    >
                        <Link
                            href="/stores"
                            className="inline-block text-sm uppercase tracking-[0.15em] text-white border-b border-white/50 hover:border-white pb-1 transition-colors duration-300"
                        >
                            Explore Collection &rarr;
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-8 border border-white/40 rounded-full flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1 h-2.5 bg-white/60 rounded-full mt-1.5"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
