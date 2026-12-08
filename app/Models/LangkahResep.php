<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LangkahResep extends Model
{
    protected $table = 'langkah_resep';

    protected $fillable = ['nomor_langkah', 'deskripsi_langkah', 'foto_langkah', 'resep_id'];

    public function resep()
    {
        return $this->belongsTo(Resep::class, 'resep_id');
    }
}
