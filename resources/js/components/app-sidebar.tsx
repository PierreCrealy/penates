import { Link, usePage } from '@inertiajs/react';
import {
    ArrowUpDown,
    LayoutGrid,
    Menu,
    Refrigerator,
    Salad,
} from 'lucide-react';
import * as React from 'react';

import BellNotification from '@/components/bell-notification';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { index as homeIndex } from '@/routes/home';
import { index as movementsIndex } from '@/routes/movements';
import { index as productsIndex } from '@/routes/products';
import { index as storagesIndex } from '@/routes/storages';

/**
 * Entrees de navigation du verso. Un seul endroit a editer pour faire evoluer
 * le menu ; les URLs viennent de Wayfinder, jamais ecrites en dur.
 */
const NAV_ITEMS = [
    { label: 'Vue d ensemble', url: homeIndex.url(), icon: LayoutGrid },
    { label: 'Produits', url: productsIndex.url(), icon: Salad },
    { label: 'Stockages', url: storagesIndex.url(), icon: Refrigerator },
    { label: 'Mouvements', url: movementsIndex.url(), icon: ArrowUpDown },
];

function isCurrent(currentUrl: string, target: string): boolean {
    const path = currentUrl.split('?')[0];

    return path === target || path.startsWith(`${target}/`);
}

export type AppSidebarProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

/**
 * Zone laterale du verso. Elle se superpose au contenu — sur telephone comme
 * sur ordinateur — pour que la zone principale reste centree et ne saute pas a
 * l'ouverture. Elle vit hors de la pile de feuilles : elle ne tourne pas avec.
 */
export default function AppSidebar({ open, onOpenChange }: AppSidebarProps) {
    const page = usePage();

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent aria-describedby={undefined}>
                <SheetHeader>
                    <SheetTitle>Navigation</SheetTitle>
                    <SheetDescription>Gestion des stocks</SheetDescription>
                </SheetHeader>

                <nav aria-label="Navigation principale" className="px-3 pb-5">
                    <ul className="flex flex-col gap-1">
                        {NAV_ITEMS.map(({ label, url, icon: Icon }) => {
                            const current = isCurrent(page.url, url);

                            return (
                                <li key={url}>
                                    <Link
                                        href={url}
                                        prefetch
                                        aria-current={
                                            current ? 'page' : undefined
                                        }
                                        onSuccess={() => onOpenChange(false)}
                                        className={cn(
                                            'flex items-center gap-3 rounded-md px-3 py-2',
                                            'text-sm font-medium transition-colors',
                                            'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                                            current
                                                ? 'bg-primary text-primary-foreground'
                                                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                                        )}
                                    >
                                        <Icon
                                            size={16}
                                            strokeWidth={2}
                                            className="shrink-0"
                                        />
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </SheetContent>
        </Sheet>
    );
}

export type SidebarTriggerProps = {
    onClick: () => void;
};

/**
 * Ouvre la zone laterale. Fixe en haut a droite, hors de la pile : il n'est
 * emporte ni par le depart de la feuille ni par son rangement.
 */
export function SidebarTrigger({ onClick }: SidebarTriggerProps) {
    return (
        /*
         * Bloc ancre par son bord DROIT : la largeur ne peut croitre que vers la
         * gauche. Quand le libelle de la cloche se deploie au survol, le bouton
         * de navigation — dernier enfant — reste donc exactement en place.
         *
         * Pas de hauteur imposee ici : c'est le plus grand enfant qui la donne,
         * et les deux ont le meme gabarit (size-10 / h-10) pour que le bouton
         * retrouve sa position d'origine au pixel pres.
         */
        <div className="fixed top-6 right-6 z-40 flex items-center gap-3 md:top-10 md:right-10">
            <BellNotification />

            <button
                type="button"
                onClick={onClick}
                aria-label="Ouvrir la navigation"
                className={cn(
                    'flex size-10 shrink-0 items-center justify-center',
                    'rounded-full bg-paper text-foreground shadow-sm ring-1 ring-paper-edge',
                    'transition-colors hover:bg-accent hover:text-accent-foreground',
                    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                )}
            >
                <Menu size={18} strokeWidth={2} />
            </button>
        </div>
    );
}
