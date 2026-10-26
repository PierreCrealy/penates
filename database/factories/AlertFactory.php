<?php

namespace Database\Factories;

use App\Enums\AlertType;
use App\Models\Alert;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

class AlertFactory extends Factory
{
    protected $model = Alert::class;

    public function definition(): array
    {
        return [
            'type' => $this->faker->randomElement(AlertType::cases()),
            'product_id' => Product::factory(),
            'reference' => $this->faker->unique()->uuid(),
            'title' => $this->faker->sentence(4),
            'content' => $this->faker->sentence(),
            'url' => null,
            'seen_at' => null,
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ];
    }

    public function seen(): static
    {
        return $this->state(fn (): array => ['seen_at' => Carbon::now()]);
    }
}
