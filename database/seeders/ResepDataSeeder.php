<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Resep;
use App\Models\Kategori;
use App\Models\Komentar;
use App\Models\Bahan;
use App\Models\LangkahResep;
use Illuminate\Database\Seeder;

class ResepDataSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Buat User Admin/Test
        $admin = User::firstOrCreate(
            ['email' => 'admin@resep.com'],
            [
                'nama_pengguna' => 'Admin Resep',
                'username' => 'adminresep',
                'password' => bcrypt('password'),
            ]
        );

        // 2. Buat Kategori
        $kategoriList = ['Sarapan', 'Makan Siang', 'Makan Malam', 'Camilan', 'Minuman'];
        foreach ($kategoriList as $k) {
            Kategori::firstOrCreate(['nama_kategori' => $k]);
        }
        $kategoriIds = Kategori::pluck('id');

        // 3. Buat Resep (20 data)
        Resep::factory(20)->create([
            'pengguna_id' => $admin->id,
        ])->each(function ($resep) use ($kategoriIds) {
            // Attach Kategori
            $resep->kategori()->attach($kategoriIds->random(rand(1, 2)));

            // Buat Bahan
            Bahan::factory(3)->create(['resep_id' => $resep->id]);

            // Buat Langkah
            LangkahResep::factory(3)->create(['resep_id' => $resep->id]);

            // Buat Komentar
            Komentar::factory(3)->create(['resep_id' => $resep->id, 'pengguna_id' => User::inRandomOrder()->first()->id]);
        });
    }
}
