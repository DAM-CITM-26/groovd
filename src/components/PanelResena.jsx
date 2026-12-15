import EstrellasPulsables from './EstrellasPulsables.jsx'
import { resenaValida } from '../utils/resenas.js'
	import estilos from './PanelResena.module.css'

export default function PanelResena({ titulo, borrador, onCambio, onPublicar, onCerrar }) {
  const valida = resenaValida(borrador)

  return (
    <>
      <div className={estilos.fondo} onClick={onCerrar}></div>
      <div className={`${estilos.panel} stack`} role="dialog" aria-modal="true" aria-label={`Reseña de ${titulo}`}>
        <h2>Reseña de {titulo}</h2>
        <EstrellasPulsables
          valor={borrador.puntuacion}
          onCambio={(puntuacion) => onCambio({ ...borrador, puntuacion })}
        />
        <label className="field">
          Tu reseña
          <textarea
            value={borrador.texto}
            onChange={(e) => onCambio({ ...borrador, texto: e.target.value })}
          />
        </label>
        {!valida && <p className="card-meta">Pon una puntuación para poder publicarla.</p>}
        <div className="row">
          <button type="button" className="btn" onClick={onPublicar} disabled={!valida}>
            Publicar
          </button>
          <button type="button" className="btn btn-secundario" onClick={onCerrar}>
            Cancelar
          </button>
        </div>
      </div>
    </>
  )
}