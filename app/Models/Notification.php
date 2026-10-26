<?php

namespace App\Models;

use Eloquent;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string|null $content
 * @property string|null $url
 * @property Carbon|null $seen_at
 * @property string $created_at
 * @property string $updated_at
 *
 * @mixin Eloquent
 */
class Notification extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title',
        'content',
        'url',
        'seen_at',
    ];

    protected function casts(): array
    {
        return [
            'seen_at' => 'timestamp',
        ];
    }

    public function markAsSeen()
    {
        $this->update(['seen_at' => now()]);
    }
}
