import * as React from 'react';

import AppSidebar, { SidebarTrigger } from '@/components/app-sidebar';
import FaceSwitchButton from '@/components/face-switch-button';
import PaperStack from '@/components/paper-stack';
import ReturnBackButton from '@/components/return-back-button';
import { usePaperStack } from '@/hooks/use-paper-stack';
import { cn } from '@/lib/utils';

/**
 * Chassis commun a toutes les pages.
 *
 * Il est monte en LAYOUT PERSISTANT (voir les pages : `Page.layout = ...`) :
 * Inertia le garde vivant d'une visite a l'autre, ce qui est la condition pour
 * qu'une animation puisse enjamber un changement de page.
 *
 * Il n'assemble que des pieces autonomes :
 *   - la pile de feuilles          -> components/paper-stack.tsx
 *   - la zone laterale             -> components/app-sidebar.tsx
 *   - le bouton de bascule         -> components/face-switch-button.tsx
 *   - l'etat du mouvement          -> hooks/use-paper-stack.ts
 *   - la definition des faces      -> lib/faces.ts
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
    const stack = usePaperStack();
    const [sidebarRequested, setSidebarRequested] = React.useState(false);

    /*
     * Pendant le mouvement, le chrome ne suit pas la page Inertia (qui bascule
     * des que la reponse arrive) mais la feuille : il change au moment ou la
     * nouvelle remonte au premier plan.
     */
    const chromeFace =
        stack.motion === null
            ? stack.face
            : stack.phase === 'leaving'
              ? stack.motion.from
              : stack.motion.to;

    /* Derive plutot que synchronise : une face sans zone laterale ne peut pas
     * l'avoir ouverte, meme si elle l'etait sur la face precedente. */
    const sidebarOpen = sidebarRequested && chromeFace.hasSidebar;

    /* Accorde le fond du document a la face, pour que le rebond de defilement
     * et les zones hors cadre ne trahissent pas l'autre tonalite. */
    React.useEffect(() => {
        const root = document.documentElement;

        root.classList.toggle('dark', chromeFace.tone === 'dark');
        root.classList.toggle('light', chromeFace.tone !== 'dark');
    }, [chromeFace.tone]);

    /* L'onglet et l'icone d'ecran d'accueil suivent la feuille au premier plan. */
    React.useEffect(() => {
        document
            .querySelector('link[rel="icon"]')
            ?.setAttribute('href', chromeFace.icons.favicon);
        document
            .querySelector('link[rel="apple-touch-icon"]')
            ?.setAttribute('href', chromeFace.icons.touch);
    }, [chromeFace.icons]);

    return (
        <div
            className={cn(
                'flex h-dvh w-full flex-col overflow-hidden bg-canvas',
                chromeFace.tone === 'dark' ? 'dark' : 'light',
            )}
        >
            <ReturnBackButton />

            {/* Plein ecran sur mobile. Des md, la bande du haut est reservee aux
                boutons fixes (top-10 + h-12 + 4) : la feuille commence en dessous
                et ses actions ne passent plus sous la cloche ni le menu. */}
            <main className="mx-auto flex h-full w-full max-w-5xl flex-1 md:px-8 md:pt-26 md:pb-8 lg:px-12 lg:pb-12">
                <PaperStack stack={stack}>{children}</PaperStack>
            </main>

            {chromeFace.hasSidebar && (
                <>
                    <div className="animate-[overlay-in_300ms_var(--ease-paper)]">
                        <SidebarTrigger
                            onClick={() => setSidebarRequested(true)}
                        />
                    </div>
                    <AppSidebar
                        open={sidebarOpen}
                        onOpenChange={setSidebarRequested}
                    />
                </>
            )}

            <FaceSwitchButton
                upcoming={stack.upcoming}
                disabled={stack.phase !== 'idle'}
                onSwitch={stack.switchFace}
                onPeekChange={stack.setPeeking}
            />
        </div>
    );
}
