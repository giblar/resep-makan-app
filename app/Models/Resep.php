<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Resep extends Model
{
    use HasFactory;

    protected $table = 'resep';

    protected $fillable = [
        'judul_resep',
        'deskripsi',
        'waktu_memasak',
        'jumlah_porsi',
        'foto_resep',
        'pengguna_id',
    ];

    public function pengguna()
    {
        return $this->belongsTo(User::class, 'pengguna_id');
    }

    public function bahan()
    {
        return $this->belongsToMany(Bahan::class, 'resep_bahan', 'resep_id', 'bahan_id')
            ->withPivot('takaran_bahan')
            ->withTimestamps();
    }

    public function langkahResep()
    {
        return $this->hasMany(LangkahResep::class, 'resep_id');
    }

    public function komentar()
    {
        return $this->hasMany(Komentar::class, 'resep_id');
    }

    public function kategori()
    {
        return $this->hasMany(Kategori::class, 'resep_id');
    }
}
