
import { useEffect, useState } from 'react'
import './App.css'
import Admin from './Admin'

interface Pregunta {
  id: number
  texto: string
  activa: boolean
  obligatoria: boolean
}

function App() {
  const [preguntas, setPreguntas] = useState<Pregunta[]>([])
  const [respuestas, setRespuestas] = useState<Record<number, string>>({})
  const [cargando, setCargando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [recomendaciones, setRecomendaciones] = useState<string[]>([])

  useEffect(() => {
    if (window.location.pathname === '/admin') return

    fetch('http://localhost:8000/api/preguntas')
      .then(res => res.json())
      .then(data => setPreguntas(data))
      .catch(() => setMensaje('No se pudieron cargar las preguntas.'))
      .finally(() => setCargando(false))
  }, [])

  function generarRecomendaciones() {
    const respuestasTexto = Object.values(respuestas).join(' ').toLowerCase()
    const sugerencias = [
      'Elabora un plan de negocio que describa tus productos, clientes, costos y objetivos.',
      'Investiga a tus competidores y compara sus precios antes de iniciar.',
      'Organiza tu presupuesto y reserva una parte para gastos imprevistos.',
    ]

    if (respuestasTexto.includes('comida') || respuestasTexto.includes('restaurante')) {
      sugerencias.push('En un negocio de alimentos, calcula el costo de cada producto y cuida la higiene y conservación.')
    }

    if (respuestasTexto.includes('poco') || respuestasTexto.includes('bajo')) {
      sugerencias.push('Comienza con una inversión pequeña, valida la demanda y reinvierte las ganancias.')
    }

    if (respuestasTexto.includes('no tengo experiencia') || respuestasTexto.includes('ninguna')) {
      sugerencias.push('Capacítate en administración, ventas y atención al cliente antes de ampliar tu negocio.')
    }

    if (respuestasTexto.includes('redes sociales') || respuestasTexto.includes('internet')) {
      sugerencias.push('Utiliza redes sociales para promocionar tus productos y medir el interés de tus clientes.')
    }

    return sugerencias
  }

  async function enviarEncuesta() {
    setMensaje('')
    setRecomendaciones([])

    const faltante = preguntas.find(
      pregunta =>
        pregunta.obligatoria &&
        !(respuestas[pregunta.id] || '').trim()
    )

    if (faltante) {
      setMensaje(`Debes responder: ${faltante.texto}`)
      return
    }

    setEnviando(true)

    try {
      const response = await fetch('http://localhost:8000/api/envios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          respuestas: preguntas.map(pregunta => ({
            pregunta_id: pregunta.id,
            valor: respuestas[pregunta.id] || '',
          })),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        const error = data.errors
          ? Object.values(data.errors).flat().join(' ')
          : data.message || 'No se pudo enviar la encuesta.'
        setMensaje(String(error))
        return
      }

      setMensaje(`¡Encuesta enviada correctamente! Número de envío: ${data.envio_id}`)
      setRecomendaciones(generarRecomendaciones())
      setRespuestas({})
    } catch {
      setMensaje('No se pudo conectar con el servidor. Verifica Docker.')
    } finally {
      setEnviando(false)
    }
  }

  if (window.location.pathname === '/admin') {
    return <Admin />
  }

  return (
    <main className="pagina">
      <section className="encabezado">
        <span className="etiqueta">EMPRENDIMIENTO INTELIGENTE</span>
        <h1>Construye tu idea de negocio</h1>
        <p>Responde estas preguntas para conocer mejor tu proyecto y recibir recomendaciones.</p>
        <p><a href="/admin">Ir al panel administrativo</a></p>
      </section>

      <section className="formulario">
        <h2>Tu encuesta de emprendimiento</h2>
        <p className="descripcion">Completa la siguiente información.</p>

        {cargando ? (
          <p>Cargando preguntas...</p>
        ) : preguntas.length === 0 ? (
          <p>No hay preguntas disponibles.</p>
        ) : (
          preguntas.map((pregunta, index) => (
            <div className="campo" key={pregunta.id}>
              <label>
                {index + 1}. {pregunta.texto}
                {pregunta.obligatoria && <span className="obligatorio"> *</span>}
              </label>
              <textarea
                placeholder="Escribe tu respuesta..."
                value={respuestas[pregunta.id] || ''}
                onChange={e =>
                  setRespuestas({
                    ...respuestas,
                    [pregunta.id]: e.target.value,
                  })
                }
              />
            </div>
          ))
        )}

        <button
          className="boton"
          onClick={enviarEncuesta}
          disabled={cargando || enviando || preguntas.length === 0}
        >
          {enviando ? 'Enviando...' : 'Enviar respuestas'}
        </button>

        {mensaje && <p role="status">{mensaje}</p>}

        {recomendaciones.length > 0 && (
          <section className="campo">
            <h2>Recomendaciones para tu negocio</h2>
            <p>Estas sugerencias automáticas pueden ayudarte a organizar tu emprendimiento:</p>
            <ul>
              {recomendaciones.map((recomendacion, index) => (
                <li key={index}>{recomendacion}</li>
              ))}
            </ul>
            <p><strong>Nota:</strong> Son recomendaciones generadas mediante reglas del sistema, no mediante una conexión a una IA externa.</p>
          </section>
        )}
      </section>

      <footer>Encuesta configurable con IA · Proyecto académico 2026</footer>
    </main>
  )
}

export default App
