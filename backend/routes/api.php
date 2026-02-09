<?php

use App\Http\Controllers\TaskController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/tasks', [TaskController::class, 'index']);      // VOIR
    Route::post('/tasks', [TaskController::class, 'store']);     // AJOUTER
    Route::put('/tasks/{id}', [TaskController::class, 'update']); // MODIFIER
    Route::delete('/tasks/{id}', [TaskController::class, 'destroy']); // SUPPRIMER
});
