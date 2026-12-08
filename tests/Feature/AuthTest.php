<?php

use App\Models\User;

test('halaman register dapat diakses', function () {
    $response = $this->get('/register');

    $response->assertStatus(200);
});

test('pengguna dapat mendaftar', function () {
    $response = $this->post('/register', [
        'nama_pengguna' => 'Budi Santoso',
        'username' => 'budisantoso',
        'email' => 'budi@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $response->assertRedirect('/');
    $this->assertAuthenticated();
    $this->assertDatabaseHas('users', [
        'username' => 'budisantoso',
        'email' => 'budi@example.com',
    ]);
});

test('halaman login dapat diakses', function () {
    $response = $this->get('/login');

    $response->assertStatus(200);
});

test('pengguna dapat login dengan username dan password', function () {
    $user = User::factory()->create([
        'nama_pengguna' => 'Siti Rahma',
        'username' => 'sitirahma',
        'password' => bcrypt('password123'),
    ]);

    $response = $this->post('/login', [
        'username' => 'sitirahma',
        'password' => 'password123',
    ]);

    $response->assertRedirect('/');
    $this->assertAuthenticatedAs($user);
});

test('pengguna tidak dapat login dengan password salah', function () {
    $user = User::factory()->create([
        'nama_pengguna' => 'Siti Rahma',
        'username' => 'sitirahma',
        'password' => bcrypt('password123'),
    ]);

    $response = $this->post('/login', [
        'username' => 'sitirahma',
        'password' => 'passwordsalah',
    ]);

    $response->assertSessionHasErrors('username');
    $this->assertGuest();
});

test('pengguna dapat logout', function () {
    $user = User::factory()->create([
        'nama_pengguna' => 'Siti Rahma',
        'username' => 'sitirahma',
    ]);

    $response = $this->actingAs($user)->post('/logout');

    $response->assertRedirect('/');
    $this->assertGuest();
});
