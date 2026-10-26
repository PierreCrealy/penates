<?php

namespace App\Http\Controllers\Web;

use App\Enums\SettingKey;
use App\Http\Controllers\Controller;
use App\Http\Requests\SettingRequest;
use App\Models\Setting;
use Illuminate\Support\Facades\Artisan;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        $settings = Setting::query()->pluck('value', 'key');

        return Inertia::render('settings/index', compact('settings'));
    }

    public function update(SettingRequest $request)
    {
        $values = [
            SettingKey::AlertsOnExpiration->value => $request->boolean(SettingKey::AlertsOnExpiration->value),
            SettingKey::ExpirationWarningDays->value => $request->integer(SettingKey::ExpirationWarningDays->value),
            SettingKey::AlertsMails->value => array_values(array_unique($request->validated(SettingKey::AlertsMails->value))),
        ];

        foreach ($values as $key => $value) {
            Setting::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        }

        return redirect()->route('settings.index')->with('success', 'Settings have been updated.');
    }

    public function reset()
    {
        // Truncate all settings before re-seeding
        Setting::truncate();

        Artisan::call('db:seed', [
            '--class' => 'SettingsSeeder',
            '--force' => true, // required to run on production
        ]);

        return redirect()->route('settings.index')->with('success', 'Settings have been reset.');
    }
}
