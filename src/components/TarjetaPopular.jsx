import { Link } from 'react-router-dom'
import Caratula from './Caratula.jsx'

export default function TarjetaPopular({ contenido, puesto }) {
  return (
    <Link className="card" to={`/contenido/${contenido.id}`}>
      <Caratula contenido={contenido} />
      <div className="card-cuerpo">
        <p className="card-meta">#{puesto} esta semana</p>
        <h3>{contenido.titulo}</h3>
        <p className="card-meta">{contenido.artista}</p>
      </div>
    </Link>
  )
}