import { Head, Link, router } from '@inertiajs/react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import {
    Item, ItemActions,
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
import { destroy as destroyProduct } from '@/routes/products';
import { destroy as destroyStorage } from '@/routes/storages';
import { Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Coquille branchee sur ProductController::index. Elle vit sur le verso : la
 * tonalite et la zone laterale lui viennent de lib/faces.ts, elle n a rien a
 * declarer.
 */
export default function ProductsIndex({ storages, products, or_storage }: { products: Product[], storages: Storage[], or_storage: Storage | null | undefined }) {

    const handleDeleteProduct = (item: Product) => {
        if (!window.confirm(`Supprimer "${item.name}" ? Cette action est irréversible.`)) {
            return;
        }

        router
            .optimistic<{ products: Product[] }>((props) => ({
                products: props.products.filter((p) => p.id !== item.id),
            }))
            .delete(destroyProduct({ product: item }), {
                preserveScroll: true,
            });
    };

    const handleDeleteStorage = (item: Storage) => {
        if (
            !window.confirm(
                `Supprimer "${item.name}" (et tous ses produits liés) ? Cette action est irréversible.`,
            )
        ) {
            return;
        }

        router
            .optimistic<{ storages: Storage[] }>((props) => ({
                storages: props.storages.filter((s) => s.id !== item.id),
            }))
            .delete(destroyStorage({ storage: item }), {
                preserveScroll: true,
            });
    }

    return (
        <>
            <Head title="Produits" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Produits"
                    description={products.length + ' reference(s).'}
                    actions={
                        <>
                            <div className="flex flex-row items-center gap-4">
                                {or_storage && (
                                    <Button
                                        variant="default"
                                        onClick={() =>
                                            handleDeleteStorage(or_storage)
                                        }
                                    >
                                        Supprimer ce stockage
                                    </Button>
                                )}
                                <ProductsCreate
                                    storages={storages}
                                    or_storage={or_storage ?? null}
                                />
                            </div>
                        </>
                    }
                />

                {products.length === 0 ? (
                    <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Aucun produit n'a encore été enregistré.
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
                                        <ItemActions>
                                            <button
                                                className="px-4 py-3"
                                                onClick={() =>
                                                    handleDeleteProduct(product)
                                                }
                                            >
                                                <Trash size={16} />
                                            </button>
                                        </ItemActions>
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
