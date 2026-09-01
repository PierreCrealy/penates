<?php

namespace App\Models;

use Eloquent;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Image\Enums\Fit;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

/**
 * @property int $id
 * @property string $name
 * @property float $quantity
 * @property string $expired_at
 * @property string $created_at
 * @property string $updated_at
 * @property Movement[] $movements
 * @property ProductStorage[] $storages
 *
 * @mixin Eloquent
 */
class Product extends Model
{
    use HasFactory;
    // use InteractsWithMedia;

    protected $fillable = [
        'name',
        'expired_at',
    ];

    protected $casts = [
        'expired_at' => 'datetime:d/m/Y'
    ];

    protected $appends = [
        'quantity'
    ];

    public function movements(): HasMany
    {
        return $this->hasMany(Movement::class);
    }

    public function storages(): BelongsToMany
    {
        return $this->belongsToMany(Storage::class, 'product_storages', 'product_id', 'storage_id');
    }

//    public function getQuantityAttribute()
//    {
//        return $this->movements->sum('quantity') ?? 0;
//    }

    protected function quantity(): Attribute
    {
        return Attribute::get(function (): float {
            if ($this->movements_sum_quantity !== null) {
                return (float)$this->movements_sum_quantity;
            }

            return ((float)($this->relationLoaded('movements')
                ? $this->movements->sum('quantity')
                : $this->movements()->sum('quantity'))) ?? 0;
        });
    }

//    public function registerMediaConversions(?Media $media = null): void
//    {
//        $this
//            ->addMediaConversion('preview')
//            ->fit(Fit::Contain, 300, 300)
//            ->nonQueued();
//    }
}
