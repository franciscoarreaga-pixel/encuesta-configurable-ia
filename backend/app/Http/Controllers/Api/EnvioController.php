<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Envio;
use App\Models\Pregunta;
use App\Models\Respuesta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class EnvioController extends Controller
{
    public function store(Request $request)
    {
        $datos = $request->validate([
            'respuestas' => 'required|array',
            'respuestas.*.pregunta_id' => 'required|integer|distinct|exists:preguntas,id',
            'respuestas.*.valor' => 'required|string|max:5000',
        ]);

        $preguntasActivas = Pregunta::where('activa', true)->get();

        $respuestasRecibidas = collect($datos['respuestas'])
            ->keyBy('pregunta_id');

        foreach ($preguntasActivas as $pregunta) {
            if (
                $pregunta->obligatoria &&
                (!isset($respuestasRecibidas[$pregunta->id]) ||
                trim($respuestasRecibidas[$pregunta->id]['valor']) === '')
            ) {
                throw ValidationException::withMessages([
                    'respuestas' => ["La pregunta '{$pregunta->texto}' es obligatoria."]
                ]);
            }
        }

        $envio = DB::transaction(function () use ($datos, $preguntasActivas) {
            $envio = Envio::create([
                'fecha_envio' => now(),
            ]);

            $preguntas = $preguntasActivas->keyBy('id');

            foreach ($datos['respuestas'] as $respuesta) {
                $pregunta = $preguntas->get($respuesta['pregunta_id']);

                if (!$pregunta) {
                    throw ValidationException::withMessages([
                        'respuestas' => ['Una pregunta ya no está disponible.']
                    ]);
                }

                Respuesta::create([
                    'envio_id' => $envio->id,
                    'pregunta_id' => $pregunta->id,
                    'pregunta_texto' => $pregunta->texto,
                    'valor' => $respuesta['valor'],
                ]);
            }

            return $envio;
        });

        return response()->json([
            'mensaje' => 'Encuesta enviada correctamente.',
            'envio_id' => $envio->id,
        ], 201);
    }
}