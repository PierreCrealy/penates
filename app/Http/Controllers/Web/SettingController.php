<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\SettingRequest;
use App\Models\Setting;
use Illuminate\Support\Facades\Artisan;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        $settings = Setting::all();

        return Inertia::render('settings/index', compact('settings'));
    }

    public function update(SettingRequest $request, Setting $setting)
    {
        $data = [
            'key'   => $request->input('key'),
            'value' => $request->input('value'),
        ];

        $setting->update($data);

        return redirect()->route('settings.index');
    }

    public function reset()
    {
        // Truncate all settings before re-seeding
        Setting::truncate();

        Artisan::call('db:seed', [
            '--class' => 'SettingsSeeder',
            '--force' => true, // required to run on production
        ]);

        return redirect()->route('settings.index');
    }

}
