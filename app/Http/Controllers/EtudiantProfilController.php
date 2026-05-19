<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class EtudiantProfilController extends Controller
{
    public function edit(Request $request): Response
    {
        $user     = $request->user();
        $etudiant = $user->etudiant()->with('filiere')->first();

        return Inertia::render('Etudiant/etudiant.profil', [
            'etudiant' => [
                'prenom'       => $user->prenom,
                'nom'          => $user->nom,
                'email'        => $user->email,
                'filiere'      => $etudiant?->filiere?->nom ?? '—',
                'niveau_etud'  => $etudiant?->niveau_etud,
                'bio'          => $etudiant?->bio,
                'photo_profil' => $etudiant?->photo_profil
                    ? Storage::url($etudiant->photo_profil)
                    : null,
            ],
            'status' => session('status'),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'bio' => ['nullable', 'string', 'max:1000'],
        ]);

        $request->user()->etudiant()->update([
            'bio' => $request->input('bio'),
        ]);

        return back()->with('status', 'profil-mis-a-jour');
    }

    public function updatePhoto(Request $request): RedirectResponse
    {
        $request->validate([
            'photo' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
        ]);

        $etudiant = $request->user()->etudiant;

        if ($etudiant->photo_profil) {
            Storage::disk('public')->delete($etudiant->photo_profil);
        }

        $path = $request->file('photo')->store('photos/profil', 'public');
        $etudiant->update(['photo_profil' => $path]);

        return back()->with('status', 'photo-mise-a-jour');
    }

    public function removePhoto(Request $request): RedirectResponse
    {
        $etudiant = $request->user()->etudiant;

        if ($etudiant->photo_profil) {
            Storage::disk('public')->delete($etudiant->photo_profil);
            $etudiant->update(['photo_profil' => null]);
        }

        return back()->with('status', 'photo-supprimee');
    }
}
