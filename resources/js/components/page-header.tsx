import * as React from 'react';

import { cn } from '@/lib/utils';

export type PageHeaderProps = {
    title: string;
    description?: string;
    actions?: React.ReactNode;
    className?: string;
};

/** En-tete commun aux pages posees sur une feuille. */
export default function PageHeader({
    title,
    description,
    actions,
    className,
}: PageHeaderProps) {
    return (
        <header
            className={cn(
                'flex flex-wrap items-start justify-between gap-4 pb-6',
                className,
            )}
        >
            <div className="flex flex-col gap-1">
                <h1 className="text-xl font-semibold tracking-tight text-foreground">
                    {title}
                </h1>

                {description && (
                    <p className="text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>

            {actions}
        </header>
    );
}
