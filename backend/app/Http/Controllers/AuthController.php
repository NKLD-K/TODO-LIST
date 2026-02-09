<?php

namespace App\Http\Controllers;

use App\Models\Personne;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // INSCRIPTION (Créer une personne)
    public function register(Request $request) {
    try {
        $personne = Personne::create([
            'nom' => $request->nom,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);

        return response()->json([
            'message' => 'Compte créé avec succès',
            'personne' => $personne
        ], 201);

    } catch (\Exception $e) {
        // Si MySQL refuse l'insertion, l'erreur s'affichera ici
        return response()->json(['error' => $e->getMessage()], 500);
    }
}


    // CONNEXION
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $personne = Personne::where('email', $request->email)->first();

        // Vérification de la personne et du mot de passe
        if (!$personne || !Hash::check($request->password, $personne->password)) {
            return response()->json(['message' => 'Identifiants invalides'], 401);
        }

        $token = $personne->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'personne' => $personne
            //'nom' => $personne->nom // On renvoie le nom ici
        ], 200);
    }

    // DÉCONNEXION
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnecté']);
    }
}
