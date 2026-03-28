"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import storesData from "@/data/stores.json";
import { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface ProductItem {
    id: string; name: string; storeId: string;
    category: string; occasion: string; image: string;
    available: boolean; stock: number;
}

export default function CategoryPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const category = Array.isArray(params.category) ? params.category[0] : params.category ?? "";
    const productType = searchParams.get('type');
    const decodedCategory = decodeURIComponent(category);

    const [allProducts, setAllProducts] = useState<ProductItem[]>([]);
    const [productsLoading, setProductsLoading] = useState(true);

    // Fetch from MongoDB
    useEffect(() => {
        fetch(`/api/products?category=${encodeURIComponent(decodedCategory)}`)
            .then(r => r.json())
            .then(data => {
                setAllProducts(data.products || []);
                setProductsLoading(false);
            })
            .catch(() => setProductsLoading(false));
    }, [decodedCategory]);

    // Filter by productType if specified
    const categoryProducts = productType
        ? allProducts.filter(p => p.name.toLowerCase() === productType.toLowerCase())
        : allProducts;

    const storeIds = [...new Set(categoryProducts.map(p => p.storeId))];
    const categoryStores = storesData.filter(s => storeIds.includes(s.id));

    const productsByStore = storeIds.map(storeId => {
        const store = storesData.find(s => s.id === storeId);
        const products = categoryProducts.filter(p => p.storeId === storeId);
        return { store, products };
    });

    const displayTitle = productType || decodedCategory;

    // Collect carousel slides: unique images from in-stock products (up to 10)
    const heroSlides = [...new Map(
        categoryProducts.filter(p => p.stock > 0).map(p => [p.image, p])
    ).values()].slice(0, 10);

    // Per-category fallback image if no products
    const categoryHeroImages: Record<string, string> = {
        "women's fashion": "/images/saree-pink.jpeg",
        "men's fashion": "/images/oom.jpeg",
        "kids fashion": "/images/kids.jpeg",
    };
    const fallbackImage = categoryHeroImages[decodedCategory.toLowerCase()] || "/images/topp.jpeg";

    // Embla carousel
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
        Autoplay({ delay: 3500, stopOnInteraction: false }),
    ]);

    const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

    useEffect(() => {
        console.log("Category:", decodedCategory, "| Slides:", heroSlides.length);
    }, [decodedCategory, heroSlides.length]);

    const slides = heroSlides.length > 0 ? heroSlides.map(p => p.image) : [fallbackImage];

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 text-black">

                {/* ── Full-screen hero carousel ──────────────────────────── */}
                <section className="relative w-full h-screen overflow-hidden">
                    <div ref={emblaRef} className="embla h-full">
                        <div className="embla__container flex h-full">
                            {slides.map((src, i) => (
                                <div key={i} className="embla__slide relative h-full flex-[0_0_100%]">
                                    <Image
                                        src={src}
                                        alt={`${displayTitle} slide ${i + 1}`}
                                        fill
                                        className="object-cover"
                                        priority={i === 0}
                                    />
                                    {/* Dark gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Centred title */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pointer-events-none">
                        <p className="text-xs uppercase tracking-[0.3em] mb-4 opacity-80">Kanhangad Fashion</p>
                        <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold font-heading uppercase leading-none tracking-tighter drop-shadow-lg">
                            {displayTitle}
                        </h1>
                        <p className="mt-6 text-sm md:text-base opacity-70 tracking-wide">
                            {categoryProducts.length} Products · {categoryStores.length} {categoryStores.length === 1 ? "Store" : "Stores"}
                        </p>
                    </div>

                    {/* Dot navigation */}
                    {slides.length > 1 && (
                        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => scrollTo(i)}
                                    className="w-2 h-2 rounded-full bg-white/50 hover:bg-white transition-colors"
                                    aria-label={`Go to slide ${i + 1}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Scroll hint */}
                    <div className="absolute bottom-8 right-8 text-white/60 text-xs uppercase tracking-widest hidden md:block">
                        Scroll ↓
                    </div>
                </section>

                {/* About Us moved to bottom */}

                {/* Products by Store Section */}
                <section className="py-12 px-4 md:px-8 max-w-6xl mx-auto">
                    <div className="flex justify-between items-end mb-10">
                        <h2 className="text-4xl md:text-6xl font-bold uppercase font-heading">
                            {displayTitle} Collection
                        </h2>
                        <p className="text-right max-w-xs text-xs md:text-sm hidden md:block">
                            Available at {categoryStores.length} local stores in Kanhangad
                        </p>
                    </div>

                    {productsLoading && (
                        <div className="flex justify-center py-16">
                            <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
                        </div>
                    )}

                    {!productsLoading && productsByStore.map(({ store, products }) => {
                        // Group by product name → one card per category
                        const categoryMap = new Map<string, { id: string; name: string; image: string; count: number }>();
                        products.forEach(product => {
                            const key = product.name;
                            if (!categoryMap.has(key)) {
                                categoryMap.set(key, { id: product.id, name: product.name, image: product.image, count: 1 });
                            } else {
                                categoryMap.get(key)!.count += 1;
                            }
                        });
                        const groupedProducts = Array.from(categoryMap.values());

                        return (
                            <div key={store?.id} className="mb-16">
                                {/* Store Header */}
                                <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-200">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                                        <Image
                                            src={store?.image || "/images/store-default.jpg"}
                                            alt={store?.name || "Store"}
                                            width={48}
                                            height={48}
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold uppercase">{store?.name}</h3>
                                        <p className="text-gray-600 text-sm">{store?.location}</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Link
                                            href={`/stores/${store?.id}`}
                                            className="bg-black text-white px-4 py-2 text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors rounded-lg"
                                        >
                                            Visit Store
                                        </Link>
                                    </div>
                                </div>

                                {/* Grouped Category Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {groupedProducts.map((cat) => (
                                        <Link
                                            key={cat.id}
                                            href={`/stores/${store?.id}/products/${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                                            className="group block cursor-pointer"
                                        >
                                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 mb-3 border border-gray-200 rounded-xl">
                                                <Image
                                                    src={cat.image}
                                                    alt={cat.name}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                {/* Out of stock overlay */}
                                                {(products.find(p => p.name === cat.name)?.stock ?? 1) === 0 && (
                                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                                                        <span className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">Out of Stock</span>
                                                    </div>
                                                )}
                                                {/* Style count badge */}
                                                {(products.find(p => p.name === cat.name)?.stock ?? 1) > 0 && (
                                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                                                        {cat.count} {cat.count === 1 ? "style" : "styles"}
                                                    </div>
                                                )}
                                                {/* Browse overlay */}
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                                                    <div className="w-full text-center bg-white text-gray-900 py-2 text-xs font-semibold rounded-lg">
                                                        Browse {cat.name}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                                                <div>
                                                    <span className="font-bold uppercase tracking-wider block text-sm">{cat.name}</span>
                                                    <span className="text-xs text-gray-500">
                                                        {(products.find(p => p.name === cat.name)?.stock ?? 1) === 0
                                                            ? "Currently out of stock"
                                                            : `${cat.count} ${cat.count === 1 ? "style" : "styles"} available`}
                                                    </span>
                                                </div>
                                                {(products.find(p => p.name === cat.name)?.stock ?? 1) > 0
                                                    ? <span className="font-medium text-sm bg-primary text-white px-3 py-1 rounded-full text-xs">Available</span>
                                                    : <span className="font-medium text-sm bg-red-100 text-red-600 border border-red-200 px-3 py-1 rounded-full text-xs">Out of Stock</span>
                                                }
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    })}

                    {!productsLoading && categoryProducts.length === 0 && (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg">No products found in this category.</p>
                            <Link href="/collections" className="text-black underline mt-4 inline-block">
                                Browse other collections
                            </Link>
                        </div>
                    )}

                    <div className="text-right mt-12">
                        <Link href="/stores" className="inline-flex items-center text-lg hover:underline underline-offset-4">
                            See all products <span className="ml-2">→</span>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
