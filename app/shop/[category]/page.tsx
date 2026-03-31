"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface ProductItem {
    id: string; name: string; storeId: string;
    category: string; occasion: string; image: string;
    available: boolean; stock: number; price?: number;
}

interface StoreItem {
    id: string; name: string; image: string; location: string;
    description?: string; subcategory?: string; tagline?: string;
    whatsapp?: string;
}

export default function CategoryPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const category = Array.isArray(params.category) ? params.category[0] : params.category ?? "";
    const productType = searchParams.get("type");
    const decodedCategory = decodeURIComponent(category);

    const [allProducts, setAllProducts] = useState<ProductItem[]>([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [dbStores, setDbStores] = useState<StoreItem[]>([]);

    useEffect(() => {
        fetch(`/api/products?category=${encodeURIComponent(decodedCategory)}`)
            .then(r => r.json())
            .then(data => { setAllProducts(data.products || []); setProductsLoading(false); })
            .catch(() => setProductsLoading(false));
        fetch("/api/stores")
            .then(r => r.json())
            .then(data => setDbStores(data.stores || []))
            .catch(() => {});
    }, [decodedCategory]);

    const categoryProducts = productType
        ? allProducts.filter(p => p.name.toLowerCase() === productType.toLowerCase())
        : allProducts;

    const storeIds = [...new Set(categoryProducts.map(p => p.storeId))];
    const categoryStores = dbStores.filter(s => storeIds.includes(s.id));

    const productsByStore = storeIds.map(storeId => {
        const store = dbStores.find(s => s.id === storeId);
        const products = categoryProducts.filter(p => p.storeId === storeId);
        return { store, products, storeId };
    });

    const isWomens = decodedCategory.toLowerCase().includes("women");
    const isMens = decodedCategory.toLowerCase().includes("men");

    // Cream-friendly accent palettes (dark on light)
    const accent = isWomens
        ? { dark: "#7C2D3E", light: "#F3D5DB", label: "text-[#7C2D3E]", labelLight: "text-[#B5515D]", border: "border-[#C48090]", bg: "bg-[#7C2D3E]", bgLight: "bg-[#F3D5DB]", divider: "bg-[#C48090]" }
        : isMens
        ? { dark: "#1B3F60", light: "#D4E4F0", label: "text-[#1B3F60]", labelLight: "text-[#2E6899]", border: "border-[#7AAAC8]", bg: "bg-[#1B3F60]", bgLight: "bg-[#D4E4F0]", divider: "bg-[#7AAAC8]" }
        : { dark: "#7A4A1A", light: "#FAE8C8", label: "text-[#7A4A1A]", labelLight: "text-[#B5791A]", border: "border-[#C8A060]", bg: "bg-[#7A4A1A]", bgLight: "bg-[#FAE8C8]", divider: "bg-[#C8A060]" };

    // Hero slides
    const heroSlides = [...new Map(
        categoryProducts.filter(p => p.stock > 0).map(p => [p.image, p])
    ).values()].slice(0, 10);

    const fallbackMap: Record<string, string> = {
        "women's fashion": "/images/saree-pink.jpeg",
        "men's fashion": "/images/oom.jpeg",
        "kids fashion": "/images/kids.jpeg",
    };
    const fallbackImage = fallbackMap[decodedCategory.toLowerCase()] || "/images/topp.jpeg";
    const slides = heroSlides.length > 0 ? heroSlides.map(p => p.image) : [fallbackImage];

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
        Autoplay({ delay: 3800, stopOnInteraction: false }),
    ]);
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on("select", () => setActiveSlide(emblaApi.selectedScrollSnap()));
    }, [emblaApi]);

    const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#FAF7F2] text-[#1C1410]">

                {/* ── HERO ──────────────────────────────────────────────── */}
                <section className="relative w-full h-screen overflow-hidden">
                    <div ref={emblaRef} className="embla h-full">
                        <div className="embla__container flex h-full">
                            {slides.map((src, i) => (
                                <div key={i} className="embla__slide relative h-full flex-[0_0_100%]">
                                    <Image src={src} alt={`slide ${i + 1}`} fill className="object-cover" priority={i === 0} />
                                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hero text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                        <p className="text-[9px] uppercase tracking-[0.6em] mb-5 text-white/70 font-medium">
                            Kanhangad Fashion &nbsp;·&nbsp; Local Stores
                        </p>
                        <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-black uppercase leading-[0.85] tracking-tight text-white drop-shadow-2xl">
                            {isWomens ? (
                                <><span className="block">Women&apos;s</span>
                                <span className="block" style={{ color: accent.light }}>Fashion</span></>
                            ) : isMens ? (
                                <><span className="block">Men&apos;s</span>
                                <span className="block" style={{ color: accent.light }}>Fashion</span></>
                            ) : (
                                <span>{decodedCategory.toUpperCase()}</span>
                            )}
                        </h1>
                        <div className="w-20 h-[2px] my-6" style={{ backgroundColor: accent.light }} />
                        <p className="text-xs text-white/55 uppercase tracking-[0.3em]">
                            {categoryProducts.length} Products &nbsp;·&nbsp;
                            {categoryStores.length} {categoryStores.length === 1 ? "Store" : "Stores"} in Kanhangad
                        </p>
                    </div>

                    {/* Slide dots */}
                    {slides.length > 1 && (
                        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
                            {slides.map((_, i) => (
                                <button key={i} onClick={() => scrollTo(i)}
                                    className="h-[2px] transition-all duration-300"
                                    style={{ width: i === activeSlide ? 32 : 12, backgroundColor: i === activeSlide ? accent.light : "rgba(255,255,255,0.3)" }}
                                    aria-label={`Slide ${i + 1}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Scroll hint */}
                    <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 text-white/30">
                        <span className="text-[8px] uppercase tracking-[0.35em]">Scroll</span>
                        <div className="w-px h-8 bg-white/20" />
                    </div>
                </section>

                {/* ── STATS STRIP ───────────────────────────────────────── */}
                <div className="w-full border-b border-[#E5DDD0] bg-[#F5F0E8]">
                    <div className="w-full px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-[#9A8878]">
                            {isWomens ? "Women's Collection" : isMens ? "Men's Collection" : decodedCategory}
                        </p>
                        <div className="flex items-center divide-x divide-[#DDD5C8]">
                            {[
                                { label: "Products", val: categoryProducts.length },
                                { label: "Stores", val: categoryStores.length },
                                { label: "In Stock", val: categoryProducts.filter(p => p.stock > 0).length },
                            ].map(s => (
                                <div key={s.label} className="px-6 text-center">
                                    <p className={`text-2xl font-black ${accent.label}`}>{s.val}</p>
                                    <p className="text-[9px] text-[#9A8878] uppercase tracking-widest">{s.label}</p>
                                </div>
                            ))}
                        </div>
                        <Link href="/stores"
                            className={`text-[9px] font-black uppercase tracking-widest border ${accent.border} ${accent.label} px-5 py-2 hover:${accent.bg} hover:text-white transition-all duration-200`}>
                            All Stores →
                        </Link>
                    </div>
                </div>

                {/* ── LOADING ───────────────────────────────────────────── */}
                {productsLoading && (
                    <div className="flex justify-center py-32">
                        <div className="w-6 h-6 border-2 border-[#DDD5C8] border-t-[#9A8878] rounded-full animate-spin" />
                    </div>
                )}

                {/* ── EMPTY ─────────────────────────────────────────────── */}
                {!productsLoading && categoryProducts.length === 0 && (
                    <div className="text-center py-32">
                        <p className="text-[#B0A090] text-sm uppercase tracking-widest mb-6">No products found</p>
                        <Link href="/collections" className={`text-xs uppercase tracking-widest ${accent.label} border-b ${accent.border} pb-0.5`}>
                            Browse Collections →
                        </Link>
                    </div>
                )}

                {/* ── STORES + PRODUCTS ─────────────────────────────────── */}
                {!productsLoading && productsByStore.map(({ store, products, storeId: sid }, storeIdx) => {
                    const categoryMap = new Map<string, { id: string; name: string; image: string; count: number; stock: number; price?: number }>();
                    products.forEach(product => {
                        const key = product.name;
                        if (!categoryMap.has(key)) {
                            categoryMap.set(key, { id: product.id, name: product.name, image: product.image, count: 1, stock: product.stock, price: product.price });
                        } else {
                            const e = categoryMap.get(key)!;
                            e.count += 1;
                            if (product.stock > 0) e.stock = product.stock;
                        }
                    });
                    const groupedProducts = Array.from(categoryMap.values());

                    return (
                        <section key={store?.id || sid || storeIdx} className={`${storeIdx > 0 ? "border-t-2 border-[#E5DDD0]" : ""}`}>

                            {/* ── Store Banner ─────────────── */}
                            <div className="w-full border-b border-[#DFD5C8] bg-gradient-to-r from-[#F8F3EA] to-[#F0E7DA]">
                                <div className="w-full px-4 md:px-8 xl:px-10 py-5 md:py-7">
                                    <div className="grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-4 md:gap-6 items-stretch">

                                        <div className="flex items-start gap-4 md:gap-5 min-w-0">
                                            {/* Index */}
                                            <span
                                                className="text-4xl md:text-6xl font-black leading-none select-none mt-0.5"
                                                style={{ color: accent.dark, opacity: 0.2 }}
                                            >
                                                {String(storeIdx + 1).padStart(2, "0")}
                                            </span>

                                            {/* Store image */}
                                            <div className="w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 flex-shrink-0 border border-[#CFC3B5] overflow-hidden bg-[#E8DED1]">
                                                <Image
                                                    src={store?.image || "/images/store-default.jpg"}
                                                    alt={store?.name || "Store"}
                                                    width={112}
                                                    height={112}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>

                                            {/* Store info */}
                                            <div className="flex-1 min-w-0 py-0.5">
                                                <p className="text-[10px] md:text-xs text-[#8E7C68] uppercase tracking-[0.35em] mb-1.5">
                                                    Local Store · Kanhangad
                                                </p>
                                                <h2
                                                    className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-black uppercase tracking-tight leading-[0.9]"
                                                    style={{ color: accent.dark }}
                                                >
                                                    {store?.name || sid}
                                                </h2>
                                                {(store as StoreItem)?.tagline && (
                                                    <p className="text-sm md:text-base text-[#7B6A58] italic mt-2 max-w-3xl">
                                                        &ldquo;{(store as StoreItem).tagline}&rdquo;
                                                    </p>
                                                )}

                                                <div className="flex flex-wrap items-center gap-2.5 md:gap-3 mt-3.5">
                                                    {store?.location && (
                                                        <span className="inline-flex items-center gap-1.5 text-[11px] md:text-xs text-[#6F5D4B] bg-white/60 border border-[#D7CABB] px-2.5 py-1 rounded-full">
                                                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                            </svg>
                                                            {store.location}
                                                        </span>
                                                    )}
                                                    {(store as StoreItem)?.subcategory && (
                                                        <span className="inline-flex items-center text-[11px] md:text-xs text-[#6F5D4B] bg-white/60 border border-[#D7CABB] px-2.5 py-1 rounded-full">
                                                            {(store as StoreItem).subcategory}
                                                        </span>
                                                    )}
                                                    <span
                                                        className="inline-flex items-center text-[11px] md:text-xs font-black uppercase tracking-wide px-2.5 py-1 rounded-full border"
                                                        style={{ color: accent.dark, borderColor: accent.dark + "55", backgroundColor: accent.dark + "14" }}
                                                    >
                                                        {groupedProducts.length} Products
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Visit Store CTA and quick stats */}
                                        <div className="xl:min-w-[230px] flex xl:flex-col items-center xl:items-end justify-between gap-3 xl:gap-4 pl-0 xl:pl-4 border-t xl:border-t-0 xl:border-l border-[#DCCFBE] pt-4 xl:pt-0">
                                            <div className="flex items-center xl:justify-end gap-4 md:gap-6 w-full xl:w-auto">
                                                <div className="text-center xl:text-right">
                                                    <p className="text-xl md:text-2xl font-black leading-none" style={{ color: accent.dark }}>
                                                        {groupedProducts.length}
                                                    </p>
                                                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#917F6B]">Styles</p>
                                                </div>
                                                <div className="w-px h-8 bg-[#D7CAB9]" />
                                                <div className="text-center xl:text-right">
                                                    <p className="text-xl md:text-2xl font-black leading-none" style={{ color: accent.dark }}>
                                                        {products.filter(p => p.stock > 0).length}
                                                    </p>
                                                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#917F6B]">In Stock</p>
                                                </div>
                                            </div>
                                            <Link
                                                href={`/stores/${store?.id || sid}`}
                                                className="w-full xl:w-auto text-center flex-shrink-0 text-[11px] font-black uppercase tracking-[0.2em] px-7 py-3.5 text-white transition-all duration-200 hover:opacity-85"
                                                style={{ backgroundColor: accent.dark }}
                                            >
                                                Visit Store →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── Product Grid — full-bleed, no container ── */}
                            <div className="w-full px-3 md:px-5 py-6 bg-[#FAF7F2]">
                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-2 md:gap-3">
                                    {groupedProducts.map((cat) => {
                                        const isOut = cat.stock === 0;
                                        const href = `/stores/${store?.id || sid}/products/${cat.name.toLowerCase().replace(/\s+/g, "-")}`;
                                        return (
                                            <Link key={cat.id} href={href} className="group block">
                                                {/* Square-ish image */}
                                                <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE8E0]">
                                                    <Image
                                                        src={cat.image}
                                                        alt={cat.name}
                                                        fill
                                                        className={`object-cover transition-transform duration-700 group-hover:scale-110 ${isOut ? "grayscale opacity-40" : ""}`}
                                                    />
                                                    {/* Bottom gradient */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                                    {/* Style count badge */}
                                                    {!isOut && (
                                                        <div className="absolute top-2 right-2 text-[7px] font-black uppercase tracking-widest px-1.5 py-0.5 text-white" style={{ backgroundColor: accent.dark }}>
                                                            {cat.count} {cat.count === 1 ? "style" : "styles"}
                                                        </div>
                                                    )}

                                                    {/* Sold out overlay */}
                                                    {isOut && (
                                                        <div className="absolute top-2 left-2 text-[7px] font-black uppercase tracking-widest px-1.5 py-0.5 bg-white/80 text-[#9A7060] border border-[#D0C0B0]">
                                                            Sold Out
                                                        </div>
                                                    )}

                                                    {/* Price */}
                                                    {cat.price && cat.price > 0 && (
                                                        <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5">
                                                            <p className="text-xs font-black text-white drop-shadow">₹{cat.price.toLocaleString()}</p>
                                                        </div>
                                                    )}

                                                    {/* Hover Browse */}
                                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center" style={{ backgroundColor: accent.dark + "55" }}>
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-white border border-white/70 px-3 py-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                                            Browse
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Label */}
                                                <div className="pt-2 pb-3 border-b border-[#E5DDD0] group-hover:border-current transition-colors" style={{ borderColor: undefined }}>
                                                    <p className="text-[10px] md:text-xs font-black uppercase tracking-wide text-[#1C1410] truncate">{cat.name}</p>
                                                    <p className="text-[8px] text-[#B0A090] mt-0.5 truncate">
                                                        {isOut ? "Unavailable" : `${cat.count} ${cat.count === 1 ? "style" : "styles"}`}
                                                    </p>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    );
                })}

                {/* ── FOOTER CTA ────────────────────────────────────────── */}
                {!productsLoading && categoryProducts.length > 0 && (
                    <section className="w-full border-t-2 border-[#E5DDD0] bg-[#F0EAE0] py-16 text-center">
                        <p className="text-[9px] uppercase tracking-[0.5em] text-[#A89880] mb-3">Explore More</p>
                        <h3 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-8" style={{ color: accent.dark }}>
                            Visit Our Local Stores
                        </h3>
                        <div className="flex items-center justify-center gap-4 flex-wrap">
                            <Link href="/stores"
                                className="text-[10px] font-black uppercase tracking-widest text-white px-10 py-4 hover:opacity-80 transition"
                                style={{ backgroundColor: accent.dark }}>
                                All Stores
                            </Link>
                            <Link href="/collections"
                                className="text-[10px] font-black uppercase tracking-widest border border-[#C0B8A8] text-[#7A6A5A] px-10 py-4 hover:border-[#9A8878] hover:text-[#3A2A1A] transition">
                                Collections
                            </Link>
                        </div>
                    </section>
                )}

            </main>
            <Footer />
        </>
    );
}
