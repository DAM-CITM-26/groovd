import TarjetaPopular from './TarjetaPopular.jsx'
import estilos from './CarruselPopular.module.css'

export default function CarruselPopular({ contenidos }) {
  return (
    <div className={estilos.carrusel}>

      {contenidos.map((contenido) => (
        <TarjetaPopular key={contenido.id} contenido={contenido} />
      ))}
    </div>
  )
}