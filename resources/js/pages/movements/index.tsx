import { Head } from '@inertiajs/react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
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

            <PageHeader
                title="Mouvements"
                description={movements.length + ' operation(s).'}
            />

            {movements.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    Aucun mouvement enregistre.
                </p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {movements.map((movement) => (
                        <li
                            key={movement.id}
                            className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm"
                        >
                            <span className="text-foreground">
                                {movement.product?.name ??
                                    'Produit #' + movement.product_id}
                            </span>
                            <span className="text-muted-foreground">
                                {movement.before} &rarr; {movement.after}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

MovementsIndex.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
