// Los botones «Me gusta» y «Quiero escuchar» de la ficha. Solo pintan: quien los usa decide qué pasa al pulsar.
export default function BotonesGuardar({ leGusta, pendiente, onMeGusta, onPendiente }) {
  return (
    <div className="row">
      <button type="button" className="btn btn-secundario" aria-pressed={leGusta} onClick={onMeGusta}>
        {leGusta ? '💜 Te gusta' : '🤍 Me gusta'}
      </button>
      <button type="button" className="btn btn-secundario" aria-pressed={pendiente} onClick={onPendiente}>
        {pendiente ? '✓ En «quiero escuchar»' : '＋ Quiero escuchar'}
      </button>
    </div>
  )
}
