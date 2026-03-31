import mongoose, { Schema, Document, Model } from 'mongoose';

export type CartItemType = {
    id: string;
    storeId: string;
    storeName: string;
    name: string;
    image: string;
    occasion: string;
    price?: number;
};

export type PurchaseItemType = CartItemType & {
    purchasedAt: Date;
};

export interface IUser extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    email: string;
    phone: string;
    password: string;
    cart: CartItemType[];
    purchases: PurchaseItemType[];
    createdAt: Date;
    updatedAt: Date;
}

const CartItemSchema = new Schema<CartItemType>({
    id: { type: String, required: true },
    storeId: { type: String, required: true },
    storeName: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    occasion: { type: String, required: true },
    price: { type: Number, default: 500 },
});

const PurchaseItemSchema = new Schema<PurchaseItemType>({
    id: { type: String, required: true },
    storeId: { type: String, required: true },
    storeName: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    occasion: { type: String, required: true },
    price: { type: Number, default: 500 },
    purchasedAt: { type: Date, default: Date.now },
});

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        phone: { type: String, required: true, trim: true },
        password: { type: String, required: true },
        cart: { type: [CartItemSchema], default: [] },
        purchases: { type: [PurchaseItemSchema], default: [] },
    },
    { timestamps: true }
);

const existingUserModel = mongoose.models.User as Model<IUser> | undefined;

if (existingUserModel && !existingUserModel.schema.path('purchases')) {
    delete mongoose.models.User;
}

const User: Model<IUser> =
    (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>('User', UserSchema);

export default User;
