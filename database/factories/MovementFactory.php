<?php

namespace Database\Factories;

use App\Models\Movement;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

class MovementFactory extends Factory
{
    protected $model = Movement::class;

    public function definition(): array
    {
        $before   = $this->faker->randomFloat(2, 0, 200);
        $quantity = $this->faker->randomFloat(2, -100, 100);
        $after    = $before + $quantity;

        return [
            'product_id' => $this->faker->numberBetween(1,25),
            'storage_id' => $this->faker->numberBetween(1,5),
            'quantity' => $quantity,
            'before' => $before,
            'after' => $after,
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ];
    }
}
