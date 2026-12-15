import { Link } from 'react-router-dom'
import Caratula from './Caratula.jsx'
import EtiquetaTipo from './EtiquetaTipo.jsx'
import estilos from './TarjetaPopular.module.css'

export default function TarjetaPopular({ contenido }) {
  return (
    <Link className="card" to={`/contenido/${contenido.id}`}>
      <Caratula contenido={contenido} />
      <div className={estilos.cuerpo}>
        <p className="card-meta">#{contenido.puesto} esta semana</p>
        <h3>{contenido.titulo}</h3>
        <p className="card-meta">{contenido.artista}</p>
        <EtiquetaTipo tipo={contenido.tipo} />
      </div>
    </Link>
  )
}