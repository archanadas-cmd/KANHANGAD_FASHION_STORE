export interface Store {
    id: string;
    name: string;
    category: 'Men' | 'Women' | 'Premium';
    location: string;
    image: string;
    whatsapp: string;
    description: string;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Product {
    id: string;
    name: string;
    storeId: string;
    storeName: string;
    category: string;
    occasion: string;
    image: string;
    available: boolean;
    displayOnHomepage: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface DashboardStats {
    totalStores: number;
    totalProducts: number;
    activeStores: number;
    availableProducts: number;
    recentItems: Array<{
        id: string;
        name: string;
        type: 'store' | 'product';
        createdAt: string;
    }>;
}

export interface AdminSession {
    authenticated: boolean;
    expiresAt?: number;
}
