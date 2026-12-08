<?php

namespace App\Http\Controllers;

use App\Models\Resep;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $resepTerbaru = Resep::with(['pengguna', 'kategori'])
            ->latest()
            ->take(6)
            ->get();

        return Inertia::render('welcome', [
            'resepTerbaru' => $resepTerbaru,
        ]);
    }
}
