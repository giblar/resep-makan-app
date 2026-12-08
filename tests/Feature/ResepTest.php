<?php

use App\Models\Resep;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('daftar resep dapat diakses', function () {
    $response = $this->get('/resep');

    $response->assertStatus(200);
});

test('pengguna dapat melihat detail resep', function () {
    $resep = Resep::factory()->create();

    $response = $this->get("/resep/{$resep->id}");

    $response->assertStatus(200);
});

test('tamu tidak dapat mengakses halaman tambah resep', function () {
    $response = $this->get('/resep/create');

    $response->assertRedirect('/login');
});

test('pengguna dapat menambah resep baru', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/resep', [
        'judul_resep' => 'Nasi Goreng Spesial',
        'deskripsi' => 'Nasi goreng enak banget.',
        'waktu_memasak' => '15 Menit',
        'jumlah_porsi' => 2,
        'foto_resep' => UploadedFile::fake()->image('nasi-goreng.jpg'),
        'bahan' => [
            ['nama_bahan' => 'Nasi Putih', 'takaran_bahan' => '2 piring'],
            ['nama_bahan' => 'Telur', 'takaran_bahan' => '2 butir'],
        ],
        'langkah' => [
            ['deskripsi_langkah' => 'Goreng telur.'],
            ['deskripsi_langkah' => 'Masukkan nasi.'],
        ],
    ]);

    $resep = Resep::first();
    $response->assertRedirect("/resep/{$resep->id}");

    $this->assertDatabaseHas('resep', ['judul_resep' => 'Nasi Goreng Spesial']);
    $this->assertDatabaseHas('bahan', ['nama_bahan' => 'Nasi Putih']);
    $this->assertDatabaseHas('resep_bahan', ['takaran_bahan' => '2 piring']);
    $this->assertDatabaseHas('langkah_resep', ['deskripsi_langkah' => 'Goreng telur.']);
});

test('pengguna dapat menambah komentar ke resep', function () {
    $user = User::factory()->create();
    $resep = Resep::factory()->create();

    $response = $this->actingAs($user)->post("/resep/{$resep->id}/komentar", [
        'komentar' => 'Wah resepnya mantap!',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('komentar', [
        'komentar' => 'Wah resepnya mantap!',
        'resep_id' => $resep->id,
        'pengguna_id' => $user->id,
    ]);
});
