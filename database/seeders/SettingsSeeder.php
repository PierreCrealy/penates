<?php

namespace Database\Seeders;

use App\Enums\SettingKey;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    const DEFAULT_SETTINGS = [
        SettingKey::AlertsOnExpiration->value => 1,
        SettingKey::ExpirationWarningDays->value => 1,
        SettingKey::AlertsMails->value => [],
    ];

    public function run(): void
    {
        // Seed default settings
        foreach (self::DEFAULT_SETTINGS as $key => $value) {
            Setting::firstOrCreate(['key' => $key], ['key' => $key, 'value' => $value]);
        }
    }
}
