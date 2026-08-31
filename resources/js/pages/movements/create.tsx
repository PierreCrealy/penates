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
import { store as storeMovement } from '@/routes/movements';
import type { Product, Storage } from '@/types';

/** Coquille branchee sur MovementController::create. */

type MovementForm = {
    product_id: number;
    storage_id: number;
    quantity: number;
}
export default function MovementsCreate({products, storages}: { products: Product[], storages: Storage[]}) {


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
                            <DrawerTitle>Ajout d'un mouvement</DrawerTitle>
                            <DrawerDescription>
                                Définis les informations de ce mouvement.
                            </DrawerDescription>
                        </DrawerHeader>
                        <div className="flex-1 p-4">
                            <Form<MovementForm>
                                {...storeMovement.form()}
                                disableWhileProcessing
                                resetOnSuccess
                                options={{ preserveScroll: true }}
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <FieldGroup className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
                                            <Field>
                                                <FieldLabel htmlFor="product_id">
                                                    Produit
                                                </FieldLabel>
                                                <Select name="product_id">
                                                    <SelectTrigger className="w-full max-w-48">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectGroup>
                                                            <SelectLabel>
                                                                Produits
                                                            </SelectLabel>
                                                            {products.map(
                                                                (product) => (
                                                                    <SelectItem
                                                                        key={
                                                                            product.id
                                                                        }
                                                                        value={product.id.toString()}
                                                                    >
                                                                        {
                                                                            product.name
                                                                        }
                                                                    </SelectItem>
                                                                ),
                                                            )}
                                                        </SelectGroup>
                                                    </SelectContent>
                                                </Select>
                                                {errors.product_id && (
                                                    <span className="text-xs text-destructive">
                                                        {errors.product_id}
                                                    </span>
                                                )}
                                            </Field>
                                            <Field>
                                                <FieldLabel htmlFor="storage_id">
                                                    Stockage
                                                </FieldLabel>
                                                <Select name="storage_id">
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

MovementsCreate.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
