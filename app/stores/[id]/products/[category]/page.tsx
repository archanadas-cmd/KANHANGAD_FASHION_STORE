import CategoryPageClient from "./CategoryPageClient";

// Mock product data - organized by category
const productDatabase = {
    "t-shirts": [
        { id: 1, name: "Classic White Tee", price: 599, size: ["S", "M", "L", "XL"], color: "White", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80" },
        { id: 2, name: "Black Crew Neck", price: 699, size: ["M", "L", "XL"], color: "Black", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80" },
        { id: 3, name: "Navy Blue Tee", price: 649, size: ["S", "M", "L"], color: "Blue", image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&q=80" },
        { id: 4, name: "Grey Pocket Tee", price: 749, size: ["M", "L", "XL"], color: "Grey", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&q=80" },
        { id: 5, name: "Olive Green Tee", price: 699, size: ["S", "M", "L", "XL"], color: "Green", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80" },
        { id: 6, name: "Maroon V-Neck", price: 799, size: ["M", "L"], color: "Red", image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=400&q=80" },
    ],
    "casual-shirts": [
        { id: 7, name: "Light Blue Oxford", price: 1299, size: ["M", "L", "XL"], color: "Blue", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80" },
        { id: 8, name: "White Linen Shirt", price: 1499, size: ["S", "M", "L"], color: "White", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80" },
        { id: 9, name: "Checked Flannel", price: 1199, size: ["M", "L", "XL"], color: "Multi", image: "https://images.unsplash.com/photo-1598032895397-f7e0e6c6c3b1?w=400&q=80" },
        { id: 10, name: "Denim Shirt", price: 1599, size: ["S", "M", "L", "XL"], color: "Blue", image: "https://images.unsplash.com/photo-1626497764848-7d0c6c1d3d2a?w=400&q=80" },
        { id: 11, name: "Black Cotton Shirt", price: 1399, size: ["M", "L"], color: "Black", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&q=80" },
        { id: 12, name: "Beige Safari Shirt", price: 1299, size: ["M", "L", "XL"], color: "Beige", image: "https://images.unsplash.com/photo-1624378440070-5d5e4d2c5c2e?w=400&q=80" },
    ],
    "jeans": [
        { id: 13, name: "Classic Blue Jeans", price: 1899, size: ["30", "32", "34", "36"], color: "Blue", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80" },
        { id: 14, name: "Black Skinny Jeans", price: 1999, size: ["28", "30", "32", "34"], color: "Black", image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=400&q=80" },
        { id: 15, name: "Light Wash Denim", price: 1799, size: ["30", "32", "34"], color: "Blue", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&q=80" },
        { id: 16, name: "Dark Grey Jeans", price: 2099, size: ["32", "34", "36"], color: "Grey", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80" },
        { id: 17, name: "Ripped Blue Jeans", price: 2199, size: ["30", "32", "34"], color: "Blue", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400&q=80" },
        { id: 18, name: "Straight Fit Black", price: 1899, size: ["32", "34", "36"], color: "Black", image: "https://images.unsplash.com/photo-1603217039863-aa4f8f759fef?w=400&q=80" },
    ],
    "hoodies": [
        { id: 19, name: "Black Pullover Hoodie", price: 1799, size: ["M", "L", "XL"], color: "Black", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80" },
        { id: 20, name: "Grey Zip Hoodie", price: 1899, size: ["S", "M", "L", "XL"], color: "Grey", image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=400&q=80" },
        { id: 21, name: "Navy Blue Hoodie", price: 1699, size: ["M", "L", "XL"], color: "Blue", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80" },
        { id: 22, name: "Olive Hoodie", price: 1799, size: ["M", "L"], color: "Green", image: "https://images.unsplash.com/photo-1620799139834-6b8f844fbe29?w=400&q=80" },
        { id: 23, name: "White Logo Hoodie", price: 1999, size: ["S", "M", "L", "XL"], color: "White", image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=400&q=80" },
        { id: 24, name: "Maroon Hoodie", price: 1849, size: ["M", "L", "XL"], color: "Red", image: "https://images.unsplash.com/photo-1620799140154-e3c7c1e1c0b3?w=400&q=80" },
    ],
    "formal-shirts": [
        { id: 25, name: "White Formal Shirt", price: 1599, size: ["M", "L", "XL", "XXL"], color: "White", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&q=80" },
        { id: 26, name: "Light Blue Formal", price: 1699, size: ["M", "L", "XL"], color: "Blue", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&q=80" },
        { id: 27, name: "Pink Slim Fit", price: 1799, size: ["S", "M", "L"], color: "Pink", image: "https://images.unsplash.com/photo-1602810318660-d6c8b7e2e2a4?w=400&q=80" },
        { id: 28, name: "Charcoal Formal", price: 1899, size: ["M", "L", "XL"], color: "Grey", image: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=400&q=80" },
        { id: 29, name: "Navy Striped Shirt", price: 1749, size: ["M", "L", "XL"], color: "Blue", image: "https://images.unsplash.com/photo-1603252109360-909baaf24092?w=400&q=80" },
        { id: 30, name: "Black Formal Shirt", price: 1649, size: ["L", "XL", "XXL"], color: "Black", image: "https://images.unsplash.com/photo-1626497764848-7d0c6c1d3d2a?w=400&q=80" },
    ],
    "trousers": [
        { id: 31, name: "Black Formal Trousers", price: 1499, size: ["30", "32", "34", "36"], color: "Black", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80" },
        { id: 32, name: "Navy Chinos", price: 1599, size: ["30", "32", "34"], color: "Blue", image: "https://images.unsplash.com/photo-1624378441864-6eda7eac51cb?w=400&q=80" },
        { id: 33, name: "Khaki Chinos", price: 1549, size: ["32", "34", "36"], color: "Beige", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80" },
        { id: 34, name: "Grey Pleated", price: 1699, size: ["30", "32", "34", "36"], color: "Grey", image: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=400&q=80" },
        { id: 35, name: "Olive Cargo Pants", price: 1799, size: ["30", "32", "34"], color: "Green", image: "https://images.unsplash.com/photo-1603217039863-aa4f8f759fef?w=400&q=80" },
        { id: 36, name: "Beige Formal", price: 1649, size: ["32", "34", "36"], color: "Beige", image: "https://images.unsplash.com/photo-1517940001917-7f7ff06e6e6b?w=400&q=80" },
    ],
};

// Convert category slug to display name
const categoryNames: Record<string, string> = {
    "t-shirts": "T-Shirts",
    "casual-shirts": "Casual Shirts",
    "jeans": "Jeans",
    "hoodies": "Hoodies",
    "formal-shirts": "Formal Shirts",
    "trousers": "Trousers",
};

interface PageProps {
    params: Promise<{
        id: string;
        category: string;
    }>;
}

export default async function CategoryPage({ params }: PageProps) {
    const { id, category } = await params;
    const categoryName = categoryNames[category] || category;
    const products = productDatabase[category as keyof typeof productDatabase] || [];

    return (
        <CategoryPageClient
            id={id}
            category={category}
            categoryName={categoryName}
            products={products}
        />
    );
}
