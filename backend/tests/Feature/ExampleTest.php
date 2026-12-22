<?php

namespace Tests\Feature;

use App\Models\Pregunta;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_la_encuesta_muestra_solo_preguntas_activas(): void
    {
        Pregunta::create([
            'texto' => 'Pregunta activa',
            'activa' => true,
            'obligatoria' => true,
        ]);

        Pregunta::create([
            'texto' => 'Pregunta inactiva',
            'activa' => false,
            'obligatoria' => true,
        ]);

        $response = $this->getJson('/api/preguntas');

        $response->assertOk()
            ->assertJsonCount(1)
            ->assertJsonFragment([
                'texto' => 'Pregunta activa',
            ]);
    }

    public function test_se_puede_enviar_y_guardar_una_encuesta(): void
    {
        $pregunta = Pregunta::create([
            'texto' => '¿Qué negocio deseas abrir?',
            'activa' => true,
            'obligatoria' => true,
        ]);

        $response = $this->postJson('/api/envios', [
            'respuestas' => [
                [
                    'pregunta_id' => $pregunta->id,
                    'valor' => 'Una cafetería',
                ],
            ],
        ]);

        $response->assertCreated()
            ->assertJsonFragment([
                'mensaje' => 'Encuesta enviada correctamente.',
            ]);

        $this->assertDatabaseHas('envios', [
            'id' => $response->json('envio_id'),
        ]);

        $this->assertDatabaseHas('respuestas', [
            'pregunta_id' => $pregunta->id,
            'valor' => 'Una cafetería',
        ]);
    }

    public function test_no_se_puede_enviar_sin_responder_una_pregunta_obligatoria(): void
    {
        Pregunta::create([
            'texto' => '¿Cuál es tu presupuesto?',
            'activa' => true,
            'obligatoria' => true,
        ]);

        $response = $this->postJson('/api/envios', [
            'respuestas' => [],
        ]);

        $response->assertUnprocessable();

        $this->assertDatabaseCount('envios', 0);
    }
}
