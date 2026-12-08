<?php

namespace Database\Factories;

use App\Models\LangkahResep;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<LangkahResep>
 */
class LangkahResepFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'deskripsi_langkah' => fake()->sentence(),
            'urutan' => fake()->numberBetween(1, 5),
            'resep_id' => \App\Models\Resep::factory(),
        ];
    }
}
