import { router, usePage } from '@inertiajs/react';
import * as React from 'react';

import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { nextFace, resolveFace } from '@/lib/faces';
import type { FaceDefinition } from '@/lib/faces';

/** Emplacement dans la pile : deux feuilles qui echangent leurs roles. */
export type SlotIndex = 0 | 1;

export type PaperPhase = 'idle' | 'leaving' | 'tucking';

/**
 * Mouvement en cours. `departing` designe la feuille qui part a droite,
 * `arriving` celle qui remonte au premier plan.
 */
export type PaperMotion = {
    departing: SlotIndex;
    arriving: SlotIndex;
    from: FaceDefinition;
    to: FaceDefinition;
};

/** Duree d'une demi-passe : depart a droite, puis rangement dessous. */
const HALF_DURATION = 300;
const REDUCED_HALF_DURATION = 110;

export type PaperStack = {
    /** Face reellement affichee, deduite du composant Inertia courant. */
    face: FaceDefinition;
    /** Face vers laquelle le bouton de bascule emmene. */
    upcoming: FaceDefinition;
    phase: PaperPhase;
    motion: PaperMotion | null;
    liveSlot: SlotIndex;
    /** Copie figee du DOM sortant, affichee pendant que la feuille s'en va. */
    ghost: string | null;
    /** Duree d'une demi-passe, en ms — deja ajustee au reglage systeme. */
    halfDuration: number;
    reducedMotion: boolean;
    /** La feuille du dessous se decale pour signaler qu'il y en a une autre. */
    peeking: boolean;
    setPeeking: (peeking: boolean) => void;
    /** Reference sur le contenu vivant, source du fantome. */
    liveContentRef: React.RefObject<HTMLDivElement | null>;
    switchFace: () => void;
    /** Vrai quand la reponse du serveur est arrivee et peut remplacer le squelette. */
    isTargetLoaded: boolean;
};

/**
 * Orchestre la pile de deux feuilles : la feuille du dessus part vers la
 * droite, puis se range dessous pendant que l'autre remonte.
 *
 * Les deux faces sont deux pages Inertia distinctes, donc separees par un
 * aller-retour serveur. Deux precautions en decoulent :
 *
 * 1. le contenu sortant est fige (copie du DOM) avant la visite, pour qu'il ne
 *    se volatilise pas en plein vol quand React demonte la page ;
 * 2. la feuille qui arrive affiche un squelette tant que la reponse n'est pas
 *    la, ce qui garde l'animation a vitesse constante.
 */
export function usePaperStack(): PaperStack {
    const page = usePage();
    const reducedMotion = useReducedMotion();

    const face = resolveFace(page.component);
    const upcoming = nextFace(face.id);

    const [liveSlot, setLiveSlot] = React.useState<SlotIndex>(0);
    const [motion, setMotion] = React.useState<PaperMotion | null>(null);
    const [phase, setPhase] = React.useState<PaperPhase>('idle');
    const [ghost, setGhost] = React.useState<string | null>(null);
    const [peeking, setPeeking] = React.useState(false);

    const liveContentRef = React.useRef<HTMLDivElement>(null);
    const timers = React.useRef<number[]>([]);

    const halfDuration = reducedMotion ? REDUCED_HALF_DURATION : HALF_DURATION;

    React.useEffect(() => {
        const pending = timers.current;

        return () => pending.forEach(window.clearTimeout);
    }, []);

    const switchFace = React.useCallback(() => {
        if (phase !== 'idle') {
            return;
        }

        const target = nextFace(resolveFace(page.component).id);
        const departing = liveSlot;
        const arriving = (1 - liveSlot) as SlotIndex;

        setGhost(liveContentRef.current?.innerHTML ?? '');
        setMotion({
            departing,
            arriving,
            from: resolveFace(page.component),
            to: target,
        });
        setPhase('leaving');
        setPeeking(false);

        router.visit(target.url);

        timers.current.push(
            window.setTimeout(() => {
                setPhase('tucking');
                setLiveSlot(arriving);
            }, halfDuration),
            window.setTimeout(() => {
                setPhase('idle');
                setMotion(null);
                setGhost(null);
            }, halfDuration * 2),
        );
    }, [halfDuration, liveSlot, page.component, phase]);

    return {
        face,
        upcoming,
        phase,
        motion,
        liveSlot,
        ghost,
        halfDuration,
        reducedMotion,
        peeking,
        setPeeking,
        liveContentRef,
        switchFace,
        isTargetLoaded: motion ? face.id === motion.to.id : true,
    };
}
