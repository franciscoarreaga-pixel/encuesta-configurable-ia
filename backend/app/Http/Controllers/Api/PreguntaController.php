<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pregunta;
use Illuminate\Http\Request;

class PreguntaController extends Controller
{
    public function index()
    {
        return response()->json(
            Pregunta::orderBy('id')->get()
        );
    }

    public function publicas()
    {
        return response()->json(
            Pregunta::where('activa', true)->orderBy('id')->get()
        );
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'texto' => 'required|string|max:255',
            'activa' => 'boolean',
            'obligatoria' => 'boolean',
        ]);

        $pregunta = Pregunta::create($datos);

        return response()->json($pregunta, 201);
    }

    public function update(Request $request, Pregunta $pregunta)
    {
        $datos = $request->validate([
            'texto' => 'sometimes|required|string|max:255',
            'activa' => 'sometimes|boolean',
            'obligatoria' => 'sometimes|boolean',
        ]);

        $pregunta->update($datos);

        return response()->json($pregunta);
    }

    public function destroy(Pregunta $pregunta)
    {
        $pregunta->update(['activa' => false]);

        return response()->json([
            'mensaje' => 'Pregunta desactivada correctamente.'
        ]);
    }
}
