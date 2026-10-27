import { Head, router } from '@inertiajs/react';
import { Eye, MessageSquare, MessageSquareCheck } from 'lucide-react';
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
import AlertSeeDrawer from '@/pages/alerts/alert-see-drawer';
import { seen, seenAll } from '@/routes/alerts';
import type { Alert } from '@/types';

const EXCERPT_LENGTH = 50;

function excerpt(content: string | null): string {
    if (!content) {
        return '';
    }

    return content.length > EXCERPT_LENGTH
        ? content.slice(0, EXCERPT_LENGTH) + '...'
        : content;
}

export default function AlertsIndex({ alerts }: { alerts: Alert[] }) {
    const hasUnseen = alerts.some((alert) => alert.seen_at === null);

    const handleSeeAll = () => {
        const now = new Date().toISOString();

        router
            .optimistic<{ alerts: Alert[]; unreadAlertsCount: number }>(
                (props) => ({
                    alerts: props.alerts.map((alert) =>
                        alert.seen_at === null
                            ? { ...alert, seen_at: now }
                            : alert,
                    ),
                    unreadAlertsCount: 0,
                }),
            )
            .put(seenAll(), {}, { preserveScroll: true });
    };

    const handleSee = (item: Alert) => {
        if (item.seen_at !== null) {
            return;
        }

        const now = new Date().toISOString();

        router
            .optimistic<{ alerts: Alert[]; unreadAlertsCount: number }>(
                (props) => ({
                    alerts: props.alerts.map((alert) =>
                        alert.id === item.id
                            ? { ...alert, seen_at: now }
                            : alert,
                    ),
                    unreadAlertsCount: Math.max(
                        0,
                        props.unreadAlertsCount - 1,
                    ),
                }),
            )
            .put(seen({ alert: item }), {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Notifications" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title={'Notifications'}
                    description={'Centre de gestion des notifications.'}
                    actions={
                        <Button
                            variant="default"
                            disabled={!hasUnseen}
                            onClick={handleSeeAll}
                        >
                            Toutes vues
                        </Button>
                    }
                />

                {alerts.length === 0 ? (
                    <p className="shrink-0 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        Aucune notification n'est disponible pour le moment.
                    </p>
                ) : (
                    <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                        <ItemGroup className="gap-4">
                            {alerts.map((alert) => (
                                <div
                                    key={alert.id}
                                    className="flex w-full flex-row justify-between gap-4"
                                >
                                    <Item
                                        variant="outline"
                                        className="transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                    >
                                        <AlertSeeDrawer
                                            alert={alert}
                                            onOpen={() => handleSee(alert)}
                                            trigger={
                                                <div className="flex flex-1 items-center gap-4 rounded-lg text-left">
                                                    <ItemMedia variant="icon">
                                                        {alert.seen_at ? (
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
                                                            {alert.title}
                                                        </ItemTitle>
                                                        <ItemDescription>
                                                            {excerpt(
                                                                alert.content,
                                                            )}
                                                        </ItemDescription>
                                                    </ItemContent>
                                                    {alert.seen_at && (
                                                        <ItemContent className="flex-none text-center">
                                                            <ItemDescription>
                                                                {new Date(
                                                                    alert.seen_at,
                                                                ).toLocaleString()}
                                                            </ItemDescription>
                                                        </ItemContent>
                                                    )}
                                                </div>
                                            }
                                        />
                                    </Item>
                                    {alert.seen_at === null && (
                                        <button
                                            type="button"
                                            aria-label="Marquer comme vue"
                                            className="px-4 py-3"
                                            onClick={() => handleSee(alert)}
                                        >
                                            <Eye size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </ItemGroup>
                    </ScrollArea>
                )}
            </div>
        </>
    );
}

AlertsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
