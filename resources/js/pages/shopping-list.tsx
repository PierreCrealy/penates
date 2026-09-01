import { Head, router, Form } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import * as React from 'react';

import PageHeader from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { update as updateGrocery, store as storeGrocery, destroy as destroyGrocery, destroyAll as destroyAllGrocery } from '@/routes/groceries';

import type { Grocery } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';

/**
 * RECTO — la face claire, sans zone laterale : elle se veut lisible d'un coup
 * d'oeil, en magasin, sur telephone.
 */

export default function ShoppingList({groceries}: {groceries: Grocery[]}) {

    const handleUpdate = (item: Grocery) => {
        router
            .optimistic<{ groceries: Grocery[] }>((props) => ({
                groceries: props.groceries.map((g) =>
                    g.id === item.id ? { ...g, checked: !g.checked } : g,
                ),
            }))
            .put(
                updateGrocery({ grocery: item }),
                { name: item.name, checked: !item.checked },
                { preserveScroll: true },
            );
    }

    const handleDelete = (item: Grocery) => {
        if (
            !window.confirm(
                `Supprimer "${item.name}" ? Cette action est irréversible.`,
            )
        ) {
            return;
        }

        router
            .optimistic<{ groceries: Grocery[] }>((props) => ({
                groceries: props.groceries.filter((g) => g.id !== item.id),
            }))
            .delete(destroyGrocery({ grocery: item }), {
                preserveScroll: true,
            });
    }

    return (
        <>
            <Head title="Liste de courses" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Liste de courses"
                    description="Ce qu il reste a acheter."
                    actions={
                        <>
                            {groceries.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        router.delete(destroyAllGrocery())
                                    }
                                    className="rounded-lg border px-2 py-1 hover:bg-accent"
                                >
                                    Vider
                                </button>
                            )}
                        </>
                    }
                />

                <div className="mb-8 flex flex-col items-start gap-4 pb-6">
                    <p>Ajouter un item sur votre liste de courses.</p>

                    <Form
                        {...storeGrocery.form()}
                        resetOnSuccess
                        options={{ preserveScroll: true }}
                        className="flex w-full flex-col gap-2"
                    >
                        {({ processing, errors }) => (
                            <div className="flex flex-row justify-between">
                                <input
                                    name="name"
                                    required
                                    disabled={processing}
                                    className="border-b-2"
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive">
                                        {errors.name}
                                    </p>
                                )}

                                <input type="hidden" name="checked" value={0} />

                                <button
                                    type="submit"
                                    className="mr-0 rounded-lg border px-2 py-1 hover:bg-accent"
                                >
                                    Ajouter
                                </button>
                            </div>
                        )}
                    </Form>
                </div>

                {groceries.length === 0 ? (
                    <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Votre liste de courses est vide pour le moment.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <ul className="flex flex-col gap-2">
                            {groceries.map((grocery) => {
                                return (
                                    <li
                                        key={grocery.id}
                                        className="flex w-full flex-row justify-between gap-4"
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleUpdate(grocery)
                                            }
                                            aria-pressed={grocery.checked}
                                            className={cn(
                                                'flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left',
                                                'border border-border text-sm transition-colors',
                                                'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                                                grocery.checked
                                                    ? 'bg-muted text-muted-foreground line-through'
                                                    : 'bg-background text-foreground hover:bg-accent',
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    'size-4 shrink-0 rounded-full border',
                                                    grocery.checked
                                                        ? 'border-transparent bg-primary'
                                                        : 'border-border',
                                                )}
                                            />
                                            {grocery.name}
                                        </button>
                                        <button
                                            className="px-4 py-3"
                                            onClick={() =>
                                                handleDelete(grocery)
                                            }
                                        >
                                            <Trash size={16} />
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

ShoppingList.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
