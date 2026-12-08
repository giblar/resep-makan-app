<?php

namespace Database\Factories;

use App\Models\Bahan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Bahan>
 */
class BahanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nama_bahan' => fake()->word(),
            'jumlah' => fake()->randomElement(['100g', '2 sdm', '1 butir']),
            'resep_id' => \App\Models\Resep::factory(),
        ];
    }
}
