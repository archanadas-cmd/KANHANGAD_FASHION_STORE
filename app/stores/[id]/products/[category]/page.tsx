import CategoryPageClient from "./CategoryPageClient";
import { connectDB } from "@/lib/db";

import Product from "@/lib/models/Product";
import storesData from "@/data/stores.json";

interface PageProps {
    params: Promise<{
        id: string;
        category: string;
    }>;
}

export default async function CategoryPage({ params }: PageProps) {
    const { id, category } = await params;

    // Find store
    const store = storesData.find(s => s.id === id);
    const storeName = store?.name || id;
    const storeWhatsapp = store?.whatsapp || "";

    // Fetch from MongoDB
    await connectDB();
    const allStoreProducts = await Product.find({ storeId: id }).lean();

    const products = allStoreProducts.filter(p => {
        const nameSlug = p.name.toLowerCase().replace(/\s+/g, "-");
        const subCatSlug = (p as any).subcategory?.toLowerCase().replace(/\s+/g, "-");
        return nameSlug === category || subCatSlug === category;
    });

    // Derive display name from product name or slug
    const categoryName = products.length > 0
        ? products[0].name
        : category.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

    return (
        <CategoryPageClient
            id={id}
            storeName={storeName}
            storeWhatsapp={storeWhatsapp}
            category={category}
            categoryName={categoryName}
            products={products.map(p => ({
                id: p.id,
                name: p.name,
                subcategory: (p as any).subcategory || "",
                image: p.image,
                occasion: p.occasion,
                color: (p as any).color || "",
                sizes: Array.isArray((p as any).sizes) ? (p as any).sizes : [],
                available: p.available,
                stock: p.stock ?? 100,
                price: p.price ?? 500,
                storeId: p.storeId,
            }))}
        />
    );
}
