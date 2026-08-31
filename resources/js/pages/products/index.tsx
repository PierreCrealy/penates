import { Head } from '@inertiajs/react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import type { Product } from '@/types';

/**
 * Coquille branchee sur ProductController::index. Elle vit sur le verso : la
 * tonalite et la zone laterale lui viennent de lib/faces.ts, elle n a rien a
 * declarer.
 */
export default function ProductsIndex({ products }: { products: Product[] }) {
    return (
        <>
            <Head title="Produits" />

            <PageHeader
                title="Produits"
                description={products.length + ' reference(s).'}
                actions={
                    <>
                        <button
                            type="button"
                            onClick={() => console.log('click')}
                            className="rounded-lg border px-2 py-1 hover:bg-accent"
                        >
                            Ajouter
                        </button>
                    </>
                }
            />

            {products.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    Aucun produit enregistre.
                </p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {products.map((product) => (
                        <li
                            key={product.id}
                            className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm"
                        >
                            <span className="text-foreground">
                                {product.name}
                            </span>
                            <span className="text-muted-foreground">
                                {product.quantity}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

ProductsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
