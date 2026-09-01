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
import { store as storeStorage } from '@/routes/storages';

/** Coquille branchee sur MovementController::create. */

type StorageForm = {
    name: string;
}
export default function StoragesCreate() {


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
                            <DrawerTitle>Ajout d'un stockage</DrawerTitle>
                            <DrawerDescription>
                                Définis les informations de ce stockage.
                            </DrawerDescription>
                        </DrawerHeader>
                        <div className="flex-1 p-4">
                            <Form<StorageForm>
                                {...storeStorage.form()}
                                disableWhileProcessing
                                resetOnSuccess
                                options={{ preserveScroll: true }}
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <FieldGroup className="mb-8 grid grid-cols-1 gap-4">
                                            <Field>
                                                <FieldLabel htmlFor="name">
                                                    Nom
                                                </FieldLabel>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    placeholder="Mon super nom pour ce super nouveau stockage ?"
                                                />
                                                {errors.name && (
                                                    <span className="text-xs text-destructive">
                                                        {errors.name}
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

StoragesCreate.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
