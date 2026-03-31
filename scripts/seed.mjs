// Seed script: populates MongoDB with stores, products, and store owners
// Run with: node scripts/seed.mjs

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const MONGODB_URI = 'mongodb://localhost:27017/kanhangad-fashion';

// ── Schemas ───────────────────────────────────────────────────────────
const StoreSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: String, category: String, subcategory: String,
    description: String, tagline: String, location: String, image: String,
    whatsapp: String, featured: Boolean, available: Boolean, active: Boolean,
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: String, storeId: String, category: String,
    occasion: String, image: String, available: Boolean,
    featured: Boolean, stock: { type: Number, default: 100 },
}, { timestamps: true });

const StoreOwnerSchema = new mongoose.Schema({
    name: String, email: { type: String, unique: true },
    password: String, storeId: { type: String, unique: true },
}, { timestamps: true });

const Store = mongoose.models.Store || mongoose.model('Store', StoreSchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const StoreOwner = mongoose.models.StoreOwner || mongoose.model('StoreOwner', StoreOwnerSchema);

// ── Store owner credentials ────────────────────────────────────────────
const storeOwnerCredentials = [
    { storeId: 'esq-mens-store',  name: 'ESQ Manager',      email: 'esq@kanhangad.fashion',       password: 'esq@store123' },
    { storeId: 'effendi',          name: 'Effendi Owner',     email: 'effendi@kanhangad.fashion',    password: 'effendi@store123' },
    { storeId: 'espanche',         name: 'Espanche Owner',    email: 'espanche@kanhangad.fashion',   password: 'espanche@store123' },
    { storeId: 'trends',           name: 'Trends Manager',    email: 'trends@kanhangad.fashion',     password: 'trends@store123' },
    { storeId: 'shobhika',         name: 'Shobhika Owner',    email: 'shobhika@kanhangad.fashion',   password: 'shobhika@store123' },
    { storeId: 'mubarak-shop',     name: 'Mubarak Manager',   email: 'mubarak@kanhangad.fashion',    password: 'mubarak@store123' },
];

// ── Seed ─────────────────────────────────────────────────────────────────
async function seed() {
    console.log('🔌 Connecting to MongoDB…');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to kanhangad-fashion\n');

    // Stores
    const storesRaw = JSON.parse(readFileSync(join(rootDir, 'data/stores.json'), 'utf-8'));
    console.log(`📦 Seeding ${storesRaw.length} stores…`);
    for (const s of storesRaw) {
        await Store.updateOne({ id: s.id }, { $set: s }, { upsert: true });
        process.stdout.write(`  ✔ ${s.name}\n`);
    }

    // Products (with stock: 100)
    const productsRaw = JSON.parse(readFileSync(join(rootDir, 'data/products.json'), 'utf-8'));
    console.log(`\n🛍️  Seeding ${productsRaw.length} products…`);
    for (const p of productsRaw) {
        await Product.updateOne({ id: p.id }, { $set: { ...p, stock: p.stock ?? 100, available: p.available ?? true } }, { upsert: true });
    }
    console.log(`  ✔ ${productsRaw.length} products seeded`);

    // Store owners
    console.log(`\n👤 Seeding ${storeOwnerCredentials.length} store owners…`);
    for (const cred of storeOwnerCredentials) {
        const existing = await StoreOwner.findOne({ email: cred.email });
        if (existing) {
            process.stdout.write(`  ⏭  ${cred.email} (already exists)\n`);
            continue;
        }
        const hash = await bcrypt.hash(cred.password, 10);
        await StoreOwner.create({ name: cred.name, email: cred.email, password: hash, storeId: cred.storeId });
        process.stdout.write(`  ✔ ${cred.email} → password: ${cred.password}\n`);
    }

    await mongoose.disconnect();
    console.log('\n🎉 Seed complete! Refresh MongoDB Compass to see the data.\n');
    console.log('Store Owner Login Credentials:');
    console.table(storeOwnerCredentials.map(c => ({ email: c.email, password: c.password, storeId: c.storeId })));
}

seed().catch(err => {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
});
