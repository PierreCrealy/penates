import { index as groceriesIndex } from '@/routes/groceries';
import { index as homeIndex } from '@/routes/home';

/**
 * Une "face" est une feuille de la pile : une page Inertia autonome, avec sa
 * tonalite et son chrome propres.
 *
 * Ce fichier est le point d'entree unique pour faire evoluer la pile. Ajouter
 * une face = ajouter une entree dans `FACES` et son nom dans `FACE_ORDER` ;
 * le bouton de bascule, la pile et le layout suivent sans etre touches.
 */

export type FaceTone = 'light' | 'dark';

export type FaceId = 'shopping-list' | 'stock';

export type FaceDefinition = {
    id: FaceId;
    /** Libelle de la face vers laquelle on bascule, lu par les lecteurs d'ecran. */
    label: string;
    /** Pilote la classe `.dark` : les faces sont la seule source du theme. */
    tone: FaceTone;
    /** URL Inertia de la face, resolue par Wayfinder. */
    url: string;
    /** Le recto (liste de courses) se veut nu ; le verso porte la navigation. */
    hasSidebar: boolean;
    /** Icones de l'onglet et de l'ecran d'accueil, accordees a la tonalite. */
    icons: {
        favicon: string;
        touch: string;
    };
};

export const FACES: Record<FaceId, FaceDefinition> = {
    'shopping-list': {
        id: 'shopping-list',
        label: 'Liste de courses',
        tone: 'light',
        url: groceriesIndex.url(),
        hasSidebar: false,
        icons: {
            favicon: '/favicon-light.png',
            touch: '/apple-touch-icon-light.png',
        },
    },
    stock: {
        id: 'stock',
        label: 'Gestion des stocks',
        tone: 'dark',
        url: homeIndex.url(),
        hasSidebar: true,
        icons: {
            favicon: '/favicon-dark.png',
            touch: '/apple-touch-icon-dark.png',
        },
    },
};

/**
 * Ordre de la pile. La feuille du dessus part toujours a droite pour passer
 * dessous : la pile tourne en boucle, ce tableau en donne le sens.
 */
export const FACE_ORDER: readonly FaceId[] = ['shopping-list', 'stock'];

export const DEFAULT_FACE_ID: FaceId = 'shopping-list';

/**
 * Rattache un composant Inertia a une face. Les pages de gestion vivent sur le
 * verso : elles heritent de sa tonalite et de sa sidebar sans rien declarer.
 */
const FACE_BY_COMPONENT: Record<string, FaceId> = {
    'shopping-list': 'shopping-list',
    'index': 'stock',
    'products/index': 'stock',
    'storages/index': 'stock',
    'movements/index': 'stock',
    'alerts/index': 'stock',
    'settings/index': 'stock',
};

export function resolveFace(component: string): FaceDefinition {
    return FACES[FACE_BY_COMPONENT[component] ?? DEFAULT_FACE_ID];
}

/** Face suivante dans la pile, en boucle. */
export function nextFace(id: FaceId): FaceDefinition {
    const position = FACE_ORDER.indexOf(id);
    const following = FACE_ORDER[(position + 1) % FACE_ORDER.length];

    return FACES[following];
}
