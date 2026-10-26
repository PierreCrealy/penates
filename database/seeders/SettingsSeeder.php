<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    const DEFAULT_SETTINGS = [
        'alerts_on_stocks' => 1,
        'alerts_on_expired' => 1,
        'alerts_mails' => ''
    ];

    public function run(): void
    {
        // Seed default settings
        foreach (self::DEFAULT_SETTINGS as $key => $value) {
            Setting::firstOrCreate(['key' => $key], ['key' => $key, 'value' => $value]);
        }
    }
}
