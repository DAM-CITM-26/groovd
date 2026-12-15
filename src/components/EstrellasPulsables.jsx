import estilos from './EstrellasPulsables.module.css'

export default function EstrellasPulsables({ valor, onCambio }) {
  const botones = [1, 2, 3, 4, 5].map((numero) => (
    <button
      key={numero}
      type="button"
      aria-label={`${numero} de 5`}
      onClick={() => onCambio(numero)}
    >
      {numero <= valor ? '★' : '☆'}
    </button>
  ))

  return (
    <div className={estilos.estrellas} role="group" aria-label="Puntuación">
      {botones}
    </div>
  )
}