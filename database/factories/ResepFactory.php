<?php

namespace Database\Factories;

use App\Models\Resep;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Resep>
 */
class ResepFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'judul_resep' => fake()->sentence(),
            'deskripsi' => fake()->paragraph(),
            'waktu_memasak' => fake()->randomElement(['15 Menit', '30 Menit', '45 Menit', '1 Jam']),
            'jumlah_porsi' => fake()->numberBetween(1, 6),
            'foto_resep' => 'resep/default.jpg',
            'pengguna_id' => User::factory(),
        ];
    }
}
