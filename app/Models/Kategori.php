<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kategori extends Model
{
    protected $table = 'kategori';

    protected $fillable = ['nama_kategori', 'deskripsi_kategori', 'resep_id'];

    public function resep()
    {
        return $this->belongsTo(Resep::class, 'resep_id');
    }
}
