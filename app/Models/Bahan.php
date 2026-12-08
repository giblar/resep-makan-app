<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bahan extends Model
{
    protected $table = 'bahan';

    protected $fillable = ['nama_bahan'];

    public function resep()
    {
        return $this->belongsToMany(Resep::class, 'resep_bahan', 'bahan_id', 'resep_id')
            ->withPivot('takaran_bahan')
            ->withTimestamps();
    }
}
