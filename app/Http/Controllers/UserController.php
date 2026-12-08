<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateUserRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('profile/edit', [
            'user' => auth()->user(),
        ]);
    }

    public function update(UpdateUserRequest $request): RedirectResponse
    {
        $user = $request->user();
        $user->nama_pengguna = $request->nama_pengguna;
        $user->email = $request->email;

        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return redirect()->back()->with('status', 'profile-updated');
    }
}
