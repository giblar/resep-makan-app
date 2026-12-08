<?php

namespace App\Http\Controllers;

use App\Models\Bahan;
use App\Models\Resep;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ResepController extends Controller
{
    public function index(Request $request)
    {
        $query = Resep::with(['pengguna', 'kategori']);

        if ($request->filled('search')) {
            $query->where('judul_resep', 'like', '%'.$request->search.'%');
        }

        $reseps = $query->latest()->paginate(12)->withQueryString();

        return Inertia::render('resep/index', [
            'reseps' => $reseps,
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('resep/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul_resep' => ['required', 'string', 'max:255'],
            'deskripsi' => ['required', 'string'],
            'waktu_memasak' => ['required', 'string', 'max:255'],
            'jumlah_porsi' => ['required', 'integer', 'min:1'],
            'foto_resep' => ['required', 'image', 'max:2048'],
            'kategori' => ['nullable', 'string', 'max:255'],
            'deskripsi_kategori' => ['nullable', 'string', 'max:255'],
            'bahan' => ['required', 'array', 'min:1'],
            'bahan.*.nama_bahan' => ['required', 'string', 'max:255'],
            'bahan.*.takaran_bahan' => ['required', 'string', 'max:255'],
            'langkah' => ['required', 'array', 'min:1'],
            'langkah.*.deskripsi_langkah' => ['required', 'string'],
        ]);

        $path = $request->file('foto_resep')->store('resep', 'public');

        $resep = Resep::create([
            'judul_resep' => $validated['judul_resep'],
            'deskripsi' => $validated['deskripsi'],
            'waktu_memasak' => $validated['waktu_memasak'],
            'jumlah_porsi' => $validated['jumlah_porsi'],
            'foto_resep' => $path,
            'pengguna_id' => Auth::id(),
        ]);

        if (! empty($validated['kategori'])) {
            $resep->kategori()->create([
                'nama_kategori' => $validated['kategori'],
                'deskripsi_kategori' => $validated['deskripsi_kategori'] ?? '',
            ]);
        }

        foreach ($validated['bahan'] as $item) {
            $bahan = Bahan::firstOrCreate(['nama_bahan' => $item['nama_bahan']]);
            $resep->bahan()->attach($bahan->id, ['takaran_bahan' => $item['takaran_bahan']]);
        }

        foreach ($validated['langkah'] as $index => $item) {
            $resep->langkahResep()->create([
                'nomor_langkah' => (string) ($index + 1),
                'deskripsi_langkah' => $item['deskripsi_langkah'],
            ]);
        }

        return redirect()->route('resep.show', $resep->id);
    }

    public function show(Resep $resep)
    {
        $resep->load(['pengguna', 'bahan', 'langkahResep', 'kategori', 'komentar.pengguna']);

        return Inertia::render('resep/show', [
            'resep' => $resep,
        ]);
    }

    public function edit(Resep $resep)
    {
        if ($resep->pengguna_id !== Auth::id()) {
            abort(403);
        }

        $resep->load(['bahan', 'langkahResep', 'kategori']);

        return Inertia::render('resep/edit', [
            'resep' => $resep,
        ]);
    }

    public function update(Request $request, Resep $resep)
    {
        if ($resep->pengguna_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validate([
            'judul_resep' => ['required', 'string', 'max:255'],
            'deskripsi' => ['required', 'string'],
            'waktu_memasak' => ['required', 'string', 'max:255'],
            'jumlah_porsi' => ['required', 'integer', 'min:1'],
            'foto_resep' => ['nullable', 'image', 'max:2048'],
        ]);

        if ($request->hasFile('foto_resep')) {
            if ($resep->foto_resep && Storage::disk('public')->exists($resep->foto_resep)) {
                Storage::disk('public')->delete($resep->foto_resep);
            }
            $validated['foto_resep'] = $request->file('foto_resep')->store('resep', 'public');
        }

        $resep->update($validated);

        return redirect()->route('resep.show', $resep->id);
    }

    public function destroy(Resep $resep)
    {
        if ($resep->pengguna_id !== Auth::id()) {
            abort(403);
        }

        if ($resep->foto_resep && Storage::disk('public')->exists($resep->foto_resep)) {
            Storage::disk('public')->delete($resep->foto_resep);
        }

        $resep->bahan()->detach();
        $resep->langkahResep()->delete();
        $resep->kategori()->delete();
        $resep->komentar()->delete();
        $resep->delete();

        return redirect()->route('resep.index');
    }
}
