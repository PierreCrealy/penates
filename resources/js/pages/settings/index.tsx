import { Form, Head, router } from '@inertiajs/react';
import * as React from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { reset as resetSettings, update as updateSettings } from '@/routes/settings';
import type { Settings } from '@/types';

type SettingsForm = {
    alerts_on_expiration: string;
    expiration_warning_days: string;
    alerts_mails: string;
};

function FieldError({ message }: { message?: string }) {
    if (!message) {
        return null;
    }

    return <span className="text-xs text-destructive">{message}</span>;
}

function BooleanSelect({
    name,
    defaultValue,
}: {
    name: string;
    defaultValue: boolean;
}) {
    return (
        <Select name={name} defaultValue={defaultValue ? '1' : '0'}>
            <SelectTrigger id={name} className="w-full max-w-48">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="1">Activées</SelectItem>
                <SelectItem value="0">Désactivées</SelectItem>
            </SelectContent>
        </Select>
    );
}

export default function SettingsIndex({ settings }: { settings: Settings }) {
    const handleReset = () => {
        if (
            !window.confirm(
                `Êtes-vous sûr de vouloir réinitialiser tous vos paramètres ? Cette action est irréversible.`,
            )
        ) {
            return;
        }

        router.put(resetSettings(), {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Paramètres" />

            <div className="flex h-full flex-col">
                <PageHeader
                    title={'Paramètres'}
                    description={"Gestion et configuration de l'application."}
                    actions={
                        <Button variant="outline" onClick={handleReset}>
                            Réinitialiser
                        </Button>
                    }
                />

                <ScrollArea className="-mr-4 min-h-0 flex-1 pr-4">
                    <Form<SettingsForm>
                        {...updateSettings.form()}
                        disableWhileProcessing
                        options={{ preserveScroll: true }}
                    >
                        {({ processing, errors, recentlySuccessful }) => (
                            <>
                                <FieldGroup className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
                                    <Field>
                                        <FieldLabel htmlFor="alerts_on_expiration">
                                            Alertes de péremption
                                        </FieldLabel>
                                        <BooleanSelect
                                            name="alerts_on_expiration"
                                            defaultValue={
                                                settings.alerts_on_expiration
                                            }
                                        />
                                        <FieldError
                                            message={
                                                errors.alerts_on_expiration
                                            }
                                        />
                                    </Field>

                                    <Field>
                                        <FieldLabel htmlFor="expiration_warning_days">
                                            Prévenir avant péremption (jours)
                                        </FieldLabel>
                                        <Input
                                            type="number"
                                            min={1}
                                            max={60}
                                            id="expiration_warning_days"
                                            name="expiration_warning_days"
                                            className="max-w-48"
                                            defaultValue={
                                                settings.expiration_warning_days
                                            }
                                        />
                                        <FieldError
                                            message={
                                                errors.expiration_warning_days
                                            }
                                        />
                                    </Field>
                                </FieldGroup>

                                <FieldGroup className="mb-8 grid grid-cols-1 gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="alerts_mails">
                                            Destinataires des alertes
                                        </FieldLabel>
                                        <Textarea
                                            id="alerts_mails"
                                            name="alerts_mails"
                                            placeholder="une adresse par ligne"
                                            defaultValue={(
                                                settings.alerts_mails ?? []
                                            ).join('\n')}
                                        />
                                        <FieldDescription>
                                            Sans destinataire, les alertes
                                            restent visibles dans l'application
                                            mais aucun mail n'est envoyé.
                                        </FieldDescription>
                                        <FieldError
                                            message={
                                                errors.alerts_mails ??
                                                Object.entries(errors).find(
                                                    ([field]) =>
                                                        field.startsWith(
                                                            'alerts_mails.',
                                                        ),
                                                )?.[1]
                                            }
                                        />
                                    </Field>
                                </FieldGroup>

                                <div className="flex flex-row items-center justify-end gap-4">
                                    {recentlySuccessful && (
                                        <span className="text-sm text-muted-foreground">
                                            Enregistré.
                                        </span>
                                    )}
                                    <Button type="submit">
                                        {processing
                                            ? 'Enregistrement...'
                                            : 'Enregistrer'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </ScrollArea>
            </div>
        </>
    );
}

SettingsIndex.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
