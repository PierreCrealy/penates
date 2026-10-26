import { Head, router } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemMedia,
    ItemTitle,
} from '@/components/ui/item';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/layouts/app-layout';
import { reset as resetSettings } from '@/routes/settings';
import type { Setting } from '@/types';


export default function SettingsIndex({settings}: {settings: Setting|null|undefined}) {

    const handleReset = () => {
        if (
            !window.confirm(
                `Êtes-vous sûr de vouloir réinitialiser tous vos paramètres ? Cette action est irréversible.`,
            )
        ) {
            return;
        }

        router.get(resetSettings(), {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Paramètres" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title={'Paramètres'}
                    description={"Gestion et configuration de l'application."}
                    actions={
                        <>
                            <div className="flex flex-row items-center gap-4">
                                <Button
                                    variant="default"
                                    onClick={() => handleReset()}
                                >
                                    Réinitialiser
                                </Button>
                            </div>
                        </>
                    }
                />

                <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                    <ItemGroup className="gap-4"></ItemGroup>

                    <hr className="my-4" />
                </ScrollArea>
            </div>
        </>
    );
}

SettingsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
