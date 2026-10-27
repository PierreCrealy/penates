<?php

namespace App\Models;

use App\Enums\AlertType;
use Eloquent;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property AlertType $type
 * @property int|null $product_id
 * @property string $reference
 * @property string $title
 * @property string|null $content
 * @property string|null $url
 * @property Carbon|null $seen_at
 * @property string $created_at
 * @property string $updated_at
 * @property Product|null $product
 *
 * @mixin Eloquent
 */
class Alert extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'type',
        'product_id',
        'reference',
        'title',
        'content',
        'url',
        'seen_at',
    ];

    protected function casts(): array
    {
        return [
            'type' => AlertType::class,
            'seen_at' => 'datetime',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    #[Scope]
    protected function unseen(Builder $query): void
    {
        $query->whereNull('seen_at');
    }

    /**
     * Cree l'alerte si elle n'existe pas deja. La `reference` distingue deux
     * occurrences d'une meme alerte (date de peremption, mouvement ayant vide le
     * stock) : tant qu'elle ne change pas, l'alerte n'est levee qu'une fois.
     *
     * @return Alert|null l'alerte creee, ou null si elle existait deja
     */
    public static function raise(AlertType $type, Product $product, string $reference): ?self
    {
        $alert = static::withTrashed()->firstOrCreate(
            [
                'type' => $type,
                'product_id' => $product->id,
                'reference' => $reference,
            ],
            [
                'title' => $type->title($product),
                'content' => $type->content($product),
                'url' => route('products.index', absolute: false),
            ],
        );

        return $alert->wasRecentlyCreated ? $alert : null;
    }

    public function markAsSeen(): void
    {
        $this->update(['seen_at' => now()]);
    }
}
