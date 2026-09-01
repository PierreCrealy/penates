import { router, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

interface PageProps {
    previousUrl: string;
}
/**
 * Bouton d'action flottant, en haut a gauche : fait retourner à la page précédente.
 */
export default function ReturnBackButton() {

    const { previousUrl } = usePage().props as unknown as PageProps;
    const isMobile = useIsMobile();

    if (isMobile || !previousUrl) {
        return null;
    }

    const handlePress = () => {
        router.visit(previousUrl, {preserveState: false})
    };

    return (
        <div className="fixed top-6 left-6 z-40 md:top-10 md:left-10">
            <button
                type="button"
                aria-label={`Retourner sur la page précédente`}
                onClick={handlePress}
                className={cn(
                    'group flex h-12 items-center rounded-full px-4',
                    'bg-primary text-primary-foreground shadow-lg',
                    'text-xs font-medium transition-all duration-300 ease-out',
                    'hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring',
                    'focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
                    'focus-visible:outline-none disabled:opacity-60',
                )}
            >
                <ArrowLeft size={18} strokeWidth={2} className="shrink-0" />
                <span
                    className={cn(
                        'ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0',
                        'transition-all duration-300 ease-out',
                        'group-hover:ml-2 group-hover:max-w-[180px] group-hover:opacity-100',
                        'group-focus-visible:max-w-[180px] group-focus-visible:opacity-100',
                    )}
                >
                    Retour
                </span>
            </button>
        </div>
    );
}
