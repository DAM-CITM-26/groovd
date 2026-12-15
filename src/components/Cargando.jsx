import estilos from './Vacio.module.css'

export default function Cargando({ texto }) {
  return (
    <div className={estilos.vacio} role="status">
      <p className={estilos.icono} aria-hidden="true">⏳</p>
      <p>{texto ?? 'Cargando…'}</p>
    </div>
  )
}