import TarjetaPopular from './TarjetaPopular.jsx'

export default function CarruselPopular({ contenidos }) {
  return (
    <div className="carrusel">
      {contenidos.map((contenido) => (
        <TarjetaPopular key={contenido.id} contenido={contenido} />
      ))}
    </div>
  )
}