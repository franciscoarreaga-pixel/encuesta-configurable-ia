
$ErrorActionPreference = "Stop"

Write-Host "=== Preparando Encuesta configurable con IA ===" -ForegroundColor Cyan

# Comprobar Docker
docker info | Out-Null
if ($LASTEXITCODE -ne 0) {
    throw "Docker no está iniciado. Abre Docker Desktop e inténtalo nuevamente."
}

# Crear Laravel 12
Write-Host "Creando backend Laravel 12..." -ForegroundColor Yellow
docker run --rm -v "${PWD}:/app" -w /app composer:2 create-project laravel/laravel backend "^12.0"

if ($LASTEXITCODE -ne 0) {
    throw "No se pudo crear el backend."
}

# Crear React + Vite + TypeScript
Write-Host "Creando frontend React..." -ForegroundColor Yellow
npm.cmd create vite@latest frontend -- --template react-ts

if ($LASTEXITCODE -ne 0) {
    throw "No se pudo crear el frontend."
}

Write-Host "=== Estructura inicial creada correctamente ===" -ForegroundColor Green
