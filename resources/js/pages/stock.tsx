import { Head, Link } from '@inertiajs/react';
import { ArrowUpDown, Refrigerator } from 'lucide-react';
import * as React from 'react';
import AppLayout from '@/layouts/app-layout';
import { index as movementsIndex } from '@/routes/movements';
import { index as storagesIndex } from '@/routes/storages';
import type { Product } from '@/types';

/**
 * VERSO — la face sombre, avec zone laterale : un outil de gestion dense,
 * pense pour un usage pose.
 */

export default function Stock({firstToExpireSoon}: {firstToExpireSoon: Product|null|undefined}) {
    return (
        <>
            <Head title="Gestion des stocks" />

            <hr className="my-4" />
            {firstToExpireSoon !== null ? (
                <>
                    <div className="my-8 grid grid-cols-1 gap-4">
                        <div className="flex flex-col gap-2 rounded-lg border border-border bg-background p-5">
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="text-lg font-medium text-foreground">
                                    Produit au plus proche de sa DLC - test
                                </h2>
                                {firstToExpireSoon?.expired_at}
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm text-muted-foreground">
                                    | {firstToExpireSoon?.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {firstToExpireSoon?.quantity.toLocaleString()}{' '}
                                    &nbsp;
                                    {(firstToExpireSoon?.storages?.length ?? 0) >
                                    0 ? (
                                        <>
                                            dans &nbsp;
                                            {firstToExpireSoon?.storages?.map(
                                                (storage) => storage.name,
                                            )}
                                        </>
                                    ) : (
                                        ''
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    Aucun produit proche de sa DLC ou n'a été enregistré.
                </p>
            )}

            <hr className="my-4" />

            <div className="grid gap-4 lg:grid-cols-3">
                <Link
                    href={storagesIndex.url()}
                    className="col-span-2 flex flex-col gap-2 rounded-lg border border-border bg-background p-5 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                    <Refrigerator
                        size={18}
                        strokeWidth={2}
                        className="text-muted-foreground"
                    />
                    <span className="text-sm font-medium text-foreground">
                        Stockages
                    </span>
                    <span className="text-xs text-muted-foreground">
                        Où les choses sont rangées.
                    </span>
                </Link>
                <Link
                    href={movementsIndex.url()}
                    className="col-span-1 flex flex-col gap-2 rounded-lg border border-border bg-background p-5 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                    <ArrowUpDown
                        size={18}
                        strokeWidth={2}
                        className="text-muted-foreground"
                    />
                    <span className="text-sm font-medium text-foreground">
                        Mouvements
                    </span>
                    <span className="text-xs text-muted-foreground">
                        Ce qui entre et ce qui sort.
                    </span>
                </Link>
            </div>
        </>
    );
}

Stock.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
