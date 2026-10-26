<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\SettingRequest;
use App\Models\Notification;
use App\Models\Setting;
use Illuminate\Support\Facades\Artisan;
use Inertia\Inertia;

class NotificationController extends Controller
{
    public function index()
    {
        $notifications = Notification::orderByDesc('created_at')->oldest('seen_at')->get();

        return Inertia::render('notifications/index', compact('notifications'));
    }

    public function seen(Notification $notification)
    {
        $notification->markAsSeen();

        return redirect()->route('notifications.index');
    }

    public function seenAll()
    {
        Notification::query()->update(['seen_at' => now()]);

        return redirect()->route('notifications.index');
    }
}
