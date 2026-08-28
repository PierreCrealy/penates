<?php

namespace Database\Factories;

use App\Models\Grocery;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

class GroceryFactory extends Factory
{
    protected $model = Grocery::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->name(),
            'checked' => $this->faker->boolean(),
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ];
    }
}
