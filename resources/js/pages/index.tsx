import { Head, Link, usePage } from '@inertiajs/react';
import { ChevronRight, Refrigerator } from 'lucide-react';
import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemTitle,
} from '@/components/ui/item';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { index as alertsIndex } from '@/routes/alerts';
import { index as productsIndex } from '@/routes/products';
import { index as storagesIndex } from '@/routes/storages';
import type { Product } from '@/types';

/**
 * VERSO — la face sombre, avec zone laterale : un outil de gestion dense,
 * pense pour un usage pose.
 */

type Overview = {
    inStockCount: number;
    expiringSoonCount: number;
    expiredCount: number;
    warningDays: number;
};

type PriorityProduct = Product & { days_left: number };

type StorageOverview = {
    id: number;
    name: string;
    inStockCount: number;
    toConsumeCount: number;
};

type HomeIndexProps = {
    overview: Overview;
    priorityProducts: PriorityProduct[];
    storages: StorageOverview[];
};

const CARD_CLASSES =
    'flex flex-col gap-1 rounded-lg border border-border bg-background p-4 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">
            {children}
        </h2>
    );
}

function StatTile({
    href,
    value,
    label,
    alarming = false,
}: {
    href: string;
    value: number;
    label: string;
    alarming?: boolean;
}) {
    return (
        <Link href={href} className={CARD_CLASSES}>
            <span
                className={cn(
                    'text-2xl font-semibold tracking-tight',
                    alarming && value > 0
                        ? 'text-destructive'
                        : 'text-foreground',
                )}
            >
                {value}
            </span>
            <span className="text-xs text-muted-foreground">{label}</span>
        </Link>
    );
}

function DaysLeftBadge({
    daysLeft,
    warningDays,
}: {
    daysLeft: number;
    warningDays: number;
}) {
    if (daysLeft < 0) {
        return <Badge variant="destructive">Périmé</Badge>;
    }

    if (daysLeft === 0) {
        return <Badge variant="destructive">Aujourd'hui</Badge>;
    }

    return (
        <Badge variant={daysLeft <= warningDays ? 'default' : 'outline'}>
            J-{daysLeft}
        </Badge>
    );
}

export default function HomeIndex({
    overview,
    priorityProducts,
    storages,
}: HomeIndexProps) {
    const { unreadAlertsCount } = usePage().props as unknown as {
        unreadAlertsCount: number;
    };

    return (
        <>
            <Head title="Vue d'ensemble" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title="Vue d'ensemble"
                    description="L'état du stock en un coup d'œil."
                />

                <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                    <section className="mb-8">
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                            <div className="grid grid-cols-2 gap-4 lg:col-span-1">
                                <StatTile
                                    href={productsIndex.url()}
                                    value={overview.inStockCount}
                                    label="Produits en stock"
                                />
                                <StatTile
                                    href={productsIndex.url()}
                                    value={overview.expiringSoonCount}
                                    label={`À consommer sous ${overview.warningDays} j`}
                                />
                                <StatTile
                                    href={productsIndex.url()}
                                    value={overview.expiredCount}
                                    label="Périmés en stock"
                                    alarming
                                />
                                <StatTile
                                    href={alertsIndex.url()}
                                    value={unreadAlertsCount}
                                    label="Alertes non lues"
                                />
                            </div>

                            <div className="col-span-2 lg:col-span-2">
                                <div className="flex items-center justify-between">
                                    <SectionTitle>Stockages</SectionTitle>
                                    <Link
                                        href={storagesIndex.url()}
                                        className="mb-3 flex items-center text-xs text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        Gérer
                                        <ChevronRight size={14} />
                                    </Link>
                                </div>
                                {storages.length === 0 ? (
                                    <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                                        Aucun stockage n'a encore été créé.
                                    </p>
                                ) : (
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                        {storages.map((storage) => (
                                            <Link
                                                key={storage.id}
                                                href={productsIndex.url({
                                                    storage: storage.id,
                                                })}
                                                className={CARD_CLASSES}
                                            >
                                                <Refrigerator
                                                    size={18}
                                                    strokeWidth={2}
                                                    className="mb-1 text-muted-foreground"
                                                />
                                                <span className="text-sm font-medium text-foreground">
                                                    {storage.name}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {storage.inStockCount}{' '}
                                                    produit(s) en stock
                                                    {storage.toConsumeCount >
                                                        0 &&
                                                        `, dont ${storage.toConsumeCount} à consommer`}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className="mb-8">
                        <SectionTitle>À consommer en priorité</SectionTitle>

                        {priorityProducts.length === 0 ? (
                            <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                                Aucun produit en stock pour le moment.
                            </p>
                        ) : (
                            <ItemGroup className="gap-2">
                                {priorityProducts.map((product) => (
                                    <Item key={product.id} variant="outline">
                                        <ItemContent>
                                            <ItemTitle className="line-clamp-1">
                                                {product.name}
                                            </ItemTitle>
                                            <ItemDescription>
                                                {product.quantity.toLocaleString()}
                                                {(product.storages?.length ??
                                                    0) > 0 &&
                                                    ' dans ' +
                                                        product.storages
                                                            ?.map(
                                                                (storage) =>
                                                                    storage.name,
                                                            )
                                                            .join(', ')}
                                                {' · '}
                                                {product.expired_at}
                                            </ItemDescription>
                                        </ItemContent>
                                        <ItemActions>
                                            <DaysLeftBadge
                                                daysLeft={product.days_left}
                                                warningDays={
                                                    overview.warningDays
                                                }
                                            />
                                        </ItemActions>
                                    </Item>
                                ))}
                            </ItemGroup>
                        )}
                    </section>

                    <section className="mb-8"></section>
                </ScrollArea>
            </div>
        </>
    );
}

HomeIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
