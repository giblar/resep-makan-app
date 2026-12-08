<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Komentar extends Model
{
    protected $table = 'komentar';

    protected $fillable = ['komentar', 'resep_id', 'pengguna_id'];

    public function resep()
    {
        return $this->belongsTo(Resep::class, 'resep_id');
    }

    public function pengguna()
    {
        return $this->belongsTo(User::class, 'pengguna_id');
    }
}
