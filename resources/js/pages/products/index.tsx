import { Head, router } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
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
import ProductFormDrawer from '@/pages/products/product-form-drawer';
import { destroy as destroyProduct } from '@/routes/products';
import { destroy as destroyStorage } from '@/routes/storages';
import type { Product, Storage } from '@/types';

export default function ProductsIndex({ storages, products, currentStorage }: { products: Product[], storages: Storage[], currentStorage: Storage | null | undefined }) {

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
                    title={currentStorage ? currentStorage.name : 'Produits'}
                    description={
                        products.length + ' référence(s) de produit(s).'
                    }
                    actions={
                        <>
                            <div className="flex flex-row items-center gap-4">
                                {currentStorage && (
                                    <Button
                                        variant="default"
                                        onClick={() =>
                                            handleDeleteStorage(currentStorage)
                                        }
                                    >
                                        Supprimer ce stockage
                                    </Button>
                                )}
                                <ProductFormDrawer
                                    storages={storages}
                                    currentStorage={currentStorage ?? null}
                                    trigger={
                                        <Button variant="outline">
                                            Ajouter
                                        </Button>
                                    }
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
                                <>
                                    <div className="flex w-full flex-row justify-between gap-4">
                                        <Item
                                            key={product.id}
                                            variant="outline"
                                            className="transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                        >
                                            <ProductFormDrawer
                                                storages={storages}
                                                product={product}
                                                trigger={
                                                    <div className="flex flex-1 items-center gap-4 rounded-lg text-left">
                                                        <ItemMedia variant="image">
                                                            <img
                                                                src="https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop"
                                                                alt={
                                                                    product.name
                                                                }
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
                                                                {product.expired_at && (
                                                                    <>
                                                                        Expire le {product.expired_at}
                                                                    </>
                                                                )}
                                                            </ItemDescription>
                                                        </ItemContent>
                                                        <ItemContent className="flex-none text-center">
                                                            <ItemDescription>
                                                                {
                                                                    product.quantity
                                                                }
                                                            </ItemDescription>
                                                        </ItemContent>
                                                    </div>
                                                }
                                            />
                                        </Item>
                                        <button
                                            className="px-4 py-3"
                                            onClick={() =>
                                                handleDeleteProduct(product)
                                            }
                                        >
                                            <Trash size={16} />
                                        </button>
                                    </div>
                                </>
                            ))}
                        </ItemGroup>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

ProductsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
