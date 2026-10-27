<?php

namespace App\Models;

use App\Enums\SettingKey;
use Eloquent;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $key
 * @property mixed $value
 * @property string $created_at
 * @property string $updated_at
 *
 * @mixin Eloquent
 */
class Setting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
    ];

    protected function casts(): array
    {
        return [
            'value' => 'json',
        ];
    }

    /**
     * Valeur d'un parametre, ou null s'il n'est pas en base.
     */
    public static function valueOf(string $key): mixed
    {
        return static::query()->where('key', $key)->value('value');
    }
}
