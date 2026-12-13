import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContenido } from '../hooks/useContenido.js'
import Cargando from '../components/Cargando.jsx'
import ErrorCarga from '../components/ErrorCarga.jsx'
import Caratula from '../components/Caratula.jsx'
import EtiquetaTipo from '../components/EtiquetaTipo.jsx'
import NoEncontrado from './NoEncontrado.jsx'
import { useBiblioteca } from '../hooks/useBiblioteca.js'
import BotonesGuardar from '../components/BotonesGuardar.jsx'
import PanelResena from '../components/PanelResena.jsx'
import { estrellas } from '../utils/resenas.js'

export default function Contenido() {
  const { id } = useParams()
  const { contenido, cargando, error, reintentar } = useContenido(id)
  const { leGusta, estaPendiente, alternarMeGusta, alternarPendiente, resenaDe, publicarResena } = useBiblioteca()
  const [abierto, setAbierto] = useState(false)
  const [borrador, setBorrador] = useState({ puntuacion: 0, texto: '' })

  if (cargando) return <Cargando />
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />
  if (!contenido) return <NoEncontrado />

  const resena = resenaDe(contenido.id)

  function abrirResena() {
    setBorrador(resena ? { puntuacion: resena.puntuacion, texto: resena.texto } : { puntuacion: 0, texto: '' })
    setAbierto(true)
  }

  function publicar() {
    publicarResena({ contenidoId: contenido.id, ...borrador })
    setAbierto(false)
  }

  return (
    <article className="stack">
      <h2>{contenido.titulo}</h2>
      <div className="card">
        <Caratula contenido={contenido} />
      </div>
      <div className="row">
        <EtiquetaTipo tipo={contenido.tipo} />
        <span className="card-meta">
          {contenido.artista} · {contenido.anio}
        </span>
      </div>
      <p className="card-meta">{contenido.genero}</p>
      <section className="formulario stack">
        <h3>Lo tuyo</h3>
        <BotonesGuardar
          leGusta={leGusta(contenido.id)}
          pendiente={estaPendiente(contenido.id)}
          onMeGusta={() => alternarMeGusta(contenido)}
          onPendiente={() => alternarPendiente(contenido)}
        />
        {resena && (
          <div>
            <p aria-label={`${resena.puntuacion} de 5 estrellas`}>{estrellas(resena.puntuacion)}</p>
            {resena.texto && <p>{resena.texto}</p>}
          </div>
        )}
        <button type="button" className="btn" onClick={abrirResena}>
          {resena ? 'Editar reseña' : '✍️ Escribir reseña'}
        </button>
      </section>
      {abierto && (
        <PanelResena
          titulo={contenido.titulo}
          borrador={borrador}
          onCambio={setBorrador}
          onPublicar={publicar}
          onCerrar={() => setAbierto(false)}
        />
      )}
    </article>
  )
}