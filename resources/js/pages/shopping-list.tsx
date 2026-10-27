import { Form, Head, router } from '@inertiajs/react';
import { Check, Trash } from 'lucide-react';
import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import {
    destroy as destroyGrocery,
    destroyAll as destroyAllGrocery,
    store as storeGrocery,
    update as updateGrocery,
} from '@/routes/groceries';
import type { Grocery } from '@/types';

/**
 * RECTO — la face claire, sans zone laterale : elle se veut lisible d'un coup
 * d'oeil, en magasin, sur telephone.
 */

type GroceryRowProps = {
    grocery: Grocery;
    onToggle: (grocery: Grocery) => void;
    onDelete: (grocery: Grocery) => void;
};

function GroceryRow({ grocery, onToggle, onDelete }: GroceryRowProps) {
    return (
        <li className="flex w-full flex-row justify-between gap-2">
            <button
                type="button"
                onClick={() => onToggle(grocery)}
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
                        'flex size-5 shrink-0 items-center justify-center rounded-full border',
                        grocery.checked
                            ? 'border-transparent bg-primary text-primary-foreground'
                            : 'border-border',
                    )}
                >
                    {grocery.checked && <Check size={12} strokeWidth={3} />}
                </span>
                {grocery.name}
            </button>
            <button
                type="button"
                aria-label={`Supprimer « ${grocery.name} »`}
                onClick={() => onDelete(grocery)}
                className="rounded-lg px-4 py-3 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
                <Trash size={16} />
            </button>
        </li>
    );
}

function GrocerySection({
    title,
    groceries,
    onToggle,
    onDelete,
}: {
    title: string;
    groceries: Grocery[];
    onToggle: (grocery: Grocery) => void;
    onDelete: (grocery: Grocery) => void;
}) {
    if (groceries.length === 0) {
        return null;
    }

    return (
        <section className="mb-6">
            <h2 className="mb-2 text-xs font-medium text-muted-foreground">
                {title} ({groceries.length})
            </h2>
            <ul className="flex flex-col gap-2">
                {groceries.map((grocery) => (
                    <GroceryRow
                        key={grocery.id}
                        grocery={grocery}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </ul>
        </section>
    );
}

export default function ShoppingList({ groceries }: { groceries: Grocery[] }) {
    const inputRef = React.useRef<HTMLInputElement>(null);

    const toBuy = groceries.filter((grocery) => !grocery.checked);
    const inCart = groceries.filter((grocery) => grocery.checked);

    let description = "Ce qu'il reste à acheter.";

    if (groceries.length > 0) {
        description =
            toBuy.length === 0
                ? 'Tout est dans le panier.'
                : `${toBuy.length} article${toBuy.length > 1 ? 's' : ''} à acheter.`;
    }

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
    };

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
    };

    const handleDeleteAll = () => {
        if (
            !window.confirm(
                `Vider toute la liste de courses (${groceries.length} article(s)) ? Cette action est irréversible.`,
            )
        ) {
            return;
        }

        router
            .optimistic<{ groceries: Grocery[] }>(() => ({ groceries: [] }))
            .delete(destroyAllGrocery(), { preserveScroll: true });
    };

    return (
        <>
            <Head title="Liste de courses" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Liste de courses"
                    description={description}
                    actions={
                        groceries.length > 0 && (
                            <Button variant="outline" onClick={handleDeleteAll}>
                                Vider
                            </Button>
                        )
                    }
                />

                <Form
                    {...storeGrocery.form()}
                    resetOnSuccess
                    options={{ preserveScroll: true }}
                    onSuccess={() => inputRef.current?.focus()}
                    className="mb-6 flex flex-col gap-1"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="flex flex-row gap-2">
                                <input type="hidden" name="checked" value={0} />
                                <Input
                                    ref={inputRef}
                                    name="name"
                                    required
                                    autoComplete="off"
                                    aria-label="Article à ajouter"
                                    aria-invalid={
                                        errors.name ? true : undefined
                                    }
                                    placeholder="Ajouter un article…"
                                    readOnly={processing}
                                />
                                <Button type="submit" disabled={processing}>
                                    Ajouter
                                </Button>
                            </div>
                            {errors.name && (
                                <span className="text-xs text-destructive">
                                    {errors.name}
                                </span>
                            )}
                        </>
                    )}
                </Form>

                {groceries.length === 0 ? (
                    <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Votre liste de courses est vide pour le moment.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <GrocerySection
                            title="À acheter"
                            groceries={toBuy}
                            onToggle={handleUpdate}
                            onDelete={handleDelete}
                        />
                        <GrocerySection
                            title="Dans le panier"
                            groceries={inCart}
                            onToggle={handleUpdate}
                            onDelete={handleDelete}
                        />
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

ShoppingList.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
