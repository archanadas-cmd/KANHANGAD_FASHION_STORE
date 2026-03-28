"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import productsData from "@/data/products.json";
import storesData from "@/data/stores.json";
import { useEffect } from "react";
import Image from "next/image";

// Data for mapping product types to their specific images, matching womens-fashion page
const categoryImages = [
    { id: "saree", image: "/images/main.jpeg" },
    { id: "churidar", image: "/images/image_1.jpg" },
    { id: "tshirt", image: "/images/tshirt3.jpeg" },
    { id: "kurti", image: "/images/image_3.jpg" },
    { id: "dress", image: "/images/dresses.jpeg" },
    { id: "lehenga", image: "/images/image_5.jpg" },
];

export default function CategoryPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const category = Array.isArray(params.category) ? params.category[0] : params.category ?? "";
    const productType = searchParams.get('type');

    // Decode URL-encoded category (women's fashion becomes women's fashion)
    const decodedCategory = decodeURIComponent(category);

    // Filter products by category
    let categoryProducts = productsData.filter(product =>
        product.category.toLowerCase() === decodedCategory.toLowerCase()
    );

    // If a product type is specified, filter further
    if (productType) {
        categoryProducts = categoryProducts.filter(product =>
            (product as Record<string, unknown>).subcategory?.toString().toLowerCase() === productType.toLowerCase()
        );
    }

    // Get unique stores that have products in this category
    const storeIds = [...new Set(categoryProducts.map(product => product.storeId))];
    const categoryStores = storesData.filter(store => storeIds.includes(store.id));

    // Group products by store
    const productsByStore = storeIds.map(storeId => {
        const store = storesData.find(s => s.id === storeId);
        const products = categoryProducts.filter(p => p.storeId === storeId);
        return {
            store,
            products
        };
    });

    const displayTitle = productType || decodedCategory;

    // Determine the hero image based on the product type, with a fallback
    const heroImage = categoryImages.find(ci => ci.id === productType)?.image || "/images/topp.jpeg";

    // Add console logs for debugging in the browser
    useEffect(() => {
        console.log("--- Page Debug Info ---");
        console.log("Page Category:", decodedCategory);
        console.log("Selected Product Type (from URL):", productType);
        console.log("Final Hero Image Path:", heroImage);
    }, [decodedCategory, productType, heroImage]);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 text-black">
                {/* Hero Section */}
                <section className="relative pt-24 pb-12 px-4 md:px-8 max-w-6xl mx-auto">
                    <div className="border border-gray-200 rounded-2xl p-6 md:p-8 relative">
                        {/* Header Elements */}
                        <div className="flex justify-between items-center text-xs md:text-sm border-b border-gray-200 pb-4 mb-6 uppercase tracking-widest">
                            <div className="flex gap-4">
                                <span className="bg-black text-white px-2 py-1 rounded-full">New</span>
                                <div>Available Now</div>
                            </div>
                            <div className="flex gap-4">
                                <span>Collections</span>
                                <span>Contacts</span>
                            </div>
                        </div>

                        {/* Banner */}
                        <div className="relative">
                            <h1 className="text-5xl md:text-8xl font-bold text-center uppercase leading-none tracking-tighter mb-6 font-heading">
                                {displayTitle}
                            </h1>

                            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden mb-6">
                                <Image
                                    src={heroImage}
                                    alt={`${displayTitle} Collection`}
                                    fill
                                    className="object-cover transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-black/20" />
                                <div className="absolute bottom-6 left-6 text-white">
                                    <p className="text-lg md:text-xl font-medium">
                                        {categoryProducts.length} Products • {categoryStores.length} Stores
                                    </p>
                                </div>
                            </div>
                        </div>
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

                    {productsByStore.map(({ store, products }) => (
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

                            {/* Products Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {products.map((product) => (
                                    <div key={product.id} className="group cursor-pointer">
                                        <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 mb-3 border border-gray-200 rounded-xl overflow-hidden p-2">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            {/* Occasion Badge */}
                                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 text-xs uppercase tracking-wider">
                                                {product.occasion}
                                            </div>
                                            {/* Featured badge removed */}
                                        </div>
                                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                                            <div>
                                                <span className="font-bold uppercase tracking-wider block text-sm">{product.name}</span>
                                                <span className="text-xs text-gray-600 uppercase">{product.occasion}</span>
                                            </div>
                                            <span className="font-medium text-sm bg-primary text-white px-3 py-1 rounded-full text-xs">Available</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {categoryProducts.length === 0 && (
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
