<?php

namespace App\Http\Middleware;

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
        // \Log::info(print_r($request->session()->all(), true));

        $previousUrl   = $request->session()->get('_previous.url');
        // $currentUrl    = $request->url();
        $currentRoute  = $request->route()->getName();

        // \Log::info(print_r([$previousUrl, $currentUrl, $currentRoute], true));

        $hasPreviousUrl = $previousUrl && in_array($currentRoute, self::ROUTES_WITH_RETURN);

        \Log::info(print_r([$hasPreviousUrl], true));

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'previousUrl' => $hasPreviousUrl ? $previousUrl : null,
        ];
    }
}
