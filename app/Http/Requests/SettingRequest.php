<?php

namespace App\Http\Requests;

use App\Enums\SettingKey;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;

class SettingRequest extends FormRequest
{
    /**
     * Le formulaire envoie les adresses dans un seul champ texte, separees par
     * des virgules, des points-virgules ou des retours a la ligne.
     */
    protected function prepareForValidation(): void
    {
        $mails = $this->input('alerts_mails');

        if (is_string($mails)) {
            $this->merge([
                'alerts_mails' => Str::of($mails)
                    ->split('/[\s,;]+/')
                    ->filter()
                    ->values()
                    ->all(),
            ]);
        }
    }

    public function rules(): array
    {
        return [
            SettingKey::AlertsOnExpiration->value => ['required', 'boolean'],
            SettingKey::ExpirationWarningDays->value => ['required', 'integer', 'min:1', 'max:60'],
            SettingKey::AlertsMails->value => ['present', 'array'],
            SettingKey::AlertsMails->value.'.*' => ['email'],
        ];
    }

    public function authorize(): bool
    {
        return true;
    }
}
