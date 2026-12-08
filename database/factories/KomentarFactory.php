<?php

namespace Database\Factories;

use App\Models\Komentar;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Komentar>
 */
class KomentarFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'isi_komentar' => fake()->sentence(),
            'pengguna_id' => \App\Models\User::factory(),
            'resep_id' => \App\Models\Resep::factory(),
        ];
    }
}
