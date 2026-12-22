<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pregunta extends Model
{
    protected $fillable = [
        'texto',
        'activa',
        'obligatoria',
    ];

    protected $casts = [
        'activa' => 'boolean',
        'obligatoria' => 'boolean',
    ];
}
