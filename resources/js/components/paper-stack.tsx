import * as React from 'react';

import type {
    PaperStack as PaperStackState,
    SlotIndex,
} from '@/hooks/use-paper-stack';
import { cn } from '@/lib/utils';

const SLOTS: readonly SlotIndex[] = [0, 1];

/** Etat visuel d'une feuille, independant de son emplacement dans la pile. */
type SheetRole = 'front' | 'under' | 'departing' | 'arriving';

/**
 * Squelette affiche sur la feuille qui remonte tant que la reponse du serveur
 * n'est pas arrivee. Il garde l'animation a vitesse constante.
 */
function PaperSkeleton() {
    return (
        <div className="flex animate-pulse flex-col gap-4" aria-hidden="true">
            <div className="h-7 w-1/3 rounded-md bg-muted" />
            <div className="h-4 w-2/3 rounded-md bg-muted" />

            <div className="mt-4 flex flex-col gap-3">
                {[0, 1, 2, 3, 4].map((row) => (
                    <div key={row} className="h-12 rounded-lg bg-muted" />
                ))}
            </div>
        </div>
    );
}

function sheetPosition(role: SheetRole, peeking: boolean, reduced: boolean) {
    if (reduced) {
        return {
            front: 'z-20 opacity-100',
            under: 'z-10 opacity-100',
            departing: 'z-10 opacity-100',
            arriving: 'z-20 opacity-100',
        }[role];
    }

    switch (role) {
        case 'front':
            return 'z-20 translate-x-0 translate-y-0 scale-100 rotate-0';

        case 'under':
            return cn(
                'z-10 translate-x-0 rotate-0',
                peeking
                    ? 'translate-y-3 scale-[0.97]'
                    : 'translate-y-0 scale-100',
            );

        /* Depart vers la droite : sortie complete sur mobile, plus retenue sur grand ecran. */
        case 'departing':
            return 'z-20 translate-x-[115%] rotate-2 scale-[0.92] md:translate-x-[62%]';

        /* Rangee dessous, legerement en retrait : la pile a tourne. */
        case 'arriving':
            return 'z-20 translate-x-0 translate-y-0 scale-100 rotate-0';
    }
}

export type PaperStackProps = {
    stack: PaperStackState;
    children: React.ReactNode;
};

/**
 * Deux feuilles empilees. Celle du dessus part vers la droite pour passer
 * dessous ; le mouvement est toujours dans le meme sens, la pile tourne.
 *
 * L'etat vit dans use-paper-stack.ts — ce composant ne fait que le peindre.
 */
export default function PaperStack({ stack, children }: PaperStackProps) {
    const {
        // face,
        // upcoming,
        phase,
        motion,
        liveSlot,
        ghost,
        halfDuration,
        reducedMotion,
        peeking,
        liveContentRef,
        isTargetLoaded,
    } = stack;

    return (
        <div className="relative h-full w-full">
            {SLOTS.map((slot) => {
                const isDeparting =
                    motion !== null && slot === motion.departing;
                const isArriving = motion !== null && slot === motion.arriving;
                const isLive = motion === null && slot === liveSlot;

                let role: SheetRole = 'under';

                if (isDeparting) {
                    role = phase === 'leaving' ? 'departing' : 'under';
                } else if (isArriving) {
                    role = phase === 'leaving' ? 'under' : 'arriving';
                } else if (isLive) {
                    role = 'front';
                }

                // let tone = upcoming.tone;
                //
                // if (isDeparting) {
                //     tone = motion.from.tone;
                // } else if (isArriving) {
                //     tone = motion.to.tone;
                // } else if (isLive) {
                //     tone = face.tone;
                // }

                return (
                    <div
                        key={slot}
                        aria-hidden={isLive || isArriving ? undefined : true}
                        className={cn(
                            /* Plein ecran sur mobile : ni arrondi ni liseré, la feuille est l'ecran. */
                            'absolute inset-0 flex flex-col overflow-hidden md:rounded-xl',
                            'bg-paper text-foreground shadow-sm md:ring-1 md:ring-paper-edge',
                            /* Tailwind v4 ecrit les proprietes autonomes `translate`/`rotate`/
                               `scale`, pas `transform` : c'est sur elles que porte la
                               transition, sinon le mouvement claque au lieu de glisser. */
                            'transition-[translate,rotate,scale,opacity]',
                            'will-change-[translate,rotate,scale]',
                            // tone === 'dark' ? 'dark' : 'light',
                            !isLive && !isArriving && 'pointer-events-none',
                            sheetPosition(role, peeking, reducedMotion),
                        )}
                        style={{
                            transitionDuration: `${halfDuration}ms`,
                            transitionTimingFunction: 'var(--ease-paper)',
                        }}
                    >
                        {/* Sur mobile les boutons fixes (retour, cloche, menu en haut ; bascule
                            en bas) flottent au-dessus de la feuille : le contenu leur laisse
                            la place, 6 + 12 + 4 en haut, 6 + 12 + 6 en bas. */}
                        <div className="h-full px-4 pt-22 pb-24 md:p-10">
                            {isDeparting && ghost !== null && (
                                <div
                                    className="h-full"
                                    dangerouslySetInnerHTML={{ __html: ghost }}
                                />
                            )}

                            {isArriving &&
                                (isTargetLoaded ? children : <PaperSkeleton />)}

                            {isLive && (
                                <div ref={liveContentRef} className="h-full">
                                    {children}
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
