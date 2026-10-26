<?php

namespace App\Enums;

use App\Models\Product;

enum AlertType: string
{
    case ExpiringSoon = 'expiring_soon';
    case OutOfStock = 'out_of_stock';

    public function title(Product $product): string
    {
        return match ($this) {
            self::ExpiringSoon => "{$product->name} arrive à péremption",
            self::OutOfStock => "{$product->name} est en rupture de stock",
        };
    }

    public function content(Product $product): string
    {
        return match ($this) {
            self::ExpiringSoon => "Le produit « {$product->name} » périme le {$product->expired_at->format('d/m/Y')}.",
            self::OutOfStock => "Il ne reste plus de « {$product->name} » en stock.",
        };
    }
}
