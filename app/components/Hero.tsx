"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scene3DBackground } from "./3D/AnimatedShapes";

export default function Hero() {
    return (
        <section
            className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        >
            {/* 3D Animated Background */}
            <Scene3DBackground />

            {/* Overlay - lighter for aesthetic look */}
            <div className="absolute inset-0 bg-white/30 z-0" />

            {/* Content Box - Minimal Glassmorphism Design */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 mx-4"
            >
                <div className="backdrop-blur-md bg-white/60 border border-white/40 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] px-8 py-12 md:px-16 md:py-16 max-w-3xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="inline-block text-primary font-script text-2xl md:text-3xl mb-4"
                    >
                        Welcome
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 font-heading leading-tight"
                    >
                        Fashion, curated locally.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-10"
                    >
                        Explore styles from Kanhangad&apos;s finest local boutiques. <br className="hidden sm:block" />
                        Browse online, reserve your favorites, experience in store.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            href="/stores"
                            className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 px-10 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                            Explore Stores
                        </Link>
                        <Link
                            href="https://wa.me/918848515103"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-white/70 backdrop-blur-sm border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold py-3.5 px-10 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                            Reserve on WhatsApp
                        </Link>
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-6 h-10 border-2 border-gray-900/50 rounded-full flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-3 bg-gray-900/50 rounded-full mt-2"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
