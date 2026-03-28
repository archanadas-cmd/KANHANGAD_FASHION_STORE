"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "./CartContext";

const shopCategories = [
    { label: "Men's Fashion", href: "/shop/men's fashion", image: "/images/oom.jpeg" },
    { label: "Women's Fashion", href: "/shop/women's fashion", image: "/images/we.jpeg" },
    { label: "Kids Fashion", href: "/shop/kids fashion", image: "/images/kids.jpeg" },
    { label: "All Stores", href: "/stores", image: "/images/bg_1.jpg" },
    { label: "Collections", href: "/collections", image: "/images/bg_2.jpg" },
    { label: "About", href: "/about", image: "/images/about.jpg" },
    { label: "Contact", href: "/contact", image: "/images/bg_3.jpg" },
];

export default function Navbar() {
    const [panelOpen, setPanelOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const pathname = usePathname();
    const { isLoggedIn, user, cartCount, logout } = useCart();

    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when panel is open
    useEffect(() => {
        document.body.style.overflow = panelOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [panelOpen]);

    // Close user menu on route change
    useEffect(() => { setUserMenuOpen(false); }, [pathname]);

    const isTransparent = isHome && !scrolled && !panelOpen;
    const iconColor = isTransparent ? "text-white" : "text-gray-900";

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isTransparent
                    ? "bg-transparent"
                    : "bg-white/95 backdrop-blur-md border-b border-gray-100"
                    }`}
            >
                <div className="w-full px-4 md:px-6">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Brand */}
                        <Link href="/" className="focus-ring rounded-lg">
                            <span className={`text-xl md:text-2xl font-heading font-medium tracking-[0.05em] transition-colors duration-500 whitespace-nowrap ${iconColor}`}>
                                KANHANGAD FASHION
                            </span>
                        </Link>

                        {/* Right side icons */}
                        <div className="flex items-center gap-1">

                            {/* Cart icon */}
                            <Link
                                href="/cart"
                                className={`relative p-2 focus-ring rounded-lg transition-colors ${iconColor}`}
                                aria-label="View cart"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                                {cartCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-gray-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-white">
                                        {cartCount > 9 ? "9+" : cartCount}
                                    </span>
                                )}
                            </Link>

                            {/* User avatar / login */}
                            {isLoggedIn ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setUserMenuOpen(p => !p)}
                                        className={`flex items-center gap-1.5 p-2 focus-ring rounded-lg transition-colors ${iconColor}`}
                                        aria-label="User menu"
                                    >
                                        <div className="w-7 h-7 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                            {user?.name?.[0]?.toUpperCase() || "U"}
                                        </div>
                                    </button>

                                    {/* Dropdown */}
                                    <AnimatePresence>
                                        {userMenuOpen && (
                                            <>
                                                <div className="fixed inset-0 z-[55]" onClick={() => setUserMenuOpen(false)} />
                                                <motion.div
                                                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-[60]"
                                                >
                                                    {/* Name */}
                                                    <div className="px-4 py-3.5 border-b border-gray-50">
                                                        <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                                                        <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                                                    </div>
                                                    <Link href="/cart" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                                                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                        </svg>
                                                        <span className="text-sm text-gray-700">My Cart {cartCount > 0 && <span className="text-xs font-semibold text-primary">({cartCount})</span>}</span>
                                                    </Link>
                                                    <Link href="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                                                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                        <span className="text-sm text-gray-700">My Dashboard</span>
                                                    </Link>
                                                    <button
                                                        onClick={() => { logout(); setUserMenuOpen(false); }}
                                                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors border-t border-gray-50"
                                                    >
                                                        <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                        </svg>
                                                        <span className="text-sm text-red-500 font-medium">Sign Out</span>
                                                    </button>
                                                </motion.div>
                                            </>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <Link
                                    href="/login"
                                    className={`p-2 focus-ring rounded-lg transition-colors ${iconColor}`}
                                    aria-label="Sign in"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </Link>
                            )}

                            {/* Hamburger menu */}
                            <button
                                onClick={() => setPanelOpen(true)}
                                className={`p-2 focus-ring rounded-lg transition-colors ${iconColor}`}
                                aria-label="Browse categories"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Category Side Panel */}
            <AnimatePresence>
                {panelOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 bg-black/40 z-[60]"
                            onClick={() => setPanelOpen(false)}
                        />

                        {/* Drawer */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
                            className="fixed top-0 right-0 h-full w-80 md:w-96 bg-white z-[70] flex flex-col"
                        >
                            {/* Panel header */}
                            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                                <span className="uppercase tracking-[0.2em] text-xs text-gray-400">
                                    Shop By Category
                                </span>
                                <button
                                    onClick={() => setPanelOpen(false)}
                                    className="p-1 text-gray-400 hover:text-gray-900 transition-colors"
                                    aria-label="Close panel"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Category list */}
                            <div className="flex-1 overflow-y-auto">
                                {shopCategories.map((cat, i) => (
                                    <motion.div
                                        key={cat.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.06, duration: 0.3 }}
                                    >
                                        <Link
                                            href={cat.href}
                                            onClick={() => setPanelOpen(false)}
                                            className="flex items-center justify-between px-8 py-5 border-b border-gray-100 group hover:bg-gray-50 transition-colors"
                                        >
                                            <span className="uppercase tracking-[0.15em] text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                                {cat.label}
                                            </span>
                                            <svg className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Panel footer */}
                            <div className="px-8 py-6 border-t border-gray-100">
                                {isLoggedIn ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                            {user?.name?.[0]?.toUpperCase() || "U"}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                                            <Link href="/cart" onClick={() => setPanelOpen(false)} className="text-xs text-primary hover:underline">
                                                View cart ({cartCount})
                                            </Link>
                                        </div>
                                    </div>
                                ) : (
                                    <Link href="/login" onClick={() => setPanelOpen(false)} className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl text-sm font-semibold hover:bg-primary transition-colors">
                                        Sign In / Register
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
