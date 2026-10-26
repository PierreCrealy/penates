import { router, usePage } from '@inertiajs/react';
import { Bell } from 'lucide-react';

import { cn } from '@/lib/utils';

import { index as notificationsIndex } from '@/routes/notifications';
import type { Notification } from '@/types';

interface PageProps {
    notifications: Notification[];
}

/**
 * Cloche de notifications, a gauche du bouton de navigation dans le bloc fixe
 * en haut a droite (voir SidebarTrigger dans app-sidebar.tsx).
 *
 * Au repos c'est une pastille ronde de meme gabarit que le bouton de
 * navigation. Au survol le libelle se deploie : comme le bloc parent est ancre
 * par son bord DROIT, cette croissance pousse vers la gauche et le bouton de
 * navigation ne bouge pas d'un pixel.
 *
 * Sur mobile il n'y a pas de survol : la cloche reste simplement a l'etat de
 * pastille, toujours visible et cliquable.
 */
export default function BellNotification() {
    const { notifications } = usePage().props as unknown as PageProps;

    const handleClick = () => {
        router.get(notificationsIndex.url(), {
            preserveScroll: true
        });
    };

    return (
        <button
            type="button"
            aria-label={
                notifications.length > 0
                    ? `Voir mes notifications (${notifications.length})`
                    : 'Voir mes notifications'
            }
            onClick={handleClick}
            className={cn(
                'relative group flex h-10 shrink-0 items-center rounded-full px-3',
                'bg-paper text-foreground shadow-sm ring-1 ring-paper-edge',
                'text-xs font-medium transition-all duration-300 ease-out',
                'hover:bg-accent hover:text-accent-foreground',
                'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
            )}
        >
            <Bell size={18} strokeWidth={2} className="shrink-0" />

            <span
                className={cn(
                    'ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0',
                    'transition-all duration-300 ease-out',
                    'group-hover:ml-2 group-hover:max-w-[160px] group-hover:opacity-100',
                    'group-focus-visible:ml-2 group-focus-visible:max-w-[160px]',
                    'group-focus-visible:opacity-100',
                )}
            >
                Notifications
            </span>

            {notifications.length > 0 && (
                <span
                    aria-hidden="true"
                    className={cn(
                        'absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center',
                        'rounded-full bg-primary px-1',
                        'text-[10px] leading-none font-semibold text-primary-foreground',
                        'ring-2 ring-paper transition-colors duration-300',
                        'group-hover:ring-accent',
                    )}
                >
                    {notifications.length > 99 ? '99+' : notifications.length}
                </span>
            )}
        </button>
    );
}
