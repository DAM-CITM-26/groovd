import estilos from './Vacio.module.css'

export default function ErrorCarga({ mensaje, onReintentar }) {
  return (
    <div className={estilos.vacio} role="alert">
      <p className={estilos.icono} aria-hidden="true">⚠️</p>
      <p>{mensaje}</p>
      <button type="button" className="btn" onClick={onReintentar}>
        Reintentar
      </button>
    </div>
  )
}