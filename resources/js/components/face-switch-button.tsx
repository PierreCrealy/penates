import { router } from '@inertiajs/react';
import { Layers } from 'lucide-react';

import type { FaceDefinition } from '@/lib/faces';
import { cn } from '@/lib/utils';

export type FaceSwitchButtonProps = {
    /** Face vers laquelle le bouton emmene. */
    upcoming: FaceDefinition;
    disabled: boolean;
    onSwitch: () => void;
    onPeekChange: (peeking: boolean) => void;
};

/**
 * Bouton d'action flottant, en bas a droite : fait tourner la pile de feuilles.
 *
 * Au survol il decale la feuille du dessous de quelques pixels — un apercu de
 * ce qui va se passer — et prechauffe la page cible pour raccourcir le
 * squelette. Le libelle se deploie au survol, comme la barre de menu du projet.
 */
export default function FaceSwitchButton({
    upcoming,
    disabled,
    onSwitch,
    onPeekChange,
}: FaceSwitchButtonProps) {
    const peek = (peeking: boolean) => {
        onPeekChange(peeking);

        if (peeking) {
            router.prefetch(
                upcoming.url,
                { method: 'get' },
                { cacheFor: '30s' },
            );
        }
    };

    return (
        <div className="fixed right-6 bottom-6 z-40 md:right-10 md:bottom-10">
            <button
                type="button"
                disabled={disabled}
                aria-label={`Passer a : ${upcoming.label}`}
                onClick={onSwitch}
                onPointerEnter={() => peek(true)}
                onPointerLeave={() => peek(false)}
                onFocus={() => peek(true)}
                onBlur={() => peek(false)}
                className={cn(
                    'group flex h-12 items-center rounded-full px-4',
                    'bg-primary text-primary-foreground shadow-lg',
                    'text-xs font-medium transition-all duration-300 ease-out',
                    'hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring',
                    'focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
                    'focus-visible:outline-none disabled:opacity-60',
                )}
            >
                <Layers size={18} strokeWidth={2} className="shrink-0" />
                <span
                    className={cn(
                        'ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0',
                        'transition-all duration-300 ease-out',
                        'group-hover:max-w-[180px] group-hover:ml-2 group-hover:opacity-100',
                        'group-focus-visible:max-w-[180px] group-focus-visible:opacity-100',
                    )}
                >
                    {upcoming.label}
                </span>
            </button>
        </div>
    );
}
