import * as React from 'react';

/**
 * Vrai lorsque l'utilisateur a demande a son systeme de limiter les
 * animations. La pile de feuilles s'y conforme en tombant sur un fondu.
 */
export function useReducedMotion(): boolean {
    const [reduced, setReduced] = React.useState(false);

    React.useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = () => setReduced(query.matches);

        onChange();
        query.addEventListener('change', onChange);

        return () => query.removeEventListener('change', onChange);
    }, []);

    return reduced;
}
