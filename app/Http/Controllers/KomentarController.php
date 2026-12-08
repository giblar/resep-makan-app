<?php

namespace App\Http\Controllers;

use App\Models\Resep;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class KomentarController extends Controller
{
    public function store(Request $request, Resep $resep)
    {
        $validated = $request->validate([
            'komentar' => ['required', 'string'],
        ]);

        $resep->komentar()->create([
            'komentar' => $validated['komentar'],
            'pengguna_id' => Auth::id(),
        ]);

        return back();
    }
}
