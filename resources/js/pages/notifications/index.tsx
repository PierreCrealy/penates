import { Head, router } from '@inertiajs/react';
import { Eye, MessageSquare, MessageSquareCheck, Trash } from 'lucide-react';
import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemMedia,
    ItemTitle,
} from '@/components/ui/item';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import { seenAll, seen } from '@/routes/notifications';
import type { Notification, Product, Storage } from '@/types';
import ProductFormDrawer from '@/pages/products/product-form-drawer';
import NotificationSeeDrawer from '@/pages/notifications/notification-see-drawer';
import { destroy as destroyProduct } from '@/routes/products';


export default function NotificationsIndex({
    notifications,
}: {
    notifications: Notification[] | null | undefined;
}) {
    const handleReset = () => {
        if (
            !window.confirm(
                `Êtes-vous sûr de vouloir toutes les marquer comme lues ? Cette action est irréversible.`,
            )
        ) {
            return;
        }

        const now = new Date().toISOString();

        router
            .optimistic<{ notifications: Notification[] }>((props) => ({
                notifications: (props.notifications ?? []).map((n) =>
                    n.seen_at === null ? { ...n, seen_at: now } : n,
                ),
            }))
            .get(seenAll(), {}, {
                preserveScroll: true,
            });
    };

    const handleSee = (item: Notification) => {
        const now = new Date().toISOString();

        router
            .optimistic<{ notifications: Notification[] }>((props) => ({
                notifications: (props.notifications ?? []).map((n) =>
                    n.id === item.id ? { ...n, seen_at: now } : n,
                ),
            }))
            .put(seen({ notification: item }), {}, {
                preserveScroll: true,
            });
    };

    return (
        <>
            <Head title="Notifications" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title={'Notifications'}
                    description={'Centre de gestion des notifications.'}
                    actions={
                        <>
                            <div className="flex flex-row items-center gap-4">
                                <Button
                                    variant="default"
                                    onClick={() => handleReset()}
                                >
                                    Toutes vues
                                </Button>
                            </div>
                        </>
                    }
                />

                {notifications?.length === 0 ? (
                    <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Aucune notification n'est disponible pour le moment.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <ItemGroup className="gap-4">
                            {notifications?.map((notification) => (
                                <>
                                    <div className="flex w-full flex-row justify-between gap-4">
                                        <Item
                                            key={notification.id}
                                            variant="outline"
                                            className="transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                        >
                                            <NotificationSeeDrawer
                                                notification={notification}
                                                trigger={
                                                    <div className="flex flex-1 items-center gap-4 rounded-lg text-left">
                                                        <ItemMedia variant="icon">
                                                            {notification.seen_at ? (
                                                                <MessageSquareCheck
                                                                    size={16}
                                                                />
                                                            ) : (
                                                                <MessageSquare
                                                                    size={16}
                                                                />
                                                            )}
                                                        </ItemMedia>
                                                        <ItemContent>
                                                            <ItemTitle className="line-clamp-1">
                                                                {
                                                                    notification.title
                                                                }
                                                            </ItemTitle>
                                                            <ItemDescription>
                                                                {notification.content.slice(
                                                                    0,
                                                                    50,
                                                                ) + '...'}
                                                            </ItemDescription>
                                                        </ItemContent>
                                                        {notification.seen_at && (
                                                            <ItemContent className="flex-none text-center">
                                                                <ItemDescription>
                                                                    {new Date(
                                                                        notification.seen_at,
                                                                    ).toLocaleString()}
                                                                </ItemDescription>
                                                            </ItemContent>
                                                        )}
                                                    </div>
                                                }
                                            />
                                        </Item>
                                        {notification.seen_at === null && (
                                            <button
                                                className="px-4 py-3"
                                                onClick={() =>
                                                    handleSee(notification)
                                                }
                                            >
                                                <Eye size={16} />
                                            </button>
                                        )}
                                    </div>
                                </>
                            ))}
                        </ItemGroup>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

NotificationsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
