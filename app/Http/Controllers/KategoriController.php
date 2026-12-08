<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use App\Models\Resep;
use Inertia\Inertia;
use Inertia\Response;

class KategoriController extends Controller
{
    public function index(): Response
    {
        $kategoris = Kategori::query()
            ->selectRaw('MIN(id) as id, nama_kategori, MAX(deskripsi_kategori) as deskripsi_kategori, COUNT(DISTINCT resep_id) as resep_count')
            ->groupBy('nama_kategori')
            ->orderBy('nama_kategori')
            ->get();

        return Inertia::render('kategori/index', [
            'kategoris' => $kategoris,
        ]);
    }

    public function show(Kategori $kategori): Response
    {
        $reseps = Resep::with(['pengguna', 'kategori'])
            ->whereHas('kategori', function ($query) use ($kategori): void {
                $query->where('nama_kategori', $kategori->nama_kategori);
            })
            ->latest()
            ->get();

        return Inertia::render('kategori/show', [
            'kategori' => $kategori,
            'reseps' => $reseps,
        ]);
    }
}
