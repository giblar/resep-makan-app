<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('langkah_resep', function (Blueprint $table) {
            $table->id();
            $table->string('nomor_langkah');
            $table->text('deskripsi_langkah');
            $table->string('foto_langkah')->nullable();
            $table->foreignId('resep_id')->constrained('resep');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('langkah_resep');
    }
};
