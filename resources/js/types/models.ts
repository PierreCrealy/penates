/**
 * Formes renvoyees par les controleurs web. Elles suivent les colonnes des
 * migrations ; les relations ne sont presentes que lorsque le controleur les
 * a chargees explicitement.
 */

export type Storage = {
    id: number;
    name: string;
    slug: string;
    created_at: string;
    updated_at: string;
    products?: Product[];
    movements?: Movement[];
};

export type Product = {
    id: number;
    name: string;
    quantity: number;
    expired_at: string;
    created_at: string;
    updated_at: string;
    movements?: Movement[];
    storages?: Storage[];
};

export type Movement = {
    id: number;
    product_id: number;
    storage_id: number;
    quantity: number;
    before: number;
    after: number;
    created_at: string;
    updated_at: string;
    product?: Product;
    storage?: Storage;
};

export type Grocery = {
    id: number;
    name: string;
    checked: boolean;
    created_at: string;
    updated_at: string;
};

export type Settings = {
    alerts_on_expiration: boolean;
    expiration_warning_days: number;
    alerts_mails: string[];
};

export type AlertType = 'expiring_soon' | 'out_of_stock';

export type Alert = {
    id: number;
    type: AlertType;
    product_id: number | null;
    reference: string;
    title: string;
    content: string | null;
    url: string | null;
    seen_at: string | null;
    created_at: string;
    updated_at: string;
};
