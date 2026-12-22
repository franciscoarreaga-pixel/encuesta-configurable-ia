
import { useEffect, useState } from 'react'

interface Pregunta {
  id: number
  texto: string
  activa: boolean
  obligatoria: boolean
}

export default function Admin() {
  const [preguntas, setPreguntas] = useState<Pregunta[]>([])
  const [texto, setTexto] = useState('')
  const [obligatoria, setObligatoria] = useState(true)
  const [mensaje, setMensaje] = useState('')

  async function cargarPreguntas() {
    const res = await fetch('http://localhost:8000/api/admin/preguntas')
    const data = await res.json()
    setPreguntas(data)
  }

  useEffect(() => {
    cargarPreguntas().catch(() => setMensaje('Error al cargar preguntas'))
  }, [])

  async function crearPregunta() {
    if (!texto.trim()) {
      setMensaje('Escribe el texto de la pregunta.')
      return
    }

    const res = await fetch('http://localhost:8000/api/admin/preguntas', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        texto,
        activa: true,
        obligatoria,
      }),
    })

    if (!res.ok) {
      setMensaje('No se pudo crear la pregunta.')
      return
    }

    setTexto('')
    setMensaje('Pregunta creada correctamente.')
    await cargarPreguntas()
  }

  async function actualizarPregunta(p: Pregunta, cambios: Partial<Pregunta>) {
    const res = await fetch(`http://localhost:8000/api/admin/preguntas/${p.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cambios),
    })

    if (res.ok) {
      setMensaje('Pregunta actualizada.')
      await cargarPreguntas()
    } else {
      setMensaje('No se pudo actualizar.')
    }
  }

  async function desactivarPregunta(id: number) {
    const res = await fetch(`http://localhost:8000/api/admin/preguntas/${id}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    })

    if (res.ok) {
      setMensaje('Pregunta desactivada.')
      await cargarPreguntas()
    } else {
      setMensaje('No se pudo desactivar.')
    }
  }

  return (
    <main className="pagina">
      <section className="encabezado">
        <span className="etiqueta">PANEL DE CONTROL</span>
        <h1>Administrar encuestas</h1>
        <p>Gestiona las preguntas de la encuesta de emprendimiento.</p>
        <p><a href="/">Volver a la encuesta pública</a></p>
      </section>

      <section className="formulario">
        <h2>Crear nueva pregunta</h2>
        <textarea
          placeholder="Escribe una nueva pregunta..."
          value={texto}
          onChange={e => setTexto(e.target.value)}
        />
        <p>
          <label>
            <input
              type="checkbox"
              checked={obligatoria}
              onChange={e => setObligatoria(e.target.checked)}
            />{' '}
            Pregunta obligatoria
          </label>
        </p>
        <button className="boton" onClick={crearPregunta}>
          Crear pregunta
        </button>

        {mensaje && <p role="status">{mensaje}</p>}

        <hr />
        <h2>Preguntas registradas ({preguntas.length})</h2>

        {preguntas.map(p => (
          <article key={p.id} className="campo">
            <strong>{p.texto}</strong>
            <p>Estado: {p.activa ? 'Activa' : 'Inactiva'}</p>
            <p>Obligatoria: {p.obligatoria ? 'Sí' : 'No'}</p>

            <button
              className="boton"
              onClick={() => {
                const nuevoTexto = window.prompt('Editar pregunta:', p.texto)
                if (nuevoTexto?.trim()) {
                  actualizarPregunta(p, { texto: nuevoTexto.trim() })
                }
              }}
            >
              Editar
            </button>

            <button
              className="boton"
              onClick={() => actualizarPregunta(p, { obligatoria: !p.obligatoria })}
            >
              Cambiar obligatoriedad
            </button>

            {p.activa && (
              <button
                className="boton"
                onClick={() => desactivarPregunta(p.id)}
              >
                Desactivar
              </button>
            )}
          </article>
        ))}
      </section>
    </main>
  )
}
