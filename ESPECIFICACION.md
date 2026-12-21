
# ESPECIFICACIÓN DEL PROYECTO

## 1. Aplicación
Desarrollar una aplicación web de encuesta configurable con apoyo de inteligencia artificial, dirigida a personas que desean abrir un negocio. La aplicación permitirá administrar preguntas y recopilar respuestas de los participantes.

## 2. Tecnologías
- Backend: Laravel 12 API.
- Frontend: React con Vite y TypeScript.
- Base de datos: MariaDB 11.4.
- Entorno de desarrollo: Docker Compose.
- Control de versiones: Git y GitHub.

## 3. Estructura del proyecto
El proyecto tendrá la siguiente estructura:
- backend/: aplicación Laravel.
- frontend/: aplicación React.
- docker-compose.yml: configuración de servicios.
- .env.example: ejemplo de variables de entorno.
- .gitignore: archivos excluidos de Git.
- preparar.ps1: script de preparación del entorno.

## 4. Funcionalidades
### Panel de administración (/admin)
- Permitir el acceso al administrador mediante autenticación.
- Crear y editar preguntas.
- Activar y desactivar preguntas.
- Marcar preguntas como obligatorias u opcionales.
- Restringir la modificación de preguntas al administrador.

### Encuesta pública (/encuesta)
- Mostrar las preguntas activas.
- Identificar las preguntas obligatorias.
- Permitir que los participantes respondan.
- Guardar las respuestas enviadas.
- Mostrar sugerencias y recomendaciones orientadas a personas que desean abrir un negocio.

## 5. Base de datos
Se utilizarán las siguientes tablas:

### preguntas
- id
- texto
- activa
- obligatoria

### envios
- id
- fecha_envio

### respuestas
- id
- envio_id
- pregunta_id
- pregunta_texto
- valor

Cada envío y sus respuestas deberán guardarse mediante una transacción para garantizar la integridad de los datos.

Las preguntas desactivadas no aparecerán en nuevas encuestas, pero sus respuestas históricas deberán conservarse.

## 6. Diseño de la aplicación
- Utilizar CSS propio mediante el archivo estilos.css.
- Definir variables para colores, tipografía, bordes y espaciados.
- Crear una interfaz clara, ordenada y adaptable a celulares y computadoras.
- Aplicar criterios básicos de accesibilidad.
- Mostrar mensajes claros de error y confirmación.

## 7. Calidad y pruebas
- Validar los datos en el servidor.
- Implementar pruebas automáticas para las funcionalidades principales.
- Comprobar el funcionamiento del backend y frontend.
- Documentar la instalación y ejecución en README.md.

## 8. Forma de trabajo con inteligencia artificial
- Solicitar primero un plan de trabajo por etapas.
- Revisar y aprobar el plan antes de crear o modificar archivos.
- Realizar cambios pequeños y controlados.
- Revisar los cambios antes de aprobarlos.
- Ejecutar pruebas después de cada etapa.
- Guardar los avances mediante commits de Git.
