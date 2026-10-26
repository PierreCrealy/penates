import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer';
import type { Notification } from '@/types';

export type NotificationSeeDrawerProps = {
    notification?: Notification;
    trigger?: React.ReactNode;
};

export default function NotificationSeeDrawer({
    notification,
    trigger,
}: NotificationSeeDrawerProps) {
    const [open, setOpen] = React.useState(false);

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                {trigger ?? (
                    <Button variant="outline">
                        Voir / Lire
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
                            {notification?.title}
                        </DrawerTitle>
                    </DrawerHeader>

                    <div className="flex-1 p-4">
                        {notification?.content}
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}
