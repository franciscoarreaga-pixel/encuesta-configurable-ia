<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PreguntaController;
use App\Http\Controllers\Api\EnvioController;

Route::get('/preguntas', [PreguntaController::class, 'publicas']);

Route::get('/admin/preguntas', [PreguntaController::class, 'index']);
Route::post('/admin/preguntas', [PreguntaController::class, 'store']);
Route::put('/admin/preguntas/{pregunta}', [PreguntaController::class, 'update']);
Route::delete('/admin/preguntas/{pregunta}', [PreguntaController::class, 'destroy']);

Route::post('/envios', [EnvioController::class, 'store']);