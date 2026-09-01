import { Form } from '@inertiajs/react';
import { format } from 'date-fns';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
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
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { store as storeProduct } from '@/routes/products';
import type { Storage } from '@/types';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

/** Coquille branchee sur MovementController::create. */

type ProductForm = {
    name: string;
    storage_id: number;
    expired_at: string;
    quantity: number | null | undefined;
    or_storage_id: number | null | undefined;
}
export default function ProductsCreate({storages, or_storage}: { storages: Storage[], or_storage: Storage | null | undefined}) {
    const [date, setDate] = React.useState<Date>();

    return (
        <>
            <Drawer dismissible={true}>
                <DrawerTrigger asChild>
                    <Button variant="outline">Ajouter</Button>
                </DrawerTrigger>
                <DrawerContent
                    showHandle={true}
                    className="mx-auto max-w-5xl border-0 bg-transparent px-4 md:px-8 lg:px-12"
                >
                    <div className="flex flex-col rounded-t-xl bg-paper ring-1 ring-paper-edge">
                        <DrawerHeader>
                            <DrawerTitle>Ajout d'un produit</DrawerTitle>
                            <DrawerDescription>
                                Définis les informations de ce produit.
                            </DrawerDescription>
                        </DrawerHeader>
                        <div className="flex-1 p-4">
                            <Form<ProductForm>
                                {...storeProduct.form()}
                                disableWhileProcessing
                                resetOnSuccess
                                options={{ preserveScroll: true }}
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <Input
                                            type="hidden"
                                            name="or_storage_id"
                                            value={or_storage?.id}
                                        />
                                        <FieldGroup className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
                                            <Field>
                                                <FieldLabel htmlFor="storage_id">
                                                    Stockage
                                                </FieldLabel>
                                                <Select
                                                    name="storage_id"
                                                    defaultValue={or_storage?.id.toString()}
                                                >
                                                    <SelectTrigger className="w-full max-w-48">
                                                        <SelectValue />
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
                                                    placeholder="La date où votre super produit atteint sa dlc"
                                                />
                                                {errors.expired_at && (
                                                    <span className="text-xs text-destructive">
                                                        {errors.expired_at}
                                                    </span>
                                                )}
                                            </Field>
                                        </FieldGroup>

                                        <FieldGroup className="mb-8 grid grid-cols-1 gap-4">
                                            <Field>
                                                <FieldLabel htmlFor="quantity">
                                                    Quantité
                                                </FieldLabel>
                                                <Input
                                                    id="quantity"
                                                    name="quantity"
                                                    defaultValue="0"
                                                />
                                                {errors.quantity && (
                                                    <span className="text-xs text-destructive">
                                                        {errors.quantity}
                                                    </span>
                                                )}
                                            </Field>
                                        </FieldGroup>

                                        <DrawerFooter className="flex flex-row items-center justify-end">
                                            <Button type="submit">
                                                {processing
                                                    ? 'Enregistrement...'
                                                    : 'Enregistrer'}
                                            </Button>
                                            <DrawerClose asChild>
                                                <Button>Fermer</Button>
                                            </DrawerClose>
                                        </DrawerFooter>
                                    </>
                                )}
                            </Form>
                        </div>
                    </div>
                </DrawerContent>
            </Drawer>
        </>
    );
}

ProductsCreate.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
