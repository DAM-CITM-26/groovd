import estilos from './Caratula.module.css'
export default function Caratula({ contenido }) {
  return (
    <div className={`${estilos.portada} fondo-primario`} aria-hidden="true">
      <img src={contenido.imagen} alt="" />
    </div>
  )
}