# Encuesta configurable con recomendaciones automáticas

## 1. Descripción del proyecto

Aplicación web desarrollada para emprendedores, que permite gestionar encuestas configurables, recopilar respuestas y generar recomendaciones automáticas según la información proporcionada por los usuarios.

## 2. Tecnologías utilizadas

- Laravel 12: desarrollo del backend y API REST.
- React: desarrollo de la interfaz de usuario.
- TypeScript: programación del frontend.
- Vite: herramienta de compilación.
- MariaDB 11.4: base de datos.
- Docker y Docker Compose: contenedores.
- Git y GitHub: control de versiones.
- GitHub Actions: integración y entrega continua (CI/CD).

## 3. Funcionalidades principales

### Encuesta pública
- Visualización de preguntas activas.
- Validación de preguntas obligatorias.
- Registro de respuestas.
- Almacenamiento de envíos en la base de datos.
- Generación de recomendaciones automáticas.

### Panel administrativo
- Visualización de preguntas.
- Creación de nuevas preguntas.
- Edición de preguntas.
- Activación y desactivación.
- Configuración de preguntas obligatorias.

## 4. Arquitectura

El sistema utiliza una arquitectura cliente-servidor:

- Frontend: React con TypeScript.
- Backend: API REST desarrollada con Laravel.
- Base de datos: MariaDB.
- Contenedores: Docker Compose.

## 5. Instalación y ejecución

### Requisitos
- Docker Desktop.
- Node.js.
- Git.

### Iniciar los contenedores

Desde la carpeta principal del proyecto:

```bash
docker compose up -d --build