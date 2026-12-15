import { Link } from 'react-router-dom'
import EtiquetaTipo from './EtiquetaTipo.jsx'
import { ICONO_TIPO } from '../data/iconos.js'
import estilos from './FilaContenido.module.css'

export default function FilaContenido({ contenido }) {
  return (
    <li>
      <span className={`${estilos.avatar} fondo-primario`}>
        {ICONO_TIPO[contenido.tipo]}
      </span>
      <Link className={estilos.enlace} to={`/contenido/${contenido.id}`}>        <h3>{contenido.titulo}</h3>
        <p className="card-meta">
          {contenido.artista} · {contenido.genero} · {contenido.anio}
        </p>
      </Link>
      <EtiquetaTipo tipo={contenido.tipo} />
    </li>
  )
}