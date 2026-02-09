<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    // VOIR uniquement mes tâches
    public function index()
    {
        // On récupère uniquement les tâches de la "Personne" authentifiée
        $tasks = \App\Models\Task::where('personne_id', auth()->id())->get();

        return response()->json($tasks);
    }


    // AJOUTER une tâche pour moi
    public function store(Request $request)
    {
        $request->validate(['title' => 'required|string']);

        $task = Task::create([
            'title' => $request->title,
            'personne_id' => auth()->id(), // On récupère l'ID de la Personne connectée
            'completed' => false
        ]);

        return response()->json($task, 201);
    }

    // MODIFIER une de mes tâches
    public function update(Request $request, $id)
    {
        // On cherche la tâche qui m'appartient
        $task = Task::where('personne_id', auth()->id())->findOrFail($id);

        $task->update($request->only(['title', 'completed']));

        return response()->json($task);
    }

    // SUPPRIMER une de mes tâches
    public function destroy($id)
    {
        $task = Task::where('personne_id', auth()->id())->findOrFail($id);
        $task->delete();

        return response()->json(['message' => 'Supprimé']);
    }
}
