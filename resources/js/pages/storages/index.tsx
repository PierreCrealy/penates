import { Head } from '@inertiajs/react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import type { Storage } from '@/types';

/** Coquille branchee sur StorageController::index. */
export default function StoragesIndex({ storages }: { storages: Storage[] }) {
    return (
        <>
            <Head title="Stockages" />

            <PageHeader
                title="Stockages"
                description={storages.length + ' emplacement(s).'}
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

            {storages.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    Aucun stockage enregistre.
                </p>
            ) : (
                <ul className="grid gap-2 sm:grid-cols-2">
                    {storages.map((storage) => (
                        <li
                            key={storage.id}
                            className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm"
                        >
                            <span className="text-foreground">
                                {storage.name}
                            </span>
                            <span className="text-muted-foreground">
                                {storage.products?.length ?? 0}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

StoragesIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
