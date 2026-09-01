import { Form } from '@inertiajs/react';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { toDateInputValue } from '@/lib/helpers';
import {
    store as storeProduct,
    update as updateProduct,
} from '@/routes/products';
import type { Product, Storage } from '@/types';

type ProductForm = {
    name: string;
    storage_id: number;
    expired_at: string;
    quantity?: number;
    current_storage?: number;
};

export type ProductFormDrawerProps = {
    storages: Storage[];
    product?: Product;
    currentStorage?: Storage | null;
    trigger?: React.ReactNode;
};

export default function ProductFormDrawer({
    storages,
    product,
    currentStorage,
    trigger,
}: ProductFormDrawerProps) {
    const isEdit = product !== undefined;
    const [open, setOpen] = React.useState(false);

    const defaultStorageId = (
        product?.storages?.[0]?.id ?? currentStorage?.id
    )?.toString();

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                {trigger ?? (
                    <Button variant="outline">
                        {isEdit ? 'Éditer' : 'Ajouter'}
                    </Button>
                )}
            </DrawerTrigger>

            <DrawerContent
                showHandle
                className="mx-auto max-w-5xl border-0 bg-transparent px-4 md:px-8 lg:px-12"
            >
                <div className="flex flex-col rounded-t-xl bg-paper ring-1 ring-paper-edge">
                    <DrawerHeader>
                        <DrawerTitle>
                            {isEdit
                                ? "Édition d'un produit"
                                : "Ajout d'un produit"}
                        </DrawerTitle>
                        <DrawerDescription>
                            Définis les informations de ce produit.
                        </DrawerDescription>
                    </DrawerHeader>

                    <div className="flex-1 p-4">
                        <Form<ProductForm>
                            {...(isEdit
                                ? updateProduct.form(product)
                                : storeProduct.form())}
                            disableWhileProcessing
                            resetOnSuccess={!isEdit}
                            onSuccess={() => setOpen(false)}
                            options={{ preserveScroll: true }}
                        >
                            {({ processing, errors }) => (
                                <>
                                    {!isEdit && currentStorage && (
                                        <input
                                            type="hidden"
                                            name="current_storage_id"
                                            value={currentStorage.id}
                                        />
                                    )}

                                    <FieldGroup className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
                                        <Field>
                                            <FieldLabel htmlFor="storage_id">
                                                Stockage
                                            </FieldLabel>
                                            <Select
                                                name="storage_id"
                                                defaultValue={defaultStorageId}
                                            >
                                                <SelectTrigger className="w-full max-w-48">
                                                    <SelectValue placeholder="Choisir un stockage" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        <SelectLabel>
                                                            Stockages
                                                        </SelectLabel>
                                                        {storages.map(
                                                            (storage) => (
                                                                <SelectItem
                                                                    key={
                                                                        storage.id
                                                                    }
                                                                    value={storage.id.toString()}
                                                                >
                                                                    {
                                                                        storage.name
                                                                    }
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                            {errors.storage_id && (
                                                <span className="text-xs text-destructive">
                                                    {errors.storage_id}
                                                </span>
                                            )}
                                        </Field>
                                    </FieldGroup>

                                    <FieldGroup className="mb-8 grid grid-cols-1 gap-4">
                                        <Field>
                                            <FieldLabel htmlFor="name">
                                                Nom
                                            </FieldLabel>
                                            <Input
                                                id="name"
                                                name="name"
                                                defaultValue={product?.name}
                                                placeholder="Le nom de votre super produit"
                                            />
                                            {errors.name && (
                                                <span className="text-xs text-destructive">
                                                    {errors.name}
                                                </span>
                                            )}
                                        </Field>
                                    </FieldGroup>

                                    <FieldGroup className="mb-8 grid grid-cols-1 gap-4">
                                        <Field>
                                            <FieldLabel htmlFor="expired_at">
                                                Expire le
                                            </FieldLabel>
                                            <Input
                                                type="date"
                                                id="expired_at"
                                                name="expired_at"
                                                defaultValue={toDateInputValue(
                                                    product?.expired_at,
                                                )}
                                            />
                                            {errors.expired_at && (
                                                <span className="text-xs text-destructive">
                                                    {errors.expired_at}
                                                </span>
                                            )}
                                        </Field>
                                    </FieldGroup>

                                    {!isEdit && (
                                        <FieldGroup className="mb-8 grid grid-cols-1 gap-4">
                                            <Field>
                                                <FieldLabel htmlFor="quantity">
                                                    Quantité de départ
                                                </FieldLabel>
                                                <Input
                                                    id="quantity"
                                                    name="quantity"
                                                    placeholder="Quantité à assigner pour ce nouveau produit"
                                                />
                                                {errors.quantity && (
                                                    <span className="text-xs text-destructive">
                                                        {errors.quantity}
                                                    </span>
                                                )}
                                            </Field>
                                        </FieldGroup>
                                    )}

                                    <DrawerFooter className="flex flex-row items-center justify-end">
                                        <DrawerClose asChild>
                                            <Button variant="outline">
                                                Annuler
                                            </Button>
                                        </DrawerClose>
                                        <Button type="submit">
                                            {processing
                                                ? 'Enregistrement...'
                                                : 'Enregistrer'}
                                        </Button>
                                    </DrawerFooter>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}
