import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { connectDB } from '@/lib/db';
import User, { CartItemType, PurchaseItemType } from '@/lib/models/User';
import Product from '@/lib/models/Product';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');

async function getUserId(req: NextRequest): Promise<string | null> {
  const token = req.cookies.get('user_token')?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload.id as string;
  } catch {
    return null;
  }
}

// POST /api/cart/checkout
// Deducts one stock per cart item and clears the cart on success.
export async function POST(req: NextRequest) {
  const userId = await getUserId(req);
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await connectDB();

  const user = await User.findById(userId);
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const cartItems = (user.cart || []) as CartItemType[];
  if (cartItems.length === 0) {
    return NextResponse.json({
      message: 'Cart is empty',
      purchasedCount: 0,
      cart: [],
    });
  }

  const updatedProductIds: string[] = [];
  let totalAmount = 0;

  try {
    for (const item of cartItems) {
      const updated = await Product.findOneAndUpdate(
        { id: item.id, available: true, stock: { $gt: 0 } },
        { $inc: { stock: -1 } },
        { new: true }
      )
        .select('id price')
        .lean();

      if (!updated) {
        if (updatedProductIds.length > 0) {
          await Product.updateMany(
            { id: { $in: updatedProductIds } },
            { $inc: { stock: 1 } }
          );
        }

        return NextResponse.json(
          { error: `Some items are unavailable or out of stock: ${item.name}` },
          { status: 409 }
        );
      }

      updatedProductIds.push(item.id);
      totalAmount += Number(updated.price ?? item.price ?? 500);
    }

    const purchasedItems: PurchaseItemType[] = cartItems.map((item) => ({
      ...item,
      purchasedAt: new Date(),
    }));

    user.purchases = [...purchasedItems, ...(user.purchases || [])];

    user.cart = [];
    await user.save();

    return NextResponse.json({
      message: 'Purchase successful',
      purchasedCount: cartItems.length,
      totalAmount,
      purchases: user.purchases,
      cart: [],
    });
  } catch {
    if (updatedProductIds.length > 0) {
      await Product.updateMany(
        { id: { $in: updatedProductIds } },
        { $inc: { stock: 1 } }
      );
    }

    return NextResponse.json({ error: 'Checkout failed' }, { status: 500 });
  }
}
