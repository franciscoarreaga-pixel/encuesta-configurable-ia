<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Pregunta;

class PreguntaSeeder extends Seeder
{
    public function run(): void
    {
        $preguntas = [
            '¿Qué tipo de negocio deseas emprender?',
            '¿En qué ciudad o sector estará ubicado tu negocio?',
            '¿Cuál es tu presupuesto inicial aproximado?',
            '¿Quiénes serán tus principales clientes?',
            '¿Qué productos o servicios ofrecerás?',
            '¿Tienes experiencia en el negocio que deseas iniciar?',
            '¿Cuántas personas trabajarán en tu negocio?',
            '¿Cuál es tu principal objetivo al emprender?',
        ];

        foreach ($preguntas as $texto) {
            Pregunta::firstOrCreate(
                ['texto' => $texto],
                ['activa' => true, 'obligatoria' => true]
            );
        }
    }
}