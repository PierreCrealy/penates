<?php

namespace App\Http\Controllers\Web;

use App\Enums\SettingKey;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    private const PRIORITY_LIMIT = 5;

    public function index(): Response
    {
        $warningDays = max(1, (int) Setting::valueOf(SettingKey::ExpirationWarningDays->value));
        $today = now()->startOfDay();

        /*
         * Un seul passage sur les produits : le foyer en compte quelques
         * dizaines, les indicateurs et la liste se calculent en memoire.
         */
        $inStock = Product::query()
            ->with('storages')
            ->withSum('movements', 'quantity')
            ->orderBy('expired_at')
            ->get()
            ->filter(fn (Product $product): bool => $product->quantity > 0)
            ->each(fn (Product $product) => $product->setAttribute(
                'days_left',
                (int) $today->diffInDays($product->expired_at->copy()->startOfDay(), false),
            ));

        $isToConsume = fn (Product $product): bool => $product->days_left <= $warningDays;

        $overview = [
            'inStockCount' => $inStock->count(),
            'expiringSoonCount' => $inStock->filter(fn (Product $product): bool => $product->days_left >= 0 && $isToConsume($product))->count(),
            'expiredCount' => $inStock->filter(fn (Product $product): bool => $product->days_left < 0)->count(),
            'warningDays' => $warningDays,
        ];

        $priorityProducts = $inStock->take(self::PRIORITY_LIMIT)->values();

        $storages = Storage::query()
            ->orderBy('name')
            ->get()
            ->map(function (Storage $storage) use ($inStock, $isToConsume): array {
                $stored = $inStock->filter(fn (Product $product): bool => $product->storages->contains('id', $storage->id));

                return [
                    'id' => $storage->id,
                    'name' => $storage->name,
                    'inStockCount' => $stored->count(),
                    'toConsumeCount' => $stored->filter($isToConsume)->count(),
                ];
            });

        return Inertia::render('stock', compact('overview', 'priorityProducts', 'storages'));
    }
}
