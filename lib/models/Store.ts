import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IStore extends Document {
    id: string;
    name: string;
    category: string;
    subcategory: string;
    description: string;
    tagline: string;
    location: string;
    image: string;
    whatsapp: string;
    featured: boolean;
    available: boolean;
    active: boolean;
}

const StoreSchema = new Schema<IStore>({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, default: '' },
    subcategory: { type: String, default: '' },
    description: { type: String, default: '' },
    tagline: { type: String, default: '' },
    location: { type: String, default: '' },
    image: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
}, { timestamps: true });

const Store: Model<IStore> =
    mongoose.models.Store || mongoose.model<IStore>('Store', StoreSchema);

export default Store;
