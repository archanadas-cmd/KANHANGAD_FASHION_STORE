import fs from 'fs';
import path from 'path';
import { Store, Product } from '@/types/admin';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORES_FILE = path.join(DATA_DIR, 'stores.json');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function readStores(): Store[] {
    try {
        if (!fs.existsSync(STORES_FILE)) {
            fs.writeFileSync(STORES_FILE, '[]');
            return [];
        }
        const data = fs.readFileSync(STORES_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading stores:', error);
        return [];
    }
}

export function writeStores(stores: Store[]): void {
    try {
        fs.writeFileSync(STORES_FILE, JSON.stringify(stores, null, 2));
    } catch (error) {
        console.error('Error writing stores:', error);
        throw new Error('Failed to save stores');
    }
}

export function readProducts(): Product[] {
    try {
        if (!fs.existsSync(PRODUCTS_FILE)) {
            fs.writeFileSync(PRODUCTS_FILE, '[]');
            return [];
        }
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading products:', error);
        return [];
    }
}

export function writeProducts(products: Product[]): void {
    try {
        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    } catch (error) {
        console.error('Error writing products:', error);
        throw new Error('Failed to save products');
    }
}
