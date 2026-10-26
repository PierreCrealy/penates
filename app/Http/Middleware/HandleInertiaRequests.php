<?php

namespace App\Http\Middleware;

use App\Models\Notification;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    private const array ROUTES_WITH_RETURN = ['storages.index', 'movements.index', 'products.index'];

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $previousUrl    = $request->session()->get('_previous.url');
        $currentRoute   = $request->route()->getName();
        $hasPreviousUrl = $previousUrl && in_array($currentRoute, self::ROUTES_WITH_RETURN);

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'notifications' => Notification::whereNull('seen_at')->orderByDesc('created_at')->get(),
            'previousUrl' => $hasPreviousUrl ? $previousUrl : null,
        ];
    }
}
