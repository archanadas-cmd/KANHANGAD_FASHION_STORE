import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IStoreOwner extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    email: string;
    password: string;
    storeId: string;
    createdAt: Date;
    updatedAt: Date;
}

const StoreOwnerSchema = new Schema<IStoreOwner>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true },
        storeId: { type: String, required: true, unique: true },
    },
    { timestamps: true }
);

const StoreOwner: Model<IStoreOwner> =
    mongoose.models.StoreOwner || mongoose.model<IStoreOwner>('StoreOwner', StoreOwnerSchema);

export default StoreOwner;
