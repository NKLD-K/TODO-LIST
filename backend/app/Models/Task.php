<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;

    /**
     * Les attributs qui peuvent être assignés en masse.
     * Indispensable pour utiliser Task::create() ou $task->update()
     */
    protected $fillable = ['title', 'completed', 'personne_id'];

     /**
     * Typage automatique des colonnes (Casting)
     * Force 'completed' à être manipulé comme un booléen (true/false)
     */
    protected $casts = [
        'completed' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }



}
