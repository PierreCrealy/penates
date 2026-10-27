import { Link } from '@inertiajs/react';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
    Drawer,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer';
import type { Alert } from '@/types';

export type AlertSeeDrawerProps = {
    alert: Alert;
    trigger?: React.ReactNode;
    onOpen?: () => void;
};

export default function AlertSeeDrawer({
    alert,
    trigger,
    onOpen,
}: AlertSeeDrawerProps) {
    const [open, setOpen] = React.useState(false);

    const handleOpenChange = (isOpen: boolean) => {
        setOpen(isOpen);

        if (isOpen) {
            onOpen?.();
        }
    };

    return (
        <Drawer open={open} onOpenChange={handleOpenChange}>
            <DrawerTrigger asChild>
                {trigger ?? <Button variant="outline">Voir / Lire</Button>}
            </DrawerTrigger>

            <DrawerContent
                showHandle
                className="mx-auto max-w-5xl border-0 bg-transparent px-4 md:px-8 lg:px-12"
            >
                <div className="flex flex-col rounded-t-xl bg-paper ring-1 ring-paper-edge">
                    <DrawerHeader>
                        <DrawerTitle>{alert.title}</DrawerTitle>
                    </DrawerHeader>

                    <div className="flex-1 p-4">{alert.content}</div>

                    {alert.url && (
                        <DrawerFooter className="flex flex-row items-center justify-end">
                            <Button asChild variant="outline">
                                <Link href={alert.url}>Voir les produits</Link>
                            </Button>
                        </DrawerFooter>
                    )}
                </div>
            </DrawerContent>
        </Drawer>
    );
}
