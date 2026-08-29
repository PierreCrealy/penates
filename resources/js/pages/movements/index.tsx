import { Head } from '@inertiajs/react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import type { Movement } from '@/types';

/** Coquille branchee sur MovementController::index. */
export default function MovementsIndex({
    movements,
}: {
    movements: Movement[];
}) {
    return (
        <>
            <Head title="Mouvements" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Mouvements"
                    description={movements.length + ' operation(s).'}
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

                {movements.length === 0 ? (
                    <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Aucun mouvement enregistre.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <ul className="flex flex-col gap-2">
                            {movements.map((movement) => (
                                <li
                                    key={movement.id}
                                    className="flex gap-4 px-2 py-1.5 text-sm"
                                >
                                    <div className="content-center items-center p-2">
                                        {movement.before > movement.after ? (
                                            <TrendingDown
                                                color="red"
                                                size={14}
                                            />
                                        ) : (
                                            <TrendingUp
                                                color="green"
                                                size={16}
                                            />
                                        )}
                                    </div>
                                    <div className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm">
                                        <span className="text-foreground">
                                            {movement.product?.name ??
                                                'Produit #' +
                                                    movement.product_id}
                                        </span>
                                        <span className="text-muted-foreground">
                                            {movement.before} &rarr;{' '}
                                            {movement.after}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

MovementsIndex.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
