import { Head, Link } from '@inertiajs/react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemMedia,
    ItemTitle,
} from '@/components/ui/item';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import type { Product, Storage } from '@/types';
import ProductsCreate from '@/pages/products/create';

/**
 * Coquille branchee sur ProductController::index. Elle vit sur le verso : la
 * tonalite et la zone laterale lui viennent de lib/faces.ts, elle n a rien a
 * declarer.
 */
export default function ProductsIndex({ storages, products, or_storage }: { products: Product[], storages: Storage[], or_storage: Storage | null | undefined }) {
    return (
        <>
            <Head title="Produits" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Produits"
                    description={products.length + ' reference(s).'}
                    actions={
                        <>
                            <ProductsCreate storages={storages} or_storage={or_storage ?? null}/>
                        </>
                    }
                />

                {products.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Aucun produit enregistre.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <ItemGroup className="gap-4">
                            {products.map((product) => (
                                <Link
                                    href="#"
                                    className="col-span-1 flex flex-col rounded-lg border border-border bg-background transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <Item key={product.id} variant="outline">
                                        <ItemMedia variant="image">
                                            <img
                                                src="https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop"
                                                alt={product.name}
                                                width={32}
                                                height={32}
                                                className="object-cover grayscale"
                                            />
                                        </ItemMedia>
                                        <ItemContent>
                                            <ItemTitle className="line-clamp-1">
                                                {product.name}
                                            </ItemTitle>
                                            <ItemDescription>
                                                Fake description.
                                            </ItemDescription>
                                        </ItemContent>
                                        <ItemContent className="flex-none text-center">
                                            <ItemDescription>
                                                {product.quantity}
                                            </ItemDescription>
                                        </ItemContent>
                                    </Item>
                                </Link>
                            ))}
                        </ItemGroup>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

ProductsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
