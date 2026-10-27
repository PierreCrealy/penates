<?php

namespace App\Console\Commands;

use App\Enums\AlertType;
use App\Enums\SettingKey;
use App\Models\Alert;
use App\Models\Product;
use App\Models\Setting;
use App\Notifications\AlertsRaised;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Notification;

#[Signature('alerts:check')]
#[Description('Leve les alertes de peremption, puis les envoie par mail')]
class CheckAlerts extends Command
{
    public function handle(): int
    {
        $products = Product::query()
            ->withSum('movements', 'quantity')
            ->withMax('movements', 'id')
            ->get();

        $alerts = collect()
            ->merge(Setting::valueOf(SettingKey::AlertsOnExpiration->name) ? $this->expiringSoon($products) : [])
            ->filter()
            ->values();

        $this->info("{$alerts->count()} nouvelle(s) alerte(s).");

        $mails = array_filter((array) Setting::valueOf(SettingKey::AlertsMails->name));

        if ($alerts->isNotEmpty() && count($mails) > 0) {
            Notification::route('mail', $mails)->notify(new AlertsRaised($alerts));
        }

        return self::SUCCESS;
    }

    /**
     * Produits encore en stock dont la peremption tombe dans les N prochains
     * jours (ou est deja passee). Une alerte par date de peremption.
     *
     * @param  Collection<int, Product>  $products
     * @return Collection<int, Alert|null>
     */
    private function expiringSoon(Collection $products): Collection
    {
        $limit = now()->addDays((int) Setting::valueOf(SettingKey::ExpirationWarningDays->name))->endOfDay();

        return $products
            ->filter(fn (Product $product): bool => $product->quantity > 0 && $product->expired_at->lte($limit))
            ->map(fn (Product $product): ?Alert => Alert::raise(
                AlertType::ExpiringSoon,
                $product,
                $product->expired_at->toDateString(),
            ));
    }
}
