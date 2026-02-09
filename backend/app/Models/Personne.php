<?php

namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class Personne extends Authenticatable {
    use HasApiTokens;
    protected $table = 'personnes';
    protected $fillable = ['nom', 'email', 'password'];

    public function tasks() {
    return $this->hasMany(Task::class, 'personne_id');
}

}

