import * as React from 'react';
import { cn } from '@/lib/utils';
import { ReceiptText, ArrowUpDown, Refrigerator, Salad } from 'lucide-react';

const NAV_ITEMS = [
    { id: 'products', label: 'Produits', icon: Salad },
    { id: 'storages', label: 'Stockages', icon: Refrigerator },
    { id: 'sheets', label: 'Liste de courses', icon: ReceiptText },
    { id: 'movements', label: 'Mouvements', icon: ArrowUpDown },
];

export default function MenuBar() {
    const [active, setActive] = React.useState('products');

    return (
        <div className="fixed bottom-10 right-10 flex h-64 w-fit items-end justify-center bg-transparent">
            <nav
                aria-label="Navigation principale"
                className={cn(
                    'z-50 rounded-lg bg-white px-2 py-2',
                    'shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.16)]',
                    'dark:bg-[#161615] dark:shadow-[inset_0px_0px_0px_1px_#fffaed2d]',
                )}
            >
                <ul className="flex items-center gap-1">
                    {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                        const isActive = id === active;

                        return (
                            <li key={id}>
                                <button
                                    type="button"
                                    aria-current={isActive ? 'page' : undefined}
                                    aria-label={label}
                                    onClick={() => setActive(id)}
                                    className={cn(
                                        'flex h-9 min-w-9 items-center justify-center gap-2 rounded-full px-3',
                                        'text-[11px] font-medium transition-all duration-300 ease-out',
                                        'focus-visible:ring-2 focus-visible:ring-[#1b1b18]/40 focus-visible:outline-none dark:focus-visible:ring-white/40',
                                        isActive
                                            ? 'bg-[#1b1b18] text-white dark:bg-[#eeeeec] dark:text-[#1C1C1A]'
                                            : 'text-[#1b1b18]/55 hover:bg-black/5 dark:text-[#EDEDEC]/55 dark:hover:bg-white/10',
                                    )}
                                >
                                    <Icon
                                        size={16}
                                        strokeWidth={2}
                                        className="shrink-0"
                                    />
                                    <span
                                        className={cn(
                                            'overflow-hidden whitespace-nowrap transition-all duration-300 ease-out',
                                            isActive
                                                ? 'max-w-[140px] opacity-100'
                                                : 'max-w-0 opacity-0',
                                        )}
                                    >
                                        {label}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
}
