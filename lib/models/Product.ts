import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
    id: string;
    name: string;
    storeId: string;
    category: string;
    subcategory: string;
    occasion: string;
    color: string;
    sizes: string[];
    image: string;
    available: boolean;
    featured: boolean;
    stock: number;
    price: number;
}

const ProductSchema = new Schema<IProduct>({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    storeId: { type: String, required: true },
    category: { type: String, default: '' },
    subcategory: { type: String, default: '' },
    occasion: { type: String, default: '' },
    color: { type: String, default: '' },
    sizes: { type: [String], default: [] },
    image: { type: String, default: '' },
    available: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    stock: { type: Number, default: 100 },
    price: { type: Number, default: 500 },
}, { timestamps: true });

const Product: Model<IProduct> =
    mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
