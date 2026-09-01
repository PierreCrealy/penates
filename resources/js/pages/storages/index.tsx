import { Head, Link } from '@inertiajs/react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import StoragesCreate from '@/pages/storages/create';
import { index as productsIndex } from '@/routes/products';
import type { Storage } from '@/types';
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemHeader,
    ItemTitle,
} from '@/components/ui/item';

/** Coquille branchee sur StorageController::index. */
export default function StoragesIndex({ storages }: { storages: Storage[] }) {
    return (
        <>
            <Head title="Stockages" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Stockages"
                    description={
                        storages.length +
                        ' emplacement(s), pour ' +
                        storages.reduce(
                            (acc, storage) =>
                                (storage.products?.length as number) +
                                (acc ?? 0),
                            0,
                        ) +
                        ' produit(s).'
                    }
                    actions={
                        <>
                            <div className="flex flex-row gap-4 items-center">
                                <Link href={productsIndex.url()}>
                                    <Button variant="default">
                                        Voir tous les produits
                                    </Button>
                                </Link>
                                <StoragesCreate />
                            </div>
                        </>
                    }
                />

                {storages.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Aucun stockage n'a encore été enregistré.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <ItemGroup className="grid grid-cols-2 gap-6 lg:grid-cols-3">
                            {storages.map((storage) => (
                                <>
                                    <Link
                                        key={storage.id}
                                        href={productsIndex.url({
                                            storage: storage,
                                        })}
                                        className="col-span-1 flex flex-col gap-2 rounded-lg border border-border bg-background transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                    >
                                        <Item
                                            key={storage.id}
                                            variant="outline"
                                        >
                                            <ItemHeader>
                                                <img
                                                    src="https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop"
                                                    alt={storage.name}
                                                    width={128}
                                                    height={128}
                                                    className="aspect-square w-full rounded-sm object-cover"
                                                />
                                            </ItemHeader>
                                            <ItemContent className="mt-4">
                                                <ItemTitle>
                                                    {storage.name}
                                                </ItemTitle>
                                                <ItemDescription className="mt-1 flex flex-col">
                                                    <span>
                                                        {storage.products
                                                            ?.length ?? 0}{' '}
                                                        produit(s)
                                                    </span>
                                                    <span>
                                                        {storage.movements
                                                            ?.length ?? 0}{' '}
                                                        mouvement(s)
                                                    </span>
                                                </ItemDescription>
                                            </ItemContent>
                                        </Item>
                                    </Link>
                                </>
                            ))}
                        </ItemGroup>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

StoragesIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
