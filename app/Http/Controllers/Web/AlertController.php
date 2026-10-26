<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Alert;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AlertController extends Controller
{
    public function index(): Response
    {
        $alerts = Alert::query()
            ->orderByRaw('seen_at IS NOT NULL')
            ->latest()
            ->get();

        return Inertia::render('alerts/index', compact('alerts'));
    }

    public function seen(Alert $alert): RedirectResponse
    {
        $alert->markAsSeen();

        return redirect()->route('alerts.index');
    }

    public function seenAll(): RedirectResponse
    {
        Alert::unseen()
            ->update(['seen_at' => now()]);

        return redirect()->route('alerts.index');
    }
}
