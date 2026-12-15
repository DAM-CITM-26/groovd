import estilos from './Chips.module.css'

export default function Chips({ opciones, valor, onCambio }) {
  const botones = opciones.map((opcion) => (
    <button
      key={opcion}
      type="button"
      className={opcion === valor ? `${estilos.chip} ${estilos.activo}` : estilos.chip}
      aria-pressed={opcion === valor}
      onClick={() => onCambio(opcion)}
    >
      {opcion}
    </button>
  ))

  return <div className={estilos.chips}>{botones}</div>
}